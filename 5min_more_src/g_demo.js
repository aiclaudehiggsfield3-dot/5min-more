/* =========================================================
   g_demo.js — 발표용 시연 모드
   - 모든 것 잠금 해제(알바 전 단계 · 집안일 · 부업 · 가구 · 탬플릿 · 이사)
   - 🎬 시연 메뉴: 각 게임 바로 시작 + 원래 해금 조건 표시, 집 바로 바꾸기, 꾸민 집 예시 불러오기
   - 저장은 정식 모드와 따로(SAVE_KEY+".demo") → 정식 모드 진행은 그대로
   ========================================================= */
const isDemo = () => !!S && S.mode==="demo";
const DEMO_MONEY = 10000000;
function demoInit(){
  S.money=DEMO_MONEY; S.demoHold=true; S.tutorialDone=true;
  S.msgs.push({text:"시연 모드야~ 오른쪽 아래 🎬 시연 메뉴에서 뭐든 바로 해 볼 수 있어",day:1,age:20,clock:CFG.DAY_START}); S.unread=1;
}
// 원래 해금 조건 (CFG · JOBS · STATS에서 그대로 읽는다)
function jobCond(id){ const j=JOBS[id], st=STATS[j.stat].name; return [`Lv.${j.lv}부터`, `${st} 0`, `${st} ${CFG.TIER_AT[1]}`, `${st} ${CFG.TIER_AT[2]}`]; }
const DEMO_HOME = [
  ["dish","🍽️","싱크대(붙박이) · 처음부터 · 하루 한 번"],
  ["laundry","👕","세탁기(붙박이) · 처음부터 · 하루 한 번"],
  ["plants","🪴",`화분 가구 필요(${won(GIX.PLANT.price)}) · 하루 한 번`],
  ["cooking","🍳","싱크대·냉장고 · 처음부터 · 하루 한 번"],
  ["doll","🧸",`책상 · 재료 하루 ${CFG.DOLL.sets}세트 · 한 판 최대 ${won(CFG.DOLL.max)}`],
];
function houseCond(h){ const X=CFG.EXPAND[h]; return X?`Lv.${X.lv} · ${won(X.price)} · 관리비 하루 ${won(X.fee)}`:"처음 집 · 관리비 없음"; }

const DEMO_TINT={store:"#cfe6d0",delivery:"#ffd9b0",parcel:"#e7cdea",subway:"#c9dcf2"};
const DEMO_HICON={one:"🏠",two:"🏘️",house:"🏡"};
const wonShort=n=>n>=10000?`${n/10000}만 원`:won(n);
function demoLines(h){ return [...new Set(DEMO_EX[h].items.map(i=>i[1]).filter(c=>c!=="BSC"&&LINE[c]))]; }
function openDemo(){
  if(!isDemo()) return;
  closeMenu(); $("#phone").classList.remove("on");
  const jobs=Object.entries(JOBS).map(([id,j])=>{ const st=STATS[j.stat].name, tn=MG[id]?.tiers||["","",""];
    return `<div class="dmJob"><i class="dmIc" style="background:${DEMO_TINT[id]}">${j.icon}</i>
      <div class="dmTx"><b>${j.name}</b><span><em class="ck d">Lv.${j.lv} 해금</em><em class="ck">${st}로 승진</em></span></div>
      ${[1,2,3].map(t=>`<button class="dmT t${t}" data-dgo="${id}:${t}" title="${tn[t-1]}"><i>${RANK_STAR[t-1]}</i><b>${RANK[t-1]}</b><small>${t===1?"처음부터":`${st} ${CFG.TIER_AT[t-1]}`}</small></button>`).join("")}</div>`; }).join("");
  const home=DEMO_HOME.map(([id,ic,cd])=>`<div class="dmHome"><i class="dmIc s">${ic}</i><div class="dmTx"><b>${CHORES[id]?.name||"인형 눈 붙이기"}</b><span>${cd}</span></div><button class="dmGo" data-dhome="${id}">해보기 ▸</button></div>`).join("");
  const houses=HOUSE_ORDER.map((h,i)=>{ const X=CFG.EXPAND[h];
    return `${i?`<i class="dmArr">▸</i>`:""}<button class="dmHouse ${S.house===h?"on":""}" data-dhouse="${h}">${S.house===h?`<em class="now">지금 집</em>`:""}<i>${DEMO_HICON[h]}</i><b>${HOUSES[h].name}</b>
      <small>${X?`Lv.${X.lv} · ${wonShort(X.price)}`:"처음 집"}</small><small>${X?`관리비 하루 ${wonShort(X.fee)}`:"관리비 없음"}</small></button>`; }).join("");
  const ex=HOUSE_ORDER.map(h=>{ const ls=demoLines(h);
    return `<button class="dmEx" data-dex="${h}"><b>✨ ${HOUSES[h].name}${h==="house"?" <small>1·2층</small>":""}</b>
      <span class="sw">${ls.flatMap(c=>LINE[c].colors.map(x=>`<i style="background:${x[1]}"></i>`)).join("")}</span>
      <small>${ls.map(c=>LINE[c].name.split(" ")[0]).join(" · ")} 라인</small></button>`; }).join("");
  const tpl=TEMPLATES.map(t=>`<em>${t.name}${t.two?" <small>투룸↑</small>":""}</em>`).join(`<i>→</i>`);
  panel(`<header class="dmHd"><h4>🎬 시연 메뉴</h4><span class="ck g">🔓 모든 단계 열림</span><span class="ck g">💰 ${won(DEMO_MONEY)}</span><span class="ck g">💾 정식 저장과 따로</span>
      <button class="dmHold ${S.demoHold?"":"run"}" data-dx="hold">${S.demoHold?"⏸ 시계 멈춤":"▶ 시계 흐름"}</button></header>
    <div class="dmGrid">
      <section class="dmSec out"><h5>🏙️ 밖 알바 <small>레벨로 해금 · 능력치 ${CFG.TIER_AT[1]} 숙련 · ${CFG.TIER_AT[2]} 베테랑</small></h5>${jobs}</section>
      <section class="dmSec in"><h5>🏠 집안일 · 부업 <small>생활비를 아껴요</small></h5>${home}</section>
      <section class="dmSec hs"><h5>🏗️ 집 바로 바꾸기 <small>원래 조건 → 시연은 바로</small></h5><div class="dmRowB">${houses}</div></section>
      <section class="dmSec ex"><h5>🛋️ 꾸민 집 예시 <small>눌러서 불러오기</small></h5><div class="dmRowB">${ex}</div></section>
    </div>
    <footer class="dmFt"><div class="dmTpl"><b>📋 탬플릿</b>${tpl}<small>원래는 앞 단계 완성 후 열림</small></div>
      <div class="dmTools"><button data-dx="deco">🛋️ 꾸미기</button><button data-dx="town">🏙️ 동네</button><button data-dx="sleep">💤 하루 정산</button></div></footer>`);
  const p=$("#panel"); p.classList.add("demoP");
  p.onclick=e=>{ if(e.target.closest("[data-pclose]")) return closeDemo();
    const b=e.target.closest("button"); if(!b) return; demoClick(b); };
}
function closeDemo(){ $("#panel").classList.remove("on","demoP"); }
function demoClick(b){
  const d=b.dataset;
  if(d.dgo){ const [id,t]=d.dgo.split(":"); closeDemo(); if(S.clock>=CFG.CLOSE-60) S.clock=CFG.DAY_START+60; APP.demoBack=true; S.tierPick[id]=+t; S.fatigue=Math.min(S.fatigue,40); return startMinigame(id,"out",+t); }
  if(d.dhome){ closeDemo(); APP.demoBack=true; S.choresDone={}; S.fatigue=Math.min(S.fatigue,40); return startMinigame(d.dhome,"home"); }
  if(d.dhouse){ demoSetHouse(d.dhouse); return openDemo(); }
  if(d.dex){ demoExample(d.dex); closeDemo(); return; }
  if(d.dx==="deco"){ closeDemo(); if(APP.screen!=="home") goHome(); return toggleDecorate(true); }
  if(d.dx==="town"){ closeDemo(); if(VIEW.mode==="decorate") toggleDecorate(false); if(APP.screen==="home") goOut(); return; }
  if(d.dx==="hold"){ S.demoHold=!S.demoHold; toast(S.demoHold?"시계를 멈췄어요":"시계가 다시 흘러요"); return openDemo(); }
  if(d.dx==="sleep"){ closeDemo(); if(APP.screen!=="home") goHome(); return sleepEarly(true); }
}
function demoRefresh(){
  VIEW.ghost=null; VIEW.sel=null;
  rebuildGrid(); unstick(); buildRoom(); renderFloorSw(); if(VIEW.mode==="decorate"){ drawGrid(); renderGhost(); renderShop(); decoBar(); } hud();
}
function demoSetHouse(h){
  if(APP.screen!=="home"){ show("home"); }
  if(S.house===h) return toast(`이미 ${HOUSES[h].name}이에요`);
  S.house=h; const lost=relayout(true); VIEW.floor=0; morningSpot(); VIEW.floor=S.pc.f||0;
  demoRefresh(); sfx.good();
  toast(`${HOUSES[h].name}(으)로 바로 이사! (원래: ${houseCond(h)})`,2600);
  if(lost.length) toastLater(`자리가 없어 뺀 가구: ${lost.join(", ")}`);
}
/* ---- 꾸민 집 예시: [id, 라인, 색, x, y, 회전, 층] · 벽 소품은 [id, 라인, 색, "b"|"l", 위치, 0, 층]
   좌표는 대략. relayout()이 가장 가까운 놓을 수 있는 자리로 맞춘다 ---- */
const DEMO_EX = {
  one:{note:"파스텔 · 갓생 원룸 탬플릿", wp:"WP_STRIPE", fl:"FL_OAK", items:[
    ["BED_S","PST",0,0,3,0],["NIGHT","PST",0,0,7,0],["LAMP_T","PST",0,0,7,0],["RUG","PST",0,3,4,0],["BEANBAG","BSC",1,5,6,0],
    ["DESK","BSC",0,5,0,0],["PLANT","PST",0,7,0,0],["SHELF","PST",0,3,9,0],["FLOOR_L","PST",0,8,8,0],
    ["CURTAIN","PST",0,"b",0.1],["FRAME_L","PST",0,"b",1.7],["CLOCK","PST",0,"b",2.7],["WPLANT","BSC",0,"l",3.2],
    ["SHOE","PST",0,10,3,0],["TOILET","BSC",0,9,8,0],["BASIN","PST",0,9,6,0],["BMIRROR","PST",0,"l",4.0]]},
  two:{note:"북유럽 · 성공한 사람의 집 탬플릿", wp:"WP_SAGE", fl:"FL_OAK", items:[
    ["BED_K","NRD",0,0,0,0],["NIGHT","NRD",0,4,0,0],["LAMP_T","NRD",0,4,0,0],["WARD","NRD",0,0,4,0],
    ["DESK","BSC",0,0,6,0],["SHELF","NRD",0,3,6,0],["GAMEC","BSC",0,0,10,0],["BEANBAG","BSC",2,3,9,0],
    ["TVSET","NRD",0,9,0,0],["RUG","NRD",0,9,2,0],["COFFEE","NRD",0,10,3,0],["SOFA3","NRD",0,9,5,0],["ARM","NRD",0,14,3,0],["FLOOR_L","NRD",0,13,6,0],["PLANT","NRD",0,7,0,0],["PLANT","NRD",0,16,6,0],
    ["SHOE","NRD",0,18,3,0],["BENCH","NRD",0,18,5,0],
    ["TUB","NRD",0,7,10,0],["BASIN","NRD",0,7,8,0],["TOILET","BSC",0,9,8,0],["TOWEL","NRD",0,10,9,0],
    ["FRIDGE","NRD",0,18,8,0],["DTABLE2","NRD",0,13,10,0],["DCHAIR","NRD",0,12,10,0],
    ["CURTAIN","NRD",0,"b",4.6],["GALLERY","NRD",0,"b",6.7],["FRAME_L","NRD",0,"b",1.0],["CLOCK","NRD",0,"b",8.0],["WPLANT","BSC",0,"l",1.5]]},
  house:{note:"재팬디·모던 · 1층 거실 + 2층 안방·서재·드레스룸", wp:"WP_WOOD", fl:"FL_HERRING", items:[
    // 1층
    ["SOFA3","JPD",0,8,6,0,0],["TVSET","JPD",0,8,0,0,0],["RUG","JPD",0,8,3,0,0],["COFFEE","JPD",0,9,4,0,0],["ARM","JPD",0,13,4,0,0],["FLOOR_L","JPD",0,12,6,0,0],
    ["PLANT","JPD",0,5,0,0,0],["PLANT","JPD",0,16,7,0,0],["GAMEC","BSC",0,13,0,0,0],
    ["SHOE","JPD",0,3,0,0,0],["BENCH","JPD",0,0,3,0,0],
    ["TUB","JPD",0,0,7,0,0],["TOILET","BSC",0,0,4,0,0],["BASIN","JPD",0,2,4,0,0],
    ["BED_S","JPD",0,0,10,0,0],["NIGHT","JPD",0,2,10,0,0],["LAMP_T","JPD",0,2,10,0,0],
    ["FRIDGE","MOD",0,17,12,0,0],["DTABLE2","JPD",0,13,11,0,0],["DCHAIR","JPD",0,12,11,0,0],["DCHAIR","JPD",0,15,11,0,0],
    ["CURTAIN","JPD",0,"b",3.6,0,0],["GALLERY","JPD",0,"b",6.6,0,0],["CLOCK","JPD",0,"b",8.2,0,0],
    // 2층
    ["BED_K","MOD",0,2,0,0,1],["NIGHT","MOD",0,0,0,0,1],["LAMP_T","MOD",0,0,0,0,1],["NIGHT","MOD",0,6,0,0,1],["RUG","MOD",0,2,4,0,1],
    ["VANITY","MOD",0,10,0,0,1],["DSTOOL","MOD",0,10,1,0,1],["CHEST","MOD",0,12,0,0,1],
    ["BOOKW","MOD",0,0,7,0,1],["DESK","BSC",0,4,8,0,1],["OCHAIR","MOD",0,4,9,0,1],["CAB","MOD",0,6,7,0,1],["PLANT","MOD",0,0,12,0,1],
    ["HANGER","MOD",0,8,7,0,1],["DISLAND","MOD",0,9,10,0,1],["MIRROR","MOD",0,13,7,0,1],["DSTOOL","MOD",0,13,12,0,1],["PLANT","MOD",0,15,12,0,1],
    ["CURTAIN","MOD",0,"b",2.1,0,1],["FRAME_L","MOD",0,"b",5.0,0,1],["FRAME_S","MOD",0,"l",4.4,0,1],["SCONCE","MOD",0,"b",0.6,0,1]]},
};
function demoExample(h){
  if(APP.screen!=="home") show("home");
  if(VIEW.mode==="decorate") toggleDecorate(false);
  const E=DEMO_EX[h]; S.house=h;
  const fixed=S.placed.filter(p=>GIX[p.id].fixed);
  S.placed=fixed.concat(E.items.map(([id,line,ci,a,b,rot,f])=>{
    const g=GIX[id], ln=g.noSpecial?"BSC":line, base={uid:S.uidN++,id,line:ln,ci:Math.min(ci,LINE[ln].colors.length-1),rot:rot||0,f:f||0};
    return g.wall?{...base,wall:a,a:b}:{...base,x:a,y:b}; }));
  [["wp",S.ownWp],["fl",S.ownFl]].forEach(([k,own])=>{ if(!own.includes(E[k])) own.push(E[k]); S[k]=E[k]; });
  const lost=relayout(false); VIEW.floor=0; morningSpot(); VIEW.floor=S.pc.f||0;
  demoRefresh(); sfx.good();
  toast(`${HOUSES[h].name} 꾸미기 예시를 불러왔어요${h==="house"?" · 왼쪽 위 1층/2층 버튼으로 층 전환":""}`,2800);
  if(lost.length) console.warn("demo example lost",lost);
}
