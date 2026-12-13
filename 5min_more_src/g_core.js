/* 손가락·마우스 붙잡기: 이미 뗀 손가락이면 브라우저가 오류를 던진다(일부 휴대폰·Safari) → 조용히 무시 */
(function(){ const E=Element.prototype;
  for(const k of ["setPointerCapture","releasePointerCapture"]){ const f=E[k]; if(f) E[k]=function(id){ try{ return f.call(this,id); }catch(e){} }; } })();
/* =========================================================
   g_core.js — 설정(config) · 상태(state) · 시간 · 경제 · 메시지
   수치는 모두 CFG 한 곳에서 조정 (기획서 v2 기준)
   ========================================================= */
const CFG = {
  DEBUG: true,
  // DAYS: 0 = 일수 제한 없음 (원할 때 일시정지 → "인생 결산 보기"로 끝낸다)
  MODES: {
    full: {name:"정식 모드", DAY_SEC:300, DAYS:0, AGE_STEP:2, MG_MUL:1,    REST_WIN:30, DOLL_SEC:30},
    demo: {name:"시연 모드", DAY_SEC:60,  DAYS:0, AGE_STEP:4, MG_MUL:0.55, REST_WIN:15, DOLL_SEC:15},
  },
  DAY_START: 7*60, DAY_END: 25*60, CLOSE: 22*60, COMMUTE: 30, MOM_AFTERNOON: 13*60,
  START_MONEY: 30000,
  LIVING: [[40,25000],[30,18000],[20,12000]],   // [나이 이상, 하루 생활비]
  EXPAND: { // 집 넓히기: 원룸 → 투룸 → 2층집 (관리비는 하루 생활비에 더해짐)
    two:{price:200000, lv:5, fee:8000, note:"방 2개 · 욕실 · 주방"},
    house:{price:800000, lv:8, fee:15000, note:"2층 · 안방 · 서재 · 드레스룸"} },
  REST_LINE: 30, TIRED: 70, NIGHT_RECOVER: 60,
  REST: {nap:30, sit:8, tv:15, game:10},       // REST_WIN 실제 초당 피로 회복량
  JOB_TIME_SCALE: 0.6,
  COMFORT: {restDiv:200, restMax:1.5, dollDiv:300, dollMax:1.3, willDiv:40, willMax:6, autoLie:60, autoLieSec:10},
  // 집안일 4개(각 최대 1,500) + 부업 6판(각 최대 1,000) = 12,000원 = 20대 하루 생활비
  DOLL: {sets:6, per:5, eye:100, max:1000, hours:1},   // 한 판 = 인형 5개(시간 제한 없음) · 정상 눈 1개 100원 → 5개 다 완성하면 1,000원
  CHORE: {wonPerCoin:75, max:1500, fatigue:-10, hours:1.5},
  XP_LV: [0,8,30,65,115,180,260,360,480],
  RUST: {idle:0.5, xp:15},
  TIER_AT: [0,1,3], STAT_MAX: 6,
  TIER_MUL: [1,1.4,1.9],
  GRADES: [[0.95,"S",1.5],[0.8,"A",1.2],[0.6,"B",1],[0.4,"C",0.7],[-1,"D",0.5]],
  DECO_TIME: 0.3,   // 꾸미기 중에는 시간이 30% 속도로
  SELL_RATE: 0.5, SEIZE_RATE: 0.5,
};
// 밖 일자리: 미니게임 프로토타입의 4종 (레벨로 해금, 능력치로 직급 T1~T3)
const JOBS = {
  store:    {name:"편의점 알바", icon:"🏪", lv:1, base:18000, fat:25, xp:14, hours:4, stat:"hand",    sec:60},
  delivery: {name:"배달",       icon:"🛵", lv:2, base:24000, fat:30, xp:16, hours:4, stat:"road",    sec:75},
  parcel:   {name:"택배 분류",   icon:"📦", lv:3, base:34000, fat:35, xp:20, hours:5, stat:"focus",   sec:60},
  subway:   {name:"회사 출근",   icon:"🚇", lv:4, base:60000, fat:40, xp:28, hours:9, stat:"stamina", sec:45},
};
const STATS = {
  hand:{name:"손재주",job:"store"}, road:{name:"길눈",job:"delivery"},
  focus:{name:"집중",job:"parcel"}, stamina:{name:"체력",job:"subway",eff:"포인트당 피로 −2"},
};
// 집안일 (미니게임 프로토타입의 집 게임 4종) — 하루 한 번씩
const CHORES = {
  dish:{name:"설거지",sec:30}, laundry:{name:"빨래 개기",sec:35}, plants:{name:"화분 물주기",sec:40}, cooking:{name:"요리",sec:45},
};
const ACT_LABEL = {
  nap:"낮잠 자기", sleep:"오늘은 그만 자기", sit:"앉아서 쉬기", tv:"TV 보기", game:"게임하기", doll:"인형 눈 붙이기 (부업)",
  dish:"설거지", cooking:"요리", bath:"반신욕 하기", laundry:"빨래 개기", plants:"화분 물주기", calendar:"달력 보기",
};

let S = null;           // 전역 게임 상태
const M = () => CFG.MODES[S.mode];
const GMIN_PER_SEC = () => (CFG.DAY_END - CFG.DAY_START) / M().DAY_SEC;

function newState(mode){
  return {
    v:1, mode, look:{...DEFAULT_LOOK}, day:1, age:20, clock:CFG.DAY_START, money:CFG.START_MONEY, fatigue:0,
    xp:0, level:1, pts:0, maxLevel:1, stats:{hand:0,road:0,focus:0,stamina:0}, tierPick:{},
    house:"one", wp:"AUTO", fl:"AUTO", ownWp:["AUTO"], ownFl:["AUTO"],
    placed:[
      {uid:1,id:"SINK",line:"BSC",ci:0,x:0,y:0,rot:0},
      {uid:2,id:"WASHER",line:"BSC",ci:0,x:11,y:8,rot:0},
      {uid:3,id:"CAL",line:"BSC",ci:0,wall:"b",a:3.5,rot:0},
      {uid:4,id:"MATTRESS",line:"BSC",ci:0,x:0,y:3,rot:0},
      {uid:5,id:"DESK",line:"BSC",ci:0,x:5,y:0,rot:0},
    ], uidN:6,
    pc:{x:2.25,y:2.25,f:0}, layoutV:2,
    materials:CFG.DOLL.sets, choresDone:{},
    today:{outside:0,rest:0,idle:0,decorate:0,earned:0,spent:0},
    history:[], templatesDone:[], tplStart:{godsaeng:{day:1,age:20}},
    debtStage:0, collapseCount:0, totalEarned:0, totalDecorate:0,
    msgs:[], unread:0, tutorialDone:false, momAfternoonDay:0, lastMomDay:1,
    mail:[], dust:[], gameOver:false,
  };
}

/* ---- 저장 (try/catch) ---- */
const SAVE_KEY = "fiveMinMore.save.v1";
function save(){ try{ localStorage.setItem(S&&S.mode==="demo"?SAVE_KEY+".demo":SAVE_KEY, JSON.stringify(S)); }catch(e){} }
function loadSave(){ try{ const t=localStorage.getItem(SAVE_KEY); return t?JSON.parse(t):null; }catch(e){ return null; } }
function clearSave(){ try{ localStorage.removeItem(SAVE_KEY); }catch(e){} }

/* ---- 유틸 ---- */
const won = n => (n<0?"−":"") + Math.abs(Math.round(n)).toLocaleString("ko-KR") + "원";
const sign = n => (n>=0?"+":"−") + Math.abs(Math.round(n)).toLocaleString("ko-KR");
const clamp = (v,a,b)=>Math.max(a,Math.min(b,v));
// 시계는 시간 단위로만 (분은 너무 빨리 넘어가서 숨김)
const fmtClock = m => { const h=Math.floor(m/60), d=h%24, ap = h>=24||d<5 ? "새벽" : d<12 ? "오전" : "오후", h12 = d%12===0 ? 12 : d%12; return `${ap} ${h12}시`; };
const SEASONS = [["봄","🌸"],["여름","☀️"],["가을","🍂"],["겨울","❄️"]];
const season = () => SEASONS[(S.day-1)%4];
// 정식 주소: 저장(localStorage)은 주소마다 따로라 여기 하나로 모은다
const HOME_URL = "https://aiclaudehiggsfield3-dot.github.io/5min-more/";
// HTML 파일로 직접 연 경우(file:)·localhost·정식 주소에서는 안내 없이 그대로 쓴다. 다른 웹 주소(claude.ai 링크 등)에서만 안내
const atHome = () => { try{ return location.protocol==="file:" || !location.hostname || location.hostname==="aiclaudehiggsfield3-dot.github.io" || /^(localhost|127\.0\.0\.1)$/.test(location.hostname); }catch(e){ return true; } };
const livingCost = (age=S.age) => CFG.LIVING.find(([a])=>age>=a)[1] + (CFG.EXPAND[S.house]?.fee||0);
const dayTotal = t => t.outside + t.rest + t.idle;

/* ---- 레벨 · 능력치 ---- */
const lvOfXp = xp => { let l=1; CFG.XP_LV.forEach((need,i)=>{ if(xp>=need) l=i+1; }); return l; };
const RANK = ["신입","숙련","베테랑"], RANK_STAR = ["★","★★","★★★"];
const tierOfStat = v => v>=CFG.TIER_AT[2]?3:v>=CFG.TIER_AT[1]?2:1;
function addXp(n){
  const before=S.level; S.xp=Math.max(0,S.xp+n); S.level=lvOfXp(S.xp);
  if(S.level>before){ S.pts+=S.level-before; S.maxLevel=Math.max(S.maxLevel,S.level); }
  return S.level-before;
}

/* ---- 안락도 ---- */
function comfort(){
  let c=0; S.placed.forEach(p=>{ if(!p.seize) c+=comfortOf(p.id,p.line); });
  if(S.wp!=="AUTO") c+=2; if(S.fl!=="AUTO") c+=2;
  return c;
}
const restMul = () => Math.min(CFG.COMFORT.restMax, 1+comfort()/CFG.COMFORT.restDiv);
const dollMul = () => Math.min(CFG.COMFORT.dollMax, 1+comfort()/CFG.COMFORT.dollDiv);
const willSec = () => Math.min(CFG.COMFORT.willMax, 1+comfort()/CFG.COMFORT.willDiv);

/* ---- 비율 · 가짜 상위 % ---- */
function lifeTotals(includeToday=true){
  const t={outside:0,rest:0,idle:0,decorate:0};
  S.history.forEach(h=>{t.outside+=h.outside;t.rest+=h.rest;t.idle+=h.idle;t.decorate+=h.decorate;});
  if(includeToday){t.outside+=S.today.outside;t.rest+=S.today.rest;t.idle+=S.today.idle;t.decorate+=S.today.decorate;}
  return t;
}
function outRatio(){ const t=lifeTotals(), a=dayTotal(t); return a? t.outside/a : 0.5; }
// 상위 % = 세 점수(각 0~100점)의 평균 → 100에서 뺀 값. 결산과 엄마 카톡이 같은 식을 쓴다.
//  ① 집·밖 균형: 밖 비율이 50%에 가까울수록 100점 (집만 / 밖만이면 0점)
//  ② 안주 안 하기: 안주(피곤하지 않은데 집에 머문 시간) 0%면 100점, 60% 이상이면 0점
//  ③ 집 꾸민 정도: 안락도 + 완성한 탬플릿×20 이 120 이상이면 100점
function lifeScores(t=lifeTotals()){
  const a=dayTotal(t), r=a? t.outside/a : 0.5, idle=a? t.idle/a : 0;
  const balance=Math.round(100*Math.max(0,1-Math.abs(r-0.5)*2));
  const noIdle=Math.round(100*Math.max(0,1-idle/0.6));
  const cf=comfort(), deco=Math.round(100*Math.min(1,(cf+S.templatesDone.length*20)/120));
  const total=Math.round((balance+noIdle+deco)/3);
  return {balance,noIdle,deco,total,top:Math.min(99,Math.max(1,100-total)),out:Math.round(r*100),idle:Math.round(idle*100),comfort:cf};
}
function topPercent(){ return lifeScores().top; }
function finalPercent(t){ return lifeScores(t).top; }
const rivalPercent = () => 1+Math.floor(Math.random()*12);
function recentIdle(n=5){
  const h=S.history.slice(-n); if(!h.length) return 0;
  const a=h.reduce((s,x)=>s+dayTotal(x),0); return a? h.reduce((s,x)=>s+x.idle,0)/a : 0;
}

/* ---- 엄마 카톡 ---- */
const MOM = {
  tutorial:[
    "이사 축하해~ 방은 맘에 드니?",
    "방향키(WASD)로 돌아다니고 E 누르면 물건 쓸 수 있어. 폰이면 바닥이나 물건을 톡 누르면 돼",
    "책상에 인형 눈 붙이는 부업 재료 놔뒀다. 용돈 벌이는 될 거야",
    "B 누르면 방 꾸밀 수 있고~ (오른쪽 아래 🛋️ 버튼)",
    "일하러 갈 땐 현관문 앞에서 E 꾹 눌러. 꾹!",
  ],
  early:["밥은 잘 챙겨 먹니?","요즘 날씨 좋더라~ 바람 좀 쐬고 와","방 사진 한 장 보내봐^^","너 좋아하는 반찬 해놨다. 언제 들를래?"],
  compare:["옆집 민수는 이번에 팀장 됐다더라~ 걔는 상위 {rivalPercent}%래. 너는 상위 {topPercent}%던데",
           "동창회 갔더니 다들 집 샀다더라. 너는 상위 {topPercent}%라며? 그게 좋은 거니?",
           "{age}살이면 엄마 때는 애가 둘이었어~ 아 그냥 그렇다고"],
  pressure:["너 요즘 밖에 나가긴 하니","전화를 해도 안 받고… 바쁜 거지?","이모가 너 요즘 뭐 하냐고 묻더라. 엄마가 뭐라고 해야 되니"],
  debt:["엄마가 좀 보태줄까…? 아니다. 너도 이제 {age}살인데","통장에 {money} 있다며. 괜찮은 거지?"],
  good:["요즘 열심히 산다며~ 엄마가 다 뿌듯하다","몸 상하지 않게 쉬엄쉬엄 해. 상위 {topPercent}%면 충분해"],
  tired:["너 얼굴이 왜 이렇게 핼쑥하니. 좀 쉬어"],
};
function fillMsg(t){ return t.replace("{age}",S.age).replace("{topPercent}",topPercent()).replace("{rivalPercent}",rivalPercent()).replace("{money}",won(S.money)); }
function momSilent(){ return S.age>=44 && recentIdle(3)>=0.6; }
function pushMom(text,force){
  if(!force && momSilent()) return false;
  S.msgs.push({text:fillMsg(text),day:S.day,age:S.age,clock:Math.floor(S.clock)}); S.unread++; S.lastMomDay=S.day; return true;
}
function momPick(kind){ const a=MOM[kind]; return a[Math.floor(Math.random()*a.length)]; }
function momAfternoon(){
  const t=S.today, a=dayTotal(t)||1, out=t.outside/a;
  if(S.debtStage>0) return pushMom(momPick("debt"));
  if(S.age<30) return pushMom(out<0.2&&S.day>2?momPick("pressure"):momPick("early"));
  if(out>=0.5) return pushMom(momPick(S.fatigue>=CFG.TIRED?"tired":"good"));
  return pushMom(Math.random()<0.6?momPick("compare"):momPick("pressure"));
}
