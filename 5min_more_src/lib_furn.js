const CONCEPTS = [
  {code:"MOD", shape:"공중에 뜬 받침 + 하부 간접조명 · 하이글로시 광택 도어 · 샴페인골드 라인 손잡이·슬레드 다리 · 대리석 상판 · 글로브 조명", name:"모던 럭셔리", icon:"◼️", material:"하이글로시 래커 · 대리석 · 샴페인골드 · 부클레",   hMul:1.00, pMul:2.4,
   desc:"직선 위주, 무채색, 군더더기 없는 도시형", colors:[["화이트","#F2F2F0"],["차콜","#3A3B3E"]], tones:{main:0,accent:1,sub:0},
   bonus:"세트 완성 시 집 가치 +20%, 손님 만족도 +10"},
  {code:"NRD", shape:"벌어진 원목 다리 · 둥근 나무 노브 · 원목 살 헤드보드 · 스핀들 의자 · 원형 테이블 · 삼각대 조명", name:"북유럽",      icon:"🌲", material:"애쉬우드 · 울 패브릭 · 라운드 엣지", hMul:1.00, pMul:2.0,
   desc:"새하얀 바탕에 밝은 원목 다리, 차분한 블루·세이지 패브릭, 아늑함(hygge)", colors:[["스노우화이트","#F5F4F0"],["더스티블루","#7F9BB3"],["세이지그린","#9DB09A"]], tones:{main:0,accent:1,sub:0},
   bonus:"세트 완성 시 휴식 회복 속도 +25%"},
  {code:"PRN", shape:"레이스 캐노피 침대 · 골드 왕관 장식 · 화이트 곡선 다리 + 골드 발 · 버튼 터프팅 · 리본 타이백 · 크리스털 샹들리에", name:"프린세스", icon:"👸", material:"화이트 펄 래커 · 레이스 · 벨벳 · 골드 몰딩", hMul:1.10, pMul:2.8,
   desc:"동화 속 공주 방. 핑크 벨벳과 레이스, 화이트 & 골드 장식", colors:[["로즈핑크","#F2A7BE"],["핫핑크","#E2668A"],["펄화이트","#FFF5F7"]],
   hOverride:{BED_S:2.15,BED_K:2.25},
   bonus:"세트 완성 시 집 가치 +35%, 티파티 이벤트·드레스업 해금"},
  {code:"CLS", shape:"카브리올 곡선 다리 · 골드 몰딩·왕관 장식 · 버튼 터프팅 · 아치 헤드보드 · 샹들리에 · 다리 달린 욕조", name:"클래식",      icon:"👑", material:"마호가니 원목 · 벨벳 · 골드 몰딩", hMul:1.15, pMul:3.0,
   desc:"높은 헤드보드, 조각 장식, 고급 소재", colors:[["아이보리","#F3EBD9"],["버건디","#7A2330"],["로얄네이비","#23304F"]],
   bonus:"세트 완성 시 집 가치 +40%, 파티 이벤트 해금"},
  {code:"JPD", shape:"바닥형 로우 플랫폼 · 세로 살 도어 · 라탄 엮음 · 종이 랜턴 · 히노키 욕조 · 분재", name:"재팬디",      icon:"🍃", material:"오크 · 라탄 · 린넨 · 로우 프레임",   hMul:0.85, pMul:2.2,
   desc:"재패니즈+스칸디, 짙은 월넛과 먹색, 낮은 가구와 린넨·라탄", colors:[["다크월넛","#5A3E2B"],["먹색","#33322F"],["스모크오크","#8A6D50"]],
   bonus:"세트 완성 시 스트레스 -30%, 명상 액션 해금"},
  {code:"PST", shape:"구름 헤드보드 · 볼·원기둥 다리 · 물결 장식 · 둥근 테이블·러그 · 버섯 조명 · 레트로 냉장고", name:"파스텔 큐트",  icon:"🍬", material:"라운드 MDF · 플러시 패브릭 · 유광 도장", hMul:0.95, pMul:1.8,
   desc:"둥근 모서리, 말랑한 파스텔 톤, 키즈/캐주얼", colors:[["베이비핑크","#F6C7D0"],["민트","#BFE6D6"],["라벤더","#CFC3EA"]],
   bonus:"세트 완성 시 펫 행복도 +30%, 꾸미기 포인트 2배"},
];

const ROOMS = [
  {id:"bedroom", name:"침실", icon:"🛏️"},
  {id:"living",  name:"거실", icon:"🛋️"},
  {id:"kitchen", name:"주방·다이닝", icon:"🍳"},
  {id:"bath",    name:"욕실", icon:"🛁"},
  {id:"study",   name:"서재", icon:"📚"},
  {id:"dress",   name:"드레스룸", icon:"👗"},
  {id:"entry",   name:"현관", icon:"🚪"},
];

// id, 이름, 방, W, D, H(m), 컨셉별 높이 보정 여부, 배색톤(main/sub/accent), 기본가격(코인), 해금 레벨, 세트 제외(대체품)
const ITEMS = [
  // 침실
  ["BED_S","싱글 침대","bedroom",1.00,2.00,0.90,1,"main",300,1,1],
  ["BED_K","킹 침대","bedroom",1.80,2.10,1.05,1,"main",800,2,0],
  ["NIGHT","협탁","bedroom",0.45,0.40,0.55,1,"sub",80,1,0],
  ["WARD","옷장 (2도어)","bedroom",1.00,0.60,2.00,0,"sub",350,1,0],
  ["CHEST","5단 서랍장","bedroom",1.00,0.45,0.80,1,"sub",200,2,0],
  ["VANITY","화장대 (거울 포함)","bedroom",0.90,0.45,1.40,0,"sub",250,2,0],
  ["MIRROR","전신 거울","bedroom",0.50,0.05,1.60,0,"accent",90,1,0],
  ["LAMP_T","무드등","bedroom",0.25,0.25,0.45,0,"accent",40,1,0],
  // 거실
  ["SOFA2","2인 소파","living",1.60,0.85,0.80,1,"main",400,1,1],
  ["SOFA3","3인 소파","living",2.20,0.90,0.80,1,"main",650,2,0],
  ["ARM","1인 암체어","living",0.80,0.80,0.85,1,"accent",220,2,0],
  ["COFFEE","커피 테이블","living",1.10,0.60,0.40,1,"sub",150,1,0],
  ["SIDE","사이드 테이블","living",0.45,0.45,0.50,1,"sub",70,2,0],
  ["TVST","TV장 (거실장)","living",1.80,0.40,0.50,1,"sub",250,2,0],
  ["TV","65인치 TV","living",1.45,0.08,0.85,0,"sub",600,2,0],
  ["RUG","러그","living",2.00,1.40,0.01,0,"accent",120,1,0],
  ["SHELF","5단 책장","living",0.80,0.30,1.80,0,"sub",180,1,0],
  ["FLOOR_L","플로어 스탠드 조명","living",0.40,0.40,1.60,0,"accent",90,1,0],
  ["PLANT","대형 화분","living",0.45,0.45,1.20,0,"accent",60,1,0],
  ["CURTAIN","커튼 (1쌍)","living",2.00,0.10,2.30,0,"accent",100,1,0],
  // 주방
  ["FRIDGE","양문형 냉장고","kitchen",0.91,0.75,1.80,0,"sub",700,1,0],
  ["SINK","싱크대 하부장 모듈","kitchen",1.80,0.60,0.85,0,"sub",500,1,0],
  ["UPPER","주방 상부장","kitchen",1.80,0.35,0.70,0,"sub",300,2,0],
  ["ISLAND","아일랜드 식탁","kitchen",1.50,0.80,0.90,0,"main",550,3,1],
  ["DTABLE2","2인 식탁","kitchen",0.80,0.70,0.75,1,"main",150,1,1],
  ["DTABLE4","4인 식탁","kitchen",1.40,0.80,0.75,1,"main",300,2,0],
  ["DCHAIR","식탁 의자","kitchen",0.45,0.50,0.85,1,"accent",80,1,0],
  ["PEND","펜던트 조명","kitchen",0.40,0.40,0.30,0,"accent",90,2,0],
  ["MICRO","전자레인지","kitchen",0.50,0.40,0.30,0,"sub",120,1,0],
  // 욕실
  ["TOILET","양변기","bath",0.40,0.70,0.75,0,"sub",200,1,0],
  ["BASIN","세면대 (하부장 포함)","bath",0.60,0.45,0.85,0,"sub",250,1,0],
  ["SHOWER","샤워 부스","bath",0.90,0.90,2.00,0,"sub",400,1,0],
  ["TUB","욕조","bath",1.70,0.75,0.55,0,"main",700,2,0],
  ["BMIRROR","욕실 수납 거울장","bath",0.60,0.15,0.75,0,"accent",120,1,0],
  ["TOWEL","수건장","bath",0.40,0.30,1.60,0,"accent",110,2,0],
  // 서재
  ["DESK","책상","study",1.20,0.60,0.75,1,"main",220,1,0],
  ["OCHAIR","사무용 의자","study",0.60,0.60,1.10,0,"accent",180,1,0],
  ["BOOKW","벽면 대형 책장","study",1.60,0.35,2.10,0,"sub",400,3,0],
  ["CAB","서류 수납장","study",0.40,0.50,0.60,1,"sub",90,3,0],
  // 드레스룸
  ["HANGER","시스템 행거","dress",1.20,0.50,2.00,0,"sub",250,3,0],
  ["DISLAND","드레스룸 아일랜드장","dress",1.20,0.60,0.90,1,"main",380,3,0],
  ["DSTOOL","파우더 스툴","dress",0.45,0.45,0.45,1,"accent",60,3,0],
  // 현관
  ["SHOE","신발장","entry",1.00,0.35,1.20,0,"sub",200,1,0],
  ["BENCH","현관 벤치","entry",1.00,0.40,0.45,1,"accent",110,2,0],
].map(r=>({id:r[0],name:r[1],room:r[2],w:r[3],d:r[4],h:r[5],scaleH:!!r[6],tone:r[7],price:r[8],unlock:r[9],alt:!!r[10]}));

const TONE_IDX = {main:0, sub:2, accent:1};
const toneIdx = (c,t)=>c.tones?.[t] ?? Math.min(TONE_IDX[t], c.colors.length-1);
const TONE_LABEL = {main:"메인", sub:"서브", accent:"포인트"};
const SET_QTY = {NIGHT:2, DCHAIR:4, PLANT:2, LAMP_T:2, PEND:2, CURTAIN:3};

const LEVELS = [
  {lv:1,name:"원룸",area:"6.0 × 5.0m (30㎡)",ceil:2.4,
   rooms:[["원룸 (침실+거실+주방)",0,0,75,100],["욕실 2×2",75,0,25,40],["현관",75,40,25,60]],
   unlockText:"기본 가구 (싱글 침대, 2인 소파, 2인 식탁, 옷장, 샤워 부스 등)"},
  {lv:2,name:"투룸",area:"10.0 × 6.0m (60㎡)",ceil:2.4,
   rooms:[["침실 3.5×3.0",0,0,35,50],["작은방 3.0×3.0",0,50,35,50],["거실 5.0×4.0",35,0,50,66],["주방",85,0,15,66],["욕실",35,66,25,34],["현관",60,66,40,34]],
   unlockText:"킹 침대, 3인 소파, 4인 식탁, 욕조, 서랍장, 화장대, TV장, 암체어, 상부장, 펜던트"},
  {lv:3,name:"2층 주택",area:"1F 10×7m · 2F 10×7m (140㎡)",ceil:2.7,
   rooms:[["1F 거실·주방",0,0,50,60],["1F 게스트룸",0,60,25,40],["1F 욕실·현관",25,60,25,40],["2F 안방 4.0×3.5",50,0,50,45],["2F 서재",50,45,25,55],["2F 드레스룸",75,45,25,55]],
   unlockText:"아일랜드 식탁, 벽면 책장, 서류 수납장, 드레스룸 가구 전체 · 2층 방 모듈"},
];

const MODULES = [
  ["ROOM_S","작은방","3.0 × 3.0","9.0","침실·서재·키즈룸",2,3000],
  ["ROOM_M","침실(중)","3.5 × 3.0","10.5","침실",2,4000],
  ["ROOM_L","안방","4.0 × 3.5","14.0","침실 (킹 침대 + 화장대 여유)",3,6500],
  ["LIVING_M","거실(중)","5.0 × 4.0","20.0","거실",2,8000],
  ["LIVING_L","거실(대)","5.5 × 4.5","24.8","거실+다이닝",3,11000],
  ["KITCHEN","주방","3.0 × 2.5","7.5","주방",1,3500],
  ["BATH_S","욕실(샤워)","2.0 × 2.0","4.0","욕실 (샤워 부스)",1,2500],
  ["BATH_L","욕실(욕조)","2.5 × 2.2","5.5","욕실 (욕조)",2,4500],
  ["DRESS","드레스룸","2.5 × 2.0","5.0","드레스룸",3,4000],
  ["ENTRY","현관","2.0 × 1.5","3.0","현관",1,1500],
  ["FLOOR2","2층 증축","10.0 × 7.0","70.0","방 모듈 3개 슬롯",3,30000],
];

/* ================= 컨셉별 디자인 스타일 ================= */
const GOLD="#c9a227", CERAMIC="#f7f7f5", GLASS="#d6e8ee", BULB="#fff1c2";
// frame: 원목/프레임색, leg: 다리색, metal: 수전·손잡이 금속색, counter: 상판, textile: 패브릭
const STYLE = {
  MOD:{code:"MOD", frame:"#e8e8e6", leg:"#c2a46e", legT:0.025, counter:"#f3f2ef", metal:"#c2a46e"},
  NRD:{code:"NRD", frame:"#e6d2ae", leg:"#d9bb8a", legT:0.035, counter:"#f4f1ea", metal:"#c8ccd0"},
  PRN:{code:"CLS", prn:true, frame:"#fff3f6", leg:"#fff3f6", legT:0.05, counter:"#fff6f8", metal:GOLD},
  CLS:{code:"CLS", frame:"#5b2f1d", leg:"#5b2f1d", legT:0.05,  counter:"#ece6dc", metal:GOLD},
  JPD:{code:"JPD", frame:"#6f5039", leg:"#4e3828", legT:0.06,  counter:"#e9e2d4", metal:"#3a3a3a", textile:"#ece6da"},
  PST:{code:"PST", frame:"#fffaf6", leg:"#ffffff", legT:0.07,  counter:"#ffffff", metal:"#ffffff", round:true},
};

/* ================= 아이소메트릭 SVG 엔진 ================= */
const C30 = 1, S30 = 0.5; // 픽셀 아트용 2:1 등각 (가로 2칸에 세로 1칸 → 계단선이 고르게)
const proj = (x,y,z)=>[(x-y)*C30, (x+y)*S30 - z];
function shade(hex,a){
  const h = hex.replace("#",""), t = a>0?255:0, p = Math.abs(a);
  return "#"+[0,2,4].map(i=>{const v=parseInt(h.substr(i,2),16);return Math.round(v+(t-v)*p).toString(16).padStart(2,"0");}).join("");
}
const lum = h=>{const v=[1,3,5].map(i=>parseInt(h.substr(i,2),16));return (0.299*v[0]+0.587*v[1]+0.114*v[2])/255;};
const contrast = (M,a=0.3)=>lum(M)>0.6?shade(M,-a):shade(M,a);

// x:가로, y:깊이(앞면 = y 최대), z:높이 — 뒤에서 앞으로 그리는 순서대로 호출
class Iso{
  constructor(){this.ps=[];this.T=null;this.tr=false;}
  _t(p){return this.T?this.T(p):p;}
  // 오프셋 배치. tr=true면 x↔y 전치(앞면이 +x를 보도록 왼쪽 벽에 붙일 때)
  at(dx,dy,dz,fn,tr=false){
    const pT=this.T,pTr=this.tr;
    this.T=p=>{const q=tr?[p[1],p[0],p[2]]:p;const r=[q[0]+dx,q[1]+dy,q[2]+dz];return pT?pT(r):r;};
    this.tr=pTr!==tr; fn(); this.T=pT; this.tr=pTr; return this;
  }
  poly(pts,col,op){this.ps.push({pts:pts.map(p=>this._t(p)),col,op});return this;}
  box(x,y,z,w,d,h,col,op){
    if(w<=0||d<=0||h<=0) return this;
    const X=x+w,Y=y+d,Z=z+h, cf=this.tr?shade(col,-0.18):col, cs=this.tr?col:shade(col,-0.18);
    this.poly([[x,Y,z],[X,Y,z],[X,Y,Z],[x,Y,Z]],cf,op);
    this.poly([[X,y,z],[X,Y,z],[X,Y,Z],[X,y,Z]],cs,op);
    return this.poly([[x,y,Z],[X,y,Z],[X,Y,Z],[x,Y,Z]],shade(col,0.14),op);
  }
  flat(pts,col,op){this.ps.push({pts:pts.map(p=>this._t(p)),col,op,shadow:true});return this;}
  top(x,y,z,w,d,col,op){return this.poly([[x,y,z],[x+w,y,z],[x+w,y+d,z],[x,y+d,z]],col,op);}
  ell(x,y,z,r,col,k=0.82){const[a,b,c]=this._t([x,y,z]);this.ps.push({e:[a,b,c,r],k,col});return this;}
  ball(x,y,z,r,col){return this.ell(x,y,z,r,col,1);}
  line(a,b,col,lw=1){this.ps.push({l:[this._t(a),this._t(b)],col,lw});return this;}
  cone(cx,cy,z,r1,r2,h,col,o={}){
    const n=20,sx=o.sx||1,sy=o.sy||1,P=(r,a,zz)=>[cx+r*sx*Math.cos(a),cy+r*sy*Math.sin(a),zz];
    const arc=[...Array(n+1)].map((_,i)=>-Math.PI/4+i*Math.PI/n);
    this.poly(arc.map(a=>P(r1,a,z)).concat(arc.slice().reverse().map(a=>P(r2,a,z+h))),shade(col,-0.06),o.op);
    if(r2>0&&o.top!==false) this.poly([...Array(2*n)].map((_,i)=>P(r2,i*Math.PI/n,z+h)),o.topCol||shade(col,0.12),o.op);
    return this;
  }
  cyl(cx,cy,z,r,h,col,o){return this.cone(cx,cy,z,r,r,h,col,o);}
  hcyl(ax,a0,a1,c1,cz,r,col){ // 눕힌 원기둥: ax="x"면 x축 방향(c1=y), "y"면 y축 방향(c1=x)
    const n=16,arc=[...Array(n+1)].map((_,i)=>-Math.PI/4+i*Math.PI/n);
    const P=(t,a)=>ax==="x"?[t,c1+r*Math.cos(a),cz+r*Math.sin(a)]:[c1+r*Math.cos(a),t,cz+r*Math.sin(a)];
    this.poly(arc.map(a=>P(a0,a)).concat(arc.slice().reverse().map(a=>P(a1,a))),shade(col,0.04));
    return this.poly([...Array(2*n)].map((_,i)=>P(a1,i*Math.PI/n)),ax==="x"?shade(col,-0.16):col);
  }
  discY(cx,y,cz,rx,rz,col,o={}){ // 정면(y 평면)에 세운 원/반원
    const n=28,a0=o.lower?Math.PI:0,a1=(o.half||o.lower)?a0+Math.PI:2*Math.PI;
    return this.poly([...Array(n+1)].map((_,i)=>{const a=a0+(a1-a0)*i/n;return[cx+rx*Math.cos(a),y,cz+rz*Math.sin(a)];}),col,o.op);
  }
  rod(a,b,t,col){ // 비스듬한 각재/파이프
    const dv=[0,1,2].map(i=>Math.abs(b[i]-a[i])), k=dv.indexOf(Math.max(...dv)), ax=[0,1,2].filter(i=>i!==k), h=t/2;
    const face=(s,m)=>{const S=[0,0,0],U=[0,0,0];S[s]=h;U[m]=h;const f=(p,sg)=>p.map((v,i)=>v+S[i]+sg*U[i]);return[f(a,-1),f(a,1),f(b,1),f(b,-1)];};
    this.poly(face(ax[1],ax[0]),col); return this.poly(face(ax[0],ax[1]),shade(col,-0.16));
  }
}
function renderIso(I,W,H,o={}){
  let a=1e9,b=1e9,c=-1e9,e=-1e9;
  const ext=(x,y,r=0,ry=r)=>{a=Math.min(a,x-r);b=Math.min(b,y-ry);c=Math.max(c,x+r);e=Math.max(e,y+ry);};
  const P=I.ps.map(p=>{
    if(p.txt){const[sx,sy]=proj(...p.p);return{...p,sx,sy};}
    if(p.e){const[x,y,z,r]=p.e;const[sx,sy]=proj(x,y,z);ext(sx,sy,r,r*p.k);return{...p,sx,sy,r};}
    const q=(p.l||p.pts).map(t=>proj(...t)); q.forEach(([x,y])=>ext(x,y)); return{...p,q};
  });
  const pad=Math.max(2,W*0.05), sc=Math.min((W-2*pad)/(c-a),(H-2*pad)/(e-b),o.max||1e9);
  const ox=W/2-(a+c)/2*sc, oy=H-pad-e*sc;
  const sw=o.sw??(o.round?(W<80?0.6:1.4):(W<80?0.3:0.7)), lws=o.lwScale?sc*o.lwScale:Math.max(0.35,W/220), f=n=>n.toFixed(1);
  const body=P.map(p=>{
    if(p.txt) return `<text x="${f(ox+p.sx*sc)}" y="${f(oy+p.sy*sc)}" text-anchor="middle" font-size="${o.fs||12}" font-weight="700" fill="#3b3833" stroke="rgba(255,255,255,.9)" stroke-width="3.5" paint-order="stroke">${p.txt}</text>`;
    if(p.l) return `<line x1="${f(ox+p.q[0][0]*sc)}" y1="${f(oy+p.q[0][1]*sc)}" x2="${f(ox+p.q[1][0]*sc)}" y2="${f(oy+p.q[1][1]*sc)}" stroke="${p.col}" stroke-width="${(p.lw*lws).toFixed(2)}" stroke-linecap="round"/>`;
    const st=o.round?shade(p.col,-0.3):"rgba(0,0,0,.32)";
    if(p.e) return `<ellipse cx="${f(ox+p.sx*sc)}" cy="${f(oy+p.sy*sc)}" rx="${f(p.r*sc)}" ry="${f(p.r*sc*p.k)}" fill="${p.col}" stroke="${st}" stroke-width="${sw}"/>`;
    const op=p.op!=null?` fill-opacity="${p.op}"`:"";
    return `<polygon points="${p.q.map(([x,y])=>f(ox+x*sc)+","+f(oy+y*sc)).join(" ")}" fill="${p.col}"${op} stroke="${p.shadow?"none":st}" stroke-width="${sw}" stroke-linejoin="round"/>`;
  }).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"${o.cls?` class="${o.cls}"`:""}>${o.defs||""}${body}</svg>`;
}

/* ================= 공용 파츠 ================= */
const BOOKS=["#c0563f","#3f6e8c","#e0b84a","#5e8a5a","#8b6aa8","#d9d4c7","#2f4858"];
const LEAF=["#4f7d4a","#5f9256","#3f6b3c","#6fa362"];
const CLOTH=["#e9e4da","#2f3e55","#b5523b","#d8c7a5","#6c7a5d","#f2f2f2","#41403e"];
const rectY=(x,y,z,w,h)=>[[x,y,z],[x+w,y,z],[x+w,y,z+h],[x,y,z+h]];
function arcLine(I,cx,cy,z,r,col,lw=1,full=false){
  const n=full?24:12,s=full?0:-Math.PI/4,span=full?2*Math.PI:Math.PI;let p=null;
  for(let i=0;i<=n;i++){const a=s+span*i/n,q=[cx+r*Math.cos(a),cy+r*Math.sin(a),z];if(p)I.line(p,q,col,lw);p=q;}
}
function archPts(x,y,z,w,h,capsule){
  const r=w/2,n=14,pts=[];
  if(capsule){for(let i=0;i<=n;i++){const a=Math.PI+i*Math.PI/n;pts.push([x+r+r*Math.cos(a),y,z+r+r*Math.sin(a)]);}}
  else pts.push([x,y,z],[x+w,y,z]);
  for(let i=0;i<=n;i++){const a=i*Math.PI/n;pts.push([x+r+r*Math.cos(a),y,z+h-r+r*Math.sin(a)]);}
  return pts;
}
function books(I,x0,x1,y,z,maxH,dd,seed){
  let x=x0,k=seed;
  while(x<x1-0.05){const bw=0.025+((k*7)%4)*0.01,bh=Math.min(maxH,0.15+((k*5)%5)*0.025);I.box(x,y,z,bw,dd,bh,BOOKS[k%BOOKS.length]);x+=bw+0.004;k++;if(k%6===0)x+=0.09;}
}

// 컨셉별 다리: 모던=플로팅 받침/슬레드, 북유럽=벌어진 원목 다리, 인더=U자 철제, 클래식=카브리올+골드 발, 재팬디=바닥 플랫폼/각목, 파스텔=볼·원기둥
function legsC(I,x,y,w,d,h,S,o={}){
  if(h<=0.004) return;
  const c=S.code, K=[[x,y,1,1],[x+w,y,-1,1],[x,y+d,1,-1],[x+w,y+d,-1,-1]];
  if(c==="MOD"){
    if(o.open)[x+0.02,x+w-0.04].forEach(xx=>{I.box(xx,y+0.03,0,0.02,0.02,h,S.leg);I.box(xx,y+0.03,0,0.02,d-0.06,0.015,S.leg);I.box(xx,y+d-0.05,0,0.02,0.02,h,S.leg);});
    else {I.box(x+0.06,y+0.06,0,w-0.12,d-0.12,h,"#2b2b2d");I.line([x+0.08,y+d-0.06,0.004],[x+w-0.08,y+d-0.06,0.004],"#ffd27a",3.5);I.line([x+w-0.06,y+0.08,0.004],[x+w-0.06,y+d-0.08,0.004],"#ffd27a",3.5);}
  } else if(c==="NRD"){
    K.forEach(([cx,cy,sx,sy])=>I.rod([cx+sx*0.08,cy+sy*0.08,h],[cx+sx*0.035,cy+sy*0.035,0],0.035,S.leg));
  } else if(c==="IND"){
    const fr=xx=>{I.box(xx,y+0.02,0,0.03,0.03,h,S.leg);I.box(xx,y+0.02,0,0.03,d-0.04,0.03,S.leg);I.box(xx,y+d-0.05,0,0.03,0.03,h,S.leg);};
    fr(x+0.02); if(o.open&&h>0.3) I.box(x+0.05,y+d/2-0.015,h*0.3,w-0.1,0.03,0.03,S.leg); fr(x+w-0.05);
  } else if(c==="CLS"){
    K.forEach(([cx,cy,sx,sy])=>{const t=[cx+sx*0.06,cy+sy*0.06,h],m=[cx+sx*0.1,cy+sy*0.1,h*0.5],b=[cx+sx*0.05,cy+sy*0.05,0.03];
      I.rod(t,m,0.05,S.frame);I.rod(m,b,0.035,S.frame);I.ball(b[0],b[1],0.022,0.022,GOLD);});
  } else if(c==="JPD"){
    if(o.open) K.forEach(([cx,cy,sx,sy])=>I.box(sx>0?cx+0.03:cx-0.1,sy>0?cy+0.03:cy-0.1,0,0.07,0.07,h,S.leg));
    else I.box(x+0.04,y+0.04,0,w-0.08,d-0.08,h,shade(S.frame,-0.25));
  } else {
    K.forEach(([cx,cy,sx,sy])=>{
      if(h>0.16) I.cyl(cx+sx*0.07,cy+sy*0.07,0,0.04,h,"#ffffff");
      else {const r=Math.max(0.03,Math.min(h/2+0.01,0.06));I.ball(cx+sx*(r+0.01),cy+sy*(r+0.01),r,r,"#ffffff");}
    });
  }
}

// 컨셉별 수납장 도어: 모던=손잡이 없는 홈, 북유럽=둥근 나무 노브, 인더=통풍 슬롯·리벳, 클래식=골드 몰딩 패널·왕관, 재팬디=세로 살, 파스텔=큰 원형 노브·물결 장식
function cab(I,x,y,z,w,d,h,M,cols,rows,S,o={}){
  const c=S.code; I.box(x,y,z,w,d,h,M);
  const g=c==="MOD"?0.006:0.015, fd=0.01, cw=(w-g*(cols+1))/cols, rh=(h-g*(rows+1))/rows, Y=y+d+fd+0.001;
  const fc=o.front||shade(M,c==="MOD"?0.03:0.07), dr=o.drawer??(rows>=cols);
  for(let r=rows-1;r>=0;r--) for(let k=0;k<cols;k++){
    const px=x+g+k*(cw+g), pz=z+g+r*(rh+g);
    I.box(px,y+d,pz,cw,fd,rh,fc);
    const kx=dr?px+cw/2:(k%2===0?px+cw-0.05:px+0.05), kz=dr?pz+rh*0.62:pz+rh*0.5;
    if(c==="MOD"){I.line([px+0.03,Y,pz+rh-0.014],[px+cw-0.03,Y,pz+rh-0.014],S.metal,1.6);
      I.line([px+cw*0.12,Y,pz+rh*0.18],[px+cw*0.42,Y,pz+rh*0.82],"rgba(255,255,255,.5)",2.4);I.line([px+cw*0.24,Y,pz+rh*0.18],[px+cw*0.4,Y,pz+rh*0.52],"rgba(255,255,255,.35)",1.2);}
    else if(c==="NRD") I.ball(kx,Y,kz,0.018,shade(S.leg,-0.1));
    else if(c==="IND"){
      for(let i=0;i<3&&rh>0.15;i++) I.line([px+cw*0.3,Y,pz+rh-0.04-i*0.025],[px+cw*0.7,Y,pz+rh-0.04-i*0.025],"rgba(0,0,0,.55)",1);
      [[px+0.015,pz+0.015],[px+cw-0.015,pz+0.015],[px+0.015,pz+rh-0.015],[px+cw-0.015,pz+rh-0.015]].forEach(([a,b])=>I.ball(a,Y,b,0.006,"#222"));
      if(dr) I.box(kx-0.05,Y,kz-0.01,0.1,0.012,0.02,"#1f1f1f"); else I.box(kx-0.01,Y,kz-0.08,0.02,0.012,0.16,"#1f1f1f");
    } else if(c==="CLS"){
      const m=Math.min(0.035,cw*0.12,rh*0.15), q=[[px+m,pz+m],[px+cw-m,pz+m],[px+cw-m,pz+rh-m],[px+m,pz+rh-m]];
      q.forEach((p,i)=>{const n=q[(i+1)%4];I.line([p[0],Y,p[1]],[n[0],Y,n[1]],GOLD,1);}); I.ball(kx,Y,kz,0.016,GOLD);
    } else if(c==="JPD"){
      for(let sx=px+0.03;sx<px+cw-0.015;sx+=0.035) I.line([sx,Y,pz+0.012],[sx,Y,pz+rh-0.012],shade(fc,-0.22),0.8);
      I.box(kx-0.03,Y,kz-0.01,0.06,0.006,0.02,"#4a3626");
    } else I.ball(kx,Y,kz,0.026,shade(M,-0.28));
  }
  let top=z+h;
  if(c==="IND"){I.box(x,y+d,z,0.02,0.014,h,"#1f1f1f");I.box(x+w-0.02,y+d,z,0.02,0.014,h,"#1f1f1f");}
  if(c==="CLS"&&!o.noCrown){I.box(x-0.02,y,top,w+0.04,d+0.035,0.035,M);I.line([x-0.02,y+d+0.036,top+0.017],[x+w+0.02,y+d+0.036,top+0.017],GOLD,1.2);top+=0.035;}
  if(c==="PST"&&!o.noTop){const n=Math.max(3,Math.round(w/0.13)),r=w/n/2;for(let i=0;i<n;i++)I.discY(x+r+i*2*r,y+d+fd,z+h,r,Math.min(r*0.7,0.06),shade(M,0.15),{half:true});}
  return top;
}
const crownH=S=>S.code==="CLS"?0.035:0;

function faucet(I,x,y,z,S,reach=0.14){
  const c=S.code,m=S.metal;
  if(c==="CLS"){I.cyl(x,y,z,0.025,0.03,m);I.rod([x,y,z+0.03],[x,y,z+0.24],0.022,m);I.rod([x,y,z+0.24],[x,y+reach,z+0.2],0.02,m);I.ball(x-0.06,y,z+0.05,0.022,m);I.ball(x+0.06,y,z+0.05,0.022,m);return;}
  if(c==="MOD"){I.box(x-0.015,y-0.015,z,0.03,0.03,0.26,m);I.box(x-0.015,y-0.015,z+0.23,0.03,reach,0.03,m);return;}
  I.cyl(x,y,z,0.018,0.22,m);I.rod([x,y,z+0.22],[x,y+reach,z+0.18],0.022,m);
  if(c==="PST") I.ball(x,y,z+0.24,0.03,m);
}
function decor(I,x,y,z,S,M){
  const c=S.code;
  if(c==="MOD"){I.cyl(x,y,z,0.035,0.22,"#ffffff");I.line([x,y,z+0.22],[x+0.04,y,z+0.4],"#4f7d4a",1.2);I.ball(x+0.04,y,z+0.41,0.022,"#e86f8a");}
  else if(c==="NRD"){I.cyl(x-0.05,y,z,0.03,0.13,"#f4f1ea");I.ball(x-0.05,y,z+0.15,0.012,BULB);I.cyl(x+0.05,y+0.03,z,0.04,0.07,"#c9a878");I.ball(x+0.05,y+0.03,z+0.12,0.055,LEAF[1]);}
  else if(c==="IND"){I.box(x-0.05,y-0.05,z,0.1,0.1,0.02,"#1f1f1f");I.ball(x,y,z+0.085,0.035,BULB);[[-1,1],[1,1],[1,-1]].forEach(([a,b])=>I.line([x+a*0.045,y+b*0.045,z+0.02],[x+a*0.045,y+b*0.045,z+0.15],"#1f1f1f",1.2));I.box(x-0.05,y-0.05,z+0.15,0.1,0.1,0.02,"#1f1f1f");I.line([x,y,z+0.17],[x,y,z+0.22],"#1f1f1f",1.2);}
  else if(c==="CLS"){I.cyl(x,y,z,0.05,0.02,GOLD);I.cyl(x,y,z+0.02,0.012,0.16,GOLD);I.rod([x-0.09,y,z+0.16],[x+0.09,y,z+0.16],0.016,GOLD);[-0.09,0.09,0].forEach(o=>{const e=o?0:0.04;I.cyl(x+o,y,z+0.17+e,0.013,0.08,"#fbf6ea");I.ball(x+o,y,z+0.27+e,0.013,BULB);});}
  else if(c==="JPD"){I.box(x-0.12,y-0.08,z,0.24,0.16,0.015,shade(S.frame,-0.25));I.ball(x-0.04,y,z+0.065,0.05,"#5d6b5a");I.line([x-0.04,y,z+0.115],[x-0.01,y,z+0.13],"#3a3a3a",1.5);I.cyl(x+0.06,y-0.03,z+0.015,0.025,0.04,"#e9e2d4");I.cyl(x+0.07,y+0.04,z+0.015,0.025,0.04,"#e9e2d4");}
  else {I.cyl(x,y,z,0.09,0.01,"#ffffff");I.cyl(x,y,z+0.01,0.07,0.06,shade(M,0.25));I.cyl(x,y,z+0.07,0.05,0.05,"#ffffff");I.ball(x,y,z+0.14,0.022,"#e0304e");}
}
function cage(I,cx,cy,z,r,hh,col){
  I.cyl(cx,cy,z+hh-0.03,r*0.35,0.04,"#1f1f1f");I.ball(cx,cy,z+hh*0.45,r*0.42,BULB);
  for(let i=0;i<8;i++){const a=i/8*2*Math.PI,ca=Math.cos(a),sa=Math.sin(a);
    I.line([cx+r*ca,cy+r*sa,z+hh*0.15],[cx+r*0.35*ca,cy+r*0.35*sa,z+hh-0.03],col,1.2);
    I.line([cx+r*ca,cy+r*sa,z+hh*0.15],[cx+r*0.4*ca,cy+r*0.4*sa,z],col,1.2);}
  arcLine(I,cx,cy,z+hh*0.15,r,col,1.2,true);
}
// 컨셉별 조명 갓: 모던=글로브, 북유럽=원뿔, 인더=케이지 전구, 클래식=주름 갓+골드, 재팬디=종이 랜턴, 파스텔=버섯
function headC(I,cx,cy,z,r,hh,S,M){
  const c=S.code;
  if(c==="MOD") I.ball(cx,cy,z+hh/2,Math.min(r,hh/2),"#fff4d6");
  else if(c==="NRD") I.cone(cx,cy,z,r,r*0.45,hh,M);
  else if(c==="IND") cage(I,cx,cy,z,r*0.8,hh,M);
  else if(c==="CLS"){I.cone(cx,cy,z,r,r*0.62,hh,M);for(let i=0;i<=8;i++){const a=-Math.PI/4+i*Math.PI/8;I.line([cx+r*Math.cos(a),cy+r*Math.sin(a),z],[cx+r*0.62*Math.cos(a),cy+r*0.62*Math.sin(a),z+hh],shade(M,-0.25),0.8);}arcLine(I,cx,cy,z,r,GOLD,2);}
  else if(c==="JPD"){I.cyl(cx,cy,z-0.015,r*0.5,0.015,M);I.cyl(cx,cy,z,r*0.85,hh,"#f8f3e6");for(let k=1;k<5;k++)arcLine(I,cx,cy,z+hh*k/5,r*0.85,"#d8cdb6",0.8);I.cyl(cx,cy,z+hh,r*0.5,0.015,M);}
  else {I.cone(cx,cy,z,r,r*0.7,hh*0.4,M);I.cone(cx,cy,z+hh*0.4,r*0.7,0,hh*0.6,M);for(let i=0;i<4;i++){const a=-0.3+i*0.6;I.ball(cx+r*0.6*Math.cos(a),cy+r*0.6*Math.sin(a),z+hh*(0.3+0.15*(i%2)),0.022,"#ffffff");}}
}
// 컨셉별 거울: 모던=프레임리스, 북유럽=아치, 인더=철제 격자, 클래식=골드 타원, 재팬디=원형/캡슐 원목, 파스텔=물결 테두리
function mirrorC(I,x,y,z,w,h,S,M){
  const c=S.code,G=GLASS;
  if(c==="MOD"){I.poly(rectY(x,y,z,w,h),M);I.poly(rectY(x+0.012,y+0.001,z+0.012,w-0.024,h-0.024),G);}
  else if(c==="NRD"){I.poly(archPts(x,y,z,w,h),M);I.poly(archPts(x+0.035,y+0.001,z+0.035,w-0.07,h-0.07),G);}
  else if(c==="IND"){I.poly(rectY(x,y,z,w,h),M);I.poly(rectY(x+0.025,y+0.001,z+0.025,w-0.05,h-0.05),G);
    I.line([x+w/2,y+0.002,z],[x+w/2,y+0.002,z+h],M,2.2);[1,2].forEach(k=>I.line([x,y+0.002,z+h*k/3],[x+w,y+0.002,z+h*k/3],M,2.2));}
  else if(c==="CLS"){I.discY(x+w/2,y,z+h/2,w/2,h/2,GOLD);I.discY(x+w/2,y+0.001,z+h/2,w/2-0.035,h/2-0.035,M);I.discY(x+w/2,y+0.002,z+h/2,w/2-0.06,h/2-0.06,G);
    I.ball(x+w/2,y+0.003,z+h,0.035,GOLD);[-1,1].forEach(s=>I.ell(x+w/2+s*0.06,y+0.003,z+h-0.02,0.035,GOLD,0.5));}
  else if(c==="JPD"){
    if(h>w*1.5){I.poly(archPts(x,y,z,w,h,true),M);I.poly(archPts(x+0.03,y+0.001,z+0.03,w-0.06,h-0.06,true),G);}
    else {I.discY(x+w/2,y,z+h/2,w/2,h/2,M);I.discY(x+w/2,y+0.001,z+h/2,w/2-0.03,h/2-0.03,G);}
  } else {
    const n=Math.max(12,Math.round((w+h)/0.06));
    for(let i=0;i<n;i++){const a=i/n*2*Math.PI;I.ball(x+w/2+(w/2-0.03)*Math.cos(a),y,z+h/2+(h/2-0.03)*Math.sin(a),0.04,M);}
    I.discY(x+w/2,y+0.001,z+h/2,w/2-0.03,h/2-0.03,M);I.discY(x+w/2,y+0.002,z+h/2,w/2-0.06,h/2-0.06,G);
  }
  I.line([x+w*0.28,y+0.004,z+h*0.3],[x+w*0.55,y+0.004,z+h*0.68],"rgba(255,255,255,.85)",1.5);
}
// 컨셉별 테이블: 북유럽·파스텔은 원형/타원 상판, 인더는 판재 무늬, 클래식은 골드 에이프런
function tableC(I,w,d,h,S,M,o={}){
  const c=S.code, t=c==="JPD"?0.06:c==="MOD"?0.035:0.045, round=o.round!==false&&(c==="NRD"||c==="PST");
  if(round&&c==="PST"){I.cyl(w/2,d/2,0,Math.min(w,d)*0.32,0.04,"#ffffff");I.cyl(w/2,d/2,0.04,0.06,h-t-0.04,"#ffffff");}
  else if(round) legsC(I,w*0.14,d*0.14,w*0.72,d*0.72,h-t,S);
  else legsC(I,0.03,0.03,w-0.06,d-0.06,h-t,S,{open:true});
  if(c==="CLS"){I.box(0.07,0.07,h-t-0.08,w-0.14,d-0.14,0.08,S.frame);I.line([0.07,d-0.069,h-t-0.04],[w-0.07,d-0.069,h-t-0.04],GOLD,1.2);}
  if(round) I.cyl(w/2,d/2,h-t,w/2,t,M,{sy:d/w});
  else {
    I.box(0,0,h-t,w,d,t,M);
    if(c==="MOD"){const vc=contrast(M,0.28);[[0.1,0.2,0.45,0.9],[0.35,0,0.7,0.6],[0.6,0.4,0.95,1],[0.5,0.15,0.62,0.3],[0.02,0.6,0.25,1]].forEach(([a,b,e,f])=>I.line([w*a,d*b,h+0.001],[w*e,d*f,h+0.001],vc,1.3));
      I.line([0,d+0.002,h-0.004],[w,d+0.002,h-0.004],S.metal,1.4);I.line([w+0.002,0,h-0.004],[w+0.002,d,h-0.004],S.metal,1.4);}
    if(c==="IND") for(let i=1;i<4;i++){const yy=d*i/4;I.line([0,yy,h+0.001],[w,yy,h+0.001],shade(M,-0.3),1);I.line([w+0.001,yy,h-t],[w+0.001,yy,h],shade(M,-0.3),1);}
    if(c==="CLS") I.line([0,d+0.001,h-t/2],[w,d+0.001,h-t/2],GOLD,1.2);
    if(c==="JPD") I.line([0,d+0.001,h-0.015],[w,d+0.001,h-0.015],shade(M,-0.2),0.8);
  }
}
function bedding(I,x,y,z,w,d,o={}){
  I.box(x,y,z,w,d,0.2,o.sheet||"#fbfaf6");
  const tz=z+0.2,n=w>1.2?2:1,pw=(w-0.2-(n-1)*0.06)/n;
  for(let i=0;i<n;i++) I.box(x+0.1+i*(pw+0.06),y+0.05,tz,pw,0.3,0.1,o.pillow||"#ffffff");
  if(o.deco) for(let i=0;i<n;i++) I.box(x+0.2+i*(pw+0.06),y+0.22,tz,pw-0.2,0.1,0.14,o.deco);
  I.box(x-0.01,y+0.5,tz-0.12,w+0.02,d-0.5,0.14,o.blanket);
  if(o.stripe) [0.18,0.32].forEach(fr=>{const yy=y+0.5+(d-0.5)*fr;I.line([x-0.01,yy,tz+0.021],[x+w+0.01,yy,tz+0.021],o.stripe,1.4);I.line([x+w+0.011,yy,tz-0.12],[x+w+0.011,yy,tz+0.02],o.stripe,1.4);});
}

/* ================= 가구별 컨셉 디자인 ================= */
const BED=(I,w,d,h,S,M)=>{
  const c=S.code;
  if(c==="MOD"){ // 플로팅 플랫폼 + 낮은 패널 헤드보드 + 하단 LED
    I.box(0,0,0,w,0.1,h+0.1,M);
    for(let x=0.1;x<w-0.05;x+=0.1) I.line([x,0.101,0.32],[x,0.101,h+0.06],shade(M,-0.22),1);
    I.line([0,0.101,h+0.099],[w,0.101,h+0.099],S.metal,2);I.line([w+0.001,0,h+0.099],[w+0.001,0.1,h+0.099],S.metal,2);
    legsC(I,0,0.1,w,d-0.1,0.1,S); I.box(0,0.1,0.1,w,d-0.1,0.16,M);
    I.line([0,d+0.002,0.25],[w,d+0.002,0.25],S.metal,1.6);I.line([w+0.002,0.1,0.25],[w+0.002,d,0.25],S.metal,1.6);
    bedding(I,0.05,0.12,0.26,w-0.1,d-0.16,{blanket:lum(M)>0.6?"#ffffff":"#4a4b50",pillow:"#ffffff",deco:contrast(M,0.15)});
    I.box(0.03,d-0.62,0.44,w-0.06,0.36,0.035,"#c9ae7a");I.box(w-0.025,d-0.62,0.27,0.012,0.36,0.17,"#c9ae7a");
  } else if(c==="NRD"){ // 원목 살 헤드보드 + 벌어진 다리, 패브릭이 컨셉 컬러
    const f=S.frame;
    I.box(0,0,0,0.05,0.05,h,f); I.box(0.05,0,0.35,w-0.1,0.05,0.08,f);
    for(let x=0.12;x<w-0.1;x+=0.09) I.box(x,0.01,0.43,0.04,0.03,h-0.51,f);
    I.box(0,0,h-0.08,w,0.05,0.08,f); I.box(w-0.05,0,0,0.05,0.05,h,f);
    legsC(I,0,0.05,w,d-0.05,0.22,S); I.box(0,0.05,0.22,w,d-0.05,0.12,f);
    bedding(I,0.03,0.07,0.34,w-0.06,d-0.1,{blanket:M,stripe:"#ffffff"});
  } else if(c==="IND"){ // 철제 파이프 헤드보드·풋보드
    I.cyl(0.03,0.03,0,0.03,h,M); I.hcyl("x",0.03,w-0.03,0.03,0.45,0.02,M);
    for(let x=0.17;x<w-0.1;x+=0.14) I.cyl(x,0.03,0.45,0.012,h-0.5,M,{top:false});
    I.hcyl("x",0.03,w-0.03,0.03,h-0.04,0.022,M); I.cyl(w-0.03,0.03,0,0.03,h,M);
    legsC(I,0,0.06,w,d-0.12,0.2,S); I.box(0,0.06,0.2,w,d-0.12,0.1,M);
    bedding(I,0.03,0.08,0.3,w-0.06,d-0.16,{sheet:"#ecebe7",blanket:"#8b8a83",pillow:"#f2f1ed",stripe:shade(M,0.1)});
    I.cyl(0.03,d-0.03,0,0.03,0.6,M); I.hcyl("x",0.03,w-0.03,d-0.03,0.55,0.022,M); I.cyl(w-0.03,d-0.03,0,0.03,0.6,M);
  } else if(c==="CLS"){ // 아치형 버튼 터프팅 헤드보드 + 골드 테두리 + 풋보드
    const hb=0.1, hh=h*0.78, N=16;
    I.box(0,0,0,w,hb,hh,M);
    const arch=[...Array(N+1)].map((_,i)=>[w*i/N,hb,hh+(h-hh)*Math.sin(Math.PI*i/N)]);
    I.poly(arch.concat([[w,hb,hh],[0,hb,hh]]),M);
    for(let i=0;i<N;i++) I.line([arch[i][0],hb+0.002,arch[i][2]],[arch[i+1][0],hb+0.002,arch[i+1][2]],GOLD,2);
    I.line([0.005,hb+0.002,0.35],[0.005,hb+0.002,hh],GOLD,2); I.line([w-0.005,hb+0.002,0.35],[w-0.005,hb+0.002,hh],GOLD,2);
    for(let z=0.62,r=0;z<h-0.06;z+=0.1,r++) for(let x=0.08+(r%2)*0.06;x<w-0.06;x+=0.12) if(z<hh+(h-hh)*Math.sin(Math.PI*x/w)-0.06) I.ball(x,hb+0.003,z,0.012,shade(M,-0.35));
    legsC(I,0,hb,w,d-hb-0.06,0.16,S); I.box(0,hb,0.16,w,d-hb-0.06,0.16,S.frame);
    bedding(I,0.03,hb+0.02,0.32,w-0.06,d-hb-0.1,{blanket:S.prn?"#ffdfe9":"#f3ecdc",pillow:S.prn?"#fff5f8":undefined,deco:M,stripe:GOLD});
    I.box(0,d-0.06,0,w,0.06,0.58,S.frame); I.line([0,d+0.001,0.5],[w,d+0.001,0.5],GOLD,1.5);
    [0.03,w-0.03].forEach(x=>I.ball(x,d-0.03,0.62,0.035,GOLD));
  } else if(c==="JPD"){ // 바닥형 원목 플랫폼, 매트리스 둘레로 나무가 보임
    I.box(0,0,0,w,0.06,h,M);
    for(let z=0.25;z<h-0.03;z+=0.07) I.line([0.02,0.061,z],[w-0.02,0.061,z],shade(M,-0.22),1);
    legsC(I,0,0.06,w,d-0.06,0.03,S); I.box(0,0.06,0.03,w,d-0.06,0.12,M);
    bedding(I,0.14,0.12,0.15,w-0.28,d-0.3,{sheet:"#f6f2ea",pillow:"#f6f2ea",blanket:"#e6dccb",stripe:shade(M,-0.05)});
    I.box(w-0.12,d-0.3,0.15,0.09,0.13,0.025,BOOKS[1]); I.cyl(0.07,d-0.12,0.15,0.03,0.06,"#e9e2d4");
  } else { // 구름 모양 헤드보드 + 볼 다리 + 곰인형
    I.box(0,0,0,w,0.08,h*0.62,M);
    const n=w>1.2?4:3, r=w/(2*n);
    for(let i=0;i<n;i++) I.discY(r+i*2*r,0.08,h*0.62,r*1.02,h*0.38,M,{half:true});
    [[0.2,0.5],[0.5,0.7],[0.8,0.45]].forEach(([fx,fz])=>I.ball(w*fx,0.082,h*fz,0.025,"#ffffff"));
    legsC(I,0,0.08,w,d-0.08,0.1,S); I.box(0,0.08,0.1,w,d-0.08,0.18,M);
    bedding(I,0.04,0.1,0.28,w-0.08,d-0.14,{blanket:"#ffffff",pillow:shade(M,0.35),stripe:M});
    const tx=w*0.78; I.ball(tx-0.05,0.53,0.7,0.03,"#e8c88e"); I.ball(tx+0.05,0.53,0.7,0.03,"#e8c88e"); I.ball(tx,0.55,0.62,0.08,"#f3d9a4");
  }
};
const SOFA=(n,o={})=>(I,w,d,h,S,M)=>{
  const c=S.code;
  // [다리높이, 팔걸이 폭, 팔걸이 높이, 등받이 두께]
  const P={MOD:[0.1,0.08,0.2,0.18],NRD:[0.18,0.1,0.24,0.2],IND:[0.12,0.15,0.28,0.2],CLS:[0.12,0.16,null,0.2],JPD:[0.03,0.07,0.12,0.16],PST:[0.08,0.16,0.22,0.2]}[c];
  const [lh,a,ah,bd]=P, bz=lh+0.18, armH=o.wing?0.26:(ah??(h-bz)), fab=c==="JPD"?S.textile:M, cw=(w-2*a)/n;
  const tp={MOD:"#c9ae7a",NRD:"#d9a441",IND:"#c8b89a",CLS:GOLD,JPD:"#8a9a7b",PST:"#ffffff"}[c];
  const arm=x=>{
    if(o.wing) I.box(x,bd,bz,a,0.22,h-bz,M);
    if(c==="PST") I.hcyl("y",bd*0.5,d,x+a/2,bz+0.06,a/2+0.02,M);
    else if(c==="CLS"){I.box(x,bd,bz,a,d-bd,armH-a/2,M);I.hcyl("y",bd,d,x+a/2,bz+armH-a/2,a/2+0.015,M);I.line([x+0.01,d+0.002,bz+0.03],[x+a-0.01,d+0.002,bz+0.03],GOLD,1.4);}
    else {I.box(x,bd,bz,a,d-bd,armH,c==="JPD"?M:fab); if(c==="NRD") I.box(x-0.005,bd,bz+armH,a+0.01,d-bd+0.01,0.035,S.frame);}
  };
  legsC(I,0,0,w,d,lh,S,{open:c==="MOD"});
  I.box(0,0,lh,w,d,0.18,c==="JPD"?M:fab);
  if(c==="PST"){const bh=(h-bz)*0.55,k=Math.max(2,n+1),r=w/(2*k);I.box(0,0,bz,w,bd,bh,M);for(let i=0;i<k;i++)I.discY(r+i*2*r,bd,bz+bh,r*1.02,h-bz-bh,M,{half:true});}
  else I.box(0,0,bz,w,bd,h-bz,c==="JPD"?M:fab);
  if(c==="IND") for(let z=bz+0.08;z<h-0.03;z+=0.08) I.line([a,bd+0.002,z],[w-a,bd+0.002,z],shade(M,-0.35),1);
  if(c==="CLS") for(let z=bz+0.1,r=0;z<h-0.05;z+=0.09,r++) for(let x=a+0.06+(r%2)*0.06;x<w-a-0.02;x+=0.12) I.ball(x,bd+0.003,z,0.011,shade(M,-0.4));
  arm(0);
  if(c==="NRD"||c==="JPD") for(let i=0;i<n;i++) I.box(a+i*cw+0.01,bd,bz,cw-0.02,0.14,(h-bz)*0.85,shade(fab,0.05));
  if(c==="MOD"){for(let x=a+0.08;x<w-a-0.02;x+=0.1)I.line([x,bd+0.002,bz+0.04],[x,bd+0.002,h-0.03],shade(M,-0.2),0.9);
    I.box(a,bd,bz,w-2*a,d-bd,0.1,shade(M,0.06));for(let i=1;i<n;i++)I.line([a+i*cw,bd,bz+0.101],[a+i*cw,d,bz+0.101],"rgba(0,0,0,.3)",1);
    I.line([0,d+0.002,lh+0.015],[w,d+0.002,lh+0.015],S.metal,1.8);}
  else {const sy=(c==="NRD"||c==="JPD")?bd+0.12:bd;for(let i=0;i<n;i++)I.box(a+i*cw+0.01,sy,bz,cw-0.02,d-sy-0.01,c==="PST"?0.14:0.12,shade(fab,0.1));}
  if(n>1){I.box(a+0.04,bd+0.02,bz+0.1,0.32,0.12,0.3,tp);I.box(w-a-0.36,bd+0.02,bz+0.1,0.32,0.12,0.3,tp);}
  arm(w-a);
  if(c==="MOD"){I.line([0,d+0.002,bz+armH],[a,d+0.002,bz+armH],S.metal,1.6);I.line([w-a,d+0.002,bz+armH],[w,d+0.002,bz+armH],S.metal,1.6);I.line([w+0.002,bd,lh+0.015],[w+0.002,d,lh+0.015],S.metal,1.8);}
};
const CHAIR=(I,w,d,h,S,M)=>{
  const c=S.code, sz=h*0.53;
  if(c==="MOD"){ // 슬레드 다리 + 기울어진 원판 등받이
    legsC(I,0,0,w,d,sz,S,{open:true});I.box(0,0,sz,w,d,0.02,S.metal);I.box(0.01,0.01,sz+0.02,w-0.02,d-0.02,0.05,M);I.poly([[0.03,0.04,sz+0.07],[w-0.03,0.04,sz+0.07],[w-0.03,0,h],[0.03,0,h]],shade(M,-0.04));
    for(let x=0.08;x<w-0.04;x+=0.07)I.line([x,0.03,sz+0.09],[x,0.003,h-0.02],shade(M,-0.22),0.8);I.line([0.03,0.001,h],[w-0.03,0.001,h],S.metal,1.4);
  } else if(c==="NRD"){ // 스핀들(살) 등받이
    const f=S.frame;legsC(I,0,0,w,d,sz,S);I.box(0,0,sz,w,d,0.035,f);
    I.box(0.02,0.005,sz,0.03,0.03,h-sz,f);for(let k=1;k<5;k++)I.box(0.02+k*(w-0.07)/5,0.012,sz+0.035,0.014,0.014,h-sz-0.1,f);
    I.box(0,0,h-0.07,w,0.04,0.07,f);I.box(w-0.05,0.005,sz,0.03,0.03,h-sz,f);I.box(0.03,0.06,sz+0.035,w-0.06,d-0.09,0.035,M);
  } else if(c==="IND"){ // 철제 카페 의자
    [[0,0,1,1],[w,0,-1,1],[0,d,1,-1],[w,d,-1,-1]].forEach(([x,y,sx,sy])=>I.rod([x+sx*0.06,y+sy*0.06,sz],[x+sx*0.025,y+sy*0.025,0],0.03,M));
    I.box(0,0,sz,w,d,0.03,M);I.box(0.03,0,sz+0.03,w-0.06,0.025,h-sz-0.03,M);
    for(let k=0;k<3;k++)I.line([w*0.3,0.026,h-0.06-k*0.035],[w*0.7,0.026,h-0.06-k*0.035],"rgba(0,0,0,.6)",1.4);
  } else if(c==="CLS"){ // 카브리올 다리 + 골드 타원 메달리온 등받이
    legsC(I,0,0,w,d,sz,S);I.box(0,0,sz,w,d,0.07,M);I.line([0,d+0.001,sz+0.02],[w,d+0.001,sz+0.02],GOLD,1.2);
    I.box(0.03,0.01,sz+0.07,0.035,0.035,h-sz-0.12,S.frame);I.box(w-0.065,0.01,sz+0.07,0.035,0.035,h-sz-0.12,S.frame);
    const mz=(sz+0.07+h)/2;I.discY(w/2,0.03,mz,w*0.4,(h-sz-0.07)/2,GOLD);I.discY(w/2,0.031,mz,w*0.4-0.025,(h-sz-0.07)/2-0.025,M);
  } else if(c==="JPD"){ // 각목 다리 + 라탄 엮음 좌판 + 넓은 등받이 레일
    legsC(I,0,0,w,d,sz,S,{open:true});I.box(0,0,sz,w,d,0.035,M);I.top(0.05,0.05,sz+0.036,w-0.1,d-0.1,"#d9c49a");
    for(let k=0.07;k<w-0.05;k+=0.04)I.line([k,0.05,sz+0.037],[k,d-0.05,sz+0.037],"#b39a6a",0.7);
    for(let k=0.07;k<d-0.05;k+=0.04)I.line([0.05,k,sz+0.037],[w-0.05,k,sz+0.037],"#b39a6a",0.7);
    I.box(0.03,0.01,sz+0.035,0.035,0.035,h-sz-0.035,M);I.box(w/2-0.04,0.015,sz+0.035,0.08,0.02,h-sz-0.12,M);I.box(0,0,h-0.08,w,0.045,0.08,M);I.box(w-0.065,0.01,sz+0.035,0.035,0.035,h-sz-0.035,M);
  } else { // 원기둥 다리 + 동그란 좌판·등받이
    legsC(I,0,0,w,d,sz,S);I.box(w/2-0.02,0.02,sz,0.04,0.03,0.12,"#ffffff");const r2=(h-sz-0.1)/2;
    I.discY(w/2,0.035,h-r2,w*0.44,r2,M);I.ball(w/2,0.037,h-r2,0.03,"#ffffff");I.cyl(w/2,d/2,sz,w/2,0.06,M,{sy:d/w});
  }
};
const BOOKCASE=n=>(I,w,d,h,S,M)=>{
  const c=S.code;
  if(c==="IND"){ // 파이프 + 러스틱 판재 오픈 선반
    I.cyl(0.03,0.03,0,0.02,h,M); I.cyl(w-0.03,0.03,0,0.02,h,M);
    for(let i=0;i<n;i++){const z=i*(h-0.035)/(n-1);I.box(0,0,z,w,d,0.035,S.frame);I.line([0,d+0.001,z+0.017],[w,d+0.001,z+0.017],shade(S.frame,-0.3),0.8);
      if(i<n-1) books(I,0.07,w-0.07,0.05,z+0.035,h/(n-1)-0.08,d-0.12,i*3+1);}
    I.cyl(0.03,d-0.03,0,0.02,h,M); I.cyl(w-0.03,d-0.03,0,0.02,h,M); return;
  }
  let z0=0, top=h;
  if(c==="NRD"){legsC(I,0,0,w,d,0.15,S);z0=0.15;}
  if(c==="PST"){legsC(I,0,0,w,d,0.06,S);z0=0.06;}
  if(c==="CLS"){I.box(-0.02,0,0,w+0.04,d+0.03,0.08,M);z0=0.08;top=h-0.04;}
  if(c==="JPD"){I.box(0.04,0.04,0,w-0.08,d-0.08,0.03,shade(M,-0.25));z0=0.03;}
  const H=top-z0, t=0.03, sp=H/n;
  I.box(0,0,z0,w,0.02,H,shade(M,-0.12));
  if(c==="JPD") for(let x=0.05;x<w;x+=0.05) I.line([x,0.021,z0],[x,0.021,z0+H],shade(M,-0.3),0.7);
  I.box(0,0,z0,t,d,H,M);
  for(let i=0;i<n;i++){
    const z=z0+i*sp; I.box(t,0.02,z,w-2*t,d-0.02,0.025,M);
    if(c==="CLS"&&i===0){cab(I,t,0.02,z+0.025,w-2*t,d-0.04,sp-0.03,M,2,1,S,{noCrown:true});continue;}
    if(c==="MOD"){const dx=t+(w-2*t)*(i%2?0.38:0.62);books(I,t+0.02,dx-0.01,0.04,z+0.025,sp-0.07,d-0.1,i*3+1);I.box(dx,0.02,z+0.025,0.02,d-0.02,sp-0.025,M);
      if(i%2) I.cyl((dx+w-t)/2+0.01,d/2,z+0.025,0.05,0.16,"#ffffff"); else I.box(dx+0.02,d-0.02,z+0.025,w-t-dx-0.02,0.012,sp-0.025,shade(M,0.05));}
    else if(c==="JPD"&&i%2===0){books(I,t+0.02,w*0.5,0.04,z+0.025,sp-0.07,d-0.1,i*3+1);const bx=w*0.55,bw=w-t-0.03-bx;I.box(bx,0.05,z+0.025,bw,d-0.08,sp*0.55,"#c9a878");
      for(let k=0.02;k<bw;k+=0.03)I.line([bx+k,d-0.029,z+0.03],[bx+k,d-0.029,z+0.02+sp*0.55],"#9c7a4c",0.7);}
    else books(I,t+0.02,w-t-0.02,0.04,z+0.025,sp-0.07,d-0.1,i*3+1);
  }
  I.box(w-t,0,z0,t,d,H,M); I.box(0,0,top-0.025,w,d,0.025,M);
  if(c==="CLS"){I.box(-0.03,0,top,w+0.06,d+0.04,0.04,M);I.line([-0.03,d+0.041,top+0.02],[w+0.03,d+0.041,top+0.02],GOLD,1.3);I.line([-0.02,d+0.031,0.04],[w+0.02,d+0.031,0.04],GOLD,1.2);}
  if(c==="PST") I.discY(w/2,d,top,w/2,w*0.3,M,{half:true});
  if(c==="NRD"){I.cyl(w*0.75,d/2,top,0.06,0.12,"#ffffff");I.ball(w*0.75,d/2,top+0.2,0.09,LEAF[1]);}
};
const lampTable=(I,w,d,h,S,M)=>{
  const c=S.code,cx=w/2,cy=d/2,r=w*0.48,hh=c==="MOD"?2*r:h*0.45,pz=h-hh;
  if(c==="MOD"){I.box(cx-0.07,cy-0.07,0,0.14,0.14,0.02,S.leg);I.box(cx-0.006,cy-0.006,0.02,0.012,0.012,pz,S.leg);}
  else if(c==="NRD"){I.cyl(cx,cy,0,0.07,0.03,S.frame);I.cone(cx,cy,0.03,0.06,0.03,pz-0.03,S.frame);}
  else if(c==="IND"){I.cyl(cx,cy,0,0.08,0.02,S.leg);I.rod([cx,cy,0.02],[cx-0.05,cy,pz*0.6],0.018,S.leg);I.rod([cx-0.05,cy,pz*0.6],[cx,cy,pz],0.018,S.leg);I.ball(cx-0.05,cy,pz*0.6,0.018,"#777777");}
  else if(c==="CLS"){I.cyl(cx,cy,0,0.07,0.025,GOLD);I.cyl(cx,cy,0.025,0.014,pz,GOLD);I.ball(cx,cy,pz*0.45,0.035,GOLD);}
  else if(c==="JPD"){I.ball(cx,cy,0.08,0.08,M);I.cyl(cx,cy,0.15,0.008,pz-0.15,"#3a3a3a");}
  else I.cone(cx,cy,0,0.07,0.04,pz,"#ffffff");
  headC(I,cx,cy,pz,r,hh,S,M);
};

const BUILD = {
  BED_S:BED, BED_K:BED,
  NIGHT:(I,w,d,h,S,M)=>{const lh=S.code==="JPD"?0.03:0.14;legsC(I,0,0,w,d,lh,S);const t=cab(I,0,0,lh,w,d,h-lh-crownH(S),M,1,2,S);I.at(w*0.27,d*0.15,t,()=>lampTable(I,0.2,0.2,0.32,S,contrast(M,0.2)));},
  WARD:(I,w,d,h,S,M)=>{const c=S.code,lh=c==="MOD"?0.06:c==="JPD"?0.04:0.12;legsC(I,0,0,w,d,lh,S);cab(I,0,0,lh,w,d,h-lh-crownH(S),M,2,1,S);},
  CHEST:(I,w,d,h,S,M)=>{const lh=S.code==="JPD"?0.03:0.12;legsC(I,0,0,w,d,lh,S);const t=cab(I,0,0,lh,w,d,h-lh-crownH(S),M,1,5,S);I.box(w*0.12,d*0.25,t,0.22,0.16,0.04,BOOKS[3]);decor(I,w*0.72,d*0.5,t,S,M);},
  VANITY:(I,w,d,h,S,M)=>{legsC(I,0,0,w,d,0.6,S,{open:true});cab(I,0,0,0.6,w,d,0.15,M,2,1,S,{noCrown:true,noTop:true,drawer:true});
    I.box(w/2-0.02,0.03,0.75,0.04,0.02,0.06,shade(M,-0.2));mirrorC(I,w*0.18,0.05,0.78,w*0.64,h-0.78,S,M);
    I.cyl(w*0.78,d*0.65,0.75,0.025,0.08,"#f3c6d0");I.ball(w*0.78,d*0.65,0.85,0.018,GOLD);I.cyl(w*0.14,d*0.6,0.75,0.04,0.02,"#ffffff");},
  MIRROR:(I,w,d,h,S,M)=>{if(S.code==="MOD"||S.code==="IND")I.box(0,0,0,w,d,h,M);else I.rod([w/2,-0.3,0],[w/2,d,h*0.6],0.03,shade(M,-0.2));mirrorC(I,0,d,0,w,h,S,M);},
  LAMP_T:lampTable,
  SOFA2:SOFA(2), SOFA3:SOFA(3),
  ARM:(I,w,d,h,S,M)=>SOFA(1,{wing:S.code==="CLS"})(I,w,d,h,S,M),
  COFFEE:(I,w,d,h,S,M)=>{tableC(I,w,d,h,S,M);I.box(w*0.22,d*0.3,h,0.24,0.17,0.03,BOOKS[1]);I.box(w*0.24,d*0.32,h+0.03,0.2,0.14,0.025,BOOKS[2]);decor(I,w*0.68,d*0.5,h,S,M);},
  SIDE:(I,w,d,h,S,M)=>{tableC(I,w,d,h,S,M);decor(I,w/2,d/2,h,S,M);},
  TVST:(I,w,d,h,S,M)=>{const c=S.code,lh=c==="MOD"?0.06:c==="JPD"?0.03:0.12;legsC(I,0,0,w,d,lh,S);const t=cab(I,0,0,lh,w,d,h-lh-crownH(S),M,3,1,S);I.box(w*0.08,d*0.3,t,0.25,0.15,0.04,BOOKS[0]);decor(I,w*0.85,d*0.5,t,S,M);},
  TV:(I,w,d,h,S,M)=>{
    const c=S.code, scr=z0=>{I.box(0,0,z0,w,d,h-z0,M);I.box(0.03,d,z0+0.03,w-0.06,0.003,h-z0-0.06,"#22303f");I.line([w*0.6,d+0.004,h-0.08],[w*0.78,d+0.004,z0+0.12],"rgba(255,255,255,.22)",2);};
    if(c==="NRD"||c==="IND"){const col=c==="NRD"?S.frame:S.leg;I.rod([w/2,-0.3,0],[w/2,0,h],0.035,col);scr(0.32);I.box(w*0.04,d,0.29,w*0.92,0.06,0.03,col);
      I.rod([w*0.1,d+0.25,0],[w*0.14,d+0.02,0.32],0.035,col);I.rod([w*0.9,d+0.25,0],[w*0.86,d+0.02,0.32],0.035,col);return;}
    if(c==="JPD"){scr(0.06);[0.12,0.82].forEach(f=>I.box(w*f,-0.1,0,0.06,d+0.2,0.06,shade(M,-0.2)));return;}
    if(c==="PST"){[0.32,0.68].forEach(f=>{I.rod([w*0.5,d/2,h],[w*f,d/2,h+0.3],0.015,"#ffffff");I.ball(w*f,d/2,h+0.3,0.03,"#ffffff");});legsC(I,0.1,-0.05,w-0.2,d+0.1,0.08,S);scr(0.08);return;}
    const st=c==="CLS"?GOLD:S.leg;I.box(w*0.33,-0.08,0,w*0.34,0.24,0.025,st);I.box(w*0.47,0,0.025,w*0.06,0.03,0.1,st);scr(0.12);
    if(c==="CLS"){const g=0.04;I.box(-g,d,0.12-g,g,0.02,h-0.12+2*g,GOLD);I.box(-g,d,0.12-g,w+2*g,0.02,g,GOLD);I.box(-g,d,h,w+2*g,0.02,g,GOLD);I.box(w,d,0.12-g,g,0.02,h-0.12+2*g,GOLD);}
  },
  RUG:(I,w,d,h,S,M)=>{
    const c=S.code,z=0.016,T=(x,y,ww,dd,col)=>I.top(x,y,z,ww,dd,col);
    if(c==="PST"){I.cyl(w/2,d/2,0,w/2,0.015,M,{sy:d/w});I.cyl(w/2,d/2,0.015,w*0.36,0.001,shade(M,0.35),{sy:d/w});I.cyl(w/2,d/2,0.016,w*0.2,0.001,"#ffffff",{sy:d/w});return;}
    I.box(0,0,0,w,d,0.015,M);
    if(c==="MOD"){T(w*0.08,d*0.12,w*0.3,d*0.76,shade(M,-0.25));T(w*0.42,d*0.12,w*0.12,d*0.76,contrast(M,0.45));T(w*0.58,d*0.55,w*0.34,d*0.33,shade(M,0.3));}
    else if(c==="NRD"){T(0.1,0.1,w-0.2,d-0.2,shade(M,0.25));const k=8,st=(w-0.3)/k;
      [d*0.35,d*0.65].forEach(yy=>{for(let i=0;i<k;i++){I.line([0.15+i*st,yy-0.08,z+0.001],[0.15+(i+0.5)*st,yy+0.08,z+0.001],shade(M,-0.35),1.2);I.line([0.15+(i+0.5)*st,yy+0.08,z+0.001],[0.15+(i+1)*st,yy-0.08,z+0.001],shade(M,-0.35),1.2);}});
      for(let y=0.05;y<d;y+=0.06){I.line([w,y,0.008],[w+0.06,y,0],shade(M,-0.1),1);I.line([-0.06,y,0],[0,y,0.008],shade(M,-0.1),1);}}
    else if(c==="IND"){T(0.06,0.06,w-0.12,d-0.12,shade(M,0.12));[[0.15,0.25,0.4,0.2],[1.1,0.75,0.5,0.25],[0.7,0.15,0.3,0.15],[0.4,0.9,0.35,0.18]].forEach(([x,y,a,b])=>T(x,y,a,b,shade(M,0.26)));}
    else if(c==="CLS"){T(0.06,0.06,w-0.12,d-0.12,GOLD);T(0.12,0.12,w-0.24,d-0.24,shade(M,-0.15));T(0.18,0.18,w-0.36,d-0.36,M);
      const dia=(x,y,s,col)=>I.poly([[x-0.38*s,y,z+0.002],[x,y-0.3*s,z+0.002],[x+0.38*s,y,z+0.002],[x,y+0.3*s,z+0.002]],col);
      dia(w/2,d/2,1,GOLD);dia(w/2,d/2,0.6,shade(M,0.35));dia(w/2,d/2,0.25,GOLD);[[0.32,0.3],[w-0.32,0.3],[0.32,d-0.3],[w-0.32,d-0.3]].forEach(([x,y])=>dia(x,y,0.2,GOLD));}
    else {T(0.05,0.05,w-0.1,d-0.1,shade(M,0.18));for(let y=0.08;y<d-0.06;y+=0.035)I.line([0.05,y,z+0.001],[w-0.05,y,z+0.001],shade(M,0.05),0.6);
      I.line([w/2,0.05,z+0.002],[w/2,d-0.05,z+0.002],shade(M,-0.35),1.2);[0.05,d-0.05].forEach(y=>I.line([0.05,y,z+0.002],[w-0.05,y,z+0.002],shade(M,-0.4),2));}
  },
  SHELF:BOOKCASE(5),
  FLOOR_L:(I,w,d,h,S,M)=>{
    const c=S.code,cx=w/2,cy=d/2,r=w*0.45;
    if(c==="JPD"){I.box(cx-0.13,cy-0.13,0,0.26,0.26,0.05,M);I.cyl(cx,cy,0.05,0.12,h-0.1,"#f8f3e6");for(let k=1;k<10;k++)arcLine(I,cx,cy,0.05+(h-0.1)*k/10,0.12,"#d8cdb6",0.8);I.box(cx-0.13,cy-0.13,h-0.05,0.26,0.26,0.05,M);return;}
    if(c==="NRD"||c==="IND"){const col=c==="NRD"?S.frame:S.leg,A=[cx,cy,h*0.6];I.rod([cx,-0.02,0],A,0.025,col);I.rod([-0.02,d,0],A,0.025,col);I.rod([w+0.02,d,0],A,0.025,col);
      if(c==="NRD") I.cone(cx,cy,h*0.6,r,r*0.4,h*0.4,M); else {I.hcyl("y",cy-0.12,cy+0.12,cx,h*0.75,r*0.6,M);I.discY(cx,cy+0.121,h*0.75,r*0.42,r*0.42,BULB);}
      return;}
    const pz=c==="MOD"?h-2*r:h*0.72;
    if(c==="MOD"){I.cyl(cx,cy,0,0.15,0.02,S.leg);I.cyl(cx,cy,0.02,0.008,pz,S.leg);}
    else if(c==="CLS"){I.cyl(cx,cy,0,0.15,0.03,GOLD);I.cyl(cx,cy,0.03,0.015,pz,GOLD);[0.3,0.6].forEach(f=>I.ball(cx,cy,pz*f,0.03,GOLD));}
    else {I.cyl(cx,cy,0,0.14,0.04,"#ffffff");I.cone(cx,cy,0.04,0.05,0.035,pz-0.04,"#ffffff");}
    headC(I,cx,cy,pz,r,h-pz,S,M);
  },
  PLANT:(I,w,d,h,S,M)=>{
    const c=S.code,cx=w/2,cy=d/2,soil="#4a3a2a";
    if(c==="MOD"){ // 원통 화분 + 산세베리아
      const ph=h*0.38;I.cyl(cx,cy,0,w*0.3,ph,M,{topCol:soil});
      [[-0.06,-0.04,0.95,-0.03],[0.05,-0.05,0.8,0.03],[-0.01,-0.01,1,0],[0.07,0.02,0.7,0.06],[-0.07,0.04,0.78,-0.05],[0.02,0.05,0.88,0.02]].forEach(([dx,dy,f,ln],i)=>{
        const bx=cx+dx,by=cy+dy,tz=ph+(h-ph)*f;I.poly([[bx-0.028,by,ph],[bx+0.028,by,ph],[bx+ln+0.006,by,tz],[bx+ln-0.006,by,tz]],LEAF[i%4]);I.line([bx-0.024,by,ph],[bx+ln-0.005,by,tz],"#d6c65a",0.9);});
    } else if(c==="NRD"){ // 라탄 바구니 + 떡갈고무나무
      const ph=h*0.3;I.cyl(cx,cy,0,w*0.32,ph,M,{topCol:soil});for(let k=1;k<5;k++)arcLine(I,cx,cy,ph*k/5,w*0.32,shade(M,-0.2),0.8);
      I.rod([cx,cy,ph],[cx+0.02,cy,h*0.85],0.025,"#6b4a2f");
      [[-0.13,0,0.45],[0.12,0.02,0.52],[-0.1,0.03,0.66],[0.1,-0.02,0.74],[-0.02,0.04,0.86],[0.04,0,0.97]].forEach(([dx,dy,f],i)=>I.ell(cx+dx,cy+dy,h*f,0.1,LEAF[i%4],0.6));
    } else if(c==="IND"){ // 콘크리트 큐브 화분 + 선인장
      const ph=h*0.3,s=w*0.56,G="#5f8f4e";I.box(cx-s/2,cy-s/2,0,s,s,ph,M);I.top(cx-s/2+0.02,cy-s/2+0.02,ph+0.001,s-0.04,s-0.04,soil);
      I.hcyl("x",cx-0.13,cx,cy,h*0.5,0.035,G);I.cyl(cx-0.13,cy,h*0.5,0.04,h*0.18,G);I.ball(cx-0.13,cy,h*0.68,0.04,G);
      I.cyl(cx,cy,ph,0.07,h*0.5,G);I.ball(cx,cy,ph+h*0.5,0.07,G);
      for(let k=0;k<4;k++){const a=-0.4+k*0.45;I.line([cx+0.07*Math.cos(a),cy+0.07*Math.sin(a),ph+0.02],[cx+0.07*Math.cos(a),cy+0.07*Math.sin(a),ph+h*0.5],"#4a7a3d",0.8);}
      I.hcyl("x",cx,cx+0.12,cy,h*0.6,0.03,G);I.cyl(cx+0.12,cy,h*0.6,0.035,h*0.12,G);I.ball(cx+0.12,cy,h*0.72,0.035,G);I.ball(cx,cy,ph+h*0.5+0.07,0.03,"#e86f8a");
    } else if(c==="CLS"){ // 골드 테 항아리 + 토피어리
      I.cyl(cx,cy,0,w*0.2,0.05,M);I.cone(cx,cy,0.05,w*0.12,w*0.32,h*0.25,M,{topCol:soil});arcLine(I,cx,cy,0.05+h*0.25,w*0.32,GOLD,2);arcLine(I,cx,cy,0.05,w*0.12,GOLD,1.5);
      I.cyl(cx,cy,h*0.3,0.015,h*0.3,"#6b4a2f");I.ball(cx,cy,h*0.5,w*0.22,LEAF[1]);I.cyl(cx,cy,h*0.6,0.015,h*0.1,"#6b4a2f");I.ball(cx,cy,h-w*0.34,w*0.34,LEAF[0]);
    } else if(c==="JPD"){ // 낮은 도자기 + 분재
      const ph=h*0.14,T="#5a4030";I.cyl(cx,cy,0,w*0.46,ph,M,{topCol:"#7d8a5a"});
      I.rod([cx,cy,ph],[cx-0.07,cy,h*0.42],0.05,T);I.rod([cx-0.07,cy,h*0.42],[cx+0.05,cy,h*0.62],0.04,T);I.rod([cx+0.05,cy,h*0.62],[cx-0.02,cy,h*0.82],0.03,T);
      I.ell(cx-0.13,cy,h*0.44,0.14,LEAF[2],0.45);I.ell(cx+0.13,cy,h*0.64,0.13,LEAF[0],0.45);I.ell(cx-0.05,cy,h*0.86,0.15,LEAF[1],0.45);
    } else { // 얼굴 있는 화분 + 몬스테라
      const ph=h*0.32,r=w*0.34;I.cyl(cx,cy,0,r,ph,M,{topCol:soil});
      const fp=a=>[cx+r*Math.cos(a),cy+r*Math.sin(a)];
      [0.45,1.1].forEach(a=>{const[x,y]=fp(a);I.ball(x,y,ph*0.6,0.014,"#3a3a3a");});const[mx,my]=fp(0.78);I.ell(mx,my,ph*0.38,0.03,"#e88ca0",0.5);
      [[-0.12,-0.05,0.55],[0.13,0,0.6],[-0.05,0.08,0.72],[0.06,-0.06,0.85],[0,0.02,0.97]].forEach(([dx,dy,f],i)=>{I.line([cx,cy,ph],[cx+dx,cy+dy,h*f],"#4f7d4a",1.2);I.ell(cx+dx,cy+dy,h*f,0.12,LEAF[(i+1)%4],0.85);});
      I.ball(cx+0.15,cy+0.1,h*0.75,0.035,"#f6c7d0");
    }
  },
  CURTAIN:(I,w,d,h,S,M)=>{
    const c=S.code;
    I.box(w*0.08,0,0.5,w*0.84,0.01,h-0.62,"#dcebf3");I.line([w/2,0.011,0.5],[w/2,0.011,h-0.12],"#ffffff",2);I.line([w*0.08,0.011,(h+0.38)/2],[w*0.92,0.011,(h+0.38)/2],"#ffffff",2);
    const panel=(x0,x1,col,op,zt=h-0.06,zb=0)=>{const n=Math.max(3,Math.round((x1-x0)/0.08)),fw=(x1-x0)/n;for(let i=0;i<n;i++)I.box(x0+i*fw,0.03+(i%2)*0.03,zb,fw,0.03,zt-zb,i%2?shade(col,-0.1):col,op);};
    if(c==="MOD"){I.box(-0.02,0.02,h-0.1,w+0.04,0.08,0.1,S.leg);I.box(0.02,0.07,h*0.42,w-0.04,0.004,h*0.58-0.1,M);I.box(0.02,0.06,h*0.42-0.03,w-0.04,0.02,0.03,S.leg);}
    else if(c==="NRD"){I.hcyl("x",-0.05,w+0.05,0.02,h-0.04,0.015,S.frame);I.ball(-0.06,0.02,h-0.04,0.03,S.frame);panel(0,w*0.42,M,0.75);panel(w*0.58,w,M,0.75);I.ball(w+0.06,0.02,h-0.04,0.03,S.frame);}
    else if(c==="IND"){I.hcyl("x",-0.05,w+0.05,0.04,h-0.05,0.015,S.leg);panel(0,w*0.3,M,1,h-0.07);panel(w*0.7,w,M,1,h-0.07);for(let x=0.04;x<w;x+=0.08)if(x<w*0.3||x>w*0.7)I.ball(x,0.06,h-0.07,0.012,"#9a9a9a");}
    else if(c==="CLS"){panel(0,w*0.3,M,1,h-0.2);panel(w*0.7,w,M,1,h-0.2);
      [[0,w*0.3],[w*0.7,w]].forEach(([a,b])=>{I.line([a,0.07,h*0.42],[b,0.07,h*0.45],GOLD,2.5);I.ball((a+b)/2,0.08,h*0.4,0.03,GOLD);});
      I.box(-0.04,0.06,h-0.22,w+0.08,0.03,0.2,M);for(let k=0;k<3;k++)I.discY(w*(k+0.5)/3,0.091,h-0.22,w/6,0.12,shade(M,-0.08),{lower:true});I.line([-0.04,0.091,h-0.03],[w+0.04,0.091,h-0.03],GOLD,2);}
    else if(c==="JPD"){I.box(0.02,0.05,h*0.3,w-0.04,0.006,h*0.7-0.11,M);for(let z=h*0.3+0.03;z<h-0.11;z+=0.035)I.line([0.02,0.057,z],[w-0.02,0.057,z],shade(M,-0.25),0.8);
      [0.3,0.7].forEach(f=>I.line([w*f,0.058,h*0.3],[w*f,0.058,h-0.1],"#6b4a2f",1));I.hcyl("x",0,w,0.06,h-0.06,0.05,M);}
    else {panel(0,w*0.32,M,1,h-0.16);panel(w*0.68,w,M,1,h-0.16);[0.16,0.84].forEach(f=>I.ball(w*f,0.08,h*0.45,0.035,"#ffffff"));
      I.box(-0.03,0.06,h-0.16,w+0.06,0.03,0.14,shade(M,0.2));const n=Math.round(w/0.15),r=w/n/2;for(let k=0;k<n;k++)I.discY(r+k*2*r,0.091,h-0.16,r,0.06,shade(M,0.2),{lower:true});}
  },
  FRIDGE:(I,w,d,h,S,M)=>{
    const c=S.code;
    if(c==="PST"){legsC(I,0,0,w,d,0.06,S);I.box(0,0,h-0.1,w,d-0.12,0.1,M);cab(I,0,0,0.06,w,d-0.02,h-0.16,M,1,2,S,{noTop:true,drawer:true});I.hcyl("x",0,w,d-0.12,h-0.1,0.1,M);I.ball(w/2,d,h-0.25,0.03,"#ffffff");return;}
    cab(I,0,0,0,w,d-0.02,h-crownH(S),M,2,1,S,{noTop:true});
    if(c==="MOD"||c==="IND") I.box(0.1,d-0.008,h*0.5,0.16,0.01,0.24,"#2d3238");
  },
  SINK:(I,w,d,h,S,M)=>{
    const lh=S.code==="JPD"?0.03:0.1;legsC(I,0,0,w,d-0.02,lh,S);cab(I,0,0,lh,w,d-0.02,h-0.04-lh,M,3,1,S,{noCrown:true,noTop:true});I.box(0,0,h-0.04,w,d+0.02,0.04,S.counter);
    I.top(w*0.06,0.1,h+0.001,w*0.34,d*0.62,"#2a2a2a");[[0.15,0.25],[0.3,0.5]].forEach(([fx,fy])=>arcLine(I,w*fx,d*fy+0.05,h+0.002,0.06,"#6a6a6a",1,true));
    I.top(w*0.56,0.12,h+0.001,w*0.3,d*0.58,"#b9c2c8");faucet(I,w*0.71,0.06,h,S,0.13);
    if(S.code==="CLS")I.line([0,d+0.021,h-0.02],[w,d+0.021,h-0.02],GOLD,1.2);
  },
  UPPER:(I,w,d,h,S,M)=>{cab(I,0,0,0,w,d,h-crownH(S),M,3,1,S);},
  ISLAND:(I,w,d,h,S,M)=>{
    const c=S.code,mod=c==="MOD",cw=mod?w-0.05:w;legsC(I,0,0.1,cw,d-0.1,0.1,S);cab(I,0,0.1,0.1,cw,d-0.12,h-0.14,M,3,2,S,{noCrown:true,noTop:true});
    if(mod)I.box(w-0.04,0,0,0.04,d,h-0.04,S.counter);I.box(0,0,h-0.04,w,d,0.04,S.counter);
    if(c==="CLS")I.line([0,d+0.001,h-0.02],[w,d+0.001,h-0.02],GOLD,1.2);
    decor(I,w*0.3,d*0.5,h,S,M);I.cyl(w*0.7,d*0.5,h,0.1,0.05,"#ffffff");I.ball(w*0.7-0.03,d*0.5,h+0.07,0.035,"#e0b84a");I.ball(w*0.7+0.03,d*0.5+0.03,h+0.07,0.035,"#c0563f");
  },
  DTABLE2:(I,w,d,h,S,M)=>{tableC(I,w,d,h,S,M);decor(I,w/2,d/2,h,S,M);},
  DTABLE4:(I,w,d,h,S,M)=>{tableC(I,w,d,h,S,M);[[0.25,0.3],[0.75,0.7]].forEach(([fx,fy])=>I.cyl(w*fx,d*fy,h,0.12,0.012,"#ffffff"));decor(I,w/2,d/2,h,S,M);},
  DCHAIR:CHAIR,
  PEND:(I,w,d,h,S,M)=>{
    const c=S.code,cx=w/2,cy=d/2,r=w*0.45;
    I.line([cx,cy,h*0.5],[cx,cy,h+0.2],"#444444",1);
    if(c==="CLS"){ // 샹들리에
      I.cyl(cx,cy,0,0.015,h*0.9,GOLD);
      [...Array(5)].map((_,i)=>{const a=i/5*2*Math.PI;return[cx+r*0.9*Math.cos(a),cy+r*0.9*Math.sin(a)];}).sort((p,q)=>(p[0]+p[1])-(q[0]+q[1]))
        .forEach(([x,y])=>{I.rod([cx,cy,h*0.25],[x,y,h*0.35],0.012,GOLD);I.ball(x,y,h*0.12,0.012,"#e8f4fa");I.cyl(x,y,h*0.35,0.012,h*0.2,"#fbf6ea");I.ball(x,y,h*0.6,0.014,BULB);});
      I.ball(cx,cy,0.02,0.025,GOLD);return;}
    if(c==="MOD"){I.cyl(cx,cy,0,r*0.45,h*0.5,M);I.ell(cx,cy,0,r*0.4,BULB);return;}
    if(c==="NRD"){I.cone(cx,cy,0,r,r*0.25,h*0.5,M);return;}
    if(c==="IND"){cage(I,cx,cy,0,r*0.7,h*0.5,M);return;}
    if(c==="JPD"){const R=r*0.8;I.ball(cx,cy,R,R,"#f8f3e6");for(let k=-2;k<=2;k++){const dz=k*R*0.35;arcLine(I,cx,cy,R+dz,Math.sqrt(R*R-dz*dz),"#d8cdb6",0.8);}I.cyl(cx,cy,2*R-0.01,R*0.3,0.02,M);return;}
    I.cone(cx,cy,0,r,r*0.6,h*0.25,M);I.cone(cx,cy,h*0.25,r*0.6,0,h*0.25,M);for(let i=0;i<=6;i++){const a=-Math.PI/4+i*Math.PI/6;I.ball(cx+r*Math.cos(a),cy+r*Math.sin(a),0,0.02,"#ffffff");}
  },
  MICRO:(I,w,d,h,S,M)=>{
    const c=S.code;I.box(0,0,0,w,d,h,M);I.box(0.03,d,0.04,w*0.62,0.004,h-0.08,"#2d3238");const px=w*0.72;I.box(px,d,0.04,w*0.22,0.004,h-0.08,shade(M,-0.08));
    const kc={CLS:GOLD,PST:shade(M,-0.3),IND:"#1f1f1f",JPD:S.frame}[c]||"#9aa0a6";
    if(c==="MOD") I.line([px+0.02,d+0.006,h-0.08],[px+w*0.2,d+0.006,h-0.08],"#7fd3ff",1.5); else [0.6,0.35].forEach(f=>I.ball(px+w*0.11,d+0.01,h*f,0.022,kc));
    if(c==="IND") [[0.01,0.01],[w-0.01,0.01],[0.01,h-0.01],[w-0.01,h-0.01]].forEach(([x,z])=>I.ball(x,d+0.002,z,0.006,"#111111"));
    if(c==="CLS") I.line([0.03,d+0.005,h-0.03],[w*0.65,d+0.005,h-0.03],GOLD,1);
  },
  TOILET:(I,w,d,h,S,M)=>{
    const c=S.code;
    if(c==="MOD"){I.box(-0.05,0,0,w+0.1,0.14,h+0.35,M);I.box(w*0.3,0.14,h+0.12,w*0.4,0.004,0.09,"#d9dadc");I.cone(w/2,0.42,0.18,w*0.2,w*0.34,0.22,CERAMIC,{sy:1.3});I.cyl(w/2,0.42,0.4,w*0.37,0.03,M,{sy:1.25});return;}
    if(c==="CLS"){I.box(0,0,h+0.5,w,0.18,0.24,M);I.line([w*0.8,0.19,h+0.5],[w*0.8,0.19,h+0.2],GOLD,1.2);I.ball(w*0.8,0.19,h+0.19,0.016,GOLD);I.box(w/2-0.015,0.07,0.42,0.03,0.03,h+0.08,GOLD);I.box(0.04,0,0,w-0.08,0.18,0.42,CERAMIC);}
    else {I.box(0.02,0,0,w-0.04,0.18,h-0.03,CERAMIC);I.box(0,0,h-0.03,w,0.2,0.03,c==="JPD"?M:CERAMIC);}
    I.box(w*0.3,0.12,0,w*0.4,0.25,0.36,CERAMIC);I.cone(w/2,0.43,0,w*0.24,w*0.33,0.36,CERAMIC,{sy:1.3});I.cyl(w/2,0.43,0.36,w*0.37,0.04,M,{sy:1.25});
    if(c==="PST")I.ball(w/2,0.1,h+0.025,0.03,M);
    if(c==="IND")I.box(w*0.65,0.2,h-0.15,0.07,0.01,0.025,"#1f1f1f");
  },
  BASIN:(I,w,d,h,S,M)=>{
    const c=S.code;
    if(c==="CLS"){I.cyl(w/2,d/2,0,0.12,0.04,CERAMIC);I.cone(w/2,d/2,0.04,0.09,0.07,h-0.22,CERAMIC);I.box(0,0,h-0.18,w,d,0.18,CERAMIC);I.top(0.07,0.06,h+0.001,w-0.14,d-0.12,"#dfe6ea");I.line([0,d+0.001,h-0.03],[w,d+0.001,h-0.03],GOLD,1.2);faucet(I,w/2,0.05,h,S,0.1);return;}
    const tz=h-0.15;
    if(c==="MOD") cab(I,0,0,0.3,w,d,h-0.45,M,1,1,S);
    else if(c==="IND"){legsC(I,0,0,w,d,h-0.19,S,{open:true});I.box(0.03,0.03,0.15,w-0.06,d-0.06,0.025,S.frame);I.box(w*0.15,0.08,0.175,w*0.3,d-0.16,0.08,"#f2f2f2");I.box(0,0,h-0.19,w,d,0.04,S.frame);}
    else if(c==="JPD"){legsC(I,0,0,w,d,0.03,S);cab(I,0,0,0.03,w,d,h-0.18,M,2,1,S);}
    else {legsC(I,0,0,w,d,0.12,S);cab(I,0,0,0.12,w,d,h-0.27,M,2,1,S,{noTop:true});}
    faucet(I,w/2,0.04,tz,S,0.12);
    I.cyl(w/2,d/2+0.02,tz,Math.min(w,d)*0.36,0.13,c==="IND"?"#9a9a95":c==="JPD"?shade(M,-0.1):CERAMIC,{topCol:"#dfe6ea"});
  },
  SHOWER:(I,w,d,h,S,M)=>{
    const c=S.code,fr={MOD:"#c8ccd0",NRD:"#c8ccd0",IND:"#1f1f1f",CLS:GOLD,JPD:S.frame,PST:"#ffffff"}[c];
    I.box(0,0,0,w,d,0.08,c==="JPD"?S.frame:"#eeeeec");if(c==="JPD")for(let x=0.06;x<w;x+=0.07)I.line([x,0.02,0.081],[x,d-0.02,0.081],shade(S.frame,-0.3),1);
    I.box(w*0.45,0.02,0.08,0.03,0.03,h-0.38,fr);I.box(w*0.45,0.02,h-0.3,0.03,0.2,0.03,fr);I.cyl(w*0.465,0.22,h-0.33,c==="CLS"?0.06:0.09,0.02,fr);
    if(c!=="MOD")I.box(0,0,0.08,0.03,0.03,h-0.08,fr);
    I.box(0,0,0.08,w,d,h-0.08,M,0.25);
    if(c==="IND"){const st=(h-0.08)/4;for(let z=0.08+st;z<h-0.05;z+=st){I.line([0,d,z],[w,d,z],fr,1.6);I.line([w,0,z],[w,d,z],fr,1.6);}I.line([w/2,d,0.08],[w/2,d,h],fr,1.6);I.line([w,d/2,0.08],[w,d/2,h],fr,1.6);}
    if(c!=="MOD"){I.box(w-0.03,0,0.08,0.03,0.03,h-0.08,fr);I.box(0,d-0.03,0.08,0.03,0.03,h-0.08,fr);I.box(w-0.03,d-0.03,0.08,0.03,0.03,h-0.08,fr);I.box(0,d-0.03,h-0.03,w,0.03,0.03,fr);I.box(w-0.03,0,h-0.03,0.03,d,0.03,fr);}
    else I.box(w*0.75,d,h*0.4,0.02,0.02,0.35,"#c8ccd0");
    if(c==="CLS")I.ball(w*0.75,d+0.01,h*0.5,0.02,GOLD);
    if(c==="PST")[[0.2,0.5],[0.35,0.7],[0.6,0.4],[0.75,0.65]].forEach(([fx,fz],i)=>I.ball(w*fx,d+0.002,h*fz,0.04+0.02*(i%2),"#ffffff"));
  },
  TUB:(I,w,d,h,S,M)=>{
    const c=S.code, inner=(i=0.08)=>{I.top(i,i,h+0.001,w-2*i,d-2*i,"#eef2f4");I.top(i+0.05,i+0.05,h+0.002,w-2*i-0.1,d-2*i-0.1,"#bfe0ea");};
    if(c==="CLS"){legsC(I,0.06,0.06,w-0.12,d-0.12,0.12,S);I.box(0.02,0,0.12,w-0.04,d-0.04,h-0.18,M);I.hcyl("x",0.02,w-0.02,d-0.06,h-0.06,0.05,M);inner(0.09);faucet(I,w/2,0.05,h,S,0.12);return;}
    if(c==="JPD"){ // 히노키 욕조 + 나무 뚜껑 + 바가지
      I.box(0,0,0,w,d,h,M);for(let x=0.1;x<w;x+=0.1)I.line([x,d+0.001,0],[x,d+0.001,h],shade(M,-0.2),0.8);for(let y=0.1;y<d;y+=0.1)I.line([w+0.001,y,0],[w+0.001,y,h],shade(M,-0.25),0.8);
      [0.12,h-0.1].forEach(z=>{I.line([0,d+0.002,z],[w,d+0.002,z],"#8a5a3c",2.2);I.line([w+0.002,0,z],[w+0.002,d,z],"#8a5a3c",2.2);});
      I.top(0.05,0.05,h+0.001,w-0.1,d-0.1,shade(M,-0.15));I.top(0.07,0.07,h+0.002,w-0.14,d-0.14,"#bfe0ea");I.box(w*0.62,0.02,h,w*0.35,0.25,0.02,shade(M,0.1));I.cyl(w*0.8,0.15,h+0.02,0.06,0.07,M);return;}
    if(c==="NRD"){I.box(0,0,0,w,d,h,S.frame);for(let x=0.06;x<w;x+=0.06)I.line([x,d+0.001,0.02],[x,d+0.001,h-0.02],shade(S.frame,-0.2),0.8);I.top(0.03,0.03,h+0.001,w-0.06,d-0.06,M);inner(0.08);faucet(I,w/2,0.04,h,S,0.12);return;}
    if(c==="MOD"){I.box(0.04,0.04,0,w-0.08,d-0.08,0.04,"#2b2b2d");I.box(0,0,0.04,w,d,h-0.04,M);inner(0.05);faucet(I,w/2,0.03,h,S,0.12);return;}
    if(c==="IND"){I.box(0,0,0,w,d,h,M);I.line([0,d+0.002,h-0.04],[w,d+0.002,h-0.04],"#b87333",2);inner(0.07);faucet(I,w/2,0.04,h,S,0.12);return;}
    legsC(I,0.05,0.05,w-0.1,d-0.1,0.08,S);I.box(0,0,0.08,w,d,h-0.08,M);inner(0.08);faucet(I,w/2,0.04,h,S,0.12);
    [[0.4,0.3],[0.5,0.45],[0.62,0.35],[0.3,0.5]].forEach(([fx,fy])=>I.ball(w*fx,d*fy,h+0.04,0.045,"#ffffff"));
    I.ball(w*0.75,d*0.5,h+0.04,0.05,"#f3c444");I.ball(w*0.75+0.02,d*0.5-0.02,h+0.11,0.035,"#f3c444");I.ell(w*0.75+0.055,d*0.5-0.02,h+0.1,0.018,"#f08a24",0.6);
  },
  BMIRROR:(I,w,d,h,S,M)=>{I.box(0,0,0,w,d,h,M);mirrorC(I,0.03,d+0.001,0.03,w-0.06,h-0.06,S,shade(M,0.12));I.box(w*0.1,d,-0.03,w*0.8,0.06,0.02,shade(M,-0.1));},
  TOWEL:(I,w,d,h,S,M)=>{
    const c=S.code;
    if(c==="NRD"||c==="IND"||c==="JPD"){ // 기대는 사다리형 수건걸이
      const col=c==="NRD"?S.frame:M, rail=x=>I.rod([x,0,h],[x,d,0],0.035,col);
      rail(0.03);for(let k=0;k<5;k++){const f=(k+0.6)/5.4,z=h*(1-f),y=d*f;I.rod([0.03,y,z],[w-0.03,y,z],0.025,col);if(k===1||k===3)I.box(0.08,y,z-0.35,w-0.16,0.012,0.35,k===1?"#ffffff":contrast(M,0.4));}
      rail(w-0.03);return;}
    legsC(I,0,0,w,d,0.08,S);const t=cab(I,0,0,0.08,w,d,h-0.08-crownH(S),M,1,3,S);
    I.box(0.06,0.06,t,w-0.12,d-0.12,0.05,"#ffffff");I.box(0.07,0.07,t+0.05,w-0.14,d-0.14,0.05,contrast(M,0.4));
  },
  DESK:(I,w,d,h,S,M)=>{
    const c=S.code;
    if(c==="CLS"){legsC(I,0,0,w,d,h-0.16,S);cab(I,0.02,0.02,h-0.16,w-0.04,d-0.04,0.12,M,3,1,S,{noCrown:true,drawer:true});I.box(-0.02,-0.02,h-0.04,w+0.04,d+0.04,0.04,M);
      I.top(0.1,0.1,h+0.001,w-0.2,d-0.2,"#2f5a3e");I.line([0.1,d-0.1,h+0.002],[w-0.1,d-0.1,h+0.002],GOLD,1);I.line([w-0.1,0.1,h+0.002],[w-0.1,d-0.1,h+0.002],GOLD,1);}
    else if(c==="PST"){I.cyl(0.08,0.08,0,0.04,h-0.04,"#ffffff");I.cyl(0.08,d-0.08,0,0.04,h-0.04,"#ffffff");cab(I,w-0.4,0.04,0,0.36,d-0.08,h-0.04,M,1,3,S,{noTop:true});I.box(0,0,h-0.04,w,d,0.04,M);}
    else {const t=c==="JPD"?0.06:0.04;legsC(I,0,0,w,d,h-t,S,{open:true});
      if(c==="IND")I.box(0.06,0.06,0.15,w-0.12,d-0.12,0.025,S.frame);else cab(I,w-0.45,0.05,h-t-0.15,0.4,d-0.1,0.15,shade(M,-0.04),1,1,S,{noCrown:true,noTop:true,drawer:true});
      I.box(0,0,h-t,w,d,t,M);if(c==="IND")for(let i=1;i<4;i++){const yy=d*i/4;I.line([0,yy,h+0.001],[w,yy,h+0.001],shade(M,-0.3),1);}}
    if(c==="MOD"||c==="IND"){I.box(w*0.3,0.06,h,0.2,0.13,0.012,"#333333");I.box(w*0.15,0.07,h+0.11,0.55,0.025,0.32,"#22303f");I.box(w*0.3+0.08,0.1,h+0.012,0.04,0.03,0.1,"#333333");I.box(w*0.2,d*0.55,h,0.4,0.13,0.012,"#d9dadc");}
    else {I.box(w*0.25,0.08,h,0.34,0.24,0.015,"#9aa0a6");I.box(w*0.25,0.08,h+0.015,0.34,0.01,0.22,"#2d3238");}
    I.at(w-0.24,0.04,h,()=>lampTable(I,0.18,0.18,0.36,S,contrast(M,0.25)));
  },
  OCHAIR:(I,w,d,h,S,M)=>{
    const c=S.code,base={CLS:GOLD,PST:"#ffffff",NRD:S.frame,JPD:S.frame}[c]||"#333333",cx=w/2,cy=d/2;
    [...Array(5)].map((_,i)=>{const a=-Math.PI/2+i*2*Math.PI/5;return[cx+0.27*Math.cos(a),cy+0.27*Math.sin(a)];}).sort((p,q)=>(p[0]+p[1])-(q[0]+q[1]))
      .forEach(([x,y])=>{I.ball(x,y,0.025,0.025,"#222222");I.rod([cx,cy,0.07],[x,y,0.05],0.035,base);});
    I.cyl(cx,cy,0.07,0.025,0.36,"#555555");
    const arm=x=>{if(c==="PST")return;I.box(x+0.005,d*0.45,0.43,0.03,0.03,0.1,"#333333");I.box(x,0.15,0.53,0.04,d*0.5,0.035,c==="CLS"?S.frame:base);};
    arm(0.02);I.box(0.05,0.05,0.43,w-0.1,d-0.1,0.08,M);
    if(c==="PST"){I.box(cx-0.02,0.04,0.5,0.04,0.03,0.12,"#ffffff");const r=(h-0.6)/2+0.03;I.discY(cx,0.06,h-r,w*0.44,r,M);I.ball(cx,0.062,h-r,0.03,"#ffffff");}
    else {const bh=c==="CLS"?h-0.47:h-0.55,Y=0.091;I.box(0.08,0.02,0.55,w-0.16,0.07,bh,M);
      if(c==="CLS")for(let z=0.65,r=0;z<0.55+bh-0.05;z+=0.08,r++)for(let x=0.13+(r%2)*0.05;x<w-0.1;x+=0.1)I.ball(x,Y,z,0.01,shade(M,-0.4));
      else if(c==="IND")for(let z=0.62;z<h-0.04;z+=0.07)I.line([0.1,Y,z],[w-0.1,Y,z],shade(M,-0.35),1);
      else if(c==="MOD"||c==="JPD")for(let x=0.11;x<w-0.1;x+=0.03)I.line([x,Y,0.57],[x,Y,h-0.02],shade(M,-0.25),0.7);
      else I.line([0.1,Y,h-0.06],[w-0.1,Y,h-0.06],S.frame,3);}
    arm(w-0.06);
  },
  BOOKW:BOOKCASE(6),
  CAB:(I,w,d,h,S,M)=>{const lh=S.code==="JPD"?0.03:0.08;legsC(I,0,0,w,d,lh,S);cab(I,0,0,lh,w,d,h-lh-crownH(S),M,1,3,S);},
  HANGER:(I,w,d,h,S,M)=>{
    const c=S.code,col={CLS:GOLD,IND:M,NRD:S.frame,JPD:S.frame,PST:"#ffffff"}[c]||S.leg;
    const post=x=>{if(c==="IND")I.cyl(x+0.02,d/2,0,0.02,h,col);else{I.box(x,0,0,0.04,d,0.03,col);I.box(x,d/2-0.02,0,0.04,0.04,h,col);}};
    post(0);I.box(0.04,0.02,0.2,w-0.08,d-0.04,0.03,c==="IND"?S.frame:M);
    for(let i=0;i<5;i++)I.box(0.1+i*0.2,d*0.3,0.23,0.13,d*0.4,0.08,["#3a3633","#c0563f","#f2f2f2"][i%3]);
    let x=0.1;for(let k=0;x<w-0.12;k++){const len=0.6+((k*5)%4)*0.18;I.box(x,d*0.15,h-0.12-len,0.05,d*0.7,len,CLOTH[k%CLOTH.length]);x+=0.07;}
    if(c==="IND")I.hcyl("x",0.02,w-0.02,d/2,h-0.12,0.015,col);else I.box(0,d/2-0.015,h-0.12,w,0.03,0.03,col);
    post(w-0.04);
    if(c==="CLS"){I.box(-0.03,0,h,w+0.06,d,0.04,M);I.line([-0.03,d+0.001,h+0.02],[w+0.03,d+0.001,h+0.02],GOLD,1.3);}
    else if(c==="PST")I.discY(w/2,d/2+0.02,h,w/2,0.25,M,{half:true});
    else if(c==="JPD"){I.box(0,0,h-0.03,w,d,0.03,col);for(let xx=0.04;xx<w;xx+=0.05)I.line([xx,0,h+0.001],[xx,d,h+0.001],shade(col,-0.25),0.8);}
    else if(c==="NRD"){I.box(0,0,h-0.03,w,d,0.03,col);I.box(w*0.15,d*0.15,h,0.3,d*0.7,0.18,"#c9a878");I.ball(w*0.7,d/2,h+0.12,0.1,LEAF[1]);}
    else I.box(0,0,h-0.025,w,d,0.025,col);
  },
  DISLAND:(I,w,d,h,S,M)=>{const lh=S.code==="JPD"?0.03:0.1;legsC(I,0,0,w,d,lh,S);const t=cab(I,0,0,lh,w,d,h-lh-0.02-crownH(S),M,2,3,S);
    I.box(0,0,t,w,d,0.02,GLASS,0.85);I.box(w*0.25,d*0.35,t+0.02,0.2,0.14,0.07,"#c0563f");I.cyl(w*0.7,d*0.5,t+0.02,0.06,0.02,GOLD);I.ball(w*0.7,d*0.5,t+0.06,0.02,"#ffffff");},
  DSTOOL:(I,w,d,h,S,M)=>{
    const c=S.code,cx=w/2,cy=d/2,r=w/2;
    if(c==="MOD"){I.box(0,0,0,w,d,h,M);I.line([0,d+0.001,h-0.03],[w,d+0.001,h-0.03],shade(M,-0.25),1);I.line([w+0.001,0,h-0.03],[w+0.001,d,h-0.03],shade(M,-0.25),1);return;}
    if(c==="NRD"){[[0,-1],[-0.87,0.5],[0.87,0.5]].map(([a,b])=>[cx+a*r*0.85,cy+b*r*0.85,cx+a*r*0.5,cy+b*r*0.5]).sort((p,q)=>(p[0]+p[1])-(q[0]+q[1]))
      .forEach(([x0,y0,x1,y1])=>I.rod([x1,y1,h-0.05],[x0,y0,0],0.03,S.frame));I.cyl(cx,cy,h-0.05,r,0.03,S.frame);I.cyl(cx,cy,h-0.02,r*0.9,0.03,M);return;}
    if(c==="IND"){[[0,0,1,1],[w,0,-1,1],[0,d,1,-1],[w,d,-1,-1]].forEach(([x,y,sx,sy])=>I.rod([x+sx*0.1,y+sy*0.1,h-0.04],[x+sx*0.04,y+sy*0.04,0],0.025,M));arcLine(I,cx,cy,h*0.3,r*0.72,M,1.5,true);I.cyl(cx,cy,h-0.04,r,0.04,M);return;}
    if(c==="CLS"){legsC(I,0.03,0.03,w-0.06,d-0.06,h*0.4,S);I.cyl(cx,cy,h*0.4,r,h*0.6,M);arcLine(I,cx,cy,h*0.4+0.02,r,GOLD,1.5);[[0,0],[0.1,0.08],[-0.1,-0.08],[0.1,-0.08],[-0.1,0.08]].forEach(([a,b])=>I.ball(cx+a,cy+b,h,0.01,shade(M,-0.4)));return;}
    if(c==="JPD"){I.cyl(cx,cy,0,r,h,M);for(let k=1;k<6;k++)arcLine(I,cx,cy,h*k/6,r,shade(M,-0.2),0.9);for(let k=0;k<7;k++){const a=-Math.PI/4+k*Math.PI/6;I.line([cx+r*Math.cos(a),cy+r*Math.sin(a),0],[cx+r*Math.cos(a),cy+r*Math.sin(a),h],shade(M,-0.15),0.6);}return;}
    I.cyl(cx,cy,0,r*0.45,h*0.6,"#ffffff");I.cone(cx,cy,h*0.6,r,r*0.55,h*0.25,M);I.cone(cx,cy,h*0.85,r*0.55,0,h*0.15,M);[0.1,0.7,1.3].forEach((a,i)=>I.ball(cx+r*0.7*Math.cos(a),cy+r*0.7*Math.sin(a),h*0.72+i*0.02,0.025,"#ffffff"));
  },
  SHOE:(I,w,d,h,S,M)=>{const lh=S.code==="JPD"?0.03:0.12;legsC(I,0,0,w,d,lh,S);const t=cab(I,0,0,lh,w,d,h-lh-crownH(S),M,2,1,S);I.box(w*0.12,d*0.3,t,0.12,0.1,0.02,GOLD);decor(I,w*0.75,d*0.5,t,S,M);},
  BENCH:(I,w,d,h,S,M)=>{
    const c=S.code;
    if(c==="PST"){legsC(I,0,0,w,d,h-0.16,S);I.box(0,0,h-0.16,w,d,0.16,M);[0.3,0.5,0.7].forEach(f=>I.ball(w*f,d*0.5,h+0.002,0.015,"#ffffff"));
      I.hcyl("y",0,d,0.07,h+0.05,0.06,shade(M,0.2));I.hcyl("y",0,d,w-0.07,h+0.05,0.06,shade(M,0.2));return;}
    legsC(I,0,0,w,d,h-0.12,S,{open:true});
    if(c==="MOD"||c==="NRD"||c==="IND"){I.box(0.05,0.05,0.1,w-0.1,d-0.1,0.02,c==="MOD"?S.leg:S.frame);for(let i=0;i<3;i++)I.box(0.1+i*0.3,0.1,0.12,0.22,0.12,0.07,["#3a3633","#c0563f","#f2f2f2"][i]);}
    const seat=c==="JPD"?M:S.frame;I.box(0,0,h-0.12,w,d,0.05,seat);
    if(c==="JPD"||c==="IND")for(let x=0.1;x<w;x+=0.1)I.line([x,0,h-0.069],[x,d,h-0.069],shade(seat,-0.3),0.8);
    if(c==="JPD")I.box(w*0.55,0.05,h-0.07,0.35,d-0.1,0.05,"#8a9a7b");
    else if(c==="IND")I.box(0.03,0.03,h-0.07,w*0.5,d-0.06,0.05,M);
    else {I.box(0.03,0.03,h-0.07,w-0.06,d-0.06,0.07,M);if(c==="CLS")for(let x=0.1;x<w-0.05;x+=0.13)I.ball(x,d/2,h+0.001,0.011,shade(M,-0.4));}
  },
};
/* ================= 프린세스 전용 장식 (레이스 캐노피 · 왕관) ================= */
const LACE="#fffafb";
// 평면 위 왕관: P(a,z)→3D, 가운데 a=c, 바닥 높이 z, 크기 s
function crownP(I,P,c,z,s){
  I.poly([P(c-s,z),P(c+s,z),P(c+s,z+0.7*s),P(c+0.5*s,z+0.4*s),P(c,z+0.95*s),P(c-0.5*s,z+0.4*s),P(c-s,z+0.7*s)],GOLD);
  I.line(P(c-s,z+0.12*s),P(c+s,z+0.12*s),"#a8841c",1);
  [[c-s,0.7],[c,0.95],[c+s,0.7]].forEach(([a,k])=>{const q=P(a,z+k*s);I.ball(q[0],q[1],q[2]+0.012,0.016,"#fff1c2");});
  const g=P(c,z+0.28*s);I.ball(g[0],g[1],g[2],0.02,"#e2668a");
}
// 묶은 레이스 커튼: 기둥 쪽(a0)에 붙고 s 방향으로 퍼짐
function drapeP(I,P,a0,s,top,col){
  const tie=top*0.45, pts=[P(a0,top),P(a0+s*0.42,top),P(a0+s*0.09,tie),P(a0+s*0.3,0.02),P(a0,0.02)];
  I.poly(pts,col,0.88);
  for(let k=1;k<4;k++){const f=k/4;I.line(P(a0+s*0.42*f,top),P(a0+s*0.09*f,tie),"rgba(226,102,138,.35)",0.8);I.line(P(a0+s*0.09*f,tie),P(a0+s*0.3*f,0.04),"rgba(226,102,138,.3)",0.8);}
  const t=P(a0+s*0.08,tie);I.ball(t[0],t[1],t[2],0.035,"#e2668a");I.ball(t[0],t[1],t[2]-0.06,0.02,"#e2668a");
}
// 물결 장식 밸런스(가리개): 평면 위 a0~a1, 위쪽 z
function valanceP(I,P,a0,a1,z,col){
  const n=Math.max(3,Math.round((a1-a0)/0.25)),pts=[P(a0,z)];
  for(let i=0;i<=n*6;i++){const a=a0+(a1-a0)*i/(n*6),k=(i%6)/6;pts.push(P(a,z-0.12-0.08*Math.sin(Math.PI*k)));}
  pts.push(P(a1,z)); I.poly(pts,col);
  I.line(P(a0,z-0.02),P(a1,z-0.02),GOLD,1.4);
}
function princessBed(I,w,d,h,S,M,base){
  const ch=h, pt=0.05, post=S.frame, hb=1.2, pink=M;
  const PY=y=>(a,z)=>[a,y,z], PX=x=>(a,z)=>[x,a,z];
  // 뒤쪽: 기둥·뒤 레이스·왼쪽 커튼·뒤/왼 밸런스
  I.box(0,0,0,pt,pt,ch,post); I.box(w-pt,0,0,pt,pt,ch,post);
  for(let x=0.05,i=0;x<w-0.05;x+=0.12,i++) I.box(x,0.005,0.05,0.12,0.01,ch-0.1,i%2?LACE:"#fde7ee",0.85);
  valanceP(I,PY(0.02),0,w,ch,pink);
  valanceP(I,PX(0.01),0,d,ch,pink);
  drapeP(I,PX(0.01),pt,1,ch-0.05,LACE); drapeP(I,PX(0.01),d-pt,-1,ch-0.05,LACE);
  base(I,w,d,hb,S,M);
  crownP(I,PY(0.11),w/2,hb+0.02,0.13);
  // 앞쪽: 오른쪽 커튼·앞 커튼·기둥·밸런스·왕관
  drapeP(I,PX(w-0.01),pt,1,ch-0.05,LACE); drapeP(I,PX(w-0.01),d-pt,-1,ch-0.05,LACE);
  drapeP(I,PY(d-0.01),pt,1,ch-0.05,LACE); drapeP(I,PY(d-0.01),w-pt,-1,ch-0.05,LACE);
  I.box(0,d-pt,0,pt,pt,ch,post); I.box(w-pt,d-pt,0,pt,pt,ch,post);
  [[0,d],[w,d],[w,0]].forEach(([x,y])=>I.ball(x+(x?-pt/2:pt/2),y+(y?-pt/2:pt/2),ch+0.03,0.035,GOLD));
  valanceP(I,PX(w),0,d,ch,pink);
  valanceP(I,PY(d),0,w,ch,pink);
  crownP(I,PY(d+0.005),w/2,ch-0.02,0.16);
}
{
  const bed=BUILD.BED_K, ward=BUILD.WARD, mir=BUILD.MIRROR, van=BUILD.VANITY;
  BUILD.BED_S=BUILD.BED_K=(I,w,d,h,S,M)=>S.prn?princessBed(I,w,d,h,S,M,bed):bed(I,w,d,h,S,M);
  BUILD.WARD=(I,w,d,h,S,M)=>{ward(I,w,d,h,S,M);if(S.prn)crownP(I,(a,z)=>[a,d+0.04,z],w/2,h+0.01,0.12);};
  BUILD.MIRROR=(I,w,d,h,S,M)=>{mir(I,w,d,h,S,M);if(S.prn)crownP(I,(a,z)=>[a,d+0.01,z],w/2,h-0.02,0.1);};
  BUILD.VANITY=(I,w,d,h,S,M)=>{van(I,w,d,h,S,M);if(S.prn)crownP(I,(a,z)=>[a,0.06,z],w/2,h-0.01,0.08);};
}

function artFor(v,W,H,opt={}){
  const I=new Iso(), {w,d,h}=v, S=STYLE[v.concept.code];
  I.ps.push({pts:[[-0.04,-0.04,0],[w+0.08,-0.04,0],[w+0.08,d+0.08,0],[-0.04,d+0.08,0]],col:"#000000",op:0.08,shadow:true});
  if(v.item.decor){I.ps.length=0;const m=0.09;I.flat([[-m,-0.002,-m],[w+m,-0.002,-m],[w+m,-0.002,h+m],[-m,-0.002,h+m]],"#ece8e1");}
  ((v.concept.code==="BSC"?BASIC_BUILD:BUILD)[v.item.id]||((I,w,d,h,S,M)=>I.box(0,0,0,w,d,h,M)))(I,w,d,h,S,v.hex);
  return renderIso(I,W,H,{round:S.round,max:opt.max});
}

/* ================= 기본 가구 라인 (한 가지 디자인 · 색만 3종) ================= */
const BASIC = {code:"BSC", line:"basic", name:"기본", icon:"⬜", material:"MDF · 기본 패브릭 · 라이트 오크 다리", hMul:1, pMul:0.4,
  shape:"단순한 직선 박스형 · 라이트 오크 사각 다리 · 막대 손잡이 — 모든 가구가 같은 디자인",
  desc:"처음 이사 왔을 때 쓰는 저렴한 스타터 가구. 색만 골라 쓰는 단일 디자인",
  colors:[["베이지","#D8C3A0"],["남색","#2E3B5E"],["초록","#4F6E52"]],
  bonus:"세트 보너스 없음 (스페셜로 교체하면 집 가치 상승)"};
STYLE.BSC = {code:"BSC", frame:"#dcc39c", leg:"#c9ab80", legT:0.04, counter:"#f1efe9", metal:"#c8ccd0"};

const BASIC_BUILD = (()=>{
  const OAK="#dcc39c", LEG="#c9ab80", WH="#f6f5f1", INK="#2d2f33";
  const legs=(I,x,y,w,d,h,t=0.04,col=LEG)=>{ if(h<=0.005) return;
    [[x,y],[x+w-t,y],[x,y+d-t],[x+w-t,y+d-t]].forEach(([a,b])=>I.box(a,b,0,t,t,h,col)); };
  const handle=(I,x,y,z,len,vert)=>vert?I.box(x-0.008,y,z-len/2,0.016,0.012,len,"#9aa0a6"):I.box(x-len/2,y,z-0.008,len,0.012,0.016,"#9aa0a6");
  // 기본 수납장: 평판 도어 + 막대 손잡이
  const cab=(I,x,y,z,w,d,h,M,cols,rows,o={})=>{
    I.box(x,y,z,w,d,h,M);
    const g=0.012, cw=(w-g*(cols+1))/cols, rh=(h-g*(rows+1))/rows, Y=y+d+0.011, fc=shade(M,0.06), dr=o.drawer??(rows>=cols);
    for(let r=rows-1;r>=0;r--) for(let k=0;k<cols;k++){
      const px=x+g+k*(cw+g), pz=z+g+r*(rh+g);
      I.box(px,y+d,pz,cw,0.01,rh,fc);
      if(dr) handle(I,px+cw/2,Y,pz+rh*0.65,Math.min(0.14,cw*0.4),false);
      else handle(I,k%2===0?px+cw-0.04:px+0.04,Y,pz+rh*0.55,Math.min(0.2,rh*0.3),true);
    }
    return z+h;
  };
  const table=(I,w,d,h,M)=>{legs(I,0.03,0.03,w-0.06,d-0.06,h-0.035,0.045);I.box(0,0,h-0.035,w,d,0.035,M);I.line([0,d+0.001,h-0.012],[w,d+0.001,h-0.012],shade(M,-0.25),0.8);};
  const bed=(I,w,d,h,M)=>{
    I.box(0,0,0,w,0.07,h,M); I.line([0.04,0.071,h-0.06],[w-0.04,0.071,h-0.06],shade(M,-0.2),1);
    legs(I,0.02,0.07,w-0.04,d-0.09,0.12,0.05); I.box(0,0.07,0.12,w,d-0.07,0.16,OAK);
    bedding(I,0.03,0.09,0.28,w-0.06,d-0.12,{blanket:M,pillow:WH,sheet:"#fbfaf6"});
  };
  const sofa=n=>(I,w,d,h,M)=>{
    const lh=0.1,aw=0.12,ah=0.58,bt=0.2,sh=0.44;
    legs(I,0.03,0.03,w-0.06,d-0.06,lh,0.04);
    I.box(0,0,lh,w,bt,h-lh,M);                           // 등받이
    I.box(0,bt,lh,aw,d-bt,ah-lh,shade(M,-0.04));          // 왼팔
    const sw=(w-2*aw)/n;
    for(let i=0;i<n;i++){I.box(aw+i*sw,bt,lh,sw,d-bt,sh-lh,M);I.box(aw+i*sw+0.01,bt,sh,sw-0.02,d-bt-0.02,0.07,shade(M,0.1));}
    I.box(w-aw,bt,lh,aw,d-bt,ah-lh,shade(M,-0.04));       // 오른팔
    if(n>1) I.box(aw+0.15,bt-0.02,sh+0.07,0.32,0.12,0.3,shade(M,0.25));
  };
  const chair=(I,w,d,h,M)=>{
    const sh=0.45; legs(I,0.03,0.03,w-0.06,d-0.06,sh-0.04,0.035);
    I.box(0.03,0.03,sh,w-0.06,0.035,h-sh,M); I.box(0,0,sh-0.04,w,d,0.04,M); I.box(0.02,0.06,sh,w-0.04,d-0.08,0.03,shade(M,0.12));
  };
  const shelf=(I,w,d,h,M,n,seed)=>{
    const t=0.025; I.box(0,0,0,w,0.015,h,shade(M,-0.1)); I.box(0,0,0,t,d,h,M);
    for(let i=0;i<=n;i++){const z=i===n?h-t:0.05+i*(h-0.05-t)/n;I.box(t,0,z,w-2*t,d,t,M);
      if(i<n) books(I,t+0.02,w-t-0.02,0.03,z+t,(h-0.05-t)/n-0.05,d-0.05,seed+i);}
    I.box(w-t,0,0,t,d,h,M);
  };
  const lamp=(I,cx,cy,base,h,r,M)=>{I.cyl(cx,cy,0,r*0.55,0.03,OAK);I.cyl(cx,cy,0.03,0.012,h-0.2,LEG);I.cone(cx,cy,h-0.2,r,r*0.75,0.2,M);};
  const plant=(I,cx,cy,h,M,r)=>{I.cone(cx,cy,0,r*0.75,r,h*0.32,M);const k=h*0.32;
    [[0,0,0.25,0.9],[-0.6,0.2,0.45,0.75],[0.5,-0.3,0.5,0.7],[0.2,0.6,0.7,0.6],[-0.2,-0.5,0.8,0.55],[0,0,0.95,0.5]]
      .forEach(([dx,dy,f,s],i)=>I.ball(cx+dx*r*0.8,cy+dy*r*0.8,k+(h-k)*f,r*s,LEAF[i%4]));};
  return {
    BED_S:(I,w,d,h,S,M)=>bed(I,w,d,h,M), BED_K:(I,w,d,h,S,M)=>bed(I,w,d,h,M),
    NIGHT:(I,w,d,h,S,M)=>{legs(I,0.02,0.02,w-0.04,d-0.04,0.1);cab(I,0,0,0.1,w,d,h-0.1,M,1,2);},
    WARD:(I,w,d,h,S,M)=>{I.box(0.03,0.03,0,w-0.06,d-0.06,0.06,shade(M,-0.3));cab(I,0,0,0.06,w,d,h-0.06,M,2,1);},
    CHEST:(I,w,d,h,S,M)=>{legs(I,0.02,0.02,w-0.04,d-0.04,0.1);cab(I,0,0,0.1,w,d,h-0.1,M,1,5);},
    VANITY:(I,w,d,h,S,M)=>{const th=0.75;I.box(w*0.2,0.02,th,w*0.6,0.03,h-th,M);I.box(w*0.2+0.03,0.05,th+0.03,w*0.6-0.06,0.003,h-th-0.06,"#cfe3ec");
      legs(I,0.02,0.02,w-0.04,d-0.04,th-0.15,0.04);cab(I,0,0,th-0.15,w,d,0.15,M,1,1,{drawer:true});},
    MIRROR:(I,w,d,h,S,M)=>{I.box(0,0,0,w,d,h,M);I.box(0.04,d,0.04,w-0.08,0.004,h-0.08,"#d4e6ee");I.line([w*0.3,d+0.005,h*0.75],[w*0.6,d+0.005,h*0.55],"rgba(255,255,255,.7)",2);},
    LAMP_T:(I,w,d,h,S,M)=>lamp(I,w/2,d/2,0,h,w*0.5,M),
    SOFA2:(I,w,d,h,S,M)=>sofa(2)(I,w,d,h,M), SOFA3:(I,w,d,h,S,M)=>sofa(3)(I,w,d,h,M), ARM:(I,w,d,h,S,M)=>sofa(1)(I,w,d,h,M),
    COFFEE:(I,w,d,h,S,M)=>{const t=0.045,lh=h-0.035,L=(x,y)=>I.box(x,y,0,t,t,lh,LEG);L(0.03,0.03);L(w-0.03-t,0.03);I.box(0.03,0.03,0.1,w-0.06,d-0.06,0.02,shade(M,0.12));L(0.03,d-0.03-t);L(w-0.03-t,d-0.03-t);I.box(0,0,h-0.035,w,d,0.035,M);I.line([0,d+0.001,h-0.012],[w,d+0.001,h-0.012],shade(M,-0.25),0.8);},
    SIDE:(I,w,d,h,S,M)=>table(I,w,d,h,M),
    TVST:(I,w,d,h,S,M)=>{legs(I,0.03,0.03,w-0.06,d-0.06,0.1);cab(I,0,0,0.1,w,d,h-0.1,M,3,1,{drawer:true});},
    TV:(I,w,d,h,S,M)=>{I.box(w*0.35,-0.08,0,w*0.3,0.22,0.02,INK);I.box(w*0.47,0,0.02,w*0.06,0.03,0.1,INK);
      I.box(0,0,0.12,w,d,h-0.12,INK);I.box(0.03,d,0.15,w-0.06,0.003,h-0.18,"#22303f");I.box(0,d,0.12,w,0.004,0.025,M);},
    RUG:(I,w,d,h,S,M)=>{I.box(0,0,0,w,d,0.015,M);const z=0.0165,m=0.12;
      [[m,m,w-m,m],[w-m,m,w-m,d-m],[w-m,d-m,m,d-m],[m,d-m,m,m]].forEach(([a,b,c,e])=>I.line([a,b,z],[c,e,z],shade(M,0.35),1.6));},
    SHELF:(I,w,d,h,S,M)=>shelf(I,w,d,h,M,5,3),
    BOOKW:(I,w,d,h,S,M)=>{const hw=w/2;I.at(0,0,0,()=>shelf(I,hw,d,h,M,6,1));I.at(hw,0,0,()=>shelf(I,hw,d,h,M,6,9));},
    FLOOR_L:(I,w,d,h,S,M)=>lamp(I,w/2,d/2,0,h,w*0.45,M),
    PLANT:(I,w,d,h,S,M)=>plant(I,w/2,d/2,h,M,w*0.42),
    CURTAIN:(I,w,d,h,S,M)=>{I.box(w*0.08,0,0.5,w*0.84,0.01,h-0.62,"#dcebf3");I.line([w/2,0.011,0.5],[w/2,0.011,h-0.12],"#ffffff",2);
      I.box(-0.03,0.03,h-0.05,w+0.06,0.03,0.03,"#9aa0a6");
      [[0,w*0.3],[w*0.7,w]].forEach(([a,b])=>{const n=Math.max(3,Math.round((b-a)/0.08)),fw=(b-a)/n;for(let i=0;i<n;i++)I.box(a+i*fw,0.04+(i%2)*0.02,0,fw,0.02,h-0.06,i%2?shade(M,-0.1):M);});},
    FRIDGE:(I,w,d,h,S,M)=>{I.box(0.03,0.03,0,w-0.06,d-0.06,0.03,INK);I.box(0,0,0.03,w,d,h-0.03,M);
      I.line([w/2,d+0.002,0.06],[w/2,d+0.002,h-0.02],shade(M,-0.35),1.4);handle(I,w/2-0.04,d+0.002,h*0.62,0.4,true);handle(I,w/2+0.04,d+0.002,h*0.62,0.4,true);
      I.box(0.1,d,h*0.7,0.18,0.004,0.12,"#22303f");},
    SINK:(I,w,d,h,S,M)=>{I.box(0.03,0.03,0,w-0.06,d-0.06,0.1,shade(M,-0.3));cab(I,0,0,0.1,w,d,h-0.13,M,3,1);I.box(-0.01,0,h-0.03,w+0.02,d+0.02,0.03,S.counter);
      I.top(w*0.18,0.12,h+0.001,0.5,0.36,"#c6ccd1");I.top(w*0.18+0.03,0.15,h+0.002,0.44,0.3,"#aeb5bb");faucet(I,w*0.18+0.25,0.07,h,S);},
    UPPER:(I,w,d,h,S,M)=>cab(I,0,0,0,w,d,h,M,3,1),
    ISLAND:(I,w,d,h,S,M)=>{I.box(0.02,0.02,0,w-0.04,d-0.24,0.05,shade(M,-0.3));cab(I,0,0,0.05,w,d-0.2,h-0.09,M,3,1);legs(I,w-0.06,d-0.2,0.04,0.18,h-0.04);I.box(0,0,h-0.04,w,d,0.04,S.counter);},
    DTABLE2:(I,w,d,h,S,M)=>table(I,w,d,h,M), DTABLE4:(I,w,d,h,S,M)=>table(I,w,d,h,M),
    DCHAIR:(I,w,d,h,S,M)=>chair(I,w,d,h,M),
    PEND:(I,w,d,h,S,M)=>{I.line([w/2,d/2,h*0.5],[w/2,d/2,h+0.2],"#444444",1);I.cone(w/2,d/2,0,w*0.45,w*0.12,h*0.55,M);I.ell(w/2,d/2,0,w*0.3,BULB);},
    MICRO:(I,w,d,h,S,M)=>{I.box(0,0,0,w,d,h,M);I.box(0.03,d,0.04,w*0.62,0.004,h-0.08,"#22303f");I.box(w*0.72,d,0.06,w*0.22,0.004,h*0.35,shade(M,0.2));I.ball(w*0.83,d+0.006,h*0.72,0.018,"#9aa0a6");},
    TOILET:(I,w,d,h,S,M)=>{I.box(0.02,0,0.38,w-0.04,0.2,h-0.38,WH);I.box(0.02,0,h-0.03,w-0.04,0.2,0.03,M);I.box(w*0.28,0.08,0,w*0.44,0.3,0.38,WH);
      I.cone(w/2,0.43,0,w*0.24,w*0.32,0.38,WH,{sy:1.3});I.cyl(w/2,0.43,0.38,w*0.36,0.035,M,{sy:1.25});},
    BASIN:(I,w,d,h,S,M)=>{cab(I,0,0,0.15,w,d,h-0.2,M,2,1);I.box(0,0,h-0.05,w,d+0.02,0.05,WH);I.cyl(w/2,d/2+0.03,h-0.01,w*0.28,0.012,"#cfd5da",{sy:0.6});faucet(I,w/2,0.06,h,S,0.1);},
    SHOWER:(I,w,d,h,S,M)=>{I.box(0,0,0,w,d,0.08,WH);I.box(0,0,0.08,w,0.02,h-0.08,shade(M,0.55));
      I.cyl(w*0.5,0.06,1.6,0.012,0.3,"#c8ccd0");I.cyl(w*0.5,0.12,1.85,0.06,0.02,"#c8ccd0");
      I.box(0,0,0.08,0.03,d,h-0.08,M);I.box(0,d-0.03,0.08,w,0.03,h-0.08,"#d6e8ee",0.4);I.box(0,d-0.03,h-0.03,w,0.03,0.03,M);I.box(w-0.03,0,0.08,0.03,d,h-0.08,M);},
    TUB:(I,w,d,h,S,M)=>{I.box(0,0,0,w,d,h,M);I.top(0.07,0.07,h+0.001,w-0.14,d-0.14,WH);I.top(0.12,0.12,h+0.002,w-0.24,d-0.24,"#cfe3ec");faucet(I,0.1,d/2,h,S,0.1);},
    BMIRROR:(I,w,d,h,S,M)=>{I.box(0,0,0,w,d,h,M);I.box(0.03,d,0.03,w-0.06,0.004,h-0.06,"#d4e6ee");I.line([w*0.5,d+0.005,0.03],[w*0.5,d+0.005,h-0.03],shade(M,-0.3),1);},
    TOWEL:(I,w,d,h,S,M)=>{legs(I,0.02,0.02,w-0.04,d-0.04,0.1);cab(I,0,0,0.1,w,d,h-0.1,M,1,3,{drawer:false});},
    DESK:(I,w,d,h,S,M)=>{legs(I,0.02,0.02,w*0.6,d-0.04,h-0.035,0.045);cab(I,w*0.62,0.02,0,w*0.36,d-0.04,h-0.035,M,1,3);I.box(0,0,h-0.035,w,d,0.035,M);},
    OCHAIR:(I,w,d,h,S,M)=>{const cx=w/2,cy=d/2;[0,1,2,3,4].forEach(i=>{const a=i*2*Math.PI/5+0.3;I.rod([cx,cy,0.06],[cx+0.27*Math.cos(a),cy+0.27*Math.sin(a),0.04],0.03,INK);I.ball(cx+0.27*Math.cos(a),cy+0.27*Math.sin(a),0.025,0.025,INK);});
      I.cyl(cx,cy,0.06,0.025,0.36,"#9aa0a6");I.box(0.06,0.06,0.42,w-0.12,d-0.12,0.08,M);I.box(0.1,0.04,0.55,w-0.2,0.07,h-0.55,M);},
    CAB:(I,w,d,h,S,M)=>{[[0.04,0.04],[w-0.04,0.04],[0.04,d-0.04],[w-0.04,d-0.04]].forEach(([x,y])=>I.ball(x,y,0.025,0.025,INK));cab(I,0,0,0.05,w,d,h-0.05,M,1,3);},
    HANGER:(I,w,d,h,S,M)=>{I.box(0,0,0,0.04,d,h,M);I.box(0.04,0,0.05,w-0.08,d,0.03,M);I.box(0.04,0,0.95,w-0.08,d,0.025,M);
      I.hcyl("x",0.04,w-0.04,d/2,1.85,0.012,"#9aa0a6");
      for(let x=0.12,i=0;x<w-0.1;x+=0.09,i++) I.box(x,d/2-0.18,1.0+(i%3)*0.06,0.05,0.36,0.84-(i%3)*0.06,CLOTH[i%CLOTH.length]);
      I.box(w-0.04,0,0,0.04,d,h,M);},
    DISLAND:(I,w,d,h,S,M)=>{I.box(0.03,0.03,0,w-0.06,d-0.06,0.06,shade(M,-0.3));cab(I,0,0,0.06,w,d,h-0.09,M,2,3);I.box(0,0,h-0.03,w,d,0.03,"#d6e8ee",0.85);},
    DSTOOL:(I,w,d,h,S,M)=>{legs(I,0.05,0.05,w-0.1,d-0.1,h-0.12,0.035);I.cyl(w/2,d/2,h-0.12,w/2,0.12,M);},
    SHOE:(I,w,d,h,S,M)=>{I.box(0.03,0.03,0,w-0.06,d-0.06,0.06,shade(M,-0.3));cab(I,0,0,0.06,w,d,h-0.06,M,2,1);},
    BENCH:(I,w,d,h,S,M)=>{const t=0.045,L=(x,y)=>I.box(x,y,0,t,t,h-0.1,LEG);L(0.03,0.03);L(w-0.03-t,0.03);I.box(0.03,0.03,0.12,w-0.06,d-0.06,0.02,OAK);L(0.03,d-0.03-t);L(w-0.03-t,d-0.03-t);I.box(0,0,h-0.1,w,d,0.04,OAK);I.box(0.02,0.02,h-0.06,w-0.04,d-0.04,0.06,M);},
  };
})();

/* ================= 꾸미기 예시 (집 부감도) ================= */
/* ================= 벽 소품 (벽에 거는 인테리어 소품) ================= */
const DECOR_ROOM = {id:"wall", name:"벽 소품", icon:"🖼️"};
// id, 이름, W, D, H(m), 배색톤, 기본가격, 해금 레벨, 거는 높이(바닥~소품 아랫면, m)
const DECOR = [
  ["FRAME_S","액자 (소)",0.30,0.03,0.40,"accent",30,1,1.35],
  ["FRAME_L","액자 (대)",0.60,0.03,0.80,"main",70,1,1.15],
  ["GALLERY","갤러리 월 (액자 3개)",1.10,0.03,0.60,"accent",120,2,1.25],
  ["CANVAS","와이드 캔버스",1.20,0.04,0.60,"main",110,2,1.20],
  ["CLOCK","벽시계",0.35,0.05,0.35,"accent",50,1,1.75],
  ["WSHELF","벽 선반",0.80,0.20,0.30,"sub",60,1,1.40],
  ["SCONCE","벽 조명",0.16,0.18,0.32,"accent",70,2,1.50],
  ["WMIRROR","장식 거울",0.55,0.03,0.80,"sub",90,2,1.05],
  ["WPLANT","행잉 플랜트",0.30,0.24,0.55,"accent",45,1,1.45],
  ["TAPESTRY","태피스트리",0.70,0.03,0.95,"main",60,1,1.00],
].map(r=>({id:r[0],name:r[1],room:"wall",w:r[2],d:r[3],h:r[4],scaleH:false,tone:r[5],price:r[6],unlock:r[7],alt:true,hang:r[8],decor:true}));
const findItem = id=>ITEMS.find(i=>i.id===id)||DECOR.find(i=>i.id===id);
const ROOM_OF = id=>[...ROOMS,DECOR_ROOM].find(r=>r.id===id);

const DK = S=>S.prn?"PRN":S.code;
const FRAME_ST = {BSC:{fw:0.022,mat:"#fbfaf7"}, MOD:{fw:0.012,col:"#c2a46e",mat:"#ffffff"}, NRD:{fw:0.024,col:"#e6d2ae",mat:"#ffffff"},
  PRN:{fw:0.035,col:GOLD,mat:"#ffe6ee"}, CLS:{fw:0.045,col:GOLD}, JPD:{fw:0.02,col:"#4e3828",mat:"#f1ebdf"}, PST:{fw:0.03,mat:"#ffffff"}};
// 그림: 정면 평면(y) 위 x..x+w, z..z+h 영역에 컨셉별 그림
function artY(I,k,M,x,y,z,w,h,n=0){
  const R=(u0,v0,u1,v1,col)=>I.poly(rectY(x+u0*w,y,z+v0*h,(u1-u0)*w,(v1-v0)*h),col);
  const T=(pts,col)=>I.poly(pts.map(([u,v])=>[x+u*w,y,z+v*h]),col);
  const C=(u,v,r,col,o)=>I.discY(x+u*w,y,z+v*h,r,r,col,o);
  const L=(u0,v0,u1,v1,col,lw=1.2)=>I.line([x+u0*w,y,z+v0*h],[x+u1*w,y,z+v1*h],col,lw);
  const m=Math.min(w,h);
  if(n>0){ // 갤러리 보조 그림: 단순 추상
    R(0,0,1,1,n===1?"#f3efe8":"#eef2f4"); C(0.5,0.55,m*0.28,n===1?M:shade(M,0.35)); L(0.15,0.2,0.85,0.2,"#3b3833",1); return;
  }
  if(k==="MOD"){R(0,0,1,1,"#f4f2ee");C(0.38,0.58,m*0.27,M);R(0.55,0.14,0.86,0.72,"#2b2b2d");L(0.12,0.2,0.9,0.2,"#c2a46e",1.6);}
  else if(k==="NRD"){R(0,0,1,1,"#f7f5f0");L(0.5,0.1,0.5,0.88,"#6f8a6a",1.3);
    for(let i=0;i<4;i++){const s=i%2?1:-1;I.discY(x+(0.5+s*0.13)*w,y,z+(0.28+0.16*i)*h,0.14*w,0.045*h,i%2?"#9DB09A":"#7F9BB3");}}
  else if(k==="PRN"){R(0,0,1,1,"#ffeef3");const r=m*0.13,cx=x+w/2,cz=z+h*0.45;
    I.discY(cx-r*0.9,y,cz,r,r,M);I.discY(cx+r*0.9,y,cz,r,r,M);I.poly([[cx-r*1.85,y,cz-r*0.3],[cx+r*1.85,y,cz-r*0.3],[cx,y,cz-r*2.1]],M);
    crownP(I,(a,zz)=>[a,y,zz],cx,z+h*0.7,m*0.13);}
  else if(k==="CLS"){R(0,0.42,1,1,"#cfdde4");R(0,0,1,0.42,"#7f9a62");T([[0,0.42],[0.38,0.66],[0.76,0.42]],"#5f7a4a");
    C(0.25,0.82,m*0.07,"#ffffff");C(0.32,0.84,m*0.08,"#ffffff");R(0.72,0.28,0.76,0.5,"#5b3a22");C(0.74,0.58,m*0.12,"#3f5f35");}
  else if(k==="JPD"){R(0,0,1,1,"#f1ebdf");C(0.5,0.54,m*0.3,"#33322F");I.discY(x+0.53*w,y,z+0.57*h,m*0.24,m*0.24,"#f1ebdf");C(0.78,0.22,m*0.05,"#b5452f");}
  else if(k==="PST"){R(0,0,1,1,"#eef7ff");["#f6b6c6","#ffe3a3","#bfe6d2","#bcd6f3"].forEach((col,i)=>C(0.5,0.22,m*(0.4-i*0.07),col,{half:true}));
    C(0.5,0.22,m*0.12,"#eef7ff",{half:true});C(0.22,0.24,m*0.09,"#ffffff");C(0.3,0.26,m*0.11,"#ffffff");C(0.78,0.24,m*0.1,"#ffffff");}
  else {R(0,0,1,1,"#e9eef0");C(0.72,0.72,m*0.11,"#f2c66d");T([[0,0],[0.45,0.62],[0.85,0]],shade(M,0.25));T([[0.38,0],[0.72,0.42],[1,0.16],[1,0]],M);}
}
function frameY(I,S,M,x,z,w,h,d,n=0){
  const k=DK(S), st=FRAME_ST[k], col=st.col||M, fw=st.fw, Y=d+0.001;
  I.box(x,0,z,w,d,h,col);
  if(k==="CLS"||k==="PRN") I.poly(rectY(x+fw*0.45,Y,z+fw*0.45,w-fw*0.9,h-fw*0.9),shade(col,-0.2));
  let ix=x+fw,iz=z+fw,iw=w-2*fw,ih=h-2*fw;
  if(st.mat){I.poly(rectY(ix,Y+0.0005,iz,iw,ih),st.mat);const g=Math.min(iw,ih)*0.12;ix+=g;iz+=g;iw-=2*g;ih-=2*g;}
  artY(I,k,M,ix,Y+0.001,iz,iw,ih,n);
  if(k==="PRN"){[[x,z],[x+w,z],[x,z+h],[x+w,z+h]].forEach(([a,b])=>I.ball(a,Y,b,fw*0.7,GOLD));
    if(n===0) crownP(I,(a,zz)=>[a,Y,zz],x+w/2,z+h-0.005,Math.min(0.09,w*0.16));}
  if(k==="CLS") I.ball(x+w/2,Y,z+h,fw*0.8,GOLD);
}
const DECOR_BUILD = {
  FRAME_S:(I,w,d,h,S,M)=>frameY(I,S,M,0,0,w,h,d),
  FRAME_L:(I,w,d,h,S,M)=>frameY(I,S,M,0,0,w,h,d),
  GALLERY:(I,w,d,h,S,M)=>{frameY(I,S,M,0,0.14,0.3,0.36,d,1);frameY(I,S,M,0.8,0.08,0.3,0.42,d,2);frameY(I,S,M,0.36,0,0.38,0.6,d,0);},
  CANVAS:(I,w,d,h,S,M)=>{const k=DK(S);
    if(k==="CLS"||k==="PRN") return frameY(I,S,M,0,0,w,h,d);
    I.box(0,0,0,w,d,h,"#f4f2ee");artY(I,k,M,0,d+0.001,0,w,h);},
  CLOCK:(I,w,d,h,S,M)=>{
    const k=DK(S),cx=w/2,cz=h/2,Y=d+0.002, sun=k==="CLS"||k==="PRN", r=sun?w*0.34:w/2;
    const rim=k==="MOD"?"#c2a46e":k==="NRD"?"#e6d2ae":k==="JPD"?"#4e3828":sun?GOLD:M;
    if(sun) for(let i=0;i<16;i++){const a=i*Math.PI/8,R=i%2?w*0.44:w*0.5;I.line([cx,0.01,cz],[cx+R*Math.cos(a),0.01,cz+R*Math.sin(a)],GOLD,2.2);I.ball(cx+R*Math.cos(a),0.012,cz+R*Math.sin(a),0.012,GOLD);}
    if(k==="PST") [-1,1].forEach(s=>I.ball(cx+s*r*0.72,d*0.5,cz+r*0.82,r*0.28,M));
    I.hcyl("y",0,d,cx,cz,r,rim);
    const face=k==="PRN"?"#ffe6ee":k==="JPD"?"#f1ebdf":k==="CLS"?"#fbf6ea":"#ffffff", ink=k==="MOD"?"#c2a46e":k==="PRN"?"#e2668a":"#2d2f33";
    I.discY(cx,Y,cz,r*0.84,r*0.84,face);
    for(let i=0;i<12;i++){if(k==="MOD"&&i%3)continue;const a=i*Math.PI/6,c=Math.cos(a),s=Math.sin(a);I.line([cx+r*0.7*c,Y+0.001,cz+r*0.7*s],[cx+r*0.78*c,Y+0.001,cz+r*0.78*s],ink,i%3?0.8:1.6);}
    I.line([cx,Y+0.002,cz],[cx+r*0.38*Math.cos(Math.PI*0.3),Y+0.002,cz+r*0.38*Math.sin(Math.PI*0.3)],ink,2);
    I.line([cx,Y+0.002,cz],[cx+r*0.6*Math.cos(Math.PI*0.95),Y+0.002,cz+r*0.6*Math.sin(Math.PI*0.95)],ink,1.4);
    I.ball(cx,Y+0.003,cz,0.012,ink);
    if(k==="PRN") crownP(I,(a,zz)=>[a,Y,zz],cx,cz+r*0.98,0.06);},
  WSHELF:(I,w,d,h,S,M)=>{
    const k=DK(S), br=k==="MOD"?"#c2a46e":k==="BSC"?"#9aa0a6":k==="CLS"||k==="PRN"?GOLD:shade(S.leg||M,-0.1), t=0.03;
    [0.12,w-0.15].forEach(x=>{I.box(x,0,-0.12,0.03,0.025,0.12,br);I.rod([x+0.015,0.02,-0.11],[x+0.015,d*0.8,-0.005],0.018,br);});
    I.box(0,0,0,w,d,t,M);
    const bk=["#7F9BB3","#c9ae7a","#9DB09A","#e2a1b4"];
    [0,1,2].forEach(i=>I.box(0.08+i*0.045,0.04,t,0.04,0.14,0.2-i*0.02,bk[i+(k==="PRN"?1:0)]));
    I.box(0.22,0.04,t,0.14,0.14,0.035,bk[3]);
    I.cyl(0.48,d/2,t,0.045,0.08,k==="PRN"?"#ffe6ee":"#f4f1ea");I.ball(0.48,d/2,t+0.13,0.06,"#6f9a63");
    I.cyl(0.66,d/2,t,0.035,0.15,shade(M,0.3));I.line([0.66,d/2,t+0.15],[0.68,d/2,t+0.24],"#4f7d4a",1);
    if(k==="PRN") crownP(I,(a,zz)=>[a,d-0.02,zz],0.29,t+0.035,0.035);},
  SCONCE:(I,w,d,h,S,M)=>{
    const k=DK(S), met=k==="MOD"?"#c2a46e":k==="CLS"||k==="PRN"?GOLD:k==="JPD"?"#4e3828":k==="BSC"?"#9aa0a6":S.metal||"#c8ccd0";
    if(k==="CLS"||k==="PRN"){I.discY(w/2,0.01,h*0.35,0.04,0.07,met);I.rod([w/2,0.01,h*0.3],[w/2,d*0.65,h*0.3],0.016,met);
      I.cyl(w/2,d*0.65,h*0.3,0.04,0.02,met);I.cyl(w/2,d*0.65,h*0.32,0.015,0.12,"#fbf6ea");I.ball(w/2,d*0.65,h*0.32+0.135,0.016,BULB);
      if(k==="PRN") I.ball(w/2,d*0.65,h*0.3-0.03,0.022,"#e2668a"); return;}
    I.box(w/2-0.035,0,h*0.2,0.07,0.015,0.14,met);
    I.rod([w/2,0.015,h*0.3],[w/2,d*0.6,h*0.3],0.014,met);
    headC(I,w/2,d*0.6,h*0.3,0.075,h*0.45,S,k==="BSC"?"#f4f1ea":M);
    if(k==="BSC") I.ball(w/2,d*0.6,h*0.3+0.02,0.02,BULB);},
  WMIRROR:(I,w,d,h,S,M)=>{const k=DK(S);
    if(k==="BSC"){I.box(0,0,0,w,d,h,M);I.poly(rectY(0.03,d+0.001,0.03,w-0.06,h-0.06),GLASS);I.line([w*0.28,d+0.003,h*0.3],[w*0.55,d+0.003,h*0.68],"rgba(255,255,255,.85)",1.5);return;}
    mirrorC(I,0,d,0,w,h,S,M);
    if(k==="PRN"){crownP(I,(a,zz)=>[a,d+0.004,zz],w/2,h-0.03,0.09);I.ball(w/2,d+0.004,0.02,0.03,"#e2668a");}},
  WPLANT:(I,w,d,h,S,M)=>{
    const k=DK(S), met=k==="MOD"?"#c2a46e":k==="CLS"||k==="PRN"?GOLD:"#6b6b6b", cx=w/2, cy=d*0.55, pz=h*0.38;
    I.box(cx-0.02,0,h-0.04,0.04,0.02,0.04,met);I.rod([cx,0.01,h-0.02],[cx,cy,h-0.02],0.012,met);
    [[-1,0],[1,0],[0,1]].forEach(([a,b])=>I.line([cx,cy,h-0.03],[cx+a*0.07,cy+b*0.06,pz+0.1],k==="JPD"||k==="NRD"?"#c9a878":met,0.9));
    [[-0.075,0.01,0.3],[0.08,0.02,0.36],[0.0,0.06,0.24]].forEach(([a,b,len])=>{const x0=cx+a,y0=cy+b,x1=cx+a*1.25;
      I.line([x0,y0,pz+0.06],[x1,y0,pz-len],"#4f7d4a",1);
      for(let j=0;j<5;j++){const t=(j+0.5)/5;I.ell(x0+(x1-x0)*t+(j%2?0.014:-0.014),y0,pz+0.06-(len+0.06)*t,0.02,j%2?"#6f9a63":"#5e8a55",0.6);}});
    I.cone(cx,cy,pz,0.07,0.1,0.11,M);
    I.ball(cx-0.04,cy,pz+0.14,0.06,"#4f7d4a");I.ball(cx+0.04,cy+0.02,pz+0.15,0.065,"#6f9a63");I.ball(cx,cy+0.03,pz+0.19,0.055,"#5e8a55");
    if(k==="PRN"||k==="PST") I.ball(cx+0.03,cy+0.05,pz+0.2,0.022,k==="PRN"?"#e2668a":"#ffd6e0");},
  TAPESTRY:(I,w,d,h,S,M)=>{
    const k=DK(S), Y=d*0.5, rod=k==="MOD"?"#c2a46e":k==="CLS"||k==="PRN"?GOLD:k==="JPD"?"#4e3828":k==="BSC"?"#9aa0a6":"#d9bb8a";
    const P=(u,v)=>[u*w,Y,v*h], F=(pts,col)=>I.poly(pts.map(([u,v])=>P(u,v)),col), top=0.95, bot=0.1;
    F([[0.04,top],[0.96,top],[0.96,bot],[0.04,bot]],M);
    if(k==="PRN"){for(let i=0;i<8;i++)I.discY((0.04+(i+0.5)*0.115)*w,Y,bot*h,0.115*w/2,0.05,"#fffafb",{lower:true});
      F([[0.04,0.82],[0.96,0.82],[0.96,0.78],[0.04,0.78]],"#fffafb");crownP(I,(a,zz)=>[a,Y+0.001,zz],w/2,h*0.5,0.09);}
    else if(k==="CLS"){F([[0.1,0.88],[0.9,0.88],[0.9,0.16],[0.1,0.16]],GOLD);F([[0.13,0.85],[0.87,0.85],[0.87,0.19],[0.13,0.19]],M);I.discY(w/2,Y+0.001,h*0.52,0.12,0.16,GOLD);I.discY(w/2,Y+0.002,h*0.52,0.08,0.12,M);}
    else if(k==="JPD"){I.discY(w/2,Y+0.001,h*0.6,0.14,0.14,"#f1ebdf");F([[0.49,top],[0.51,top],[0.51,0.3],[0.49,0.3]],"#f1ebdf");}
    else if(k==="NRD"){for(let i=0;i<5;i++)F([[0.04+i*0.184,0.55],[0.13+i*0.184,0.75],[0.22+i*0.184,0.55]],i%2?"#ffffff":"#9DB09A");}
    else if(k==="MOD"){I.discY(w*0.4,Y+0.001,h*0.55,0.16,0.16,"#2b2b2d",{half:true});F([[0.55,0.7],[0.85,0.7],[0.85,0.3],[0.55,0.3]],"#c2a46e");}
    else if(k==="PST"){["#f6b6c6","#ffe3a3","#bfe6d2","#bcd6f3"].forEach((c,i)=>F([[0.04,0.8-i*0.15],[0.96,0.8-i*0.15],[0.96,0.72-i*0.15],[0.04,0.72-i*0.15]],c));}
    else {F([[0.04,0.7],[0.96,0.7],[0.96,0.66],[0.04,0.66]],"#ffffff");F([[0.04,0.3],[0.96,0.3],[0.96,0.26],[0.04,0.26]],"#ffffff");}
    if(k!=="PRN") for(let i=0;i<14;i++){const u=0.06+i*0.064;I.line(P(u,bot),P(u,bot-0.07),shade(M,-0.15),1);}
    I.hcyl("x",-0.03,w+0.03,Y,h*top+0.012,0.014,rod);
    [-0.03,w+0.03].forEach(x=>I.ball(x,Y,h*top+0.012,0.022,rod));},
};
Object.entries(DECOR_BUILD).forEach(([id,f])=>{BUILD[id]=f;BASIC_BUILD[id]=f;});

/* ================= 벽지 · 바닥재 ================= */
const WALLPAPERS = [
  {id:"AUTO",name:"컨셉 기본",price:0},
  {id:"WP_WHITE",name:"화이트 페인트",col:"#f7f6f2",price:40},
  {id:"WP_SAGE",name:"세이지 페인트",col:"#c9d5c0",price:60},
  {id:"WP_NAVY",name:"네이비 페인트",col:"#3b4a6b",price:60},
  {id:"WP_STRIPE",name:"스트라이프",col:"#f4f1ea",pc:"#dfe7ee",pat:"stripe",price:90},
  {id:"WP_FLORAL",name:"플라워",col:"#fdf1f3",pc:"#eaa7b9",pat:"floral",price:110},
  {id:"WP_CHECK",name:"깅엄 체크",col:"#f6f7f2",pc:"#d7e3cf",pat:"check",price:90},
  {id:"WP_BRICK",name:"화이트 벽돌",col:"#eeeae4",pc:"#cdc4b8",pat:"brick",price:120},
  {id:"WP_WOOD",name:"우드 패널",col:"#c9a57c",pc:"#a37f56",pat:"panel",price:140},
  {id:"WP_WAINS",name:"웨인스코팅",col:"#e3eaec",pc:"#ffffff",pat:"wains",price:150},
];
const FLOORS = [
  {id:"AUTO",name:"컨셉 기본",price:0},
  {id:"FL_OAK",name:"라이트 오크 마루",col:"#e3cba3",pat:"plank",price:80},
  {id:"FL_WALNUT",name:"다크 월넛 마루",col:"#7d5a3f",pat:"plank",price:110},
  {id:"FL_HERRING",name:"헤링본 마루",col:"#c99d6c",pat:"herring",price:150},
  {id:"FL_MARBLE",name:"화이트 대리석",col:"#efedea",pat:"marble",price:180},
  {id:"FL_CHECKER",name:"체커보드 타일",col:"#f3f0ea",pc:"#3a3a3c",pat:"checker",price:120},
  {id:"FL_PINK",name:"핑크 카펫",col:"#f2c9d4",price:90},
  {id:"FL_GRAY",name:"그레이 카펫",col:"#bdb9b2",price:70},
];
// 벽 무늬: P(a,z)→3D (a: 벽 길이 방향), 길이 Lw, 높이 H
function wallPat(I,wp,P,Lw,H){
  const pc=wp.pc, mn=Math.min;
  if(wp.pat==="stripe") for(let a=0;a<Lw;a+=0.36) I.flat([P(a,0),P(mn(a+0.18,Lw),0),P(mn(a+0.18,Lw),H),P(a,H)],pc);
  else if(wp.pat==="check"){for(let z=0;z<H;z+=0.3)I.flat([P(0,z),P(Lw,z),P(Lw,mn(z+0.15,H)),P(0,mn(z+0.15,H))],pc,0.6);for(let a=0;a<Lw;a+=0.3)I.flat([P(a,0),P(mn(a+0.15,Lw),0),P(mn(a+0.15,Lw),H),P(a,H)],pc,0.6);}
  else if(wp.pat==="floral") for(let z=0.25,r=0;z<H-0.1;z+=0.34,r++) for(let a=0.1+(r%2)*0.19;a<Lw-0.05;a+=0.38){const q=P(a,z);I.ball(q[0],q[1],q[2],0.03,pc);const g=P(a+0.05,z-0.04);I.ball(g[0],g[1],g[2],0.015,"#9db09a");}
  else if(wp.pat==="brick") for(let z=0.14,r=0;z<H;z+=0.14,r++){I.line(P(0,z),P(Lw,z),pc,0.7);for(let a=(r%2)*0.13;a<Lw;a+=0.26)I.line(P(a,z),P(a,z-0.14),pc,0.6);}
  else if(wp.pat==="panel") for(let a=0.16;a<Lw;a+=0.16) I.line(P(a,0),P(a,H),pc,0.8);
  else if(wp.pat==="wains"){I.flat([P(0,0),P(Lw,0),P(Lw,0.95),P(0,0.95)],pc);I.line(P(0,0.95),P(Lw,0.95),"#c9d2d6",2.2);
    for(let a=0.1;a+0.6<Lw;a+=0.8){const r=[[a,0.18],[a+0.6,0.18],[a+0.6,0.8],[a,0.8]];r.forEach((p,i)=>I.line(P(...p),P(...r[(i+1)%4]),"#d3dadd",0.9));}}
}
function floorPat(I,fl,x,y,w,d){
  const col=fl.col, ln=shade(col,-0.08), mn=Math.min;
  if(fl.pat==="plank") for(let b=y+0.2,r=0;b<y+d;b+=0.2,r++){I.line([x,b,0.002],[x+w,b,0.002],ln,0.5);for(let a=x+0.3+(r%3)*0.4;a<x+w;a+=1.2)I.line([a,b-0.2,0.002],[a,b,0.002],ln,0.5);}
  else if(fl.pat==="herring") for(let b=y;b+0.15<=y+d;b+=0.3) for(let a=x;a+0.2<=x+w;a+=0.2){I.line([a,b,0.002],[a+0.1,b+0.15,0.002],ln,0.5);I.line([a+0.1,b+0.15,0.002],[a+0.2,b,0.002],ln,0.5);}
  else if(fl.pat==="marble"){for(let a=x+0.6;a<x+w-0.02;a+=0.6)I.line([a,y,0.002],[a,y+d,0.002],"#dcd8d2",0.5);for(let b=y+0.6;b<y+d-0.02;b+=0.6)I.line([x,b,0.002],[x+w,b,0.002],"#dcd8d2",0.5);
    for(let a=x+0.2,i=0;a<x+w-0.4;a+=0.9,i++){const b=y+0.3+(i*0.37)%Math.max(0.1,d-0.6);I.line([a,b,0.002],[a+0.35,mn(b+0.22,y+d),0.002],"#cfcac3",0.6);}}
  else if(fl.pat==="checker") for(let i=0;x+i*0.5<x+w-0.01;i++) for(let j=0;y+j*0.5<y+d-0.01;j++) if((i+j)%2){const a=x+i*0.5,b=y+j*0.5;I.flat([[a,b,0.0015],[mn(a+0.5,x+w),b,0.0015],[mn(a+0.5,x+w),mn(b+0.5,y+d),0.0015],[a,mn(b+0.5,y+d),0.0015]],fl.pc);}
}
// 미리보기: 방 모서리 (벽 2면 + 바닥)
function surfSVG(wp,fl,W=170,H=130){
  const I=new Iso(), s=1.4, wh=1.1, wc=wp.col||"#f3f0ea", fc=fl.col||"#e8e2d8";
  I.top(0,0,0,s,s,fc); if(fl.pat) floorPat(I,fl,0,0,s,s);
  I.box(-0.05,-0.05,0,0.05,s+0.05,wh,shade(wc,-0.04)); I.box(0,-0.05,0,s,0.05,wh,wc);
  if(wp.pat){wallPat(I,wp,(a,z)=>[0.001,a,z],s,wh);wallPat(I,wp,(a,z)=>[a,0.001,z],s,wh);}
  return renderIso(I,W,H,{lwScale:1/70,sw:0.4});
}

const THEME = {
  BSC:{floor:"#e4d2b4",wall:"#f3f0ea",tile:"#e6e9eb",slab:"#cfc6b8",cut:"#9a9184",trim:"#d9d2c4"},
  MOD:{floor:"#dcdad6",wall:"#f6f6f4",tile:"#eceeef",slab:"#b9b7b3",cut:"#3d3d3f",trim:"#3d3d3f"},
  NRD:{floor:"#f1ebe1",wall:"#ffffff",tile:"#eef2f4",slab:"#d6d2ca",cut:"#9fb3c4",trim:"#dfe5ea"},
  PRN:{floor:"#f3dcd6",wall:"#fbe1ea",tile:"#fdf0f4",slab:"#e7bccb",cut:"#e48aa4",trim:"#ffffff"},
  CLS:{floor:"#7f4f33",wall:"#f0e4cc",tile:"#ece6dc",slab:"#5b3520",cut:"#5b2f1d",trim:GOLD,wains:true},
  JPD:{floor:"#a98b68",wall:"#e7e1d4",tile:"#d8d2c4",slab:"#6f5039",cut:"#4e3828",trim:"#6f5039",slat:true},
  PST:{floor:"#f7e9e1",wall:"#fdf1f4",tile:"#eaf6f1",slab:"#ecd3da",cut:"#e7a9b8",trim:"#ffffff"},
};
// 방: [이름, x, y, w, d, 바닥(t=타일)] · 칸막이: [x0,y0,x1,y1,[[문 시작,끝],...]] · 창: [벽("b"뒤/"l"왼쪽), 시작, 끝]
// 가구: [ID, x, y, {tr:왼쪽벽 방향, z:높이, on:올려둘 가구ID, w/d:크기 변경, tone}]
const HOUSE = {
  1:[{name:"원룸",W:6,D:5,ceil:2.4,
    rooms:[["원룸",0,0,4.5,5],["욕실",4.5,0,1.5,2,"t"],["현관",4.5,2,1.5,3,"t"]],
    walls:[[4.5,0,4.5,5,[[3.2,4.1]]],[4.5,2,6,2,[[4.95,5.7]]]],
    windows:[["b",3.0,4.3],["l",2.6,3.3]],
    items:[["FRIDGE",0.08,0.05],["SINK",1.02,0.05],["CURTAIN",2.9,0,{w:1.5}],["SOFA2",2.84,0.14],
      ["DCHAIR",1.52,0.85],["DTABLE2",1.35,1.35],
      ["RUG",2.75,1.15,{w:1.65,d:1.2}],["COFFEE",3.05,1.4],
      ["BED_S",0.03,2.4,{tr:1}],["NIGHT",0.03,3.45,{tr:1}],["WARD",0.03,3.95,{tr:1}],
      ["TOILET",4.62,0.05],["SHOWER",5.05,0.05],["BASIN",4.58,1.05,{tr:1}],
      ["SHOE",4.58,2.1,{tr:1}],
      ["CLOCK",1.45,0],["FRAME_S",2.4,0],["TAPESTRY",0,1.2,{tr:1}]]}],
  2:[{name:"투룸",W:10,D:6,ceil:2.4,
    rooms:[["침실",0,0,3.5,3],["작은방",0,3,3.5,3],["거실",3.5,0,5,3.96],["주방",8.5,0,1.5,3.96,"t"],["욕실",3.5,3.96,2.5,2.04,"t"],["현관",6,3.96,4,2.04,"t"]],
    walls:[[3.5,0,3.5,6,[[0.2,0.95],[3.1,3.9]]],[0,3,3.5,3,[]],[3.5,3.96,10,3.96,[[7.4,8.4]]],[6,3.96,6,6,[[5.0,5.8]]],[8.5,0,8.5,3.96,[[2.9,3.9]]]],
    windows:[["b",0.9,2.6],["b",3.9,5.7],["l",4.3,5.5]],
    items:[["NIGHT",0.5,0.05],["BED_K",1.0,0.05],["NIGHT",2.85,0.05],["WARD",0.03,1.85,{tr:1}],
      ["DESK",0.3,3.1],["VANITY",2.2,3.1],["OCHAIR",0.6,3.7],
      ["CURTAIN",3.8,0,{w:1.9}],["SOFA3",3.75,0.14],["ARM",6.05,0.14],["PLANT",7.4,0.1],
      ["TVST",3.58,1.1,{tr:1}],["TV",3.66,1.27,{tr:1,on:"TVST"}],["RUG",4.1,1.25],["COFFEE",4.55,1.6],
      ["DCHAIR",7.1,1.1],["DCHAIR",7.6,1.1],["DTABLE4",6.9,1.6],
      ["FRIDGE",9.05,0.05],["SINK",8.55,0.9,{tr:1}],
      ["TUB",3.6,4.05],["BASIN",5.32,4.05],["TOILET",3.6,5.0,{tr:1}],
      ["SHOE",6.2,4.05],
      ["FRAME_S",2.95,0],["WMIRROR",0,0.6,{tr:1}],["SCONCE",5.78,0],["GALLERY",6.0,0],["CLOCK",8.58,0],["WSHELF",0,3.3,{tr:1}]]}],
  3:[{name:"1층",W:10,D:7,ceil:2.7,
    rooms:[["거실·주방",0,0,10,4.2],["게스트룸",0,4.2,5,2.8],["욕실",5,4.2,2.5,2.8,"t"],["현관",7.5,4.2,2.5,2.8,"t"]],
    walls:[[0,4.2,10,4.2,[[3.4,4.2],[8.8,9.8]]],[5,4.2,5,7,[]],[7.5,4.2,7.5,7,[[5.1,5.9]]]],
    windows:[["b",3.6,5.6],["l",1.0,2.6]],
    items:[["FRIDGE",0.08,0.05],["SINK",1.03,0.05],
      ["ISLAND",1.0,1.35],
      ["DCHAIR",1.05,2.4],["DCHAIR",1.65,2.4],["DTABLE4",0.9,2.9],
      ["CURTAIN",3.6,0,{w:2.0}],["SOFA3",3.5,0.14],["ARM",6.3,0.14],
      ["TVST",3.0,1.15,{tr:1}],["TV",3.08,1.32,{tr:1,on:"TVST"}],["RUG",3.6,1.35],["COFFEE",4.05,1.75],
      ["PLANT",8.42,0.1],["STAIR",8.9,0.05,{w:1.0,d:3.4}],
      ["WARD",0.3,4.28],["BED_S",0.03,5.2,{tr:1}],["NIGHT",0.03,6.25,{tr:1}],
      ["TUB",5.1,4.28],["BASIN",5.1,5.3,{tr:1}],["TOILET",5.1,6.1,{tr:1}],["SHOWER",6.5,6.05],
      ["SHOE",7.58,6.0,{tr:1}],
      ["CLOCK",2.45,0],["CANVAS",6.1,0],["WPLANT",7.75,0],["FRAME_L",0,3.0,{tr:1}],["FRAME_S",0,5.55,{tr:1}]]},
   {name:"2층",W:10,D:7,ceil:2.7,
    rooms:[["안방",0,0,8.7,3.15],["계단홀",8.7,0,1.3,3.15],["서재",0,3.15,5,3.85],["드레스룸",5,3.15,5,3.85]],
    walls:[[0,3.15,10,3.15,[[4.0,4.8],[9.0,9.8]]],[5,3.15,5,7,[]],[8.7,0,8.7,3.15,[[2.2,3.0]]]],
    windows:[["b",3.5,5.4],["l",0.7,2.3]],
    items:[["NIGHT",0.5,0.05],["BED_K",1.0,0.05],["NIGHT",2.85,0.05],["CURTAIN",3.55,0,{w:1.8}],["ARM",3.7,0.14],
      ["VANITY",5.6,0.05],["CHEST",7.0,0.05],
      ["RUG",1.1,2.2,{w:1.6,d:0.85}],["VOID",8.9,0.05,{w:1.0,d:2.1}],
      ["BOOKW",0.3,3.22],["DESK",2.2,3.22],["OCHAIR",2.5,3.9],
      
      ["HANGER",5.2,3.22],["HANGER",5.08,4.3,{tr:1}],["DISLAND",6.6,4.6],
      ["GALLERY",1.35,0],["SCONCE",0.645,0],["SCONCE",2.995,0],["FRAME_L",7.2,0],["CLOCK",0,4.4,{tr:1}]]}],
};
// 계단(1층)과 계단 오픈부(2층)는 구조물
const STRUCT = {
  STAIR:(I,w,d,h,T)=>{const n=12,run=d/n,rise=h/n;
    for(let k=n-1;k>=0;k--) I.box(0,d-(k+1)*run,0,w,run,(k+1)*rise,shade(T.floor,-0.08));
    for(let k=0;k<n;k+=3) I.line([w,d-k*run,k*rise+0.9],[w,d-k*run,k*rise],T.trim,1.2);
    I.line([w,d,0.9],[w,0,h+0.9],T.trim,1.6);},
  VOID:(I,w,d,h,T)=>{I.top(0,0,0.002,w,d,"#3a3530");for(let k=0;k<8;k++)I.top(0,d*k/8,0.003,w,d/8-0.02,shade(T.floor,-0.35-k*0.04));
    [[0,d],[w,d],[w,0]].forEach(([x,y])=>I.box(x-0.02,y-0.02,0,0.04,0.04,0.95,T.trim));
    I.line([0,d,0.95],[w,d,0.95],T.trim,1.6);I.line([w,d,0.95],[w,0,0.95],T.trim,1.6);I.line([0,d,0.5],[w,d,0.5],T.trim,1);I.line([w,d,0.5],[w,0,0.5],T.trim,1);},
};
// key: "BSC0|BSC1|BSC2" (기본 3색) 또는 스페셜 컨셉 코드
function styleOf(key){
  if(key.startsWith("BSC")){const k=+key[3];return {c:BASIC, ci:t=>t==="accent"?(k+1)%3:k};}
  const c=CONCEPTS.find(x=>x.code===key); return {c, ci:t=>toneIdx(c,t)};
}
function sceneSVG(F,key,Wpx,surf={}){
  const wp=WALLPAPERS.find(x=>x.id===(surf.wp||"AUTO")), fl=FLOORS.find(x=>x.id===(surf.fl||"AUTO"));
  const {c,ci}=styleOf(key), S=STYLE[c.code], T={...THEME[c.code],...(wp.col?{wall:wp.col,back:null}:{}),...(fl.col?{floor:fl.col}:{})}, B=c.code==="BSC"?BASIC_BUILD:BUILD, H=F.ceil, I=new Iso();
  // 바닥 슬래브 + 방 바닥
  I.box(-0.12,-0.12,-0.18,F.W+0.12,F.D+0.12,0.18,T.slab);
  F.rooms.forEach(([n,x,y,w,d,t])=>{
    const col=t?T.tile:T.floor; I.top(x,y,0.001,w,d,col); if(!t&&fl.pat) floorPat(I,fl,x,y,w,d);
    if(t){for(let a=x+0.6;a<x+w-0.05;a+=0.6)I.line([a,y,0.002],[a,y+d,0.002],shade(col,-0.05),0.5);for(let b=y+0.6;b<y+d-0.05;b+=0.6)I.line([x,b,0.002],[x+w,b,0.002],shade(col,-0.05),0.5);}
  });
  // 뒤쪽 벽 2면
  I.box(-0.12,-0.12,0,0.12,F.D+0.12,H,shade(T.wall,-0.04));
  I.box(0,-0.12,0,F.W,0.12,H,T.back||T.wall);
  const onL=(y,z)=>[0.001,y,z], onB=(x,z)=>[x,0.001,z];
  if(wp.pat){wallPat(I,wp,onL,F.D,H);wallPat(I,wp,onB,F.W,H);}
  const deco=(P,len)=>I.line(P(0,0.08),P(len,0.08),T.trim,2);
  deco((a,z)=>onL(a,z),F.D); deco((a,z)=>onB(a,z),F.W);
  if(T.brick) for(let z=0.22,r=0;z<H;z+=0.14,r++){I.line(onB(0,z),onB(F.W,z),"rgba(255,235,220,.28)",0.7);for(let a=(r%2)*0.13;a<F.W;a+=0.26)I.line(onB(a,z),onB(a,z-0.14),"rgba(255,235,220,.22)",0.6);}
  F.windows.forEach(([s,a,b])=>{const P=s==="b"?onB:onL,g="#cfe6f2";
    I.poly([P(a,0.9),P(b,0.9),P(b,2.1),P(a,2.1)],g);I.poly([P(a+0.06,0.96),P(b-0.06,0.96),P(b-0.06,2.04),P(a+0.06,2.04)],"#e6f3fa");
    I.line(P((a+b)/2,0.9),P((a+b)/2,2.1),"#ffffff",2);
    [[a,0.9,b,0.9],[b,0.9,b,2.1],[b,2.1,a,2.1],[a,2.1,a,0.9]].forEach(([p,q,r,u])=>I.line(P(p,q),P(r,u),T.trim==="#ffffff"?"#d9c7cc":T.trim,1.4));});
  // 칸막이(컷어웨이 높이) + 가구 → 깊이 정렬
  const nodes=[], PH=1.0, t=0.1;
  F.walls.forEach(([x0,y0,x1,y1,gaps])=>{
    const along=x0===x1?"y":"x", a0=along==="y"?y0:x0, a1=along==="y"?y1:x1, segs=[];let s=a0;
    gaps.slice().sort((p,q)=>p[0]-q[0]).forEach(([g0,g1])=>{if(g0>s)segs.push([s,g0]);s=g1;}); if(s<a1)segs.push([s,a1]);
    segs.forEach(([p,q])=>{const bx=along==="y"?[x0-t/2,p,t,q-p]:[p,y0-t/2,q-p,t];
      nodes.push({x0:bx[0],y0:bx[1],x1:bx[0]+bx[2],y1:bx[1]+bx[3],z0:0,z1:PH,draw:()=>{I.box(bx[0],bx[1],0,bx[2],bx[3],PH,T.wall);I.top(bx[0],bx[1],PH+0.001,bx[2],bx[3],T.cut);}});});
  });
  let total=0,count=0; const placed=[];
  F.items.forEach(([id,x,y,o={}])=>{
    if(STRUCT[id]){const w=o.w,d=o.d;nodes.push({x0:x,y0:y,x1:x+w,y1:y+d,z0:0,z1:H,draw:()=>I.at(x,y,0,()=>STRUCT[id](I,w,d,H,T))});return;}
    const it=findItem(id), v=variant(it,c,ci(o.tone||it.tone));
    const w=o.w||v.w, d=o.d||v.d, h=v.h, base=placed.find(p=>p.id===o.on);
    const z=o.z??(base?base.z+base.h:(it.hang||0)), fx=o.tr?d:w, fy=o.tr?w:d;
    placed.push({id,z,h}); total+=v.price; count++;
    nodes.push({x0:x,y0:y,x1:x+fx,y1:y+fy,z0:z,z1:z+h,draw:()=>I.at(x,y,z,()=>B[id](I,w,d,h,S,v.hex),!!o.tr)});
  });
  depthSort(nodes).forEach(n=>n.draw());
  F.rooms.forEach(([n,x,y,w,d])=>I.ps.push({txt:n,p:[x+w/2,y+d/2,0]}));
  const Hpx=Math.round(Wpx*(F.W+F.D+2*H)*0.5/((F.W+F.D)*C30)+20);
  return {svg:renderIso(I,Wpx,Hpx,{fs:17,lwScale:1/80,sw:0.5,round:S.round,cls:"scene"}),total,count};
}
function depthSort(N){
  const e=0.005, ov=(a0,a1,b0,b1)=>a0<b1-e&&b0<a1-e, cs=n=>(n.x0+n.x1)/2+(n.y0+n.y1)/2;
  const before=(A,B)=>{const ox=ov(A.x0,A.x1,B.x0,B.x1), oy=ov(A.y0,A.y1,B.y0,B.y1);
    if(ox&&oy) return A.z0<B.z0-e || (Math.abs(A.z0-B.z0)<=e && A.z1<B.z1-e);
    if(oy) return A.x1<=B.x0+e; if(ox) return A.y1<=B.y0+e; return cs(A)<cs(B);};
  const n=N.length, indeg=Array(n).fill(0), adj=N.map(()=>[]);
  for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(i!==j&&before(N[i],N[j])&&!before(N[j],N[i])){adj[i].push(j);indeg[j]++;}
  const out=[], done=Array(n).fill(false);
  while(out.length<n){
    let pick=-1; for(let i=0;i<n;i++) if(!done[i]&&indeg[i]===0&&(pick<0||cs(N[i])<cs(N[pick]))) pick=i;
    if(pick<0){for(let i=0;i<n;i++) if(!done[i]&&(pick<0||cs(N[i])<cs(N[pick]))) pick=i;}
    done[pick]=true; out.push(N[pick]); adj[pick].forEach(j=>indeg[j]--);
  }
  return out;
}

/* ================= 계산 ================= */
const r2 = n => Math.round(n*100)/100;
function variant(item, c, ci){
  const h = c.hOverride?.[item.id] ?? (item.scaleH ? r2(item.h * c.hMul) : item.h);
  return {
    sku:`${item.id}_${c.code}_${String(ci+1).padStart(2,"0")}`,
    item, concept:c, colorIdx:ci, colorName:c.colors[ci][0], hex:c.colors[ci][1],
    w:item.w, d:item.d, h, price:Math.round(item.price*c.pMul/10)*10,
    fullName:`${c.name} ${item.name} · ${c.colors[ci][0]}`
  };
}
