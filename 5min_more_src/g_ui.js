/* =========================================================
   g_ui.js — 화면 전환 · 메인 루프 · HUD · 상호작용 메뉴 · 꾸미기 상점
             동네 지도 · 미니게임 연결 · 하루 정산 · 압류 · 엔딩 · 입력
   ========================================================= */
const APP = {scale:1, screen:"title", paused:false, blocking:0, will:{hold:false,v:0,bubble:0}, mg:null, dayEndPending:false, debugComfort:false, sound:true};

/* ---------- 소리 (프로토타입과 같은 합성음) ---------- */
let AC=null;
function tone(f=600,d=.08,type="triangle",v=.05,f2){ if(!APP.sound) return; try{ AC=AC||new AudioContext(); const o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime;
  o.type=type;o.frequency.setValueAtTime(f,t); if(f2) o.frequency.exponentialRampToValueAtTime(f2,t+d);
  g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(AC.destination);o.start(t);o.stop(t+d+.02);}catch(e){} }
const sfx = {good:()=>{tone(660,.08,"triangle",.06,990);setTimeout(()=>tone(990,.1,"triangle",.05,1320),70);}, bad:()=>tone(220,.18,"sawtooth",.04,140),
  tick:()=>tone(900,.03,"square",.02), pop:()=>tone(500,.06,"sine",.06,800), coin:()=>{tone(1200,.06,"square",.03,1800);setTimeout(()=>tone(1600,.08,"square",.03,2200),60);}, tone};
const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1)), pick=a=>a[Math.floor(Math.random()*a.length)];
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
function floatText(parent,x,y,text,color){const d=document.createElement("div");d.className="float";d.textContent=text;d.style.left=x+"px";d.style.top=y+"px";d.style.color=color||"#2f9e5b";parent.appendChild(d);setTimeout(()=>d.remove(),900);}
function shakeEl(el){el.classList.remove("shake");void el.offsetWidth;el.classList.add("shake");}
function canvasPt(cv,e){const b=cv.getBoundingClientRect();return{x:(e.clientX-b.left)*cv.width/b.width,y:(e.clientY-b.top)*cv.height/b.height};}

/* ---------- 미니게임 등록 (프로토타입 GAME.register 호환) ---------- */
const MG = {};
window.GAME = { register: def => { MG[def.id]=def; } };

/* ---------- 화면 크기: 960×540 고정 화면비를 창에 맞춰 확대·축소 ---------- */
function fit(){
  const vv=window.visualViewport, vw=vv?vv.width:innerWidth, vh=vv?vv.height:innerHeight;
  // 가로로 긴 화면(휴대폰)은 무대를 옆으로 늘려서 양옆 빈 띠 없이 꽉 채운다 (높이 540 고정, 폭 960~1280)
  const AW=Math.round(Math.max(960,Math.min(1280,540*vw/vh))), s=Math.min(vw/AW,vh/540);
  APP.W=AW; $("#app").style.width=AW+"px"; document.body.classList.toggle("fill",Math.abs(vw-AW*s)<2&&Math.abs(vh-540*s)<2);
  const d=s>=1.45?2:1; if(d!==APP.pxd){ const first=!APP.pxd; APP.pxd=d; if(!first) pxRedraw(); }
  APP.scale=s; $("#app").style.transform=`translate(${((vw-AW*s)/2).toFixed(1)}px,${((vh-540*s)/2).toFixed(1)}px) scale(${s})`;
}
function pxRedraw(){
  PXR.cache.clear(); PXR.pending.clear(); for(const k in _pxCache) delete _pxCache[k];
  try{ if(APP.screen==="title") renderTitle(); if(S&&(APP.screen==="home"||APP.screen==="town")){ buildRoom(); if(APP.screen==="town") renderTown(); hud(); } if(APP.screen==="make"&&typeof drawMakePreview==="function") drawMakePreview(); }catch(e){ console.error(e); }
}
addEventListener("resize",fit); window.visualViewport&&visualViewport.addEventListener("resize",fit);

function show(screen){
  APP.screen=screen;
  $$(".scr").forEach(s=>s.classList.toggle("on",s.id==="scr"+screen[0].toUpperCase()+screen.slice(1)));
  $("#hud").classList.toggle("on",screen==="home"||screen==="town");
  $("#hud").classList.toggle("town",screen==="town");
  closeMenu(); hideActBar();
}
function toast(t,ms=1800){ const el=$("#toast"); el.textContent=t; el.classList.add("on"); clearTimeout(toast._t); toast._t=setTimeout(()=>el.classList.remove("on"),ms); }

/* ---------- 시간 흐름 ---------- */
function advance(min, where){
  if(min<=0) return;
  if(S.mode==="demo"&&S.demoHold) return;
  S.clock+=min;
  if(where==="out") S.today.outside+=min;
  else if(S.fatigue>CFG.REST_LINE) S.today.rest+=min; else S.today.idle+=min;
  if(VIEW.mode==="decorate"&&where!=="out") S.today.decorate+=min;
  if(S.clock>=CFG.MOM_AFTERNOON && S.momAfternoonDay!==S.day && S.day>1){ S.momAfternoonDay=S.day; if(momAfternoon()) phoneBuzz(); }
  if(S.clock>=CFG.DAY_END){ S.clock=CFG.DAY_END; APP.dayEndPending=true; }
}

let lastT=performance.now(), hudT=0;
function frame(now){
  const dt=Math.min(0.5,(now-lastT)/1000); lastT=now; const t=now/1000;
  try{ tick(dt,t); }catch(e){ console.error(e); }
  requestAnimationFrame(frame);
}
function tick(dt,t){
  if(!S||S.gameOver||APP.screen==="end"){ return; }
  const running = !APP.paused && !APP.blocking;
  if(APP.screen==="home"){
    if(running){
      const gm=GMIN_PER_SEC()*(VIEW.mode==="decorate"?CFG.DECO_TIME:VIEW.act?.type==="game"?2:1);
      advance(dt*gm,"home");
      if(VIEW.act){ const r=CFG.REST[VIEW.act.type]||0; S.fatigue=Math.max(0,S.fatigue-r/M().REST_WIN*restMul()*dt); }
      if(VIEW.mode==="home"){
        let moved=false; for(let r=dt;r>1e-4;r-=0.05) moved=stepMove(Math.min(0.05,r))||moved; if(moved) reorder();
        willTick(dt); autoLieTick(dt, moved);
      }
    }
    drawPc(t);
    if(APP.dayEndPending && running) return endDay();
  } else if(APP.screen==="town"){
    if(running){ advance(dt*GMIN_PER_SEC(),"out"); if(APP.dayEndPending) return endDay(); }
  } else if(APP.screen==="mg" && APP.mg && running && !APP.mg.ended){
    const m=APP.mg; m.elapsed+=dt;
    const target=Math.min(m.hours*60, m.hours*60*m.elapsed/m.expected); const add=target-m.added;
    if(add>0){ m.added=target; advance(add, m.kind==="job"?"out":"home"); }
    $("#gClock").textContent=fmtClock(S.clock);
  }
  hudT-=dt; if(hudT<=0){ hudT=0.25; hud(); }
}

/* ---------- HUD ---------- */
function hud(){
  if(!S) return;
  const se=season();
  $("#hAge").textContent=`${S.age}살`; $("#hDay").textContent=M().DAYS?`${S.day}일차 / ${M().DAYS}일`:`${S.day}일차`;
  $("#hClock").textContent=`${se[1]} ${fmtClock(S.clock)}`;
  $("#hMoney").textContent=won(S.money); $("#hMoney").classList.toggle("neg",S.money<0);
  const lvNeed=CFG.XP_LV[S.level]??null, lvBase=CFG.XP_LV[S.level-1];
  $("#hLv").textContent=`Lv.${S.level}`; $("#hXp").style.width=(lvNeed?clamp((S.xp-lvBase)/(lvNeed-lvBase),0,1)*100:100)+"%";
  $("#hFat").style.width=S.fatigue+"%"; $("#hFatN").textContent=Math.round(S.fatigue); $("#hFatBox").classList.toggle("hot",S.fatigue>=CFG.TIRED);
  { const t=S.today, a=dayTotal(t);
    const out=a?Math.round(t.outside/a*100):null; $("#hOut").textContent=out==null?"-":out+"%"; $("#hIn").textContent=out==null?"-":(100-out)+"%";
    $("#hInBar").style.width=(out==null?50:100-out)+"%"; }
  $("#hMat").textContent=S.materials; $("#hBadge").textContent=S.unread||""; $("#hBadge").style.display=S.unread?"":"none";
  $("#hPts").style.display=S.pts?"":"none"; $("#hPts").textContent=`능력치 +${S.pts}`;
  $("#tiredFx").style.opacity = S.fatigue>=CFG.TIRED ? ((S.fatigue-CFG.TIRED)/30*0.8+0.2).toFixed(2) : 0;
  $("#dbgComfort").style.display = APP.debugComfort ? "" : "none";
  if(APP.debugComfort){ const t=S.today,a=dayTotal(t)||1; $("#dbgComfort").innerHTML=`안락도 <b>${comfort()}</b> · 휴식 ×${restMul().toFixed(2)} · 부업 ×${dollMul().toFixed(2)} · 외출 ${willSec().toFixed(1)}초<br>오늘 밖 ${Math.round(t.outside/a*100)}% · 휴식 ${Math.round(t.rest/a*100)}% · 안주 ${Math.round(t.idle/a*100)}% · 꾸미기 ${Math.round(t.decorate)}분`; }
  if(APP.screen==="home"){ applyRoomFx(); const hb=Math.floor(S.clock/60); if(hb!==hud._h){ hud._h=hb; if(hb===17||hb===20||hb===7) refreshStatic(); } }
  if(APP.screen==="town") townTick();
  if(VIEW.mode==="decorate"){ $("#shopClock").textContent=fmtClock(S.clock); $("#shopMoney").textContent=won(S.money); $("#shopMoney").classList.toggle("neg",S.money<0); }
}

/* ---------- 상호작용 메뉴 ---------- */
function closeMenu(){ $("#ovl").querySelectorAll(".menu").forEach(m=>m.remove()); VIEW.menu=null; APP.will.hold=false; }
function menuAt(sx,sy,html,cls=""){
  closeMenu(); const [x,y]=svgToStage(sx,sy), el=document.createElement("div");
  el.className="menu "+cls; el.innerHTML=html+`<button class="mx" data-close>✕</button>`; $("#ovl").appendChild(el);
  const w=el.offsetWidth, h=el.offsetHeight;
  el.style.left=clamp(x-w/2,8,952-w)+"px"; el.style.top=clamp(y-h-14,56,530-h)+"px";
  VIEW.menu=el; return el;
}
function hasSofa(){ return S.placed.some(p=>!p.seize&&(GIX[p.id].act||[]).includes("sit")); }
function hasTV(){ return S.placed.some(p=>!p.seize&&p.id==="TVSET"); }
function openItemMenu(p){
  const G=GIX[p.id]; let acts=(G.act||[]).slice();
  if(acts.includes("sit")&&hasTV()) acts.push("tv");
  if(p.id==="TVSET") acts=["tv"];
  const btn=a=>{
    let dis="", note="";
    if(CHORES[a]&&S.choresDone[a]&&!isDemo()){dis="disabled";note="오늘은 이미 했어요";}
    if(a==="doll"&&S.materials<=0){dis="disabled";note="오늘 재료 소진";}
    if(a==="tv"&&!hasSofa()){dis="disabled";note="소파가 있어야 편히 봐요";}
    if(p.seize){dis="disabled";note="압류 딱지가 붙어 있어요";}
    const sub = a==="doll"?`재료 ${S.materials}/${CFG.DOLL.sets}`:CHORES[a]?"하루 한 번":a==="nap"?"피로 회복":a==="sleep"?"바로 하루 정산":a==="game"?"시간 2배속":"";
    return `<button data-act="${a}" ${dis}><b>${ACT_LABEL[a]}</b><small>${note||sub}</small></button>`;
  };
  const n=itemNode(p), [sx,sy]=P2S((n.x0+n.x1)/2,(n.y0+n.y1)/2,n.z1+0.1);
  const el=menuAt(sx,sy,`<h4>${LINE[p.line].code!=="BSC"?LINE[p.line].icon+" ":""}${G.name}</h4>${acts.length?acts.map(btn).join(""):"<p>그냥 보기 좋은 물건이에요</p>"}`);
  el.onclick=e=>{ const b=e.target.closest("[data-act]"); if(b&&!b.disabled) doAct(b.dataset.act,p); if(e.target.closest("[data-close]")) closeMenu(); };
}
function doAct(a,p){
  closeMenu(); VIEW.idle=0;
  if(a==="nap") return startAct("nap",p);
  if(a==="sit") return startAct("sit",p);
  if(a==="bath") return startAct("sit",p,"반신욕 하는 중… 🛁");
  if(a==="game") return startAct("game",p);
  if(a==="tv"){ const s=p.id==="TVSET"?nearestRestSpot(["sofa"]):p; if(!s) return; return walkTo(spotsFor(s),()=>startAct("tv",s)); }
  if(a==="sleep") return sleepEarly();
  if(a==="calendar") return openCalendar();
  if(a==="doll"){ if(S.materials<=0) return; S.materials--; return startMinigame("doll","home"); }
  if(CHORES[a]) return startMinigame(a,"home");
}
function openDoorMenu(){
  const [sx,sy]=P2S((DOOR_().x0+DOOR_().x1)/2,0,2.2);
  const closed=S.clock>=CFG.CLOSE;
  const el=menuAt(sx,sy,`<h4>현관</h4>
    ${S.mail.length?`<button data-mail><b>📮 우편 ${S.mail.length}통</b><small>${S.mail.some(m=>m.red)?"빨간 봉투가 있어요":"읽어보기"}</small></button>`:""}
    <div class="will"><button class="hold" data-hold><b>외출하기</b><small>${closed?"지금 나가도 일할 곳은 문을 닫았어요":"꾹 누르고 있기 (E 키도 가능)"}</small><i class="g"><i id="willBar"></i></i></button></div>`,"door");
  const h=el.querySelector("[data-hold]");
  h.addEventListener("pointerdown",e=>{e.preventDefault();h.setPointerCapture(e.pointerId);APP.will.hold=true;});
  ["pointerup","pointercancel","lostpointercapture"].forEach(ev=>h.addEventListener(ev,()=>APP.will.hold=false));
  el.onclick=e=>{ if(e.target.closest("[data-close]")) closeMenu(); if(e.target.closest("[data-mail]")) openMail(); };
}
const WILL_TALK=["5분만 더…","오늘은 좀…","밖 추울 텐데","이불 밖은 위험해","조금만 누웠다 갈까","내일부터 진짜로…"];
function willTick(dt){
  const w=APP.will, need=willSec();
  if(w.hold){ w.v+=dt; w.bubble-=dt; if(w.bubble<=0){ w.bubble=1.1; if(need>1.4) bubble(pick(WILL_TALK)); }
    if(w.v>=need){ w.v=0; w.hold=false; goOut(); return; } }
  else w.v=Math.max(0,w.v-dt*3);
  const bar=$("#willBar"); if(bar) bar.style.width=(w.v/need*100)+"%";
}
function bubble(t){
  const [sx,sy]=P2S(S.pc.x,S.pc.y,1.45), [x,y]=svgToStage(sx,sy), el=document.createElement("div");
  el.className="bub"; el.textContent=t; el.style.left=x+"px"; el.style.top=y+"px"; $("#ovl").appendChild(el); setTimeout(()=>el.remove(),1500);
}
function showActBar(t){ const b=$("#actBar"); b.innerHTML=`<span>${t}</span><button id="wake">일어나기</button>`; b.classList.add("on"); $("#wake").onclick=()=>{stopAct();}; }
function hideActBar(){ $("#actBar").classList.remove("on"); }

/* 자동 눕기: 안락도 60 이상 · 집에서 10초 동안 입력 없음 */
function autoLieTick(dt, moved){
  if(moved||VIEW.act||VIEW.path||VIEW.menu||$("#phone").classList.contains("on")||$("#panel").classList.contains("on")){ VIEW.idle=0; return; }
  VIEW.idle+=dt;
  if(VIEW.idle>=CFG.COMFORT.autoLieSec && comfort()>=CFG.COMFORT.autoLie){
    VIEW.idle=0; const p=nearestRestSpot(["bed","sofa"]); if(!p) return;
    walkTo(spotsFor(p),()=>startAct(GIX[p.id].cat==="bed"?"nap":"sit",p));
  }
}
function userInput(){ VIEW.idle=0; if(VIEW.act&&APP.screen==="home"&&VIEW.mode==="home") stopAct(); }

/* ---------- 집 화면 클릭 ---------- */
let downPt=null;
let dragD=null;   // 꾸미기: 손가락(또는 마우스)으로 가구 끌어 옮기기
function roomPointerDown(e){
  downPt=[e.clientX,e.clientY]; dragD=null;
  if(VIEW.mode!=="decorate"||!S) return;
  const it=e.target.closest("[data-uid]"), p=it&&S.placed.find(q=>q.uid==it.dataset.uid);
  if(VIEW.ghost) dragD={id:e.pointerId,on:false};
  else if(p&&!GIX[p.id].fixed) dragD={id:e.pointerId,on:false,p};
}
function roomPointerUp(e){
  const d=dragD; dragD=null; if(!d||!d.on) return;
  if(VIEW.ghost&&!VIEW.ghost.isNew&&VIEW.ghost.ok) placeGhost(); else decoBar();
}
function roomPointerMove(e){
  if(dragD&&e.pointerId===dragD.id&&downPt){
    if(!dragD.on&&Math.hypot(e.clientX-downPt[0],e.clientY-downPt[1])>10){ dragD.on=true; try{ $("#room").setPointerCapture(e.pointerId); }catch(_){}
      if(dragD.p&&!VIEW.ghost){ VIEW.ghost={isNew:false,p:{...dragD.p}}; VIEW.sel=null; sfx.tick(); } }
    if(dragD.on){ e.preventDefault(); ghostAt(e.clientX,e.clientY); return; }
  }
  if(VIEW.mode==="decorate"&&VIEW.ghost&&e.pointerType==="mouse"){ ghostAt(e.clientX,e.clientY); }
}
function roomClick(e){
  if(!S||APP.paused) return;
  if(downPt&&Math.hypot(e.clientX-downPt[0],e.clientY-downPt[1])>12) return;
  if(VIEW.mode==="decorate") return decoClick(e);
  userInput();
  const door=e.target.closest("[data-door]"), it=e.target.closest("[data-uid]");
  if(door) return walkTo(spotsFor("door"),()=>{VIEW.pcFace="back";openDoorMenu();});
  const st=e.target.closest("[data-stair]"); if(st) return useStair();
  if(it){ const p=S.placed.find(q=>q.uid==it.dataset.uid); if(p) return walkTo(spotsFor(p),()=>{faceTo(p);openItemMenu(p);}); }
  const [sx,sy]=clientToSvg(e.clientX,e.clientY), [fx,fy]=S2F(sx,sy), tx=Math.floor(fx/TILE), ty=Math.floor(fy/TILE);
  if(tileFree(tx,ty)) walkTo(new Set([tx+","+ty]),null);
}
function faceTo(p){ const n=itemNode(p), dx=(n.x0+n.x1)/2-S.pc.x, dy=(n.y0+n.y1)/2-S.pc.y; VIEW.pcFace=(dx+dy)<0?"back":"front"; if(Math.abs(dx-dy)>0.1) VIEW.pcFlip=(dx-dy)>0?1:-1; }
function interactNearest(){
  const tk=Math.floor(S.pc.x/TILE)+","+Math.floor(S.pc.y/TILE);
  if(spotsFor("door").has(tk)) return openDoorMenu();
  if(spotsFor("stair").has(tk)) return useStair();
  const c=HERE().filter(p=>!GIX[p.id].rug&&spotsFor(p).has(tk)&&(GIX[p.id].act||p.id==="TVSET"));
  if(!c.length) return toast("가까이에 쓸 수 있는 물건이 없어요");
  c.sort((a,b)=>{const A=itemNode(a),B=itemNode(b);return Math.hypot((A.x0+A.x1)/2-S.pc.x,(A.y0+A.y1)/2-S.pc.y)-Math.hypot((B.x0+B.x1)/2-S.pc.x,(B.y0+B.y1)/2-S.pc.y);});
  faceTo(c[0]); openItemMenu(c[0]);
}

/* ---------- 꾸미기 모드 ---------- */
function toggleDecorate(on){
  if(APP.screen!=="home") return;
  on = on ?? VIEW.mode!=="decorate";
  stopAct(); closeMenu(); VIEW.path=null;
  VIEW.mode=on?"decorate":"home"; VIEW.ghost=null; VIEW.sel=null;
  $("#scrHome").classList.toggle("deco",on); $("#app").classList.toggle("deco",on);
  drawGrid(); renderGhost(); renderShop(); decoBar();
  if(!on){ if((VIEW.floor||0)!==(S.pc.f||0)){ VIEW.floor=S.pc.f||0; buildRoom(); renderFloorSw(); } rebuildGrid(); unstick(); reorder(true); }
}
function renderShop(){
  if(VIEW.mode!=="decorate") return;
  const SHORT={desk:"수납",sofa:"소파·의자",bath:"욕실·현관",study:"서재",surf:"바닥·벽지"};
  $("#shopTabs").innerHTML=CATS.map(([k,i,n])=>`<button data-cat="${k}" class="${VIEW.cat===k?"on":""}" title="${n}">${i}<small>${SHORT[k]||n}</small></button>`).join("");
  const b=$("#shopBody");
  if(VIEW.cat==="surf") return renderSurf(b);
  if(VIEW.cat==="tpl") return renderTpl(b);
  const items=GI.filter(g=>g.cat===VIEW.cat);
  const sel=VIEW.ghost&&VIEW.ghost.isNew?VIEW.ghost.p:null;
  let det="";
  if(sel){
    const g=GIX[sel.id], lines=g.noSpecial?[LINE.BSC]:LINES, L=LINE[sel.line];
    det=`<div class="det"><div class="lines">${lines.map(l=>`<button data-line="${l.code}" class="${l.code===sel.line?"on":""}" title="${l.name}">${l.icon}<small>${l.name}</small></button>`).join("")}</div>
      <div class="cols">${L.colors.map((c,i)=>`<button data-ci="${i}" class="${i===sel.ci?"on":""}" style="background:${c[1]}" title="${c[0]}"></button>`).join("")}<span>${L.colors[sel.ci][0]}</span></div>
      <div class="pr"><b>${won(priceOf(sel.id,sel.line))}</b><span>♥ 편안함 +${comfortOf(sel.id,sel.line)}</span></div>
      <p class="hint">방을 눌러 자리를 고르고 한 번 더 누르면 놓여요 · R 회전</p></div>`;
  }
  b.innerHTML=det+`<div class="cards">${items.map(g=>`<button class="card ${sel&&sel.id===g.id?"on":""}" data-buy="${g.id}">
      ${pxSVGImg(thumbSVG(g.id,sel&&sel.id===g.id?sel.line:"BSC",sel&&sel.id===g.id?sel.ci:0),76,64,2)}
      <b>${g.name}</b><span>${won(priceOf(g.id,"BSC"))}</span><small>♥${g.comfort}${(g.act||[]).length?" · "+ACT_LABEL[g.act[0]].replace(/ \(.*\)/,""):""}</small></button>`).join("")}</div>`;
}
function renderSurf(b){
  const fl=surfTheme().fl, wpCur=WALLPAPERS.find(w=>w.id===S.wp);
  const card=(kind,x)=>{ const own=(kind==="wp"?S.ownWp:S.ownFl).includes(x.id), cur=(kind==="wp"?S.wp:S.fl)===x.id, price=(x.price||0)*100;
    const sv = kind==="wp" ? surfSVG(x.id==="AUTO"?{col:"#f7ecdc"}:x, fl, 86, 64) : surfSVG(wpCur.id==="AUTO"?{col:"#f7ecdc"}:wpCur, x.id==="AUTO"?{col:"#e8cfa6",pat:"plank"}:x, 86, 64);
    return `<button class="card s ${cur?"on":""}" data-surf="${kind}:${x.id}">${sv}<b>${x.name}</b><span>${cur?"사용 중":own?"적용하기":won(price)}</span></button>`; };
  const nx=HOUSE_ORDER[HOUSE_ORDER.indexOf(S.house)+1], X=nx&&CFG.EXPAND[nx], can=X&&(isDemo()||S.level>=X.lv), curFee=CFG.EXPAND[S.house]?.fee||0;
  b.innerHTML=`<div class="exp ${nx?"":"done"}"><b>🏠 ${nx?HOUSES[nx].name+"(으)로 이사":"2층집 완성"}</b><small>${nx?`${isDemo()?"시연: 바로 가능 · 원래 ":""}Lv.${X.lv} 이상 · ${won(X.price)} · 관리비 하루 ${won(X.fee)} · ${X.note}`:`가장 큰 집이에요 · 관리비 하루 ${won(curFee)}`}</small>
      ${nx?`<button data-expand ${can?"":"disabled"}>${can?"이사하기":"Lv."+X.lv+" 필요"}</button>`:""}</div>
    <h5>벽지</h5><div class="cards">${WALLPAPERS.map(x=>card("wp",x)).join("")}</div>
    <h5>바닥</h5><div class="cards">${FLOORS.map(x=>card("fl",x)).join("")}</div>`;
}
function tplHave(id){ return S.placed.some(p=>p.id===id&&!p.seize); }
function renderTpl(b){
  b.innerHTML=TEMPLATES.map(t=>{
    const done=S.templatesDone.find(d=>d.id===t.id), locked=!isDemo()&&t.need&&!S.templatesDone.some(d=>d.id===t.need);
    const total=t.items.reduce((s,id)=>s+priceOf(id,"BSC"),0), n=t.items.filter(tplHave).length;
    return `<div class="tpl ${done?"done":""} ${locked?"lock":""}"><header><b>${t.name}</b><span>${done?`완성 ✓ ${done.startAge}→${done.endAge}세`:locked?`🔒 ${TEMPLATES.find(x=>x.id===t.need).name} 완성 후`:`${n}/${t.items.length}`}</span></header>
      <small>대략 ${won(total)}${t.two?" · 투룸 이상 필요":""}</small>
      <div class="ti">${t.items.map(id=>`<span class="${tplHave(id)?"ok":""}">${tplHave(id)?"✓ ":""}${GIX[id].name}</span>`).join("")}</div></div>`;
  }).join("")+`<p class="hint">목록의 가구를 모두 사서 집에 두면 완성! 색과 라인은 자유예요. 완성 기록은 영원히 남아요.</p>`;
}
function shopClick(e){
  const c=e.target.closest("[data-cat]"); if(c){ VIEW.cat=c.dataset.cat; renderShop(); return; }
  const by=e.target.closest("[data-buy]"); if(by){ const id=by.dataset.buy, keep=VIEW.ghost&&VIEW.ghost.isNew&&VIEW.ghost.p.id===id;
    if(!keep){ const g=GIX[id]; VIEW.ghost={isNew:true,p:{uid:0,id,line:"BSC",ci:0,rot:0,...(g.wall?{wall:"b",a:0.25}:{x:0,y:0})}}; VIEW.sel=null; ghostDefault(); }
    renderShop(); renderGhost(); decoBar(); sfx.tick(); return; }
  const ln=e.target.closest("[data-line]"); if(ln&&VIEW.ghost){ VIEW.ghost.p.line=ln.dataset.line; VIEW.ghost.p.ci=Math.min(VIEW.ghost.p.ci,LINE[ln.dataset.line].colors.length-1); renderShop(); renderGhost(); return; }
  const ci=e.target.closest("[data-ci]"); if(ci&&VIEW.ghost){ VIEW.ghost.p.ci=+ci.dataset.ci; renderShop(); renderGhost(); return; }
  const sf=e.target.closest("[data-surf]"); if(sf){ const [k,id]=sf.dataset.surf.split(":"); buySurf(k,id); return; }
  if(e.target.closest("[data-expand]")) return expandHouse();
  if(e.target.closest("[data-done]")) return toggleDecorate(false);
}
function buySurf(k,id){
  const list=k==="wp"?WALLPAPERS:FLOORS, own=k==="wp"?S.ownWp:S.ownFl, x=list.find(q=>q.id===id), price=(x.price||0)*100;
  if(!own.includes(id)){ if(S.money<price) return toast("돈이 부족해요"); S.money-=price; S.today.spent+=price; own.push(id); sfx.coin(); }
  if(k==="wp") S.wp=id; else S.fl=id;
  buildRoom(); renderShop(); toast(`${x.name} 적용`);
}
function expandHouse(){
  const nx=HOUSE_ORDER[HOUSE_ORDER.indexOf(S.house)+1], X=nx&&CFG.EXPAND[nx]; if(!X||(!isDemo()&&S.level<X.lv)) return;
  if(S.money<X.price) return toast("돈이 부족해요");
  S.money-=X.price; S.today.spent+=X.price; S.house=nx; VIEW.ghost=null; VIEW.sel=null;
  const lost=relayout(true); VIEW.floor=0;
  rebuildGrid(); unstick(); buildRoom(); drawGrid(); renderFloorSw(); renderShop(); decoBar(); hud(); sfx.good();
  toast(`${HOUSES[nx].name}(으)로 이사했어요! 가구는 새 집에 옮겨 뒀어요`, 2600);
  if(lost.length) toastLater(`자리가 없어 판 가구: ${lost.join(", ")} (산 값 그대로 돌려받음)`);
  checkTemplates();
}
/* ---------- 집 구조 바뀔 때: 붙박이는 제자리로, 나머지 가구는 새 집에 맞게 다시 놓기 ---------- */
const PREF_ROOM={SHOE:"현관",BENCH:"현관",TOILET:"욕실",BASIN:"욕실",SHOWER:"욕실",TUB:"욕실",TOWEL:"욕실"};
function relayout(fresh){
  const fl0=VIEW.floor, md=VIEW.mode; VIEW.fitting=true; VIEW.mode="decorate";
  const nF=HOUSES[S.house].floors.length, lost=[];
  Object.keys(_structCache).forEach(k=>delete _structCache[k]);
  const fixedPos=HOUSES[S.house].floors[0].fixed;
  S.placed.forEach(p=>{ if(GIX[p.id].fixed){ const q=fixedPos[p.id]; if(q){ Object.assign(p,q,{f:0,rot:0}); } } else if(fOf(p)>=nF) p.f=0; });
  const movable=S.placed.filter(p=>!GIX[p.id].fixed).sort((a,b)=>(GIX[a.id].top?1:0)-(GIX[b.id].top?1:0)||(GIX[a.id].rug?1:0)-(GIX[b.id].rug?1:0));
  S.placed=S.placed.filter(p=>GIX[p.id].fixed);
  movable.forEach(p=>{
    const tryAt=f=>{ VIEW.floor=f; if(canPlace(p,p.uid)&&(GIX[p.id].wall||!PREF_ROOM[p.id]||roomAt(footprint(p)).includes(PREF_ROOM[p.id]))) return true;
      const {NX,NY,W,D}=dims(), o={...p}; let best=null,bd=1e9;
      if(GIX[p.id].wall){ for(const wall of ["b","l"]) for(let a=0;a<(wall==="b"?W:D);a+=0.25){ p.wall=wall;p.a=a; if(canPlace(p,p.uid)){ const d=Math.abs(a-(o.a||0))+(wall===o.wall?0:3); if(d<bd){bd=d;best={wall,a};} } } }
      else for(const rot of [p.rot||0,1-(p.rot||0)]) for(let y=0;y<NY;y++) for(let x=0;x<NX;x++){ p.rot=rot;p.x=x;p.y=y; if(canPlace(p,p.uid)){ const pr=PREF_ROOM[p.id], d=Math.hypot(x-(o.x||0),y-(o.y||0))+(rot===o.rot?0:0.5)+(pr&&!roomAt(footprint(p)).includes(pr)?60:0); if(d<bd){bd=d;best={rot,x,y};} } }
      Object.assign(p,o); if(best){ Object.assign(p,best); return true; } return false; };
    const pf = fresh&&nF>1 ? (["bed","study"].includes(GIX[p.id].cat)||(p.id==="LAMP_T"||p.id==="NIGHT") ? 1 : 0) : fOf(p);
    const order=[pf].concat([...Array(nF).keys()].filter(f=>f!==pf));
    const f=order.find(tryAt);
    if(f!==undefined){ p.f=f; S.placed.push(p); }
    else { S.money+=priceOf(p.id,p.line); lost.push(GIX[p.id].name); }
  });
  S.layoutV=2; VIEW.fitting=false; VIEW.mode=md; VIEW.floor=fl0;
  return lost;
}
function morningSpot(){ // 아침: 침대 옆에서 시작
  const bed=S.placed.find(p=>GIX[p.id].cat==="bed"&&!p.seize);
  VIEW.floor=bed?fOf(bed):0; S.pc={x:2.25,y:2.25,f:VIEW.floor};
  if(bed){ rebuildGrid(); const sp=[...spotsFor(bed)][0]; if(sp){ const [x,y]=sp.split(",").map(Number); S.pc.x=(x+.5)*TILE; S.pc.y=(y+.5)*TILE; } }
}
/* ---------- 계단 · 층 전환 ---------- */
function goFloor(f){
  const F=HOUSES[S.house].floors, to=F[f], tiles=(to.stair&&to.stair.up)||(to.void&&to.void.arrive);
  VIEW.floor=f; S.pc.f=f; if(tiles){ S.pc.x=(tiles[0][0]+.5)*TILE; S.pc.y=(tiles[0][1]+.5)*TILE; }
  VIEW.pcFace="front"; rebuildGrid(); unstick(); buildRoom(); renderFloorSw(); sfx.tick(); toast(`${to.name}`,900);
}
function useStair(){
  if(HOUSES[S.house].floors.length<2) return;
  walkTo(spotsFor("stair"),()=>goFloor((VIEW.floor||0)===0?1:0));
}
function renderFloorSw(){
  let el=$("#floorSw");
  if(!el){ el=document.createElement("div"); el.id="floorSw"; $("#roomWrap").appendChild(el);
    el.addEventListener("click",e=>{ const b=e.target.closest("[data-fl]"); if(!b||!S) return; const f=+b.dataset.fl; if(f===(VIEW.floor||0)) return;
      if(VIEW.mode==="decorate"){ VIEW.ghost=null; VIEW.sel=null; VIEW.floor=f; rebuildGrid(); buildRoom(); drawGrid(); renderGhost(); renderFloorSw(); decoBar(); }
      else useStair(); }); }
  const F=S&&HOUSES[S.house].floors; if(!F||F.length<2){ el.style.display="none"; return; }
  el.style.display=""; el.innerHTML=F.map((x,i)=>`<button data-fl="${i}" class="${i===(VIEW.floor||0)?"on":""}">${x.name}</button>`).join("");
}
function ghostDefault(){ // 빈 자리 하나 찾아 두기
  const p=VIEW.ghost.p, {NX,NY,W,D}=dims();
  if(GIX[p.id].wall){ for(const wall of ["b","l"]) for(let a=0.25;a<(wall==="b"?W:D);a+=0.25){ p.wall=wall;p.a=a; if(canPlace(p,p.uid)) return; } return; }
  for(let y=1;y<NY;y++) for(let x=0;x<NX;x++){ p.x=x;p.y=y; if(canPlace(p,p.uid)) return; }
  p.x=0;p.y=0;
}
function ghostAt(cx,cy){
  const g=VIEW.ghost; if(!g) return; const p=g.p, [sx,sy]=clientToSvg(cx,cy), G=GIX[p.id];
  if(G.wall){
    const d=giDims(p);
    if(sx>=0){ const x=sx/KPX/C30; p.wall="b"; p.a=Math.round((x-d.w/2)*4)/4; }
    else { const y=-sx/KPX/C30; p.wall="l"; p.a=Math.round((y-d.w/2)*4)/4; }
    const L=p.wall==="b"?dims().W:dims().D; p.a=clamp(p.a,0,L-d.w);
  } else {
    const [fx,fy]=S2F(sx,sy), d=giDims(p);
    p.x=clamp(Math.round(fx/TILE-d.tw/2),0,dims().NX-d.tw); p.y=clamp(Math.round(fy/TILE-d.td/2),0,dims().NY-d.td);
  }
  renderGhost();
}
function renderGhost(){
  const gG=$("#ghostG"); if(!gG) return;
  let s="";
  if(VIEW.sel&&!VIEW.ghost){ const p=S.placed.find(q=>q.uid===VIEW.sel); if(p) s+=outline(p,"#ffd23f"); }
  if(VIEW.ghost){ const p=VIEW.ghost.p, ok=canPlace(p,p.uid); s+=outline(p,ok?"#5fcf7d":"#f0645a")+`<g opacity=".82">${itemMarkup(p)}</g>`; VIEW.ghost.ok=ok; }
  gG.innerHTML=s;
  if(VIEW.ghost||VIEW.sel){ const n=VIEW.ghost?itemNode(VIEW.ghost.p):itemNode(S.placed.find(q=>q.uid===VIEW.sel)); VIEW.focus=P2S((n.x0+n.x1)/2,(n.y0+n.y1)/2,0); }
}
function outline(p,col){
  let pts;
  if(GIX[p.id].wall){ const d=giDims(p); pts=p.wall==="b"?[[p.a,0.01,d.z],[p.a+d.w,0.01,d.z],[p.a+d.w,0.01,d.z+d.h],[p.a,0.01,d.z+d.h]]:[[0.01,p.a,d.z],[0.01,p.a+d.w,d.z],[0.01,p.a+d.w,d.z+d.h],[0.01,p.a,d.z+d.h]]; }
  else { const f=footprint(p), x=f.x*TILE, y=f.y*TILE, w=f.w*TILE, h=f.h*TILE; pts=[[x,y,0.005],[x+w,y,0.005],[x+w,y+h,0.005],[x,y+h,0.005]]; }
  return `<polygon points="${pts.map(t=>P2S(...t).map(n=>n.toFixed(1)).join(",")).join(" ")}" fill="${col}" fill-opacity=".35" stroke="${col}" stroke-width="3" stroke-dasharray="8 5"/>`;
}
function decoClick(e){
  const it=e.target.closest("[data-uid]");
  if(VIEW.ghost){
    const before=JSON.stringify(VIEW.ghost.p); ghostAt(e.clientX,e.clientY);
    if((e.pointerType==="mouse"||before===JSON.stringify(VIEW.ghost.p))&&VIEW.ghost.ok) placeGhost();
    decoBar(); return;
  }
  if(it){ const p=S.placed.find(q=>q.uid==it.dataset.uid); if(p&&GIX[p.id].fixed){ toast("붙박이라 옮길 수 없어요"); return; }
    VIEW.sel=p?p.uid:null; sfx.tick(); } else VIEW.sel=null;
  renderGhost(); decoBar();
}
function placeGhost(){
  const g=VIEW.ghost, p=g.p;
  if(!canPlace(p,p.uid)) return toast("여기엔 놓을 수 없어요");
  if(g.isNew){
    const price=priceOf(p.id,p.line); if(S.money<price){ sfx.bad(); return toast(`돈이 부족해요 (${won(price)})`); }
    S.money-=price; S.today.spent+=price; S.placed.push({...p,f:VIEW.floor||0,uid:S.uidN++}); sfx.coin();
    VIEW.ghost={isNew:true,p:{...p}}; ghostDefault();
  } else {
    const o=S.placed.find(q=>q.uid===p.uid); Object.assign(o,p); VIEW.ghost=null; VIEW.sel=o.uid; sfx.pop();
  }
  rebuildGrid(); buildRoom(); renderGhost(); renderShop(); decoBar(); checkTemplates(); hud();
}
function decoBar(){
  const b=$("#decoBar"); if(VIEW.mode!=="decorate"){ b.classList.remove("on"); return; }
  let h="";
  if(VIEW.ghost){ const p=VIEW.ghost.p; h=`<span>${GIX[p.id].name}${VIEW.ghost.isNew?" · "+won(priceOf(p.id,p.line)):" 옮기는 중"}</span><button data-rot>⟳ 회전</button><button data-place class="pri" ${VIEW.ghost.ok?"":"disabled"}>✔ 놓기</button><button data-cancel>✕</button>`; }
  else if(VIEW.sel){ const p=S.placed.find(q=>q.uid===VIEW.sel); if(p){ const refund=Math.round(priceOf(p.id,p.line)*CFG.SELL_RATE/100)*100;
    h=`<span>${LINE[p.line].icon} ${GIX[p.id].name}</span><button data-move>↔ 옮기기</button><button data-rot>⟳ 회전</button><button data-sell>💰 팔기 +${refund.toLocaleString()}</button><button data-cancel>✕</button>`; } }
  else h=`<span>가구를 골라 방에 놓아 보세요. 놓인 가구를 누르면 옮기거나 팔 수 있어요.</span>`;
  b.innerHTML=h; b.classList.add("on");
}
function decoBarClick(e){
  if(e.target.closest("[data-cancel]")){ VIEW.ghost=null; VIEW.sel=null; renderGhost(); renderShop(); decoBar(); return; }
  if(e.target.closest("[data-place]")) return placeGhost();
  if(e.target.closest("[data-rot]")) return rotateSel();
  if(e.target.closest("[data-move]")){ const p=S.placed.find(q=>q.uid===VIEW.sel); VIEW.ghost={isNew:false,p:{...p}}; VIEW.sel=null; renderGhost(); decoBar(); return; }
  if(e.target.closest("[data-sell]")){ const i=S.placed.findIndex(q=>q.uid===VIEW.sel); if(i<0) return; const p=S.placed[i], refund=Math.round(priceOf(p.id,p.line)*CFG.SELL_RATE/100)*100;
    S.placed.splice(i,1); S.money+=refund; VIEW.sel=null; sfx.coin(); hud(); toast(`${GIX[p.id].name} 판매 +${refund.toLocaleString()}원`); rebuildGrid(); buildRoom(); renderGhost(); decoBar(); }
}
function rotateSel(){
  if(VIEW.ghost){ const p=VIEW.ghost.p; if(GIX[p.id].wall){ p.wall=p.wall==="b"?"l":"b"; const L=p.wall==="b"?dims().W:dims().D; p.a=clamp(p.a,0,L-giDims(p).w); } else { p.rot=(p.rot+1)%2; const d=giDims(p); p.x=clamp(p.x,0,dims().NX-d.tw); p.y=clamp(p.y,0,dims().NY-d.td); } renderGhost(); decoBar(); return; }
  if(VIEW.sel){ const o=S.placed.find(q=>q.uid===VIEW.sel); VIEW.ghost={isNew:false,p:{...o}}; VIEW.sel=null; rotateSel(); }
}

/* ---------- 탬플릿 (영구 기록) ---------- */
function checkTemplates(){
  TEMPLATES.forEach(t=>{
    if(S.templatesDone.some(d=>d.id===t.id)) return;
    if(!isDemo()&&t.need&&!S.templatesDone.some(d=>d.id===t.need)) return;
    if(t.two&&S.house==="one") return;
    if(!t.items.every(tplHave)) return;
    const st=S.tplStart[t.id]||{day:1,age:20};
    const hs=S.history.filter(h=>h.day>=st.day), tot={o:S.today.outside,a:dayTotal(S.today)};
    hs.forEach(h=>{tot.o+=h.outside;tot.a+=dayTotal(h);});
    const out=tot.a?Math.round(tot.o/tot.a*100):0;
    const rec={id:t.id,name:t.name,startAge:st.age,endAge:S.age,days:S.day-st.day+1,out};
    S.templatesDone.push(rec);
    TEMPLATES.filter(x=>x.need===t.id).forEach(x=>S.tplStart[x.id]={day:S.day,age:S.age});
    sfx.good();
    modal(`<div class="tplCard"><div class="conf">🎉</div><h3>"${t.name}" 완성!</h3>
      <div class="rows"><div><span>걸린 기간</span><b>${rec.days}일 (${rec.startAge}세 → ${rec.endAge}세)</b></div>
      <div><span>그동안 밖에 있던 시간</span><b>${out}%</b></div><div><span>집에 있던 시간</span><b>${100-out}%</b></div></div>
      <p class="sub">완성 기록은 영원히 남아요.</p></div>`,[["좋아요",null]]);
  });
}

/* ---------- 모달 ---------- */
function modal(html, buttons=[["확인",null]], cls=""){
  APP.blocking++; const m=$("#modal"); m.className="overlay on "+cls;
  $("#modalCard").innerHTML=html+`<div class="mbtns">${buttons.map((b,i)=>`<button data-mb="${i}" class="${i===buttons.length-1?"pri":""}">${b[0]}</button>`).join("")}</div>`;
  $("#modalCard").onclick=e=>{ const b=e.target.closest("[data-mb]"); if(!b) return; m.className="overlay"; APP.blocking=Math.max(0,APP.blocking-1); const f=buttons[+b.dataset.mb][1]; f&&f(); };
}

/* ---------- 휴대폰 (엄마 카톡) · 달력 · 우편 ---------- */
function phoneBuzz(){ tone(180,.12,"square",.03); setTimeout(()=>tone(180,.12,"square",.03),180); $("#btnPhone").classList.add("buzz"); setTimeout(()=>$("#btnPhone").classList.remove("buzz"),1500); }
function openPhone(on){
  const ph=$("#phone"); on=on??!ph.classList.contains("on"); if(APP.screen==="mg"||APP.screen==="title"||APP.screen==="end") on=false; ph.classList.toggle("on",on);
  if(!on) return; userInput();
  const byAge={}; S.msgs.forEach(m=>(byAge[m.age]=byAge[m.age]||[]).push(m));
  const body=Object.entries(byAge).map(([age,ms])=>`<div class="dsep">${age}살 · ${ms[0].day}일차</div>`+ms.map(m=>`<div class="msg"><i>👩</i><div><small>엄마</small><p>${m.text}</p></div><time>${fmtClock(m.clock)}</time></div>`).join("")).join("");
  $("#phBody").innerHTML=body||`<p class="empty">메시지가 없어요</p>`;
  const last=S.msgs[S.msgs.length-1]; $("#phLast").textContent=last?`마지막 메시지: ${last.age}살 (${S.day-last.day?S.day-last.day+"일 전":"오늘"})`:"";
  S.unread=0; $("#phBody").scrollTop=1e6; hud();
}
function panel(html){ const p=$("#panel"); p.innerHTML=html+`<button class="mx" data-pclose>✕</button>`; p.classList.add("on"); p.onclick=e=>{ if(e.target.closest("[data-pclose]")) p.classList.remove("on"); }; }
function openCalendar(){
  const d0=M().DAYS?1:Math.max(1,S.day-19), d1=M().DAYS||d0+19;
  const cells=[]; for(let d=d0;d<=d1;d++){ const h=S.history.find(x=>x.day===d), age=20+(d-1)*M().AGE_STEP;
    const r=h?h.outside/(dayTotal(h)||1):null;
    cells.push(`<div class="cd ${h?(r>=0.5?"o":"x"):d===S.day?"now":""}"><small>${age}살</small><b>${h?(r>=0.5?"O":"X"):d===S.day?"오늘":""}</b>${h?`<span>밖 ${Math.round(r*100)}%</span>`:""}</div>`); }
  panel(`<h4>📅 달력</h4><p class="sub">그날 밖에 있던 시간이 절반 이상이면 O</p><div class="cal">${cells.join("")}</div>`);
}
function openMail(){
  closeMenu();
  panel(`<h4>📮 우편</h4>${S.mail.map(m=>`<div class="letter ${m.red?"red":""}"><b>${m.title}</b><p>${m.text}</p></div>`).join("")}`);
  S.mail=[]; refreshStatic();
}

/* ---------- 외출 · 동네 지도 ---------- */
function goOut(){
  closeMenu(); stopAct(); sfx.tone(520,.12,"sine",.05,780);
  advance(CFG.COMMUTE,"out"); show("town"); renderTown(); toast("출근길 30분…");
  if(APP.dayEndPending) endDay();
}
function goHome(){
  advance(CFG.COMMUTE,"out");
  const dt=HOUSES[S.house].floors[0].door.tiles[0]; S.pc={x:(dt[0]+.5)*TILE,y:0.75,f:0}; VIEW.floor=0; VIEW.pcFace="front"; show("home"); rebuildGrid(); unstick(); buildRoom();
  if(APP.dayEndPending) endDay();
}
const tierOf = id => isDemo()?3:tierOfStat(S.stats[JOBS[id].stat]);
function renderTown(){
  const closed=S.clock>=CFG.CLOSE;
  $("#townJobs").innerHTML=Object.entries(JOBS).map(([id,j])=>{
    const lock=!isDemo()&&S.level<j.lv, ut=tierOf(id), t=Math.min(S.tierPick[id]||ut,ut), mul=CFG.TIER_MUL[t-1];
    const lo=Math.round(j.base*mul*0.5/1000)*1000, hi=Math.round(j.base*mul*1.5/1000)*1000;
    const tiers=MG[id]?.tiers||["T1","T2","T3"];
    return `<div class="job ${lock?"lock":""} ${closed?"closed":""}" data-job="${id}">
      <div class="bld">${pxSVGImg(buildingSVG(id,closed),0,62,2)}</div>
      <h4>${j.icon} ${j.name}</h4>${isDemo()?`<em class="dmOrig">${demoJobNote(id)}</em>`:""}
      ${lock?`<div class="lkBox"><i>🔒</i><b>Lv.${j.lv}부터</b><small>레벨이 오르면 열려요</small><span>기본 일당 ${won(j.base)} · ${j.hours}시간</span></div>`:`<p>${won(lo)} ~ ${won(hi)}</p><small>피로 +${Math.max(10,j.fat-2*S.stats.stamina)} · ${j.hours}시간 · ${STATS[j.stat].name} ${S.stats[j.stat]}</small>
      <div class="tchL">숙련도 <span title="능력치를 올리면 열려요. 숙련 = ${STATS[j.stat].name} ${CFG.TIER_AT[1]}, 베테랑 = ${CFG.TIER_AT[2]}">ⓘ</span></div>
      <div class="tch">${[1,2,3].map(k=>`<button data-tier="${id}:${k}" class="${k===t?"on":""}" ${k>ut?"disabled":""} title="${k>ut?`${STATS[j.stat].name} ${CFG.TIER_AT[k-1]} 필요`:tiers[k-1]}"><i>${RANK_STAR[k-1]}</i>${k>ut?"🔒":RANK[k-1]}</button>`).join("")}</div>
      <small class="tchN">${t===1?"기본 난이도 · 기본 일당":`일당 ×${mul} · 대신 더 어려워요`}</small>
      <button class="go" data-go="${id}" ${closed?"disabled":""}>${closed?"영업 종료":"출근하기"}</button>`}
    </div>`; }).join("");
  $("#townStats").innerHTML=`<div class="lvbox"><b>Lv.${S.level}</b><small>XP ${S.xp}${CFG.XP_LV[S.level]?" / "+CFG.XP_LV[S.level]:""}</small><span>능력치 포인트 <b>${S.pts}</b></span></div>`+
    Object.entries(STATS).map(([k,s])=>`<div class="st"><header><b>${s.name} ${S.stats[k]}</b><button data-up="${k}" ${S.pts<1||S.stats[k]>=CFG.STAT_MAX?"disabled":""}>+</button></header>
      <div class="pips">${[...Array(CFG.STAT_MAX)].map((_,i)=>`<i class="${i<S.stats[k]?"on":""} ${CFG.TIER_AT.includes(i+1)?"t":""}"></i>`).join("")}</div>
      <small>${JOBS[s.job].name} ${RANK[tierOfStat(S.stats[k])-1]}${s.eff?" · "+s.eff:""}</small></div>`).join("");
  $("#townNote").textContent = closed ? "22시가 지나 모든 일터가 문을 닫았어요. 집으로 돌아가세요." : "출근 마감 오후 10시 · 여기서도 시간이 흘러요";
}
function townTick(){ const c=S.clock>=CFG.CLOSE; if(c!==townTick._c){ townTick._c=c; renderTown(); } $("#townClock").textContent=fmtClock(S.clock); }
function townClick(e){
  const tr=e.target.closest("[data-tier]"); if(tr){ const [id,t]=tr.dataset.tier.split(":"); S.tierPick[id]=+t; renderTown(); return; }
  const up=e.target.closest("[data-up]"); if(up&&S.pts>0){ const k=up.dataset.up; if(S.stats[k]<CFG.STAT_MAX){ S.stats[k]++; S.pts--; sfx.good(); renderTown(); hud(); } return; }
  const go=e.target.closest("[data-go]"); if(go){ startMinigame(go.dataset.go,"out"); return; }
  if(e.target.closest("[data-home]")) goHome();
}
function buildingSVG(id,closed){
  const O="#4a2f24", lit=closed?"#c9c3d3":"#fff3c4", C={store:["#c8e6bc","#7cc98a","24시"],delivery:["#ffd9a0","#ff9f6b","배달"],parcel:["#e7c4e0","#b58be0","물류"],subway:["#b8d4ec","#6aa8e0","역"]}[id];
  const win=[...Array(id==="subway"?6:id==="parcel"?2:4)].map((_,i)=>`<rect x="${14+(i%3)*26}" y="${14+Math.floor(i/3)*22}" width="16" height="12" rx="3" fill="${lit}" stroke="${O}" stroke-width="1.6"/>`).join("");
  return `<svg viewBox="0 0 96 80"><rect x="0" y="68" width="96" height="12" fill="#d6cde6"/><rect x="6" y="6" width="84" height="62" rx="8" fill="${C[0]}" stroke="${O}" stroke-width="2.6"/>${win}
    <rect x="22" y="44" width="52" height="24" rx="4" fill="${closed?"#b9b2c4":"#e8f4fb"}" stroke="${O}" stroke-width="2.2"/><rect x="12" y="33" width="72" height="12" rx="5" fill="${C[1]}" stroke="${O}" stroke-width="2.2"/><text x="48" y="42.5" text-anchor="middle" font-size="9" fill="#fff" font-family="Do Hyeon">${C[2]}</text>${closed?`<text x="48" y="60" text-anchor="middle" font-size="9" fill="${O}" font-family="Do Hyeon">CLOSED</text>`:""}</svg>`;
}

/* ---------- 미니게임 무대 ---------- */
function startMinigame(id, where){ if(isDemo()) S.fatigue=Math.min(S.fatigue,40);
  const def=MG[id]; if(!def) return;
  if(APP.mgHandle){ try{ APP.mgHandle.cleanup(); }catch(e){} APP.mgHandle=null; }
  if(where==="out"&&S.clock>=CFG.CLOSE) return toast("영업이 끝났어요");
  const job=JOBS[id], chore=CHORES[id], tier=where==="out"?Math.min(S.tierPick[id]||tierOf(id),tierOf(id)):1;
  const hours = job?job.hours : id==="doll"?CFG.DOLL.hours : CFG.CHORE.hours;
  const expected = Math.max(8,(job?job.sec:id==="doll"?M().DOLL_SEC:chore.sec)*(id==="doll"?1:M().MG_MUL));
  APP.mg={id,where,kind:where==="out"?"job":"home",tier,hours,expected,elapsed:0,added:0,ended:false};
  closeMenu(); stopAct(); $("#phone").classList.remove("on"); $("#panel").classList.remove("on");
  show("mg"); $("#scrMg").className="scr on "+(where==="out"?"cold":"warm"); $("#scrMg").dataset.mg=id;
  $("#gTitle").innerHTML=def.name+(where==="out"?`<small>${RANK_STAR[tier-1]} ${RANK[tier-1]} · ${(def.tiers||[])[tier-1]||""}</small>`:"");
  $("#gPills").innerHTML=""; $("#gHelp").textContent=def.help(tier);
  const root=$("#gBody"); root.innerHTML="";
  let ended=false;
  const api={tier,sfx,rnd,pick,shuffle,shade,floatText,shakeEl,canvasPt,
    dollSec:M().DOLL_SEC,
    sec:n=>Math.max(8,Math.round(n*M().MG_MUL*(where==="out"&&S.fatigue>=CFG.TIRED?0.8:1))),
    pill(key,text,warn){ let el=$("#gPills").querySelector(`[data-k="${key}"]`); if(!el){el=document.createElement("span");el.className="pill";el.dataset.k=key;$("#gPills").appendChild(el);} el.textContent=text; el.classList.toggle("warn",!!warn); },
    end(res){ if(ended) return; ended=true; handle.cleanup(); APP.mgHandle=null; finishMinigame(def,res,false); }};
  const handle=def.start(root,api);
  APP.mgHandle=handle;
  APP.mgQuit=()=>{ if(ended) return; ended=true; const r=handle.snapshot(); handle.cleanup(); APP.mgHandle=null; finishMinigame(def,r,true); };
}
function finishMinigame(def,res,quit){
  const m=APP.mg; m.ended=true;
  const prog=Math.min(1,m.elapsed/m.expected), full=m.hours*60, rest=quit?Math.max(0,full*(m.kind==="job"?Math.max(0.5,prog):prog)-m.added):full-m.added;
  if(rest>0){ m.added+=rest; advance(rest, m.kind==="job"?"out":"home"); }
  const rows=(res.rows||[]).slice(); let head="", grade="", extra="", after;
  if(m.kind==="job"){
    const j=JOBS[def.id], sc=Math.max(0,res.score||0), g=CFG.GRADES.find(x=>sc>=x[0]), tm=CFG.TIER_MUL[m.tier-1];
    let pay=Math.round(j.base*tm*(quit?0.3*prog:g[2])/100)*100; const bonus=quit?0:Math.round((res.bonus||0)*tm)*100;
    let fat=Math.max(10,j.fat-2*S.stats.stamina), collapse=false;
    S.fatigue+=fat; if(S.fatigue>=100){ S.fatigue=100; collapse=true; pay=Math.round(pay/2/100)*100; S.collapseCount++; }
    const xp=quit||collapse?0:Math.round(j.xp*(0.6+0.5*Math.min(1,sc))*(1+0.25*(m.tier-1)));
    const ups=addXp(xp), earn=pay+(collapse?0:bonus);
    S.money+=earn; S.today.earned+=earn; S.totalEarned+=earn;
    rows.push([quit?`일당 (조퇴 · 일한 만큼 30%)`:`일당 (${RANK[m.tier-1]} ×${tm} · ${g[1]} ×${g[2]})${collapse?" · 쓰러짐 ½":""}`,"+"+won(pay)]);
    if(bonus&&!collapse) rows.push(["팁·성과급","+"+won(bonus)]);
    rows.push(["흐른 시간",`${(m.added/60).toFixed(1)}시간`],["피로",`+${fat}`],["XP",`+${xp}`]);
    head=collapse?"쓰러졌다…":quit?"조퇴했어요":"근무 끝"; grade=quit||collapse?"":g[1];
    if(ups) extra+=`<div class="lvup">레벨 업! Lv.${S.level} · 능력치 포인트 +${ups}</div>`;
    if(collapse){ extra+=`<p class="sub warnT">눈앞이 하얘졌다. 보수는 절반만 받고 집으로 실려 왔다.</p>`; after=()=>{ show("home"); buildRoom(); sleepEarly(true); }; }
    else after=()=>{ show("town"); renderTown(); if(APP.dayEndPending) endDay(); };
  } else {
    if(def.id==="doll"){
      const base=Math.min(CFG.DOLL.max,(res.eyes||0)*CFG.DOLL.eye), pay=Math.round(base*dollMul()/10)*10; S.money+=pay; S.today.earned+=pay; S.totalEarned+=pay;
      rows.push(["부업 수입",`+${won(pay)}`+(base>=CFG.DOLL.max?" (한 판 최대)":"")],["남은 재료",`${S.materials} / ${CFG.DOLL.sets}`]); head="부업 끝";
    } else {
      S.choresDone[def.id]=true;
      const save=Math.min(CFG.CHORE.max,Math.round((res.coins||0)*CFG.CHORE.wonPerCoin/10)*10); S.money+=save; S.today.earned+=save; S.totalEarned+=save;
      const b=S.fatigue; S.fatigue=Math.max(0,S.fatigue+CFG.CHORE.fatigue);
      rows.push(["아낀 생활비",`+${won(save)}`],["피로",`−${Math.round(b-S.fatigue)}`]); head=quit?`${def.name} 중단`:`${def.name} 끝`;
      extra+=`<p class="sub">${res.note||"집안일은 아무리 잘해도 보상이 늘지 않아요."}</p>`;
    }
    rows.push(["흐른 시간",`${(m.added/60).toFixed(1)}시간`]);
    after=()=>{ show("home"); buildRoom(); if(APP.dayEndPending) endDay(); };
  }
  APP.mg=null;
  modal(`<h3>${head}</h3>${grade?`<div class="grade">${grade}</div>`:""}${extra}<div class="rows">${rows.map(r=>`<div><span>${r[0]}</span><b>${r[1]}</b></div>`).join("")}</div>`,[["확인",after]],"res "+(m.kind==="job"?"cold":""));
  hud();
}

/* ---------- 잠들기 · 하루 정산 ---------- */
function sleepEarly(force){
  const go=()=>{
    stopAct(); let left=CFG.DAY_END-S.clock;
    // 남은 시간: 피로가 30을 넘는 동안은 휴식, 그 뒤는 안주
    const rate=CFG.REST.nap/M().REST_WIN*restMul()/GMIN_PER_SEC(); // 게임 1분당 회복
    const restMin=Math.min(left,Math.max(0,(S.fatigue-CFG.REST_LINE)/rate));
    S.today.rest+=restMin; S.today.idle+=left-restMin; S.fatigue=Math.max(0,S.fatigue-rate*left); S.clock=CFG.DAY_END;
    endDay();
  };
  if(force) return go();
  modal(`<h3>오늘은 그만 잘까?</h3><p class="sub">지금 자면 ${fmtClock(S.clock)}부터 새벽 1시까지 집에서 잔 걸로 쳐요.</p>`,[["조금 더 있기",null],["잠들기",go]]);
}
function endDay(){
  if(!S||S.gameOver||APP.screen==="end") return;
  APP.dayEndPending=false; if(VIEW.mode==="decorate") toggleDecorate(false);
  closeMenu(); stopAct(); $("#phone").classList.remove("on"); $("#panel").classList.remove("on");
  if(APP.screen!=="home"){ show("home"); buildRoom(); }
  const t=S.today, tot=dayTotal(t)||1, out=t.outside/tot, idle=t.idle/tot, cost=livingCost();
  S.money-=cost;
  const lvBefore=S.level; let rust=false; if(idle>=CFG.RUST.idle){ rust=true; S.xp=Math.max(0,S.xp-CFG.RUST.xp); S.level=lvOfXp(S.xp); }
  const lvDown=S.level<lvBefore;
  S.fatigue=Math.max(0,S.fatigue-CFG.NIGHT_RECOVER);
  S.history.push({day:S.day,age:S.age,outside:t.outside,rest:t.rest,idle:t.idle,decorate:t.decorate,earned:t.earned,spent:t.spent,cost,money:S.money});
  S.totalDecorate+=t.decorate;
  let debt="";
  if(S.money<0){
    if(S.debtStage===0){ S.debtStage=1; S.mail.push({red:1,title:"⚠️ 독촉장",text:`미납 금액 ${won(-S.money)}. 다음 정산까지 갚지 않으면 집 안 물건이 압류됩니다.`}); debt=`<div class="debt">잔고가 바닥났어요. 현관에 빨간 우편이 놓였어요.</div>`; }
    else {
      const cand=S.placed.filter(p=>!GIX[p.id].fixed&&!p.seize).sort((a,b)=>priceOf(b.id,b.line)-priceOf(a.id,a.line));
      if(cand.length){ const p=cand[0]; p.seize=true; S.debtStage=2; debt=`<div class="debt">${GIX[p.id].name}에 빨간 딱지가 붙었어요. 내일 아침 가져간대요.</div>`; }
      else { S.gameOver=true; }
    }
  } else S.debtStage=0;
  const lifeOut=Math.round(outRatio()*100);
  const html=`<div class="sum"><h3>${S.age}살의 하루가 끝났어요</h3><p class="sub">${S.day}일차 정산</p>
    <div class="ratio"><i style="width:${Math.round(out*100)}%"></i><span>밖 ${Math.round(out*100)}%</span><span>집 ${100-Math.round(out*100)}%</span></div>
    <div class="rows"><div><span>오늘 번 돈</span><b>+${won(t.earned)}</b></div><div><span>오늘 쓴 돈 (가구·꾸미기)</span><b>−${won(t.spent)}</b></div>
    <div><span>생활비 (${S.age<30?"20대":S.age<40?"30대":"40대 이후"}${S.house!=="one"?" + 관리비":""})</span><b>−${won(cost)}</b></div>
    <div class="sum"><span>잔고</span><b class="${S.money<0?"neg":""}">${won(S.money)}</b></div>
    <div><span>밤새 회복</span><b>피로 −${CFG.NIGHT_RECOVER}</b></div></div>
    ${rust?`<div class="rust">${lvDown?"감이 떨어졌다… <b>Lv."+S.level+"</b> (해금됐던 일이 다시 잠겼어요)":"몸이 좀 굳은 것 같다… (XP −"+CFG.RUST.xp+")"}</div>`:""}
    ${debt}</div>`;
  save();
  modal(html,[["잠들기 💤",nextDay]],"sumM");
}
function nextDay(){
  if(S.gameOver) return gameOver();
  if(M().DAYS&&S.day>=M().DAYS) return ending();
  const prevCost=livingCost(); S.day++; S.age+=M().AGE_STEP; S.clock=CFG.DAY_START;
  S.today={outside:0,rest:0,idle:0,decorate:0,earned:0,spent:0}; S.materials=CFG.DOLL.sets; S.choresDone={};
  if(livingCost()>prevCost) S.mail.push({title:"📄 관리비 인상 안내",text:`${S.age}살부터 하루 생활비가 ${won(livingCost())}(으)로 오릅니다.`});
  // 압류 집행
  S.placed.filter(p=>p.seize).forEach(p=>{ const v=Math.round(priceOf(p.id,p.line)*CFG.SEIZE_RATE/100)*100; S.money+=v; const f=GIX[p.id].wall?null:footprint(p);
    if(f) S.dust.push({x:f.x*TILE,y:f.y*TILE,w:f.w*TILE,h:f.h*TILE,f:fOf(p)}); S.placed=S.placed.filter(q=>q!==p); toastLater(`${GIX[p.id].name} 압류 · 빚 ${won(v)} 상환`); });
  // 정산 직후 엄마 카톡
  const y=S.history[S.history.length-1], r=y.outside/(dayTotal(y)||1);
  if(S.debtStage>0) pushMom(momPick("debt")); else if(S.age<30) pushMom(r<0.2?momPick("pressure"):momPick("early")); else pushMom(r>=0.5?momPick("good"):momPick("compare"));
  morningSpot(); VIEW.mode="home"; rebuildGrid(); unstick(); buildRoom(); show("home"); save(); hud();
  if(S.unread) phoneBuzz();
}
function toastLater(t){ setTimeout(()=>toast(t,2600),700); }

/* ---------- 압류 게임 오버 · 인생 결산 ---------- */
function gameOver(){
  S.placed=S.placed.filter(p=>GIX[p.id].fixed); buildRoom(); show("home");
  $("#fade").classList.add("on");
  setTimeout(()=>{ $("#fade").classList.remove("on"); ending(true); },2600);
}
function yearsStr(min){ const y=min/(CFG.DAY_END-CFG.DAY_START)*M().AGE_STEP, Y=Math.floor(y), Mo=Math.round((y-Y)*12); return `${Y?Y+"년 ":""}${Mo}개월`; }
function titleOf(t){
  const a=dayTotal(t)||1, idle=t.idle/a;
  if(S.collapseCount>=5) return ["과로", S.house!=="one" ? "집은 넓었지만, 거의 와보지 못했습니다." : "방은 처음 그대로였습니다. 거의 와보지 못했으니까요."];
  if(idle>=0.6) return ["방구석 터줏대감","당신의 집은 정말 아늑했습니다."];
  if(idle>=0.4) return ["5분만 더","언젠가는 나가려고 했습니다."];
  if(idle>=0.15) return ["평범한 어른","일하고, 쉬고, 가끔은 머물렀습니다."];
  return ["갓생러", S.house!=="one"||S.templatesDone.length>=2 ? "일도, 집도. 둘 다 해냈습니다." : "부지런히 살았습니다. 이제 집도 좀 챙겨 볼까요?"];
}
function ending(over){
  const t=lifeTotals(false), a=dayTotal(t)||1, pc=n=>Math.round(n/a*100);
  const [title,line]=titleOf(t), sc=lifeScores(t), top=sc.top;
  closeMenu(); $("#modal").className="overlay"; APP.blocking=0; APP.paused=false; APP.dayEndPending=false; $("#phone").classList.remove("on"); $("#panel").classList.remove("on");
  show("end"); clearSave();
  const snap=$("#room").innerHTML.replace(/ id="[^"]*"/g,"");
  $("#scrEnd").innerHTML=`<div class="endL"><div class="snap">${snap}</div><p class="cap">${over?"텅 빈 방":"최종 집"} · ${S.age}세</p></div>
    <div class="endR">${over?`<h2 class="over">더 이상 남은 것이 없습니다.</h2>`:`<p class="sub">${S.age}세 · 인생 결산</p><h2>${title}</h2><p class="line">"${line}"</p>`}
    <div class="bar3"><i class="o" style="width:${pc(t.outside)}%"></i><i class="r" style="width:${pc(t.rest)}%"></i><i class="i" style="width:${pc(t.idle)}%"></i></div>
    <div class="leg"><span class="o">밖 ${pc(t.outside)}%</span><span class="r">휴식 ${pc(t.rest)}%</span><span class="i">안주 ${pc(t.idle)}%</span></div>
    <div class="rows"><div><span>집을 꾸미는 데 쓴 시간</span><b>${yearsStr(t.decorate)}</b></div>
      <div><span>총 번 돈</span><b>${won(S.totalEarned)}</b></div><div><span>최종 잔고</span><b>${won(S.money)}</b></div>
      <div><span>최고 레벨</span><b>Lv.${S.maxLevel}</b></div><div><span>쓰러진 횟수</span><b>${S.collapseCount}번</b></div>
      </div>
    <div class="scr3"><div><span>집·밖 균형</span><b>${sc.balance}%</b><small>집 ${100-sc.out} · 밖 ${sc.out}</small></div><div><span>안주한 정도</span><b>${sc.idle}%</b><small>적을수록 좋아요 · ${sc.noIdle}점</small></div><div><span>집 꾸민 정도</span><b>${sc.deco}%</b><small>안락도 ${sc.comfort}</small></div>
      <div class="tot"><span>세 점수 평균 ${sc.total}점</span><b>상위 ${top}%</b></div></div>
    <div class="tpls">${S.templatesDone.length?S.templatesDone.map(d=>`<span>🏅 ${d.name} · ${d.days}일 (${d.startAge}→${d.endAge}세)</span>`).join(""):"<span>완성한 탬플릿 없음</span>"}</div>
    <button class="pri big" id="reborn">다시 태어나기</button></div>`;
  $("#reborn").onclick=()=>{ S=null; renderTitle(); show("title"); };
}

/* ---------- 타이틀 ---------- */
function renderTitle(){
  $("#phone").classList.remove("on"); $("#panel").classList.remove("on"); if(VIEW.menu&&typeof closeMenu==="function") closeMenu();
  const sv=loadSave();
  const tmp=newState("full"); const keep=S, kf=VIEW.floor; S=tmp; VIEW.mode="home"; VIEW.floor=0;
  const host=$("#titleRoom"); host.innerHTML=""; const r=$("#room"); const old=r.innerHTML;
  buildRoom(); VIEW.pcPose="lie"; VIEW.act={type:"nap",...seatOf(S.placed.find(p=>p.id==="MATTRESS"))}; reorder(true); drawPc(0);
  host.innerHTML=r.innerHTML.replace(/ id="[^"]*"/g,""); r.innerHTML=old; VIEW.act=null; VIEW.pcPose="stand"; S=keep; VIEW.floor=kf;
  $("#titleLogo").innerHTML=logoSVG(330); pxLogo($("#titleLogo svg"), 330);
  $("#btnCont").style.display=sv&&!sv.gameOver?"":"none";
  $("#homeNote").style.display=atHome()?"none":"";
  if(sv) $("#btnCont").querySelector("small").textContent=`${CFG.MODES[sv.mode].name} · ${sv.age}살 · ${sv.day}일차`;
}
function startGame(mode, cont, look){
  if(cont){ S=loadSave(); if(!S) return; } else { S=newState(mode); if(look) S.look=look; if(mode==="demo") demoInit(); else clearSave(); }
  try{ AC=AC||new AudioContext(); }catch(e){}
  VIEW.mode="home"; VIEW.act=null; VIEW.path=null; APP.dayEndPending=false; APP.blocking=0; APP.paused=false;
  S.pc.f=S.pc.f||0; VIEW.floor=S.pc.f;
  if(S.layoutV!==2){ const lost=relayout(); morningSpot(); if(lost.length) setTimeout(()=>toast(`집 구조가 바뀌어 자리가 없는 가구는 팔았어요: ${lost.join(", ")}`,3000),800); }
  rebuildGrid(); unstick(); show("home"); buildRoom(); renderFloorSw(); hud();
  $("#btnDemoMenu").style.display=isDemo()?"":"none";
  if(!cont && !S.tutorialDone){ S.tutorialDone=true; MOM.tutorial.forEach((m,i)=>setTimeout(()=>{ if(!S) return; S.msgs.push({text:m,day:1,age:20,clock:CFG.DAY_START+i}); S.unread++; phoneBuzz(); if(i===0) openPhone(true); else if($("#phone").classList.contains("on")) openPhone(true); hud(); },700+i*900)); }
}

/* ---------- 일시정지 (시간이 멈추는 유일한 곳) ---------- */
function setPause(on){
  if(!S||APP.screen==="title"||APP.screen==="end") return;
  APP.paused=on; $("#pause").classList.toggle("on",on);
  if(on) $("#pauseInfo").textContent=`${CFG.MODES[S.mode].name} · ${S.age}살 · ${fmtClock(S.clock)}`;
}
function pauseClick(e){
  const b=e.target.closest("[data-p]"); if(!b) return; const k=b.dataset.p;
  if(k==="resume") setPause(false);
  if(k==="title"){ save(); setPause(false); S=null; renderTitle(); show("title"); }
  if(k==="sound"){ APP.sound=!APP.sound; b.textContent=APP.sound?"🔊 소리 켜짐":"🔇 소리 꺼짐"; }
  if(k==="fs") goFullscreen();
  if(k==="end"){ setPause(false); if(!S.history.length) return toast("하루는 살아 봐야 결산할 수 있어요");
    modal(`<h3>여기서 인생을 마무리할까요?</h3><p class="sub">${S.age}살 · ${S.day}일차까지의 기록으로 인생 결산을 봐요. 오늘 하루는 기록에 들어가지 않고, 저장도 지워져요.</p>`,[["계속 살기",null],["인생 결산 보기",()=>ending()]]); }
  if(k.startsWith("F")) debugKey(k);
}
function debugKey(k){
  if(!CFG.DEBUG||!S) return;
  if(k==="F1"){ setPause(false); if(APP.screen==="mg") return toast("미니게임 중에는 못 써요"); S.clock=CFG.DAY_END; APP.dayEndPending=true; if(APP.screen==="town") endDay(); }
  if(k==="F2"){ S.money+=50000; toast("디버그: 돈 +50,000원"); }
  if(k==="F3"){ S.fatigue=0; toast("디버그: 피로 0"); }
  if(k==="F4"){ const u=addXp(50); toast(`디버그: XP +50${u?" · 레벨 업!":""}`); if(APP.screen==="town") renderTown(); }
  if(k==="F5"){ APP.debugComfort=!APP.debugComfort; }
  hud(); if(VIEW.mode==="decorate") renderShop();
}
function goFullscreen(){
  const el=document.documentElement;
  if(!el.requestFullscreen&&!el.webkitRequestFullscreen){ return toast("아이폰은 공유 버튼 → '홈 화면에 추가'로 열면 전체 화면이 돼요",3600); }
  (el.requestFullscreen?el.requestFullscreen():el.webkitRequestFullscreen?el.webkitRequestFullscreen():Promise.reject()).then(()=>{ try{ screen.orientation.lock("landscape").catch(()=>{}); }catch(e){} }).catch(()=>{});
}

/* ---------- 키보드 ---------- */
const KEYMAP={ArrowUp:"up",KeyW:"up",ArrowDown:"down",KeyS:"down",ArrowLeft:"left",KeyA:"left",ArrowRight:"right",KeyD:"right"};
addEventListener("keydown",e=>{
  if(/^F[1-5]$/.test(e.key)&&CFG.DEBUG&&S){ e.preventDefault(); debugKey(e.key); return; }
  if(APP.screen==="open"&&(e.key===" "||e.key==="Enter")){ e.preventDefault(); openTap(); return; }
  if(!S) return;
  if(e.key==="Escape"){ if(VIEW.mode==="decorate"&&(VIEW.ghost||VIEW.sel)){ VIEW.ghost=null;VIEW.sel=null;renderGhost();renderShop();decoBar(); return; } if(VIEW.menu){ closeMenu(); return; } if($("#phone").classList.contains("on")){ openPhone(false); return; } if(APP.screen!=="mg") setPause(!APP.paused); return; }
  if(APP.paused||APP.blocking||APP.screen!=="home") return;
  if(VIEW.mode==="decorate"){ if(e.code==="KeyR") rotateSel(); if(e.code==="KeyB") toggleDecorate(false); return; }
  const k=KEYMAP[e.code]; if(k){ e.preventDefault(); VIEW.keys.add(k); userInput(); if(VIEW.menu&&!APP.will.hold) closeMenu(); return; }
  if(e.code==="KeyE"){ e.preventDefault(); if(e.repeat) return; userInput();
    const tk=Math.floor(S.pc.x/TILE)+","+Math.floor(S.pc.y/TILE);
    if(spotsFor("door").has(tk)){ if(!VIEW.menu) openDoorMenu(); APP.will.hold=true; return; }
    interactNearest(); return; }
  if(e.code==="KeyB"){ toggleDecorate(true); return; }
  if(e.code==="KeyP"){ openPhone(); return; }
});
addEventListener("keyup",e=>{ const k=KEYMAP[e.code]; if(k) VIEW.keys.delete(k); if(e.code==="KeyE") APP.will.hold=false; });
addEventListener("blur",()=>{ VIEW.keys.clear(); APP.will.hold=false; });

/* ---------- 시작 ---------- */
function boot(){
  fit();
  if(matchMedia("(pointer:coarse)").matches) addEventListener("pointerup",function fsOnce(){ removeEventListener("pointerup",fsOnce); const el=document.documentElement; try{ const p=el.requestFullscreen?el.requestFullscreen():el.webkitRequestFullscreen&&el.webkitRequestFullscreen(); p&&p.then&&p.then(()=>{ try{ screen.orientation.lock("landscape").catch(()=>{}); }catch(e){} }).catch(()=>{}); }catch(e){} },{once:false});
  $("#room").addEventListener("pointerdown",roomPointerDown);
  $("#room").addEventListener("pointermove",roomPointerMove);
  $("#room").addEventListener("pointerup",roomPointerUp); $("#room").addEventListener("pointercancel",()=>{ dragD=null; });
  $("#room").addEventListener("click",roomClick);
  $("#shop").addEventListener("click",shopClick);
  $("#decoBar").addEventListener("click",decoBarClick);
  $("#scrTown").addEventListener("click",townClick);
  $("#pause").addEventListener("click",pauseClick);
  $("#btnPause").onclick=()=>setPause(true);
  $("#btnPhone").onclick=()=>openPhone();
  $("#phClose").onclick=()=>openPhone(false);
  $("#btnDeco").onclick=()=>toggleDecorate();
  $("#btnDemoMenu").onclick=()=>openDemo();
  $("#gQuit").onclick=()=>APP.mgQuit&&APP.mgQuit();
  $("#btnFull").onclick=()=>openMake("full");
  $("#btnDemo").onclick=()=>openMake("demo");
  $("#scrOpen").addEventListener("click",openTap);
  $("#scrMake").addEventListener("click",makeClick);
  $("#btnCont").onclick=()=>{ const sv=loadSave(); if(sv) startGame(sv.mode,true); };
  $("#btnFs").onclick=goFullscreen;
  $("#rotFs").onclick=goFullscreen;
  renderTitle(); startOpening();
  requestAnimationFrame(frame);
}
