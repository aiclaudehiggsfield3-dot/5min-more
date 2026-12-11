/* =========================================================
   g_room.js — 게임 전용 가구 데이터 · 집 렌더링 · 이동/충돌
   카탈로그(lib_furn.js)의 아이소메트릭 엔진과 가구 디자인을 그대로 쓴다.
   ========================================================= */
const TILE = 0.5;               // 바닥 1칸 = 0.5m
const KPX = 100;                // SVG 단위: 1m = 100
const WALL_H = 2.4;

/* ---- 게임 전용 소품 디자인 (카탈로그에 없는 것) ---- */
const GAME_BUILD = {
  MATTRESS:(I,w,d,h,S,M)=>{ // 접이식 매트리스: 바닥에 깐 얇은 요 + 베개 + 이불
    I.box(0.02,0.02,0,w-0.04,d-0.04,0.12,"#f3ede2");
    I.box(0.12,0.08,0.12,w-0.24,0.3,0.08,"#ffffff");
    I.box(0.0,0.55,0.08,w,d-0.6,0.1,M);
    I.line([0,0.75,0.181],[w,0.75,0.181],shade(M,0.25),1.4);
  },
  BEANBAG:(I,w,d,h,S,M)=>{ // 빈백: 둥근 덩어리 두 개
    I.ell(w/2,d/2+0.05,0.12,w*0.48,shade(M,-0.05),0.62);
    I.ell(w/2,d/2-0.08,0.38,w*0.36,M,0.78);
    I.ell(w/2-0.08,d/2-0.12,0.5,w*0.1,shade(M,0.2),0.7);
  },
  WASHER:(I,w,d,h,S,M)=>{ // 드럼 세탁기
    I.box(0,0,0,w,d,h,"#f6f5f2");
    I.box(0,0,h-0.12,w,d,0.12,"#e9e7e2");
    I.discY(w/2,d+0.002,h*0.42,w*0.3,w*0.3,"#9fb7c6");
    I.discY(w/2,d+0.004,h*0.42,w*0.22,w*0.22,"#cfe3ee");
    I.box(w*0.62,d,h-0.09,w*0.25,0.01,0.05,"#7c8c96");
  },
  GAMEC:(I,w,d,h,S,M)=>{ // 게임기 세트: 낮은 받침 + 모니터 + 본체 + 패드
    I.box(0,0,0,w,d,0.32,M); I.box(0.02,d,0.04,w-0.04,0.01,0.22,shade(M,0.08));
    I.box(w*0.18,d*0.25,0.32,w*0.64,0.06,0.04,"#2d2f33");
    I.box(w*0.12,d*0.3,0.36,w*0.76,0.05,0.5,"#2d2f33");
    I.box(w*0.15,d*0.3+0.051,0.39,w*0.7,0.002,0.44,"#7fd1e8");
    I.box(w*0.15,d*0.3+0.053,0.6,w*0.3,0.002,0.14,"#f7a8c4");
    I.box(w*0.05,d*0.6,0.32,0.22,0.16,0.08,"#f2f2f2");
    I.box(w*0.62,d*0.62,0.32,0.16,0.08,0.03,"#e0566b"); I.box(w*0.8,d*0.62,0.32,0.08,0.08,0.03,"#4d8fe0");
  },
  TVSET:(I,w,d,h,S,M)=>{ // TV장 + 대형 TV
    const B=S.code==="BSC"?BASIC_BUILD:BUILD, sh=0.45;
    I.at(0,0,0,()=>B.TVST(I,w,d,sh,S,M));
    I.at(0.08,0.14,sh,()=>B.TV(I,w-0.16,0.08,0.72,S,M));
  },
  CAL:(I,w,d,h,S,M)=>{ // 벽 달력
    I.box(0,0,0,w,0.02,h,"#fffdf8"); I.box(0,0.02,h-0.1,w,0.004,0.1,"#e0566b");
    for(let r=0;r<3;r++) for(let c=0;c<4;c++) I.box(0.04+c*(w-0.08)/4,0.022,0.06+r*0.09,(w-0.08)/4-0.02,0.002,0.06,"#efe6d8");
  },
};

/* ---- 게임 가구 목록 ----
   tw, td: 바닥 칸 수 / dw, dd: 그릴 때 실제 크기(m) / comfort: 안락도 / act: 할 수 있는 일
   wall: 벽에 거는 소품 · rug: 깔개(밟고 지나감) · fixed: 붙박이(판매·압류 불가) */
const GI = [
  // 침대
  {id:"MATTRESS",name:"접이식 매트리스",cat:"bed",price:10000,comfort:5,tw:2,td:4,dw:0.95,dd:1.9,h:0.2,starter:1,act:["nap","sleep"],noSpecial:1},
  {id:"BED_S",name:"원목 침대",cat:"bed",price:60000,comfort:15,tw:2,td:4,dw:1.0,dd:2.0,act:["nap","sleep"]},
  {id:"BED_K",name:"퀸 사이즈 침대",cat:"bed",price:150000,comfort:30,tw:4,td:4,dw:1.8,dd:2.0,act:["nap","sleep"]},
  // 소파·의자
  {id:"BEANBAG",name:"빈백",cat:"sofa",price:40000,comfort:12,tw:2,td:2,dw:0.9,dd:0.9,h:0.7,act:["sit"],noSpecial:1},
  {id:"SOFA2",name:"2인 소파",cat:"sofa",price:80000,comfort:15,tw:3,td:2,dw:1.5,dd:0.85,act:["sit"]},
  {id:"ARM",name:"1인 암체어",cat:"sofa",price:55000,comfort:10,tw:2,td:2,dw:0.8,dd:0.8,act:["sit"]},
  {id:"SOFA3",name:"3인 소파",cat:"sofa",price:130000,comfort:24,tw:4,td:2,dw:2.0,dd:0.9,act:["sit"]},
  {id:"DCHAIR",name:"식탁 의자",cat:"sofa",price:12000,comfort:1,tw:1,td:1,dw:0.45,dd:0.5},
  // 책상·수납
  {id:"DESK",name:"기본 책상",cat:"desk",price:10000,comfort:0,tw:2,td:1,dw:1.0,dd:0.5,starter:1,act:["doll"],surf:1},
  {id:"NIGHT",name:"협탁",cat:"desk",price:15000,comfort:1,tw:1,td:1,dw:0.45,dd:0.4,surf:1},
  {id:"COFFEE",name:"커피 테이블",cat:"desk",price:25000,comfort:3,tw:2,td:1,dw:1.0,dd:0.5,surf:1},
  {id:"DTABLE2",name:"2인 식탁",cat:"desk",price:30000,comfort:2,tw:2,td:2,dw:0.8,dd:0.7,surf:1},
  {id:"SHELF",name:"5단 책장",cat:"desk",price:30000,comfort:2,tw:2,td:1,dw:0.8,dd:0.3},
  {id:"CHEST",name:"서랍장",cat:"desk",price:35000,comfort:1,tw:2,td:1,dw:1.0,dd:0.45,surf:1},
  {id:"WARD",name:"옷장",cat:"desk",price:50000,comfort:2,tw:2,td:2,dw:1.0,dd:0.6},
  // 가전
  {id:"FRIDGE",name:"냉장고",cat:"appl",price:70000,comfort:2,tw:2,td:2,dw:0.9,dd:0.75,act:["cooking"]},
  {id:"TVSET",name:"대형 TV 세트",cat:"appl",price:120000,comfort:10,tw:3,td:1,dw:1.5,dd:0.45,h:1.2,act:["tv"],noSpecial:0},
  {id:"GAMEC",name:"게임기 세트",cat:"appl",price:100000,comfort:15,tw:2,td:1,dw:1.0,dd:0.5,h:0.9,act:["game"],noSpecial:1},
  // 조명
  {id:"LAMP_T",name:"무드등",cat:"light",price:10000,comfort:2,tw:1,td:1,dw:0.3,dd:0.3,top:1},
  {id:"FLOOR_L",name:"스탠드 조명",cat:"light",price:15000,comfort:3,tw:1,td:1,dw:0.4,dd:0.4},
  {id:"SCONCE",name:"벽 조명",cat:"light",price:12000,comfort:2,wall:1},
  // 식물
  {id:"PLANT",name:"화분",cat:"plant",price:8000,comfort:2,tw:1,td:1,dw:0.45,dd:0.45,act:["plants"]},
  {id:"WPLANT",name:"행잉 플랜트",cat:"plant",price:6000,comfort:1,wall:1},
  // 소품
  {id:"RUG",name:"러그",cat:"deco",price:20000,comfort:3,tw:4,td:3,dw:2.0,dd:1.4,rug:1},
  {id:"FRAME_S",name:"액자 (소)",cat:"deco",price:5000,comfort:0,wall:1},
  {id:"FRAME_L",name:"액자 (대)",cat:"deco",price:9000,comfort:1,wall:1},
  {id:"GALLERY",name:"갤러리 월",cat:"deco",price:15000,comfort:1,wall:1},
  {id:"CLOCK",name:"벽시계",cat:"deco",price:7000,comfort:0,wall:1},
  {id:"WSHELF",name:"벽 선반",cat:"deco",price:10000,comfort:1,wall:1},
  {id:"TAPESTRY",name:"태피스트리",cat:"deco",price:8000,comfort:1,wall:1},
  {id:"CURTAIN",name:"커튼",cat:"deco",price:18000,comfort:2,wall:1,ww:1.5,hang:0.05},
  {id:"MIRROR",name:"전신 거울",cat:"deco",price:12000,comfort:0,tw:1,td:1,dw:0.5,dd:0.1},
  // 욕실·현관 (타일 바닥 방에만 놓을 수 있음)
  {id:"TOILET",name:"양변기",cat:"bath",price:40000,comfort:2,tw:1,td:2,dw:0.4,dd:0.7},
  {id:"BASIN",name:"세면대",cat:"bath",price:35000,comfort:2,tw:2,td:1,dw:0.6,dd:0.45},
  {id:"SHOWER",name:"샤워 부스",cat:"bath",price:60000,comfort:3,tw:2,td:2,dw:0.9,dd:0.9},
  {id:"TUB",name:"욕조",cat:"bath",price:120000,comfort:12,tw:4,td:2,dw:1.7,dd:0.75,act:["bath"]},
  {id:"TOWEL",name:"수건장",cat:"bath",price:20000,comfort:1,tw:1,td:1,dw:0.4,dd:0.3},
  {id:"BMIRROR",name:"욕실 수납 거울장",cat:"bath",price:15000,comfort:1,wall:1},
  {id:"SHOE",name:"신발장",cat:"bath",price:30000,comfort:1,tw:2,td:1,dw:1.0,dd:0.35},
  {id:"BENCH",name:"현관 벤치",cat:"bath",price:25000,comfort:2,tw:2,td:1,dw:1.0,dd:0.4,act:["sit"]},
  // 서재·드레스룸
  {id:"BOOKW",name:"벽면 대형 책장",cat:"study",price:90000,comfort:4,tw:4,td:1,dw:1.6,dd:0.35},
  {id:"CAB",name:"서류 수납장",cat:"study",price:15000,comfort:0,tw:1,td:1,dw:0.4,dd:0.5,surf:1},
  {id:"OCHAIR",name:"사무용 의자",cat:"study",price:30000,comfort:3,tw:2,td:2,dw:0.6,dd:0.6,act:["sit"]},
  {id:"VANITY",name:"화장대",cat:"study",price:45000,comfort:3,tw:2,td:1,dw:0.9,dd:0.45},
  {id:"HANGER",name:"시스템 행거",cat:"study",price:50000,comfort:2,tw:3,td:1,dw:1.2,dd:0.5},
  {id:"DISLAND",name:"드레스룸 아일랜드장",cat:"study",price:110000,comfort:5,tw:3,td:2,dw:1.2,dd:0.6,surf:1},
  {id:"DSTOOL",name:"파우더 스툴",cat:"study",price:15000,comfort:1,tw:1,td:1,dw:0.45,dd:0.45,act:["sit"]},
  // 붙박이 (상점에 없음)
  {id:"SINK",name:"싱크대",cat:"fixed",fixed:1,tw:3,td:1,dw:1.5,dd:0.5,act:["dish","cooking"],noSpecial:1},
  {id:"WASHER",name:"세탁기",cat:"fixed",fixed:1,tw:1,td:1,dw:0.5,dd:0.5,h:0.85,act:["laundry"],noSpecial:1},
  {id:"CAL",name:"달력",cat:"fixed",fixed:1,wall:1,ww:0.4,wh:0.45,hang:1.35,act:["calendar"],noSpecial:1},
];
const GIX = Object.fromEntries(GI.map(g=>[g.id,g]));
const CATS = [
  ["bed","🛏️","침대"],["sofa","🛋️","소파·의자"],["desk","🗄️","책상·수납"],["appl","📺","가전"],
  ["light","💡","조명"],["plant","🪴","식물"],["deco","🖼️","소품"],["bath","🛁","욕실·현관"],["study","📚","서재·드레스"],["surf","🧱","집·바닥·벽지"],["tpl","📋","탬플릿"],
];
// 스페셜 라인: 카탈로그 6컨셉 · 가격 배수 = 카탈로그 pMul, 안락도 ×1.4
const LINES = [{code:"BSC",name:"기본",icon:"⬜",colors:BASIC.colors,mul:1,cmul:1}]
  .concat(CONCEPTS.map(c=>({code:c.code,name:c.name,icon:c.icon,colors:c.colors,mul:c.pMul,cmul:1.4})));
const LINE = Object.fromEntries(LINES.map(l=>[l.code,l]));

// 탬플릿 (기획서 9장) — 가구 종류만 맞으면 라인·색은 자유
const TEMPLATES = [
  {id:"godsaeng",name:"갓생 원룸",items:["BED_S","LAMP_T","PLANT","RUG"],need:null},
  {id:"cafe",name:"감성 카페 st",items:["SOFA2","COFFEE","FLOOR_L","GALLERY","SHELF","CURTAIN","BEANBAG","DTABLE2","WPLANT"],need:"godsaeng"},
  {id:"success",name:"성공한 사람의 집",items:["BED_K","SOFA3","TVSET","GAMEC","ARM","WARD","FRIDGE"],need:"cafe",two:1},
];

/* ---- 아이템 크기/가격/안락도 ---- */
function giDims(p){ // 배치된 가구 → 바닥 칸 · 그릴 크기
  const g=GIX[p.id];
  if(g.wall){const it=findItem(p.id); const w=g.ww||it?.w||0.4, h=g.wh||it?.h||0.4, d=it?.d||0.03; return {w,d,h,z:g.hang??it?.hang??1.2};}
  const rot=p.rot%2===1; return {tw:rot?g.td:g.tw, td:rot?g.tw:g.td, w:g.dw, d:g.dd, rot};
}
const priceOf = (id,line)=>Math.round(GIX[id].price*(LINE[line]?.mul||1)/1000)*1000;
const comfortOf = (id,line)=>Math.round((GIX[id].comfort||0)*(LINE[line]?.cmul||1));
function hexOf(p){ const l=LINE[p.line]||LINE.BSC; return l.colors[Math.min(p.ci,l.colors.length-1)][1]; }
function heightOf(p){
  const g=GIX[p.id]; if(g.h) return g.h;
  const it=findItem(p.id); if(!it) return 0.8;
  const c=p.line==="BSC"?BASIC:CONCEPTS.find(x=>x.code===p.line);
  return variant(it,c,Math.min(p.ci,c.colors.length-1)).h;
}
function builderOf(p){
  if(GAME_BUILD[p.id]) return GAME_BUILD[p.id];
  const B=p.line==="BSC"?BASIC_BUILD:BUILD; return B[p.id]||((I,w,d,h,S,M)=>I.box(0,0,0,w,d,h,M));
}
const styleOfLine = l=>STYLE[l]||STYLE.BSC;

/* ---- 투영 · SVG 출력 (자동 맞춤 없이 고정 축척) ---- */
const isHex = c=>/^#[0-9a-f]{6}$/i.test(c);
function psSVG(ps,o={}){
  const f=n=>(n*KPX).toFixed(1), sw=o.sw??1.7, lwK=o.lw??1.25;
  return ps.map(p=>{
    if(p.txt) return "";
    if(p.l){const a=proj(...p.l[0]),b=proj(...p.l[1]);return `<line x1="${f(a[0])}" y1="${f(a[1])}" x2="${f(b[0])}" y2="${f(b[1])}" stroke="${p.col}" stroke-width="${(p.lw*lwK).toFixed(2)}" stroke-linecap="round"/>`;}
    const st=isHex(p.col)?shade(p.col,-0.34):"rgba(60,40,30,.35)";
    if(p.e){const[x,y,z,r]=p.e,[sx,sy]=proj(x,y,z);return `<ellipse cx="${f(sx)}" cy="${f(sy)}" rx="${f(r)}" ry="${f(r*p.k)}" fill="${p.col}" stroke="${st}" stroke-width="${sw}"/>`;}
    const op=p.op!=null?` fill-opacity="${p.op}"`:"";
    return `<polygon points="${p.pts.map(t=>{const q=proj(...t);return f(q[0])+","+f(q[1]);}).join(" ")}" fill="${p.col}"${op} stroke="${p.shadow?"none":st}" stroke-width="${sw}" stroke-linejoin="round"/>`;
  }).join("");
}
const P2S = (x,y,z=0)=>{const q=proj(x,y,z);return [q[0]*KPX,q[1]*KPX];};
// 화면(SVG 좌표) → 바닥 좌표(z=0)
function S2F(sx,sy){const a=sx/KPX/C30, b=sy/KPX/S30;return [(a+b)/2,(b-a)/2];}

/* ---- 썸네일 (상점 카드) ---- */
const THUMB = {};
function thumbSVG(id,line,ci,W=76,H=70){
  const k=id+line+ci; if(THUMB[k]) return THUMB[k];
  const g=GIX[id], p={id,line,ci,rot:0}, I=new Iso(), S=styleOfLine(line), M=hexOf(p);
  if(id==="RUG"||id==="SURF") {}
  if(g.wall){const d=giDims(p);const m=0.08;I.flat([[-m,-0.002,-m],[d.w+m,-0.002,-m],[d.w+m,-0.002,d.h+m],[-m,-0.002,d.h+m]],"#efe7da");builderOf(p)(I,d.w,d.d,d.h,S,M);}
  else{I.ps.push({pts:[[-0.04,-0.04,0],[g.dw+0.08,-0.04,0],[g.dw+0.08,g.dd+0.08,0],[-0.04,g.dd+0.08,0]],col:"#000000",op:0.08,shadow:true});
    builderOf(p)(I,g.dw,g.dd,heightOf(p),S,M);}
  return THUMB[k]=renderIso(I,W,H,{round:true,sw:0.8});
}
