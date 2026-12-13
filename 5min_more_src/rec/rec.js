// 5min more 시연 영상 자동 녹화 — headless Chrome CDP screencast
const {spawn}=require('child_process'), fs=require('fs'), path=require('path');
const CHROME=process.env.HOME+'/Library/Caches/ms-playwright/chromium-1243/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing';
const URL_=process.argv[2]||'http://localhost:8765/5min_more.html', OUT=__dirname+'/frames', TOTAL=+(process.argv[3]||300);
const VW=1280, VH=860;
fs.rmSync(OUT,{recursive:true,force:true}); fs.mkdirSync(OUT);
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
let ws, mid=0; const pend=new Map(), frames=[]; let t0=null;
function send(method,params={}){ return new Promise((res,rej)=>{ const id=++mid; pend.set(id,{res,rej}); ws.send(JSON.stringify({id,method,params})); }); }
async function ev(expr){ const r=await send('Runtime.evaluate',{expression:`(async()=>{${expr}})()`,awaitPromise:true,returnByValue:true}); if(r.exceptionDetails) throw new Error(JSON.stringify(r.exceptionDetails).slice(0,400)); return r.result.value; }
const now=()=>(Date.now()-t0)/1000;
let mx=640, my=430, btn='none';
async function moveTo(x,y,ms=350){ const n=Math.max(1,Math.round(ms/16)), sx=mx, sy=my; for(let i=1;i<=n;i++){ const k=i/n, e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2; mx=sx+(x-sx)*e; my=sy+(y-sy)*e; await send('Input.dispatchMouseEvent',{type:'mouseMoved',x:mx,y:my,button:btn==='none'?'none':'left',buttons:btn==='none'?0:1}); await sleep(16);} }
async function down(){ btn='left'; await send('Input.dispatchMouseEvent',{type:'mousePressed',x:mx,y:my,button:'left',buttons:1,clickCount:1}); }
async function up(){ btn='none'; await send('Input.dispatchMouseEvent',{type:'mouseReleased',x:mx,y:my,button:'left',buttons:0,clickCount:1}); }
async function click(x,y,ms=380){ await moveTo(x,y,ms); await sleep(90); await down(); await sleep(70); await up(); }
async function pos(sel,txt){ return ev(`const els=[...document.querySelectorAll(${JSON.stringify(sel)})].filter(e=>e.offsetParent||e.getClientRects().length); const el=${txt?`els.find(e=>e.textContent.includes(${JSON.stringify(txt)}))`:'els[0]'}; if(!el) return null; const r=el.getBoundingClientRect(); return [r.left+r.width/2,r.top+r.height/2];`); }
async function clickSel(sel,txt,ms){ const p=await pos(sel,txt); if(!p){ console.log('  !! no',sel,txt); return false;} await click(p[0],p[1],ms); return true; }
const KC={ArrowLeft:37,ArrowUp:38,ArrowRight:39,ArrowDown:40,KeyR:82,Escape:27};
async function keyDown(k){ await send('Input.dispatchKeyEvent',{type:'keyDown',key:k.startsWith('Key')?k.slice(3).toLowerCase():k,code:k,windowsVirtualKeyCode:KC[k]||0}); }
async function keyUp(k){ await send('Input.dispatchKeyEvent',{type:'keyUp',key:k.startsWith('Key')?k.slice(3).toLowerCase():k,code:k,windowsVirtualKeyCode:KC[k]||0}); }
async function key(k){ await keyDown(k); await sleep(60); await keyUp(k); }
async function hold(k,ms){ await keyDown(k); await sleep(ms); await keyUp(k); }
async function cap(top,bottom){ await ev(`__cap(${JSON.stringify(top)},${JSON.stringify(bottom)})`); }
async function untilT(t){ const w=t-now(); if(w>0) await sleep(w*1000); }

/* ---------- 미니게임 자동 플레이 ---------- */
async function playStore(sec){ const end=now()+sec;
  while(now()<end){ const o=await ev(`const b=document.querySelector('#gBody .cust.front .bubble'); return b?b.getAttribute('title'):null;`);
    if(!o){ await sleep(300); continue; }
    const names=o.split(', '); let hot=false;
    for(const nm of names){ const n=nm.replace('(데워서)',''); if(nm.includes('(데워서)')) hot=true; await clickSel('#gBody .prod',n,260); await sleep(120); if(now()>end) return; }
    if(hot){ await clickSel('#gBody #mic',null,250); await sleep(1700); }
    await clickSel('#gBody #pay',null,260); await sleep(500); } }
async function playParcel(sec){ const end=now()+sec;
  while(now()<end){ const j=await ev(`const bl=document.querySelector('#gBody #belt'); if(!bl) return null; const br=bl.getBoundingClientRect();
      const bx=[...bl.querySelectorAll('.box')].map(e=>{const r=e.getBoundingClientRect(); return {x:r.left+r.width/2,y:r.top+r.height/2,l:r.left,n:e.querySelector('.lb b')?.textContent, ret:!!e.querySelector('.stamp')};}).filter(b=>b.l>br.left+4).sort((a,b)=>b.x-a.x)[0];
      if(!bx) return null; const lanes=[...document.querySelectorAll('#gBody .lane')].map(l=>{const r=l.getBoundingClientRect(); return {n:l.querySelector('b').textContent,x:r.left+r.width/2,y:r.top+r.height*0.55};});
      const ln=lanes.find(l=>bx.ret?l.n==='반송함':l.n===bx.n); return ln?{bx,ln}:null;`);
    if(!j){ await sleep(200); continue; }
    await moveTo(j.bx.x+18,j.bx.y,200); await down(); await sleep(60); await moveTo(j.ln.x,j.ln.y,320); await sleep(50); await up(); await sleep(140); } }
async function playDish(sec){ const r=await ev(`const c=document.querySelector('#gBody canvas'); const b=c.getBoundingClientRect(); return [b.left+b.width*0.5,b.top+b.height*0.52,b.width];`);
  const [cx,cy,w]=r, R=w*0.2; await moveTo(cx,cy,300); await down(); const end=now()+sec; let a=0;
  while(now()<end){ a+=0.33; const rr=R*(0.15+0.85*Math.abs(Math.sin(a*0.11))); mx=cx+Math.cos(a)*rr; my=cy+Math.sin(a)*rr*0.9; await send('Input.dispatchMouseEvent',{type:'mouseMoved',x:mx,y:my,button:'left',buttons:1}); await sleep(16); }
  await up(); }
async function playLaundry(sec){ const end=now()+sec; const M={'→':'ArrowRight','←':'ArrowLeft','↑':'ArrowUp','↓':'ArrowDown'};
  while(now()<end){ const a=await ev(`return document.querySelector('#gBody .arr')?.textContent||null`); if(a&&M[a]){ await sleep(350); await key(M[a]); await sleep(700);} else await sleep(200); } }
async function playCooking(sec){ const end=now()+sec;
  while(now()<end){ const s=await ev(`const li=document.querySelector('#gBody #rc li.now'); if(!li) return null; if(li.textContent.trim().startsWith('🔥')) return {fire:1}; return {src:li.querySelector('img')?.getAttribute('src')};`);
    if(!s){ await sleep(300); continue; }
    if(s.fire){ const p=await pos('#gBody #fire'); await moveTo(p[0],p[1],260); await down(); const t1=Date.now(); while(Date.now()-t1<6000){ const h=await ev(`return parseFloat(document.querySelector('#gBody #hv').style.width)||0`); if(h>=76) break; await sleep(30);} await up(); await sleep(600); continue; }
    const pp=await ev(`const src=document.querySelector('#gBody #rc li.now img')?.getAttribute('src'); const b=[...document.querySelectorAll('#gBody #sh [data-g]')].find(b=>b.querySelector('img')?.getAttribute('src')===src); if(!b) return null; const r=b.getBoundingClientRect(); return [r.left+r.width/2,r.top+r.height/2];`);
    if(pp){ await click(pp[0],pp[1],300); await sleep(450);} else await sleep(300); } }
async function playDoll(sec){ const r=await ev(`const c=document.querySelector('#gBody canvas'); const b=c.getBoundingClientRect(); return [b.left+b.width*0.5,b.top+b.height*0.62];`);
  await moveTo(r[0],r[1],300);
  await ev(`const c=document.querySelector('#gBody canvas'), b=c.getBoundingClientRect(), x=b.left+b.width*0.5, y=b.top+b.height*0.62, end=performance.now()+${sec}*1000; let cool=0;
    await new Promise(res=>{ (function lp(t){ if(performance.now()>end||!APP.dollPeek) return res(); const p=APP.dollPeek();
      if(!p.busy&&t>cool){ const tl=0.105, fx=p.DX+Math.sin(p.phase+p.speed*tl)*p.amp, rel=p.DX-fx; if(Math.abs(rel-p.target)<9){ cool=t+350; for(const ty of ['pointerdown','pointerup']) c.dispatchEvent(new PointerEvent(ty,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerType:'mouse',pointerId:1,isPrimary:true})); } }
      requestAnimationFrame(lp); })(0); }); return 1;`); }
async function playKeys(sec,pat){ const end=now()+sec; let i=0; while(now()<end){ const [k,ms]=pat[i++%pat.length]; await hold(k,Math.min(ms,(end-now())*1000)); await sleep(80);} }
async function quitGame(){ await sleep(300); await clickSel('#gQuit',null,350); await sleep(900); await clickSel('#modal.on [data-mb]',null,400); await sleep(900); }
async function openMenu(){ const on=await ev(`return document.querySelector('#panel').classList.contains('on')`); if(!on){ await clickSel('#btnDemoMenu',null,400); await sleep(700);} }
async function closeMenu(){ const on=await ev(`return document.querySelector('#panel').classList.contains('on')`); if(on){ await clickSel('#panel [data-pclose]',null,350); await sleep(400);} }

(async()=>{
  const ch=spawn(CHROME,['--headless=new','--remote-debugging-port=9339',`--window-size=${VW},${VH}`,'--user-data-dir='+__dirname+'/prof','--hide-scrollbars','--no-first-run','--autoplay-policy=no-user-gesture-required','about:blank'],{stdio:'ignore'});
  let tg; for(let i=0;i<50;i++){ try{ tg=(await (await fetch('http://127.0.0.1:9339/json/list')).json()).find(t=>t.type==='page'); if(tg) break; }catch(e){} await sleep(200); }
  ws=new WebSocket(tg.webSocketDebuggerUrl); await new Promise(r=>ws.onopen=r);
  ws.onmessage=m=>{ const d=JSON.parse(m.data); if(d.id&&pend.has(d.id)){ const p=pend.get(d.id); pend.delete(d.id); d.error?p.rej(new Error(d.error.message)):p.res(d.result); }
    else if(d.method==='Page.screencastFrame'){ const {data,sessionId,metadata}=d.params; if(t0!==null){ const f=String(frames.length).padStart(6,'0')+'.jpg'; fs.writeFileSync(OUT+'/'+f,Buffer.from(data,'base64')); frames.push([f,metadata.timestamp]); } send('Page.screencastFrameAck',{sessionId}); } };
  await send('Page.enable'); await send('Runtime.enable');
  await send('Emulation.setDeviceMetricsOverride',{width:VW,height:VH,deviceScaleFactor:1,mobile:false});
  await send('Page.addScriptToEvaluateOnNewDocument',{source:`try{localStorage.clear()}catch(e){}`});
  await send('Page.navigate',{url:URL_}); await sleep(2500);
  await ev(`await document.fonts.ready; return 1`);
  // 오버레이: 위 제목 띠 · 아래 자막 띠 · 가짜 커서
  await ev(`const st=document.createElement('style'); st.textContent=\`
    #recTop,#recCap{position:fixed;left:0;right:0;z-index:99998;display:flex;align-items:center;justify-content:center;font-family:dazelDS15;color:#4a2f24;pointer-events:none;text-align:center;padding:0 30px;box-sizing:border-box}
    #recTop{top:0;height:70px;font-size:28px;gap:14px}#recTop small{font-size:18px;opacity:.7}
    #recCap{bottom:0;height:70px;font-size:23px;line-height:1.25;background:#4a2f24;color:#fff6e8}
    #recCap:empty{background:transparent}
    #recCur{position:fixed;z-index:99999;pointer-events:none;width:26px;height:26px;margin:-3px 0 0 -4px;transition:transform .08s}
    #recCur.dn{transform:scale(.82)}
    .recRip{position:fixed;z-index:99998;pointer-events:none;width:44px;height:44px;margin:-22px 0 0 -22px;border:4px solid #ff8a5b;border-radius:50%;animation:recR .45s ease-out forwards}
    @keyframes recR{from{transform:scale(.3);opacity:1}to{transform:scale(1.4);opacity:0}}
    #recEnd{position:fixed;inset:0;z-index:99997;background:#fbf1e4;display:none;flex-direction:column;align-items:center;justify-content:center;font-family:dazelDS15;color:#4a2f24;gap:14px}
    #recEnd.on{display:flex}#recEnd b{font-size:64px}#recEnd p{font-size:26px;margin:0}\`; document.head.appendChild(st);
    document.body.insertAdjacentHTML('beforeend','<div id="recTop"></div><div id="recCap"></div><div id="recEnd"></div><svg id="recCur" viewBox="0 0 26 26"><path d="M3 2 L3 21 L8 16 L12 24 L15.5 22.5 L11.5 14.8 L18.5 14.5 Z" fill="#fff" stroke="#4a2f24" stroke-width="2" stroke-linejoin="round"/></svg>');
    const cur=document.getElementById('recCur'); cur.style.left='640px'; cur.style.top='430px';
    addEventListener('pointermove',e=>{cur.style.left=e.clientX+'px';cur.style.top=e.clientY+'px';},true);
    addEventListener('pointerdown',e=>{cur.classList.add('dn'); const r=document.createElement('div'); r.className='recRip'; r.style.left=e.clientX+'px'; r.style.top=e.clientY+'px'; document.body.appendChild(r); setTimeout(()=>r.remove(),500);},true);
    addEventListener('pointerup',()=>cur.classList.remove('dn'),true);
    window.__cap=(t,b)=>{ if(t!=null) document.getElementById('recTop').innerHTML=t; if(b!=null) document.getElementById('recCap').innerHTML=b; };
    return 1;`);
  await send('Page.startScreencast',{format:'jpeg',quality:82,maxWidth:VW,maxHeight:VH,everyNthFrame:1});
  await ev(`startOpening(); return 1`); t0=Date.now();
  const mark=s=>console.log(now().toFixed(1).padStart(6),s);

  /* 0:00 오프닝 · 타이틀 */
  mark('opening'); await cap('5min more <small>5분만 더…</small>','');
  await untilT(6); await click(640,430); await sleep(900);
  await cap(null,'하루 5분, 집에 더 있을지 밖으로 나갈지 — 그 선택이 쌓여 인생이 되는 게임'); await untilT(12);
  mark('make'); await cap('시연 모드로 시작','시연 모드: 정식과 똑같이 플레이 · 다른 점은 전부 잠금 해제 · 돈 넉넉 · 시계 멈춤뿐');
  await clickSel('#btnDemo',null,500); await sleep(1200);
  await clickSel('#mkRand',null,450); await sleep(800); await clickSel('#mkRand',null,250); await sleep(900); await clickSel('#mkTurn',null,350); await sleep(700); await clickSel('#mkTurn',null,250);
  await cap('캐릭터 만들기','성별 · 머리 · 옷 · 피부 · 소품을 골라 내 캐릭터를 만들어요'); await untilT(21);
  await clickSel('#mkGo',null,400); await sleep(1500);
  for(let i=0;i<20;i++){ const s=await ev(`return APP.screen`); if(s==='home') break; await click(640,430,120); await sleep(400); }

  /* 0:24 집 화면 — 정식과 같은 플레이 */
  const sect=async(sel,txt)=>{ const p=await pos(sel,txt); if(p) await moveTo(p[0],p[1],600); await sleep(900); };
  await ev(`window.__ip=(id)=>{ const p=S.placed.find(q=>q.id===id&&(q.f||0)===VIEW.floor); if(!p) return null; const n=itemNode(p); const [sx,sy]=P2S((n.x0+n.x1)/2,(n.y0+n.y1)/2,n.z1*0.6); const pt=VIEW.svg.createSVGPoint(); pt.x=sx; pt.y=sy; const r=pt.matrixTransform(VIEW.svg.getScreenCTM()); return [r.x,r.y]; };
    window.__dp=()=>{ const D=DOOR_(); const [sx,sy]=P2S((D.x0+D.x1)/2,0,1.0); const pt=VIEW.svg.createSVGPoint(); pt.x=sx; pt.y=sy; const r=pt.matrixTransform(VIEW.svg.getScreenCTM()); return [r.x,r.y]; }; $("#phone").classList.remove("on"); return 1`);
  mark('home'); await cap('🏠 집','위 가운데 막대 = 오늘 집과 밖에서 보낸 시간 비율 · 바닥이나 물건을 누르면 걸어가요');
  await sect('.hudc'); await sleep(1200); await moveTo(640,520,500); await sleep(1500);
  const waitScr=async(scr,ms)=>{ const t1=Date.now(); while(Date.now()-t1<ms){ if(await ev(`return APP.screen`)===scr) return true; await sleep(150);} return false; };
  const useItem=async(id,act)=>{ const p=await ev(`return __ip(${JSON.stringify(id)})`); if(!p){ console.log('  !! item',id); return false; } await click(p[0],p[1],450);
    for(let i=0;i<40;i++){ if(await ev(`return !!document.querySelector('.menu [data-act="${act}"]')`)) break; await sleep(150); }
    await sleep(500); await clickSel(`.menu [data-act="${act}"]`,null,350); return waitScr('mg',7000); };
  const chore=async(id,act,title,bottom,fn,sec)=>{ mark(act); await cap(title,bottom); if(await useItem(id,act)){ await sleep(1300); await fn(sec); await quitGame(); } };
  await chore('SINK','cooking','🍳 요리 <small>싱크대 · 처음부터 · 하루 한 번</small>','레시피 순서대로 재료를 넣으면 냄비에 쌓여요 · 불은 꾹 눌렀다가 초록 구간에서 떼기',playCooking,16);
  await chore('SINK','dish','🍽️ 설거지 <small>싱크대 · 처음부터 · 하루 한 번</small>','누른 채로 얼룩을 문질러요 · 집안일은 돈 대신 생활비를 아껴 줘요',playDish,10);
  await chore('DESK','doll','🧸 인형 눈 붙이기 <small>책상 · 하루 재료 6세트</small>','집에서 하는 부업 · 집안일 4개 + 부업 6판 = 20대 하루 생활비',playDoll,10);

  /* 현관 → 동네 */
  mark('door'); await cap('🚪 외출하기','현관을 누르고 「외출하기」를 꾹 — 집이 편할수록(안락도) 더 오래 눌러야 나가져요');
  const dp=await ev(`return __dp()`); await click(dp[0],dp[1],500);
  for(let i=0;i<50;i++){ if(await ev(`return !!document.querySelector('.menu [data-hold]')`)) break; await sleep(150); }
  await sleep(400); const hp=await pos('.menu [data-hold]'); if(hp){ await moveTo(hp[0],hp[1],400); await down(); await waitScr('town',9000); await up(); }
  await waitScr('town',4000); await sleep(1200);
  mark('town'); await cap('🏙️ 동네','알바 4종 · 카드마다 원래 해금 조건이 적혀 있어요 — 시연 모드라 지금은 전부 열림');
  for(const id of ['store','delivery','parcel','subway']){ const p=await pos(`[data-job="${id}"] .dmOrig`); if(p){ await moveTo(p[0],p[1],450); await sleep(650);} }
  await sleep(600);
  const job=async(id,t,title,bottom,fn,sec)=>{ mark(id+t); await cap(title,bottom); await clickSel(`#townJobs [data-tier="${id}:${t}"]`,null,450); await sleep(700); await clickSel(`#townJobs [data-go="${id}"]`,null,400); if(!(await waitScr('mg',5000))) return; await sleep(1200); await fn(sec); await quitGame(); await waitScr('town',3000); await sleep(500); };
  await job('store',1,'🏪 편의점 알바 <small>원래 Lv.1부터 · ★ 신입</small>','주문대로 상품을 담고 「계산」 · 손재주가 1이면 숙련, 3이면 베테랑',playStore,20);
  await job('delivery',1,'🛵 배달 <small>원래 Lv.2부터 · ★ 신입</small>','가게에서 픽업 → 노란 표시 집에 배달 · 길눈 능력치로 승진',s=>playKeys(s,[['ArrowRight',900],['ArrowDown',700],['ArrowRight',800],['ArrowUp',600],['ArrowLeft',700],['ArrowDown',900]]),12);
  await job('parcel',2,'📦 택배 분류 <small>원래 Lv.3부터 · ★★ 숙련 (집중 1)</small>','상자를 같은 지역 레일로 끌어 넣어요 · 숙련은 상자가 더 빨리, 더 자주 와요',playParcel,16);
  await job('subway',3,'🚇 회사 출근 <small>원래 Lv.4부터 · ★★★ 베테랑 (체력 3)</small>','지옥철에서 사람 사이를 비집고 회사역 문으로 · 가장 많이 벌지만 피로도 가장 커요',s=>playKeys(s,[['ArrowRight',700],['ArrowUp',500],['ArrowRight',600],['ArrowDown',600],['ArrowRight',800],['ArrowUp',400]]),11);
  mark('gohome'); await cap('🏠 집으로','동네에서 「집으로」 — 돌아오는 데 30분이 걸려요'); await clickSel('#scrTown [data-home]',null,450); await waitScr('home',5000); await sleep(1500);

  /* 집 확장 */
  mark('house'); await openMenu();
  await cap('🏗️ 집 넓히기 <small>🎬 시연 도우미</small>','원룸 → 투룸(Lv.5 · 20만 원 · 관리비 하루 8천 원) → 2층집(Lv.8 · 80만 원 · 관리비 하루 1만5천 원)');
  await sect('.dmSec h5','집 바로'); await clickSel('[data-dhouse="two"]',null,400); await sleep(1500); await closeMenu();
  await cap('🏠 투룸','방 2개 · 욕실 · 주방 · 현관 — 이사하면 가구는 알아서 새 집에 옮겨져요'); await sleep(3800);
  await openMenu(); await clickSel('[data-dhouse="house"]',null,450); await sleep(1500); await closeMenu();
  await cap('🏡 2층집','1층 거실·주방·게스트룸 · 2층 안방·서재·드레스룸 — 계단을 누르면 오르내려요'); await sleep(1500);
  await clickSel('#floorSw button','2층',400); await sleep(4200); await clickSel('#floorSw button','1층',400); await sleep(3500);

  /* 꾸민 집 예시 */
  const ex=async(h,title,bottom,ms)=>{ mark('ex '+h); await openMenu(); await clickSel(`[data-dex="${h}"]`,null,450); await cap(title,bottom); await sleep(ms); };
  await ex('one','✨ 꾸민 원룸 예시','파스텔 라인으로 맞춘 원룸 — 「갓생 원룸」 탬플릿',4500);
  await ex('two','✨ 꾸민 투룸 예시','북유럽 라인 — 침실 · 작은방 · 거실 · 욕실 · 주방',4500);
  await ex('house','✨ 꾸민 2층집 예시 (1층)','재팬디 · 모던 라인 — 거실과 주방·다이닝',3500);
  await clickSel('#btnDeco',null,400); await sleep(900); await clickSel('#floorSw button','2층',400);
  await cap('✨ 꾸민 2층집 예시 (2층)','안방 · 서재 · 드레스룸 — 꾸미기 화면에선 층 버튼으로 보는 층만 바꿔요'); await sleep(4200);
  await clickSel('#floorSw button','1층',400); await sleep(800);

  /* 꾸미기 */
  mark('deco'); await cap('🛋️ 꾸미기','가구를 사서 놓고 · 옮기고 · 돌리고 · 팔 수 있어요 · 라인과 색도 골라요');
  await clickSel('#shopTabs [data-cat="plant"]',null,450).catch(()=>{}); await sleep(300);
  const cats=await ev(`return CATS.map(c=>c[0])`); console.log('cats',cats.join(','));
  await clickSel(`#shopTabs [data-cat="${cats.includes('plant')?'plant':cats[5]}"]`,null,400); await sleep(700);
  await clickSel('#shopBody [data-buy]',null,450); await sleep(900);
  // 빈 자리 찾아 커서로 옮겨 놓기
  const spot=async(room)=>ev(`const p=VIEW.ghost.p, d=giDims(p), {NX,NY}=dims(); const c=[];
     for(let y=0;y<NY;y++) for(let x=0;x<NX;x++){ p.x=x;p.y=y; if(canPlace(p,p.uid)){ const rm=roomAt(footprint(p)); c.push({x,y,rm}); } }
     const ok=c.filter(q=>${room?`q.rm===${JSON.stringify(room)}`:'true'}); const s=ok[Math.floor(ok.length/2)]; if(!s) return null; p.x=s.x;p.y=s.y;
     const [sx,sy]=P2S((s.x+d.tw/2)*TILE,(s.y+d.td/2)*TILE,0); const pt=VIEW.svg.createSVGPoint(); pt.x=sx; pt.y=sy; const r=pt.matrixTransform(VIEW.svg.getScreenCTM()); return [r.x,r.y,s.rm];`).catch(e=>{console.log('spot err',e.message);return null;});
  let sp=await spot('거실'); console.log('spot',sp); if(sp){ await moveTo(sp[0]-120,sp[1]+40,400); await sleep(300); await moveTo(sp[0],sp[1],600); await sleep(500); await key('KeyR'); await sleep(500); await click(sp[0],sp[1],200); await sleep(900);
    if(await ev(`return !!document.querySelector('#modal.on')`)){ await cap('🎉 탬플릿 완성','정해진 가구 세트를 다 모으면 완성 기록이 영원히 남아요 — 걸린 기간과 집·밖 비율도 함께'); await sleep(2800); await clickSel('#modal.on [data-mb]',null,350); await sleep(600); }
    await ev(`VIEW.ghost=null; VIEW.sel=null; renderGhost(); renderShop(); decoBar(); return 1`); await sleep(300); }
  await cap('🛁 욕실·현관 가구','욕실 가구는 타일 방(욕실·현관)에만 놓을 수 있어요 — 거실은 빨간색, 욕실은 초록색');
  await clickSel('#shopTabs [data-cat="bath"]',null,400); await sleep(700); await clickSel('#shopBody [data-buy="TOWEL"]',null,400); await sleep(700);
  if(!(await ev(`return !!VIEW.ghost`))){ await ev(`VIEW.cat='bath'; renderShop(); document.querySelector('#shopBody [data-buy="TOWEL"]').click(); return 1`); await sleep(500); }
  const bad=await ev(`const p=VIEW.ghost.p, d=giDims(p); const s=S.placed.find(q=>q.id==='COFFEE'&&(q.f||0)===VIEW.floor)||{x:10,y:4}; const [sx,sy]=P2S((s.x+1)*TILE,(s.y+2.5)*TILE,0); const pt=VIEW.svg.createSVGPoint(); pt.x=sx; pt.y=sy; const r=pt.matrixTransform(VIEW.svg.getScreenCTM()); return [r.x,r.y];`);
  await moveTo(bad[0],bad[1],600); await sleep(1800);
  sp=await spot('욕실')||await spot('현관'); if(sp){ await moveTo(sp[0],sp[1],700); await sleep(1300); await click(sp[0],sp[1],150); await sleep(1000); } await ev(`VIEW.ghost=null; VIEW.sel=null; renderGhost(); renderShop(); decoBar(); return 1`); await sleep(300);
  await cap('🎨 바닥 · 벽지 · 탬플릿','바닥과 벽지를 바꾸고 · 탬플릿 세트를 모으면 영구 기록으로 남아요');
  await clickSel('#shopTabs [data-cat="surf"]',null,400); await sleep(1000);
  for(const n of [2,4]){ const p=await ev(`const b=[...document.querySelectorAll('#shopBody [data-surf^="wp:"]')][${n}]; if(!b) return null; b.scrollIntoView({block:'nearest'}); const r=b.getBoundingClientRect(); return [r.left+r.width/2,r.top+r.height/2];`); if(p){ await click(p[0],p[1],400); await sleep(1300);} }
  await clickSel('#shopTabs [data-cat="tpl"]',null,400); await sleep(2600);
  await ev(`VIEW.ghost=null; VIEW.sel=null; renderGhost(); renderShop(); decoBar(); return 1`); await sleep(200); await clickSel('[data-done]',null,400); await sleep(700); await ev(`if(VIEW.mode==='decorate') toggleDecorate(false); return 1`); await sleep(500);

  /* 하루 정산 */
  mark('day'); await ev(`if(APP.paused) setPause(false); document.querySelectorAll('#modal.on [data-mb]').forEach(b=>b.click()); return 1`); await sleep(300); await openMenu(); await cap('🌙 하루 정산','하루 동안 집 안·밖에서 보낸 시간 · 번 돈 · 생활비가 정리돼요 — 이런 하루가 쌓이면 인생 결산으로');
  await clickSel('[data-dx="sleep"]',null,450); await sleep(Math.max(3000,(TOTAL-12-now())*1000));
  mark('end'); await cap('',''); await ev(`const e=document.getElementById('recEnd'); e.innerHTML='<b>5min more</b><p>5분만 더… 집에 있을까, 나갈까</p><p style="font-size:18px;opacity:.7">시연 모드 · 정식처럼 플레이 · 알바 4종 · 집안일 · 부업 · 원룸 → 투룸 → 2층집</p>'; e.classList.add('on'); return 1`);
  await untilT(TOTAL+0.5);
  await send('Page.stopScreencast'); await sleep(300);
  const base=frames[0][1]; fs.writeFileSync(__dirname+'/index.txt',frames.map(([f,ts])=>`${f}\t${(ts-base).toFixed(3)}`).join('\n'));
  console.log('frames',frames.length,'dur',(frames.at(-1)[1]-base).toFixed(1)); ws.close(); ch.kill(); process.exit(0);
})().catch(e=>{ console.error('FAIL',e); process.exit(1); });
