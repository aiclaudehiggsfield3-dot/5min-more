/* =========================================================
   g_view.js — 집 화면: 렌더링 · 캐릭터 · 이동(A*) · 상호작용 · 꾸미기 배치
   ========================================================= */
/* 집 설계: furniture_catalog(원룸 · 투룸 · 2층 주택)를 게임용으로 옮김
   방: [이름, x, y, w, d, 타일바닥?] (m) · 칸막이: [x0,y0,x1,y1,[[문 시작,끝],...]] · 창: [벽, 시작, 끝]
   door: 현관문(뒤 벽) · stair: 1층 계단(올라가는 칸 up) · void: 2층 계단 구멍(도착 칸 arrive) */
const HOUSES = {
  one:{name:"원룸", floors:[{W:6,D:5,
    rooms:[["원룸",0,0,4.5,5],["현관",4.5,0,1.5,3,1],["욕실",4.5,3,1.5,2,1]],
    walls:[[4.5,0,4.5,5,[[1.5,2.5]]],[4.5,3,6,3,[[5.0,6.0]]]],
    windows:[["l",1.0,2.3],["b",0.25,1.25]],
    door:{x0:4.7,x1:5.5,tiles:[[9,0],[10,0]]},
    fixed:{SINK:{x:0,y:0},WASHER:{x:11,y:8},CAL:{wall:"b",a:3.5}}}]},
  two:{name:"투룸", floors:[{W:10,D:6,
    rooms:[["침실",0,0,3.5,3],["작은방",0,3,3.5,3],["거실",3.5,0,5,4],["현관",8.5,0,1.5,4,1],["욕실",3.5,4,2.5,2,1],["주방",6,4,4,2,1]],
    walls:[[3.5,0,3.5,6,[[1.0,2.0],[3.0,4.0]]],[0,3,3.5,3,[]],[3.5,4,10,4,[[4.5,5.5],[6.0,7.0]]],[8.5,0,8.5,4,[[1.5,2.5]]],[6,4,6,6,[]]],
    windows:[["b",0.9,2.6],["b",4.5,6.5],["l",4.3,5.5]],
    door:{x0:8.7,x1:9.5,tiles:[[17,0],[18,0]]},
    fixed:{SINK:{x:15,y:8},WASHER:{x:11,y:8},CAL:{wall:"b",a:7.6}}}]},
  house:{name:"2층집", floors:[{W:10,D:7, name:"1층",
    rooms:[["현관",0,0,2.5,2,1],["욕실",0,2,2.5,2.5,1],["거실",2.5,0,7.5,4.5],["게스트룸",0,4.5,4,2.5],["주방·다이닝",4,4.5,6,2.5,1]],
    walls:[[2.5,0,2.5,4.5,[[0.5,1.5]]],[0,2,2.5,2,[[0.5,1.5]]],[0,4.5,10,4.5,[[3.0,4.0],[7.0,8.5]]],[4,4.5,4,7,[]]],
    windows:[["b",3.5,5.5],["b",6.5,8.0],["l",5.0,6.3]],
    door:{x0:0.6,x1:1.4,tiles:[[1,0],[2,0]]},
    stair:{x:9,y:0,w:1,d:3.5,up:[[18,7],[19,7]]},
    fixed:{SINK:{x:10,y:9},WASHER:{x:4,y:4},CAL:{wall:"b",a:6.0}}},
   {W:10,D:7, name:"2층",
    rooms:[["안방",0,0,7.5,3.5],["계단홀",7.5,0,2.5,7],["서재",0,3.5,4,3.5],["드레스룸",4,3.5,3.5,3.5]],
    walls:[[7.5,0,7.5,7,[[1.5,2.5],[5.0,6.0]]],[0,3.5,7.5,3.5,[[2.5,3.5]]],[4,3.5,4,7,[]]],
    windows:[["b",2.0,4.0],["l",0.7,2.3],["l",4.5,6.0]],
    void:{x:9,y:0,w:1,d:3.5,arrive:[[18,7],[19,7]]}}]},
};
const HOUSE_ORDER = ["one","two","house"];
const fOf = p => p.f||0;
const floorDef = () => HOUSES[S.house].floors[Math.min(VIEW.floor||0, HOUSES[S.house].floors.length-1)];
const HERE = () => S.placed.filter(p=>fOf(p)===(VIEW.floor||0));
const DOOR_ = () => floorDef().door||null;
const WINDOWS = () => floorDef().windows;
const dims = () => { const F=floorDef(); return {NX:Math.round(F.W/TILE), NY:Math.round(F.D/TILE), W:F.W, D:F.D}; };
// 칸막이 · 계단 → 막힌 칸 경계(EDGE), 비워둘 칸(KEEP), 구조물 칸(STRUCTB)
const _structCache = {};
function structOf(){
  const k=S.house+":"+(VIEW.floor||0); if(_structCache[k]) return _structCache[k];
  const F=floorDef(), v=new Set(), h=new Set(), keep=new Set(), blk=[];
  const inGap=(c,g)=>g.some(([a,b])=>c>a&&c<b);
  F.walls.forEach(([x0,y0,x1,y1,g])=>{
    if(x0===x1){ const X=Math.round(x0/TILE); for(let t=Math.round(y0/TILE);t<Math.round(y1/TILE);t++){ const c=(t+.5)*TILE; if(inGap(c,g)){keep.add((X-1)+","+t);keep.add(X+","+t);} else v.add(X+","+t); } }
    else { const Y=Math.round(y0/TILE); for(let t=Math.round(x0/TILE);t<Math.round(x1/TILE);t++){ const c=(t+.5)*TILE; if(inGap(c,g)){keep.add(t+","+(Y-1));keep.add(t+","+Y);} else h.add(t+","+Y); } }
  });
  (F.door?.tiles||[]).forEach(([x,y])=>keep.add(x+","+y));
  const st=F.stair||F.void; if(st){ blk.push({x:Math.round(st.x/TILE),y:Math.round(st.y/TILE),w:Math.round(st.w/TILE),h:Math.round(st.d/TILE)}); (st.up||st.arrive).forEach(([x,y])=>keep.add(x+","+y)); }
  return _structCache[k]={v,h,keep,blk};
}
function crossesWall(f){ const E=structOf();
  for(let X=f.x+1;X<f.x+f.w;X++) for(let y=f.y;y<f.y+f.h;y++) if(E.v.has(X+","+y)) return true;
  for(let Y=f.y+1;Y<f.y+f.h;Y++) for(let x=f.x;x<f.x+f.w;x++) if(E.h.has(x+","+Y)) return true;
  return false; }
function roomAt(f){ const cx=(f.x+f.w/2)*TILE, cy=(f.y+f.h/2)*TILE; const r=floorDef().rooms.find(([n,x,y,w,d])=>cx>=x&&cx<=x+w&&cy>=y&&cy<=y+d); return r?r[0]:""; }
function inTileRoom(f){ return floorDef().rooms.some(([n,x,y,w,d,t])=>t && f.x*TILE>=x-1e-6 && f.y*TILE>=y-1e-6 && (f.x+f.w)*TILE<=x+w+1e-6 && (f.y+f.h)*TILE<=y+d+1e-6); }
function edgeBlocked(x,y,r){ const E=structOf(), T=TILE;
  const tx0=Math.floor((x-r)/T), tx1=Math.floor((x+r)/T), ty0=Math.floor((y-r)/T), ty1=Math.floor((y+r)/T);
  if(tx0!==tx1) for(let t=ty0;t<=ty1;t++) if(E.v.has(tx1+","+t)) return true;
  if(ty0!==ty1) for(let t=tx0;t<=tx1;t++) if(E.h.has(t+","+ty1)) return true;
  return false; }
// 한 칸 이동이 칸막이에 막히는지 (BFS용)
function stepBlocked(x,y,dx,dy){ const E=structOf();
  if(dx) return E.v.has((dx>0?x+1:x)+","+y); return E.h.has(x+","+(dy>0?y+1:y)); }
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];

function surfTheme(){
  const wp=WALLPAPERS.find(w=>w.id===S.wp)||WALLPAPERS[0], flr=FLOORS.find(f=>f.id===S.fl)||FLOORS[0];
  const fl = flr.id==="AUTO" ? {id:"AUTO",col:"#e8cfa6",pat:"plank"} : flr;
  return {wp, fl, wall:wp.col||"#f7ecdc", wallL:shade(wp.col||"#f7ecdc",-0.05), floor:fl.col};
}

/* ---------- 배치 판정 ---------- */
function footprint(p){ const d=giDims(p); return {x:p.x, y:p.y, w:d.tw, h:d.td}; }
const ovl = (a,b) => a.x<b.x+b.w && b.x<a.x+a.w && a.y<b.y+b.h && b.y<a.y+a.h;
const inside = (a,b) => a.x>=b.x && a.y>=b.y && a.x+a.w<=b.x+b.w && a.y+a.h<=b.y+b.h;
// 무드등 같은 탁상 소품: 책상·협탁 등(surf) 위에 겹치면 그 위에 올라간다
function hostOf(p){ if(!GIX[p.id].top||GIX[p.id].wall) return null; const f=footprint(p);
  return HERE().find(q=>q.uid!==p.uid && GIX[q.id].surf && inside(f,footprint(q)))||null; }
function baseZ(p){ const h=hostOf(p); return h?heightOf(h):0; }
function gridBlocked(ignoreUid){
  const {NX,NY}=dims(), g=[...Array(NY)].map(()=>Array(NX).fill(0));
  HERE().forEach(p=>{ const G=GIX[p.id]; if(G.wall||G.rug||p.uid===ignoreUid) return;
    const f=footprint(p); for(let y=f.y;y<f.y+f.h;y++) for(let x=f.x;x<f.x+f.w;x++) if(g[y]&&g[y][x]!==undefined) g[y][x]=1; });
  structOf().blk.forEach(f=>{ for(let y=f.y;y<f.y+f.h;y++) for(let x=f.x;x<f.x+f.w;x++) if(g[y]&&g[y][x]!==undefined) g[y][x]=1; });
  return g;
}
function canPlace(p, ignoreUid){
  const G=GIX[p.id], {NX,NY,W,D}=dims();
  if(G.wall){
    const d=giDims(p), L=p.wall==="b"?W:D;
    if(p.a<0||p.a+d.w>L+1e-6) return false;
    const DR=DOOR_(); if(DR && p.wall==="b" && p.a<DR.x1 && p.a+d.w>DR.x0-0.02) return false;
    if(p.id!=="CURTAIN" && d.z+d.h>0.95 && d.z<2.05 && WINDOWS().some(([w,a0,a1])=>w===p.wall && p.a<a1+0.03 && p.a+d.w>a0-0.03)) return false;
    return !HERE().some(q=>q.uid!==ignoreUid && GIX[q.id].wall && q.wall===p.wall && p.a<q.a+giDims(q).w-1e-6 && q.a<p.a+d.w-1e-6);
  }
  const f=footprint(p); if(f.x<0||f.y<0||f.x+f.w>NX||f.y+f.h>NY) return false;
  if(crossesWall(f)) return false;
  if(G.cat==="bath" && !inTileRoom(f)) return false;
  if(G.rug) return !HERE().some(q=>q.uid!==ignoreUid && GIX[q.id].rug && ovl(f,footprint(q)));
  const E=structOf(); if([...E.keep].some(k=>{const [x,y]=k.split(",").map(Number); return ovl(f,{x,y,w:1,h:1});})) return false;
  if(E.blk.some(b=>ovl(f,b))) return false;
  const pt={x:Math.floor(S.pc.x/TILE), y:Math.floor(S.pc.y/TILE), w:1, h:1};
  if(VIEW.mode!=="decorate" && !VIEW.fitting && ovl(f,pt)) return false;
  const others=HERE().filter(q=>q.uid!==ignoreUid && q.uid!==p.uid && !GIX[q.id].wall && !GIX[q.id].rug && ovl(f,footprint(q)));
  if(G.top) return !others.length || !!(others.length===1 && GIX[others[0].id].surf && inside(f,footprint(others[0])));
  return !others.some(q=>!(G.surf && GIX[q.id].top));
}

/* ---------- 정적 레이어: 바닥 · 벽 · 창 · 문 · 러그 · 먼지 ---------- */
function windowScene(I,P,a,b){
  const hr=S.clock/60, sky=hr>=20?"#3c4a7a":hr>=17.5?"#f6b38a":"#bfe3f5", sea=(S.day-1)%4;
  const tree=["#f6b6c8","#7fbf6a","#e8964a","#f4f7fb"][sea];
  I.poly([P(a,0.95),P(b,0.95),P(b,2.05),P(a,2.05)],sky);
  if(hr>=20) [0.3,0.62,0.85].forEach((t,i)=>{const q=P(a+(b-a)*t,1.75+0.12*(i%2));I.ball(q[0],q[1],q[2],0.018,"#fff7c2");});
  else { const q=P(a+(b-a)*0.78,1.82); I.ball(q[0],q[1],q[2],0.07,hr>=17.5?"#ffd27a":"#fff3b0"); }
  [[0.22,1.25,0.2],[0.5,1.18,0.25],[0.8,1.3,0.18]].forEach(([t,z,r])=>{const q=P(a+(b-a)*t,z);I.ball(q[0],q[1],q[2],r,tree);});
  I.poly([P(a,0.95),P(b,0.95),P(b,1.08),P(a,1.08)],sea===3?"#ffffff":"#9cc27c");
  if(sea===3) [0.15,0.4,0.7,0.9].forEach((t,i)=>{const q=P(a+(b-a)*t,1.5+0.2*(i%2));I.ball(q[0],q[1],q[2],0.02,"#ffffff");});
  const fr="#fffaf2";
  [[a,0.95,b,0.95],[b,0.95,b,2.05],[b,2.05,a,2.05],[a,2.05,a,0.95]].forEach(([p,q,r,u])=>I.line(P(p,q),P(r,u),"#a8795a",5));
  I.line(P((a+b)/2,0.95),P((a+b)/2,2.05),fr,3); I.line(P(a,1.5),P(b,1.5),fr,3);
  // 창틀 · 커튼
  I.poly([P(a-0.08,0.88),P(b+0.08,0.88),P(b+0.08,0.95),P(a-0.08,0.95)],"#fffaf2");
  const cu="#ffd9cf", cuD="#f4b9ab";
  [[a-0.22,a+0.08],[b-0.08,b+0.22]].forEach(([c0,c1],k)=>{
    I.poly([P(c0,2.16),P(c1,2.16),P(k?c1-0.04:c1-0.1,1.42),P(k?c1:c1-0.06,0.86),P(k?c0+0.06:c0,0.86),P(k?c0+0.1:c0+0.04,1.42)],cu);
    I.line(P((c0+c1)/2,2.16),P((c0+c1)/2+(k?0.04:-0.04),0.9),cuD,3);
    I.line(P(c0+0.02,1.42),P(c1-0.02,1.42),"#f29fb0",5);
  });
  I.line(P(a-0.28,2.18),P(b+0.28,2.18),"#a8795a",5);
}
function staticSVG(){
  const {W,D}=dims(), F=floorDef(), T=surfTheme(), I=new Iso(), H=WALL_H, fl=VIEW.floor||0;
  I.box(-0.14,-0.14,-0.2,W+0.14,D+0.14,0.2,"#d9bfa0");
  // 방마다 바닥: 욕실·현관·주방은 타일, 나머지는 산 바닥재
  F.rooms.forEach(([n,x,y,w,d,t])=>{
    if(t){ const col=n==="현관"?"#e6dccb":n==="욕실"?"#dcebee":"#eee6da"; I.top(x,y,0.001,w,d,col);
      for(let a=x+0.25;a<x+w-0.05;a+=0.25) I.line([a,y,0.002],[a,y+d,0.002],shade(col,-0.12),1.6);
      for(let c=y+0.25;c<y+d-0.05;c+=0.25) I.line([x,c,0.002],[x+w,c,0.002],shade(col,-0.12),1.6); }
    else { I.top(x,y,0.001,w,d,T.floor); if(T.fl.pat==="plank") I.at(x,y,0,()=>pixFloor(I,T.floor,w,d)); else if(T.fl.pat) floorPat(I,T.fl,x,y,w,d); }
  });
  // 먼지 자국 (압류된 자리)
  S.dust.filter(d=>(d.f||0)===fl).forEach(d=>I.flat([[d.x+0.05,d.y+0.05,0.003],[d.x+d.w-0.05,d.y+0.05,0.003],[d.x+d.w-0.05,d.y+d.h-0.05,0.003],[d.x+0.05,d.y+d.h-0.05,0.003]],"#8d8378",0.28));
  // 벽 2면
  I.box(-0.14,-0.14,0,0.14,D+0.14,H,T.wallL);
  I.box(0,-0.14,0,W,0.14,H,T.wall);
  const onL=(a,z)=>[0.001,a,z], onB=(a,z)=>[a,0.001,z];
  if(T.wp.pat){ wallPat(I,T.wp,onL,D,H); wallPat(I,T.wp,onB,W,H); }
  pixWall(I,T,onL,onB,W,D);
  I.line(onL(0,0.07),onL(D,0.07),"#c79a72",4); I.line(onB(0,0.07),onB(W,0.07),"#c79a72",4);
  I.line(onL(0,H),onL(D,H),"#b98a63",3); I.line(onB(0,H),onB(W,H),"#b98a63",3);
  WINDOWS().forEach(([w,a0,a1])=>windowScene(I,w==="l"?onL:onB,a0,a1));
  // 현관문 (1층만)
  const DR=DOOR_(), P=onB; let a=0,b=0;
  if(DR){ a=DR.x0; b=DR.x1;
    I.poly([P(a-0.06,0),P(b+0.06,0),P(b+0.06,2.12),P(a-0.06,2.12)],"#b98a63");
    I.poly([P(a,0),P(b,0),P(b,2.05),P(a,2.05)],"#e9b27f");
    I.poly([P(a+0.1,1.15),P(b-0.1,1.15),P(b-0.1,1.9),P(a+0.1,1.9)],"#f3c99c");
    I.poly([P(a+0.1,0.2),P(b-0.1,0.2),P(b-0.1,1.0),P(a+0.1,1.0)],"#f3c99c");
    { const q=P(b-0.13,1.05); I.ball(q[0],q[1],q[2],0.035,"#ffd36b"); }
    I.flat([[a,0.02,0.002],[b,0.02,0.002],[b,0.45,0.002],[a,0.45,0.002]],"#c9785a",0.85); }
  let svg=psSVG(I.ps,{sw:1.6});
  // 러그는 바닥 레이어에
  HERE().filter(p=>GIX[p.id].rug).forEach(p=>{ svg+=`<g data-uid="${p.uid}" class="it">${itemMarkup(p)}</g>`; });
  // 문 클릭 영역 · 우편
  if(DR){
    const dq=[P(a,0),P(b,0),P(b,2.05),P(a,2.05)].map(t=>P2S(...t).map(n=>n.toFixed(1)).join(",")).join(" ");
    svg+=`<polygon class="doorhit" data-door="1" points="${dq}" fill="transparent"/>`;
    S.mail.forEach((m,i)=>{ const [sx,sy]=P2S(a+0.12+i*0.18,0.32,0.01);
      svg+=MAIL_SVG(sx,sy,i,m); });
  }
  return svg;
}
// 칸막이 · 계단: 가구와 함께 깊이 정렬되는 구조물
const MAIL_SVG=(sx,sy,i,m)=>`<g data-door="1" class="mail" transform="translate(${sx.toFixed(1)},${sy.toFixed(1)}) rotate(${-8+i*9})"><rect x="-17" y="-11" width="34" height="22" rx="3" fill="${m.red?"#f0645a":"#fffaf0"}" stroke="#8a5a3c" stroke-width="2"/><path d="M-17 -11 L0 3 L17 -11" fill="none" stroke="#8a5a3c" stroke-width="2"/></g>`;
function structNodes(){
  const F=floorDef(), T=surfTheme(), out=[], PH=0.42, t=0.1, NS="http://www.w3.org/2000/svg";
  const mk=(box,draw,attr)=>{ const I=new Iso(); draw(I); const g=document.createElementNS(NS,"g"); g.setAttribute("class","it wallp");
    if(attr) for(const k in attr) g.setAttribute(k,attr[k]); pxAttach(g, psSVG(I.ps,{sw:1.6})); out.push({...box,el:g,uid:"w"+out.length}); };
  F.walls.forEach(([x0,y0,x1,y1,gaps])=>{
    const along=x0===x1?"y":"x", a0=along==="y"?y0:x0, a1=along==="y"?y1:x1, segs=[]; let s=a0;
    gaps.slice().sort((p,q)=>p[0]-q[0]).forEach(([g0,g1])=>{ if(g0>s) segs.push([s,g0]); s=g1; }); if(s<a1) segs.push([s,a1]);
    segs.forEach(([p,q])=>{ const bx=along==="y"?[x0-t/2,p,t,q-p]:[p,y0-t/2,q-p,t];
      mk({x0:bx[0],y0:bx[1],x1:bx[0]+bx[2],y1:bx[1]+bx[3],z0:0,z1:PH}, I=>{ I.box(bx[0],bx[1],0,bx[2],bx[3],PH,T.wall); I.top(bx[0],bx[1],PH+0.001,bx[2],bx[3],"#b98a63"); }); });
  });
  const ST={floor:T.floor, trim:"#b98a63"};
  if(F.stair){ const s=F.stair; mk({x0:s.x,y0:s.y,x1:s.x+s.w,y1:s.y+s.d,z0:0,z1:WALL_H}, I=>I.at(s.x,s.y,0,()=>STRUCT.STAIR(I,s.w,s.d,WALL_H,ST)), {"data-stair":"up"}); }
  if(F.void){ const s=F.void; mk({x0:s.x,y0:s.y,x1:s.x+s.w,y1:s.y+s.d,z0:0,z1:0.95}, I=>I.at(s.x,s.y,0,()=>STRUCT.VOID(I,s.w,s.d,WALL_H,ST)), {"data-stair":"down"}); }
  return out;
}

/* ---------- 가구 1개 그리기 ---------- */
function itemMarkup(p, o={}){
  const G=GIX[p.id], I=new Iso(), Sx=styleOfLine(p.line), M=hexOf(p);
  let top;
  if(G.wall){
    const d=giDims(p), f=()=>builderOf(p)(I,d.w,d.d,d.h,Sx,M);
    if(p.wall==="b") I.at(p.a,0,d.z,f); else I.at(0,p.a,d.z,f,true);
    top = p.wall==="b" ? [p.a+d.w/2,0.05,d.z+d.h] : [0.05,p.a+d.w/2,d.z+d.h];
  } else {
    const d=giDims(p), h=heightOf(p), fx=d.tw*TILE, fy=d.td*TILE, b=itemBox(p);
    const z0=baseZ(p);
    I.at(b.x0,b.y0,z0,()=>builderOf(p)(I,d.w,d.d,h,Sx,M),d.rot);
    top=[(b.x0+b.x1)/2,(b.y0+b.y1)/2,z0+h];
  }
  let svg=psSVG(I.ps,{sw:1.7});
  if(p.seize){ const [sx,sy]=P2S(...top); svg+=`<g transform="translate(${sx.toFixed(1)},${(sy-18).toFixed(1)}) rotate(-6)"><rect x="-30" y="-15" width="60" height="30" rx="4" fill="#e63b2e" stroke="#7a1410" stroke-width="2.5"/><text y="7" text-anchor="middle" font-size="19" fill="#fff" font-family="Do Hyeon">압류</text></g>`; }
  return svg;
}
// 가구가 실제로 차지하는 영역(m): 폭은 가운데, 깊이는 벽 쪽(뒤)에 붙임
function itemBox(p){
  const d=giDims(p), fx=d.tw*TILE, fy=d.td*TILE, G=GIX[p.id];
  const ex=d.rot?d.d:d.w, ey=d.rot?d.w:d.d, x=p.x*TILE, y=p.y*TILE;
  const center=G.rug;
  const x0 = d.rot ? x+(center?(fx-ex)/2:0.04) : x+(fx-ex)/2;
  const y0 = d.rot ? y+(fy-ey)/2 : y+(center?(fy-ey)/2:0.04);
  return {x0, y0, x1:x0+ex, y1:y0+ey};
}
function itemNode(p){
  const G=GIX[p.id];
  if(G.wall){ const d=giDims(p); return p.wall==="b"?{x0:p.a,x1:p.a+d.w,y0:0,y1:d.d,z0:d.z,z1:d.z+d.h}:{x0:0,x1:d.d,y0:p.a,y1:p.a+d.w,z0:d.z,z1:d.z+d.h}; }
  const b=itemBox(p), z0=baseZ(p); return {...b, z0, z1:z0+heightOf(p)};
}

/* ---------- 캐릭터 (디자이너 토이 느낌 2D 치비) ---------- */
const LOOK_OPT = {
  sex:[["f","여자"],["m","남자"]],
  hair:{f:[["bob","단발 뻗침"],["long","긴 생머리"],["bun","똥머리"],["pig","양갈래"]],
        m:[["mush","버섯컷"],["curly","곱슬 덮머리"],["part","가르마"]]},
  hc:[["#2b2422","흑발"],["#4a3127","흑갈색"],["#6e4630","초코"],["#77717b","애쉬"],["#a8876b","밀크티"]],
  outfit:[{n:"네이비 니트",top:"#34446e",pants:"#b9bcc0"},{n:"회색 니트",top:"#6f6d72",pants:"#2f2e33"},{n:"크림 니트",top:"#efe3d0",pants:"#6b7d98"},
          {n:"올리브 니트",top:"#7d835a",pants:"#d9cdb8"},{n:"버건디 니트",top:"#7e3b42",pants:"#3a3a41"}],
  skin:[["#fbe4d6","밝은"],["#f3cfb4","중간"],["#d9aa88","구릿빛"]],
  acc:[["none","없음"],["beanie","비니+헤드폰"],["phones","헤드폰"],["cross","크로스백"],["tote","에코백+커피"]],
};
const DEFAULT_LOOK = {sex:"f",hair:"bob",hc:0,outfit:0,skin:0,acc:"none"};
function curLook(){ return Object.assign({},DEFAULT_LOOK,(typeof S!=="undefined"&&S&&S.look)||{}); }
function pcLook(){
  const r=(typeof S!=="undefined"&&S&&S.history)?recentIdle(5):0;
  return {gray:r>=0.4, tired:r>=0.6};
}
const O_="#5a3c2e";
function hairShapes(lk, back, hc){
  const st=`fill="${hc}" stroke="${O_}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"`, gl=shade(hc,.4), dk=shade(hc,-.25);
  // 둥근 앞머리 (오른쪽 → 왼쪽)
  const bangs=(y=-98)=>`Q27 ${y-7} 21 ${y-1} Q15 ${y-9} 8 ${y} Q1 ${y-9} -6 ${y-1} Q-13 ${y-9} -20 ${y} Q-26 ${y-7} -30 ${y}`;
  const shine=`<path d="M-21 -128 Q-8 -136 6 -134" fill="none" stroke="${gl}" stroke-width="3.6" stroke-linecap="round" opacity=".6"/><path d="M12 -133 Q17 -131 21 -128" fill="none" stroke="${gl}" stroke-width="3.6" stroke-linecap="round" opacity=".6"/>`;
  const strands=(arr)=>arr.map(d=>`<path d="${d}" fill="none" stroke="${dk}" stroke-width="1.4" stroke-linecap="round" opacity=".55"/>`).join("");
  let behind="", front="";
  const h=lk.hair;
  // 곱슬 컬: 작은 c자 (진한 색) + 반짝 점
  const curls=pts=>pts.map(([x,y],i)=>`<path d="M${x-3} ${y+1} q0 -5 4 -5 q4 0 4 4" fill="none" stroke="${dk}" stroke-width="2.2" stroke-linecap="round"/>${i%2?"":`<circle cx="${x+1}" cy="${y-4}" r="1.3" fill="${gl}" opacity=".8"/>`}`).join("");
  const bunG=`<circle cx="0" cy="-146" r="15.5" ${st}/><path d="M-8 -152 q8 -7 16 0" fill="none" stroke="${gl}" stroke-width="3" stroke-linecap="round" opacity=".6"/><path d="M-6 -142 q6 4 12 0" fill="none" stroke="${dk}" stroke-width="1.4" opacity=".5"/>
    <path d="M-9 -133 q9 3 18 0" fill="none" stroke="#f29fb0" stroke-width="4.5" stroke-linecap="round"/>`;
  if(back){
    front=`<path d="M-40 -92 C-46 -132 -24 -142 0 -142 C24 -142 46 -132 40 -92 C38 -74 26 -68 0 -68 C-26 -68 -38 -74 -40 -92Z" ${st}/>`;
    if(h==="bob") front=`<path d="M-42 -78 C-47 -130 -24 -142 0 -142 C24 -142 47 -130 42 -78 C42 -68 34 -62 24 -63 Q0 -61 -24 -63 C-34 -62 -42 -68 -42 -78Z" ${st}/>`;
    if(h==="long") front=`<path d="M-41 -92 C-48 -132 -24 -142 0 -142 C24 -142 48 -132 41 -92 C44 -62 42 -48 34 -42 Q0 -38 -34 -42 C-42 -48 -44 -62 -41 -92Z" ${st}/>`;
    if(h==="bun"||h==="pig") front=`<path d="M-39 -94 C-44 -132 -24 -142 0 -142 C24 -142 44 -132 39 -94 C37 -78 24 -72 0 -72 C-24 -72 -37 -78 -39 -94Z" ${st}/>`+strands(["M0 -140 Q-2 -108 -14 -80","M0 -140 Q2 -108 14 -80"]);
    if(h==="curly") front=`<path d="M-39 -96 C-43 -114 -40 -128 -32 -135 Q-29 -143 -19 -143 Q-12 -149 -3 -146 Q5 -151 13 -146 Q23 -147 28 -139 Q38 -135 39 -122 C42 -110 41 -100 38 -94 Q34 -84 26 -80 Q0 -74 -26 -80 Q-35 -85 -39 -96Z" ${st}/>`;
    if(h==="bun") front+=bunG;
    front+=shine;
  } else {
    if(h==="long") behind=`<path d="M-40 -100 C-46 -62 -44 -40 -34 -34 Q0 -30 34 -34 C44 -40 46 -62 40 -100Z" ${st}/>`;
    if(h==="pig") behind=[-1,1].map(s=>`<path d="M${s*34} -92 C${s*52} -88 ${s*54} -64 ${s*46} -50 C${s*42} -44 ${s*36} -50 ${s*38} -58 C${s*42} -70 ${s*38} -82 ${s*30} -88Z" ${st}/><circle cx="${s*35}" cy="-90" r="4.2" fill="#f29fb0" stroke="${O_}" stroke-width="1.6"/>`).join("");
    if(h==="bun") behind=bunG;
    const P={
      bob:`M-42 -76 C-47 -130 -24 -142 0 -142 C24 -142 47 -130 42 -76 C42 -67 36 -63 29 -65 C32 -74 32 -88 30 -98 ${bangs()} C-32 -88 -32 -74 -29 -65 C-36 -63 -42 -67 -42 -76Z`,
      long:`M-41 -62 C-47 -130 -24 -142 0 -142 C24 -142 47 -130 41 -62 C41 -52 37 -46 32 -48 C32 -64 32 -84 30 -98 ${bangs()} C-32 -84 -32 -64 -32 -48 C-37 -46 -41 -52 -41 -62Z`,
      bun:`M-39 -88 C-44 -130 -24 -142 0 -142 C24 -142 44 -130 39 -88 C38 -84 35 -84 33 -88 C33 -96 30 -104 24 -109 Q12 -116 -2 -112 Q-18 -108 -26 -100 C-30 -96 -32 -92 -33 -88 C-35 -84 -38 -84 -39 -88Z`,
      pig:`M-39 -88 C-44 -130 -24 -142 0 -142 C24 -142 44 -130 39 -88 C38 -84 35 -84 33 -88 C33 -92 31 -96 30 -98 ${bangs()} C-31 -96 -33 -92 -33 -88 C-35 -84 -38 -84 -39 -88Z`,
      mush:`M-41 -84 C-46 -130 -24 -142 0 -142 C24 -142 46 -130 41 -84 C40 -80 36 -80 33 -84 C32 -90 31 -94 30 -99 L-30 -99 C-31 -94 -32 -90 -33 -84 C-36 -80 -40 -80 -41 -84Z`,
      curly:`M-39 -94 C-43 -112 -40 -127 -32 -135 Q-29 -143 -19 -143 Q-12 -149 -3 -146 Q5 -151 13 -146 Q23 -147 28 -139 Q38 -135 39 -122 C43 -110 41 -100 38 -94 C36 -90 33 -91 32 -96 Q27 -92 23 -100 Q18 -93 12 -101 Q6 -93 0 -101 Q-6 -93 -12 -101 Q-18 -93 -23 -100 Q-28 -92 -32 -96 C-34 -91 -37 -90 -39 -94Z`,
      part:`M-39 -90 C-45 -130 -24 -142 0 -142 C24 -142 45 -130 39 -90 C38 -86 35 -86 33 -90 C33 -96 32 -100 30 -104 Q16 -112 2 -106 Q-12 -98 -24 -98 Q-29 -97 -32 -94 C-33 -91 -35 -86 -39 -90Z`,
    };
    front=`<path d="${P[h]||P.bob}" ${st}/>`;
    if(h==="bun") front+=`<path d="M-6 -112 q-8 6 -10 15" fill="none" stroke="${hc}" stroke-width="3" stroke-linecap="round"/><path d="M8 -113 q4 7 2 14" fill="none" stroke="${hc}" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M-35 -92 q-3 10 1 20" fill="none" stroke="${hc}" stroke-width="3" stroke-linecap="round"/><path d="M35 -92 q3 10 -1 20" fill="none" stroke="${hc}" stroke-width="3" stroke-linecap="round"/>`
      +strands(["M0 -140 Q-6 -126 -16 -110","M2 -140 Q10 -126 18 -110"]);
    if(h==="bob"||h==="long") front+=strands(["M-30 -112 Q-34 -96 -34 -78","M30 -112 Q34 -96 34 -78","M-8 -138 Q-12 -122 -10 -106","M10 -138 Q12 -122 12 -106"]);
    if(h==="pig") front+=strands(["M-8 -138 Q-12 -122 -10 -106","M10 -138 Q12 -122 12 -106"]);
    if(h==="part") front+=strands(["M12 -138 Q8 -124 4 -108","M-6 -136 Q-14 -120 -22 -104"]);
    front+=shine;
  }
  return {behind, front, top:""};
}
function accSVG(lk, back, layer){
  const a=lk.acc, o=O_;
  if(layer==="head"){
    let s="";
    if(a==="beanie") s+=`<path d="M-41 -106 C-46 -158 46 -158 41 -106Z" fill="#8fb3d9" stroke="${o}" stroke-width="2.6"/>
      <path d="M-38 -124 Q0 -136 38 -124" fill="none" stroke="#5b3d33" stroke-width="5"/><path d="M-33 -138 Q0 -150 33 -138" fill="none" stroke="#f4ead8" stroke-width="5"/><path d="M-39 -116 Q0 -126 39 -116" fill="none" stroke="#f4ead8" stroke-width="4"/>
      <rect x="-44" y="-114" width="88" height="13" rx="6.5" fill="#7aa0c8" stroke="${o}" stroke-width="2.4"/>
      ${[...Array(9)].map((_,k)=>`<path d="M${-38+k*9.5} -112 v9" stroke="#5f86b0" stroke-width="1.6"/>`).join("")}`;
    if(a==="beanie"||a==="phones") s+=`<path d="M-42 -96 C-48 -156 48 -156 42 -96" fill="none" stroke="${o}" stroke-width="9"/><path d="M-42 -96 C-48 -156 48 -156 42 -96" fill="none" stroke="#5e6673" stroke-width="5"/>
      <rect x="-52" y="-110" width="16" height="28" rx="8" fill="#5e6673" stroke="${o}" stroke-width="2.4"/><rect x="36" y="-110" width="16" height="28" rx="8" fill="#5e6673" stroke="${o}" stroke-width="2.4"/>
      <rect x="-49" y="-105" width="5" height="18" rx="2.5" fill="#7d8694"/><rect x="44" y="-105" width="5" height="18" rx="2.5" fill="#7d8694"/>`;
    return s;
  }
  if(layer==="body"){
    if(a==="cross") return back
      ? `<path d="M16 -62 L-20 -32" stroke="${o}" stroke-width="6" stroke-linecap="round"/><path d="M16 -62 L-20 -32" stroke="#a3a8ad" stroke-width="3" stroke-linecap="round"/>`
      : `<path d="M-16 -62 L20 -32" stroke="${o}" stroke-width="6" stroke-linecap="round"/><path d="M-16 -62 L20 -32" stroke="#a3a8ad" stroke-width="3" stroke-linecap="round"/>
         <path d="M12 -38 h20 q4 0 4 4 v12 q0 6 -6 6 h-16 q-6 0 -6 -6 v-12 q0 -4 4 -4z" fill="#b3b8bd" stroke="${o}" stroke-width="2.4"/><path d="M10 -32 h26" stroke="${o}" stroke-width="1.6"/>`;
    if(a==="tote") return `<path d="M${back?-18:18} -60 q14 8 12 26" fill="none" stroke="${o}" stroke-width="5"/><path d="M${back?-18:18} -60 q14 8 12 26" fill="none" stroke="#5a3a2a" stroke-width="2.6"/>
         <path d="M${back?-44:22} -40 h22 l2 26 q0 4 -4 4 h-18 q-4 0 -4 -4z" fill="#5c3b2b" stroke="${o}" stroke-width="2.4"/>`;
    return "";
  }
  if(layer==="hand" && a==="tote" && !back) return `<rect x="-36" y="-46" width="11" height="15" rx="2" fill="#efe6d6" stroke="${o}" stroke-width="2"/><rect x="-37" y="-49" width="13" height="4" rx="2" fill="#fff" stroke="${o}" stroke-width="1.8"/><rect x="-36" y="-41" width="11" height="4" fill="#b88b64"/>`;
  return "";
}
function pcSVG(face, t, pose, lookOverride){
  const lk=lookOverride||curLook(), L=lookOverride?{gray:false,tired:false}:pcLook(), O=O_, SW=2.1;
  const skin=(LOOK_OPT.skin[lk.skin]||LOOK_OPT.skin[0])[0], hc=(LOOK_OPT.hc[lk.hc]||LOOK_OPT.hc[0])[0], of=LOOK_OPT.outfit[lk.outfit]||LOOK_OPT.outfit[0];
  const top = L.gray ? "#a4a3ab" : of.top, pants = L.gray ? "#8f8e97" : of.pants, topS=shade(top,-.14), cuff=shade(top,.12);
  const bob = pose==="walk" ? Math.abs(Math.sin(t*12))*3.5 : pose==="stand" ? Math.sin(t*2.2)*1.1 : 0;
  const lg = pose==="walk" ? Math.sin(t*12)*4.5 : 0, back = face==="back";
  const blink = !back && pose!=="lie" && (t%4.6)<0.14;
  const shadow = pose==="lie" ? "" : `<ellipse cx="0" cy="0" rx="24" ry="8" fill="rgba(74,47,36,.2)"/>`;
  const shoe=(x)=>`<path d="M${x-10} -2 q0 -9 10 -9 q10 0 11 8 q0 4 -4 4 h-13 q-4 0 -4 -3z" fill="#3a3333" stroke="${O}" stroke-width="1.8"/><path d="M${x-5} -8 q4 -2 8 0" stroke="#555" stroke-width="1.6" fill="none" stroke-linecap="round"/>`;
  const leg=(x,y,h)=>`<path d="M${x} ${y} h15 l1 ${h-3} q0 3 -3 3 h-11 q-3 0 -3 -3z" fill="${pants}" stroke="${O}" stroke-width="${SW}" stroke-linejoin="round"/>`;
  const legs = pose==="sit" ? `${leg(-16,-30,14)}${leg(1,-30,14)}`
    : `${leg(-16,-30+lg*0.5,24-lg)}${leg(1,-30-lg*0.5,24+lg)}${shoe(-8)}${shoe(9)}`;
  const arm = pose==="walk" ? lg*0.9 : pose==="sit" ? -3 : 0;
  const hS=lk.hair, H=hairShapes(lk, back, hc);
  const sleeve=(s,a)=>`<path d="M${s*19} ${-58-s*a} q${s*10} 8 ${s*9} 22" fill="none" stroke="${O}" stroke-width="13" stroke-linecap="round"/><path d="M${s*19} ${-58-s*a} q${s*10} 8 ${s*9} 22" fill="none" stroke="${top}" stroke-width="9" stroke-linecap="round"/>
     <circle cx="${s*28}" cy="${-32-s*a}" r="4.8" fill="${skin}" stroke="${O}" stroke-width="1.7"/><path d="M${s*24} ${-37-s*a} h${s*9}" stroke="${cuff}" stroke-width="4" stroke-linecap="round"/>`;
  const body = `<path d="M-22 -61 Q0 -68 22 -61 Q30 -44 26 -27 Q0 -23 -26 -27 Q-30 -44 -22 -61Z" fill="${top}" stroke="${O}" stroke-width="${SW}" stroke-linejoin="round"/>
    <path d="M-24 -30 Q0 -26 24 -30" fill="none" stroke="${topS}" stroke-width="2"/>
    ${back?"":`<path d="M-24 -27 Q0 -23 24 -27 L23 -24 Q0 -20 -23 -24Z" fill="#f1e9dc" stroke="${O}" stroke-width="1.6"/>
      <path d="M-9 -64 L0 -50 L9 -64" fill="#f1e9dc" stroke="${O}" stroke-width="1.6" stroke-linejoin="round"/>`}`;
  const HY=-100;
  let head;
  if(back){
    head = `<ellipse cx="0" cy="${HY+4}" rx="36" ry="32" fill="${skin}" stroke="${O}" stroke-width="${SW}"/>${H.front}`;
  } else {
    const closed = pose==="lie" || S&&S._sleepy || blink;
    const ey=HY+15, lidD=L.tired?4:0;
    const eye=(x)=>{
      const o=x<0?-1:1;
      if(closed) return `<path d="M${x-8} ${ey} q8 6 16 0" stroke="#2b201c" stroke-width="3" fill="none" stroke-linecap="round"/>`;
      return `<ellipse cx="${x}" cy="${ey}" rx="8.4" ry="9.6" fill="#3a2e33"/>
        <ellipse cx="${x}" cy="${ey+3.6}" rx="6.4" ry="4.8" fill="#8a6f7e"/><ellipse cx="${x}" cy="${ey+5.2}" rx="4" ry="2.6" fill="#b394a2"/>
        <ellipse cx="${x+o*-0.5+2.6}" cy="${ey-3.2+lidD*.6}" rx="3.4" ry="3.8" fill="#fff"/><circle cx="${x-2.8}" cy="${ey+3.8}" r="1.5" fill="#fff"/>
        <path d="M${x-o*10} ${ey-14} L${x+o*12} ${ey-14} L${x+o*10.4} ${ey-3+lidD} Q${x+o*2} ${ey-12.5+lidD} ${x-o*8.4} ${ey-7.4+lidD}Z" fill="${skin}"/>
        <path d="M${x-o*8.4} ${ey-7.4+lidD} Q${x+o*2} ${ey-12.5+lidD} ${x+o*10.4} ${ey-3+lidD} l${o*2.2} 1.8" stroke="#2b201c" stroke-width="3.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
        ${lk.sex==="f"?`<path d="M${x+o*10.4} ${ey-4+lidD} q${o*2.4} -0.6 ${o*3.4} -2.6" stroke="#2b201c" stroke-width="1.7" fill="none" stroke-linecap="round"/>`:""}
        ${L.tired?`<path d="M${x-7} ${ey+12} q7 3 14 0" stroke="#a58fb8" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".85"/>`:""}`;
    };
    const mouth = pose==="lie"||(S&&S._sleepy) ? `<ellipse cx="0" cy="${HY+29}" rx="2.2" ry="2.8" fill="#c97a70" stroke="${O}" stroke-width="1.4"/>`
      : L.tired ? `<rect x="-4" y="${HY+28}" width="8" height="2.6" fill="#8a4a3e"/>`
      : `<path d="M-5 ${HY+26.5} h10 q0 6.5 -5 6.5 q-5 0 -5 -6.5z" fill="#8a4a3e"/><path d="M-3 ${HY+31} q3 -2.6 6 0 q-3 2.2 -6 0z" fill="#f08f8f"/>`;
    head = `<ellipse cx="-38" cy="${HY+10}" rx="5.2" ry="6.6" fill="${skin}" stroke="${O}" stroke-width="1.8"/><ellipse cx="38" cy="${HY+10}" rx="5.2" ry="6.6" fill="${skin}" stroke="${O}" stroke-width="1.8"/>
      <path d="M-39 ${HY} C-39 ${HY+32} -20 ${HY+36} 0 ${HY+36} C20 ${HY+36} 39 ${HY+32} 39 ${HY} C39 ${HY-30} 20 ${HY-36} 0 ${HY-36} C-20 ${HY-36} -39 ${HY-30} -39 ${HY}Z" fill="${skin}" stroke="${O}" stroke-width="${SW}"/>
      <ellipse cx="-25" cy="${HY+26}" rx="7" ry="4.2" fill="#ff9fa8" opacity=".5"/><ellipse cx="25" cy="${HY+26}" rx="7" ry="4.2" fill="#ff9fa8" opacity=".5"/>
      ${eye(-16)}${eye(16)}
      <rect x="-1.5" y="${HY+21}" width="3" height="2.4" rx="1" fill="${shade(skin,-.16)}"/>
      ${mouth}${H.front}`;
  }
  const tuft = L.tired ? `<path d="M-14 -140 q-8 -10 -2 -16 M16 -139 q10 -6 8 -15" stroke="${O}" stroke-width="2.4" fill="none" stroke-linecap="round"/>` : "";
  const headG = `${back?"":H.behind}${head}${back&&H.behind&&hS==="bun"?H.behind:""}${back&&hS==="pig"?H.behind:""}${accSVG(lk,back,"head")}${tuft}`;
  const bodyG = back
    ? `${legs}${body}${sleeve(-1,arm)}${sleeve(1,-arm)}${accSVG(lk,back,"body")}`
    : `${legs}${body}${accSVG(lk,back,"body")}${sleeve(-1,arm)}${sleeve(1,-arm)}${accSVG(lk,back,"hand")}`;
  const longBack = !back && hS==="long" ? H.behind : "";
  return `${shadow}<g transform="translate(0,${-bob.toFixed(1)})">${longBack}${bodyG}${back?head+accSVG(lk,back,"head")+tuft+(hS==="bun"||hS==="pig"?H.behind:""):(hS==="long"?headG.replace(H.behind,""):headG)}</g>`;
}

/* ---------- 화면 상태 ---------- */
const VIEW = {
  mode:"home",   // home | decorate
  svg:null, nodesG:null, pcG:null, order:"", pcFace:"front", pcFlip:1, pcPose:"stand", pcT:0,
  path:null, onArrive:null, keys:new Set(), act:null, idle:0, menu:null,
  ghost:null, sel:null, buyLine:"BSC", buyCi:0, cat:"bed", vb:null, lastTile:"",
};

function buildRoom(){
  const {W,D}=dims(), H=WALL_H;
  const a=P2S(0,D,0)[0]-60, b=P2S(W,0,0)[0]+60, c=P2S(0,0,H)[1]-40, d=P2S(W,D,0)[1]+50;
  VIEW.vb=[a,c,b-a,d-c];
  const host=$("#room");
  host.innerHTML = `<svg id="roomSvg" viewBox="${VIEW.vb.map(n=>n.toFixed(0)).join(" ")}" preserveAspectRatio="xMidYMid meet">
    <defs><radialGradient id="warm" cx="35%" cy="45%" r="70%"><stop offset="0" stop-color="#ffcf7a" stop-opacity=".55"/><stop offset="1" stop-color="#ffb35a" stop-opacity="0"/></radialGradient>${pixRoomDefs(VIEW.vb)}</defs>
    <g id="world"><g id="stat"></g><g id="gridG"></g><g id="nodesG"></g><g id="pcTop"></g></g><g id="labG"></g><g id="ghostG"></g><g id="fxG"></g></svg>`;
  VIEW.svg=$("#roomSvg"); VIEW.nodesG=$("#nodesG"); pxAttach($("#stat"), staticSVG(), {sw:0.7});
  VIEW.nodes = HERE().filter(p=>!GIX[p.id].rug).map(p=>{
    const g=document.createElementNS("http://www.w3.org/2000/svg","g");
    g.setAttribute("data-uid",p.uid); g.setAttribute("class","it"+(GIX[p.id].fixed?" fixed":"")); pxAttach(g, itemMarkup(p));
    return {...itemNode(p), el:g, uid:p.uid};
  }).concat(structNodes());
  VIEW.pcG=document.createElementNS("http://www.w3.org/2000/svg","g"); VIEW.pcG.id="pcG"; if((S.pc.f||0)!==(VIEW.floor||0)) VIEW.pcG.style.display="none";
  VIEW.order=""; reorder(true); drawPc(0);
  applyRoomFx(); drawGrid();
}
function refreshStatic(){ const g=$("#stat"); if(g) pxAttach(g, staticSVG(), {sw:0.7}); }
function reorder(force){
  const x=S.pc.x, y=S.pc.y, tileKey=Math.round(x*4)+","+Math.round(y*4)+(VIEW.pcPose==="sit"||VIEW.pcPose==="lie"?"t":"");
  if(!force && tileKey===VIEW.lastTile) return; VIEW.lastTile=tileKey;
  const pcNode={x0:x-0.16,x1:x+0.16,y0:y-0.16,y1:y+0.16,z0:0,z1:1.2,el:VIEW.pcG,uid:"pc"};
  const onTop = VIEW.pcPose==="sit"||VIEW.pcPose==="lie";
  const list = depthSort(onTop?VIEW.nodes.slice():VIEW.nodes.concat([pcNode]));
  const key=list.map(n=>n.uid).join(",");
  if(key!==VIEW.order){ VIEW.order=key; list.forEach(n=>VIEW.nodesG.appendChild(n.el)); }
  if(onTop) $("#pcTop").appendChild(VIEW.pcG);
}
// 캐릭터: 프레임(걷기 6장 · 깜빡임)으로 묶어 픽셀 스프라이트 캐시
function pcPixel(face, t, pose, rot){
  let tq, tag;
  if(pose==="walk"){ const k=Math.floor((t*12/(2*Math.PI))*6)%6; tq=1+k*(2*Math.PI/12)/6; tag="w"+k; }
  else { const bl=face!=="back"&&pose!=="lie"&&(t%4.6)<0.14; tq=bl?4.65:1.2; tag=bl?"b":"o"; }
  let m=pcSVG(face,tq,pose); if(rot) m=`<g transform="rotate(${rot.toFixed(1)}) translate(0,40)">${m}</g>`;
  const PB=PXR.B/pxD(), key="pc"+PB+":"+face+pose+tag+(rot||"")+":"+pxHash(m);
  const r=pxSprite(key, m, rot?{x:-200,y:-200,width:400,height:400}:{x:-75,y:-185,width:150,height:200}, PB, {}, ()=>{});
  if(r){ VIEW._pcLast=r; return pxImageTag(r); }
  return VIEW._pcLast ? pxImageTag(VIEW._pcLast) : m;
}
function drawPc(t){
  const p=S.pc; let [sx,sy]=P2S(p.x,p.y,0);
  if(VIEW.act && VIEW.act.seat){ [sx,sy]=P2S(...VIEW.act.seat); }
  const pose=VIEW.pcPose, flip=VIEW.pcFlip;
  { const PB=PXR.B/pxD(); sx=Math.round(sx/PB)*PB; sy=Math.round(sy/PB)*PB; }
  let tr=`translate(${sx.toFixed(1)},${sy.toFixed(1)}) scale(${flip},1)`;
  if(pose==="lie") tr=`translate(${sx.toFixed(1)},${sy.toFixed(1)})`;
  VIEW.pcG.setAttribute("transform",tr);
  VIEW.pcG.innerHTML = pcPixel(pose==="lie"?"front":VIEW.pcFace, t, pose, pose==="lie"?(VIEW.act?.lieRot??lieAngle(null)):0) + (pose==="lie"?`<text x="30" y="-60" font-size="30" fill="#7a6aa8" font-family="Do Hyeon" opacity="${0.5+0.5*Math.sin(t*3)}">Z z</text>`:"");
}
function drawGrid(){
  const g=$("#gridG"); if(!g) return;
  if(VIEW.mode!=="decorate"){ g.innerHTML=""; const lg=$("#labG"); if(lg) lg.innerHTML=""; return; }
  const {W,D}=dims(); let s="";
  for(let x=0;x<=W+1e-6;x+=TILE){const a=P2S(x,0),b=P2S(x,D);s+=`<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}"/>`;}
  for(let y=0;y<=D+1e-6;y+=TILE){const a=P2S(0,y),b=P2S(W,y);s+=`<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}"/>`;}
  const ctm=VIEW.svg&&VIEW.svg.getScreenCTM(), k=Math.max(.2,(ctm?Math.hypot(ctm.a,ctm.b):1)/(APP.scale||1)), U=1/k; let lab=""; floorDef().rooms.forEach(([n,x,y,w,d])=>{ const [px,py]=P2S(x+w/2,y+d-Math.min(0.32,d*0.15)), tw=(n.length*12+14)*U, th=19*U; lab+=`<g transform="translate(${px.toFixed(0)},${py.toFixed(0)})"><rect x="${-tw/2}" y="${-th/2}" width="${tw}" height="${th}" rx="${th/2}" fill="rgba(255,248,236,.9)" stroke="rgba(138,90,60,.6)" stroke-width="${1.4*U}"/><text y="${4.6*U}" font-size="${13*U}">${n}</text></g>`; });
  g.innerHTML=`<g stroke="rgba(120,80,50,.22)" stroke-width="1.2">${s}</g>`;
  const lg=$("#labG"); if(lg) lg.innerHTML=`<g class="rlab" font-family="Do Hyeon" font-size="15" fill="#6e462d" text-anchor="middle" pointer-events="none">${lab}</g>`;
}
function applyRoomFx(){
  const c=comfort(), host=$("#room"), seized=S.dust.length;
  const sat = clamp(1 - 0.14*seized - (S.debtStage>0?0.12:0), 0.15, 1);
  host.style.filter = sat<1 ? `saturate(${sat.toFixed(2)})` : "";
  const warm=$("#warmFx"); if(warm) warm.style.opacity = clamp(c/220,0,0.55).toFixed(2);
  const hr=S.clock/60, night=$("#nightFx"); if(night) night.style.opacity = hr>=20 ? clamp((hr-20)/3,0,0.45).toFixed(2) : hr>=17.5 ? 0.08 : 0;
}

/* ---------- 좌표 변환 ---------- */
function clientToSvg(cx,cy){ const pt=VIEW.svg.createSVGPoint(); pt.x=cx; pt.y=cy; const r=pt.matrixTransform(VIEW.svg.getScreenCTM().inverse()); return [r.x,r.y]; }
function svgToStage(sx,sy){ const pt=VIEW.svg.createSVGPoint(); pt.x=sx; pt.y=sy; const r=pt.matrixTransform(VIEW.svg.getScreenCTM()); return clientToStage(r.x,r.y); }
function clientToStage(cx,cy){ const b=$("#app").getBoundingClientRect(); return [(cx-b.left)/APP.scale,(cy-b.top)/APP.scale]; }

/* ---------- 이동 · 충돌 ---------- */
const PCR=0.16, SPEED=2.1;
let GRID=null;
function rebuildGrid(){ GRID=gridBlocked(); }
function tileFree(tx,ty){ const {NX,NY}=dims(); return tx>=0&&ty>=0&&tx<NX&&ty<NY&&!GRID[ty][tx]; }
function canStand(x,y){ return [[-PCR,-PCR],[PCR,-PCR],[-PCR,PCR],[PCR,PCR]].every(([a,b])=>tileFree(Math.floor((x+a)/TILE),Math.floor((y+b)/TILE))) && !edgeBlocked(x,y,PCR); }
function unstick(){
  if(canStand(S.pc.x,S.pc.y)) return;
  const {NX,NY}=dims(); let best=null,bd=1e9;
  for(let y=0;y<NY;y++) for(let x=0;x<NX;x++) if(tileFree(x,y)){const cx=(x+.5)*TILE,cy=(y+.5)*TILE,d=Math.hypot(cx-S.pc.x,cy-S.pc.y);if(d<bd){bd=d;best=[cx,cy];}}
  if(best){S.pc.x=best[0];S.pc.y=best[1];}
}
function bfsPath(goals){ // goals: Set("x,y") → 가장 가까운 목표까지 타일 경로
  const {NX,NY}=dims(), sx=Math.floor(S.pc.x/TILE), sy=Math.floor(S.pc.y/TILE);
  const key=(x,y)=>x+","+y, prev=new Map([[key(sx,sy),null]]), q=[[sx,sy]];
  while(q.length){
    const [x,y]=q.shift();
    if(goals.has(key(x,y))){ const out=[]; let k=key(x,y); while(k){const [a,b]=k.split(",").map(Number); out.unshift([(a+.5)*TILE,(b+.5)*TILE]); k=prev.get(k);} out.shift(); return out; }
    for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){ const nx=x+dx, ny=y+dy, k=key(nx,ny); if(!prev.has(k)&&tileFree(nx,ny)&&!stepBlocked(x,y,dx,dy)){prev.set(k,key(x,y));q.push([nx,ny]);} }
  }
  return null;
}
function spotsFor(p){ // 가구 옆 빈 칸
  const s=new Set(), {NX,NY}=dims();
  if(p==="door"){ (DOOR_()?.tiles||[]).forEach(([x,y])=>s.add(x+","+y)); return s; }
  if(p==="stair"){ const F=floorDef(); ((F.stair&&F.stair.up)||(F.void&&F.void.arrive)||[]).forEach(([x,y])=>s.add(x+","+y)); return s; }
  const G=GIX[p.id];
  if(G.wall){ const d=giDims(p); const n0=Math.floor(p.a/TILE), n1=Math.ceil((p.a+d.w)/TILE)-1;
    for(let n=Math.max(0,n0-1);n<=n1+1;n++){ const [x,y]=p.wall==="b"?[n,0]:[0,n]; if(tileFree(x,y)) s.add(x+","+y); } return s; }
  const f=footprint(p);
  for(let x=f.x-1;x<=f.x+f.w;x++) for(let y=f.y-1;y<=f.y+f.h;y++){
    const inX=x>=f.x&&x<f.x+f.w, inY=y>=f.y&&y<f.y+f.h; if(inX&&inY) continue; if(!inX&&!inY) continue;
    const across = inY ? stepBlocked(x<f.x?x:x-1, y, 1, 0) : stepBlocked(x, y<f.y?y:y-1, 0, 1);
    if(tileFree(x,y)&&!across) s.add(x+","+y);
  }
  return s;
}
function walkTo(goals, onArrive){
  stopAct(); closeMenu();
  const sk=Math.floor(S.pc.x/TILE)+","+Math.floor(S.pc.y/TILE);
  if(goals.has(sk)){ VIEW.path=null; onArrive&&onArrive(); return true; }
  const path=bfsPath(goals); if(!path){ toast("거기까지 갈 수 없어요"); return false; }
  VIEW.path=path; VIEW.onArrive=onArrive; return true;
}
function stepMove(dt){
  let vx=0, vy=0;
  const K=VIEW.keys;
  if(K.has("up")){vx-=1;vy-=1;} if(K.has("down")){vx+=1;vy+=1;} if(K.has("left")){vx-=1;vy+=1;} if(K.has("right")){vx+=1;vy-=1;}
  if(vx||vy){ VIEW.path=null; VIEW.onArrive=null; }
  else if(VIEW.path&&VIEW.path.length){
    const [tx,ty]=VIEW.path[0], dx=tx-S.pc.x, dy=ty-S.pc.y, d=Math.hypot(dx,dy);
    if(d<0.06){ S.pc.x=tx; S.pc.y=ty; VIEW.path.shift(); if(!VIEW.path.length){ VIEW.path=null; const cb=VIEW.onArrive; VIEW.onArrive=null; cb&&cb(); } }
    else { vx=dx/d; vy=dy/d; }
  }
  if(!(vx||vy)){ if(VIEW.pcPose==="walk") VIEW.pcPose="stand"; return false; }
  const n=Math.hypot(vx,vy); vx/=n; vy/=n;
  const step=SPEED*dt, nx=S.pc.x+vx*step, ny=S.pc.y+vy*step;
  if(canStand(nx,ny)){S.pc.x=nx;S.pc.y=ny;} else if(canStand(nx,S.pc.y)) S.pc.x=nx; else if(canStand(S.pc.x,ny)) S.pc.y=ny;
  const sdx=vx-vy, sdy=vx+vy; VIEW.pcFace = sdy<-0.2 ? "back" : "front"; if(Math.abs(sdx)>0.2) VIEW.pcFlip = sdx>0?1:-1;
  VIEW.pcPose="walk"; return true;
}

/* ---------- 쉬기 (눕기 · 앉기 · TV · 게임) ---------- */
// 누울 때 몸 방향 = 침대 긴 방향, 머리는 베개(벽 쪽) 방향
function lieAngle(p){
  const rotd = p && p.rot%2;               // 회전 안 함: 긴 방향 = y축, 베개는 y=0 쪽
  const hx = rotd ? -C30 : C30, hy = -S30;  // 머리가 향할 화면 방향
  return Math.atan2(hx, -hy) * 180 / Math.PI; // SVG rotate: (0,-1) → (sinθ, -cosθ)
}
function seatOf(p){
  const b=itemBox(p), h=heightOf(p), G=GIX[p.id];
  const cx=(b.x0+b.x1)/2, cy=(b.y0+b.y1)/2;
  if(G.cat==="bed") return {seat:[cx,cy,p.id==="MATTRESS"?0.15:0.5], lieRot: lieAngle(p)};
  if(p.id==="BEANBAG") return {seat:[cx,cy+0.1,0.3]};
  return {seat:[cx+(p.rot%2?0.08:0),cy+(p.rot%2?0:0.08),0.38]};
}
function startAct(type, p, label){
  closeMenu(); VIEW.path=null;
  const st=seatOf(p);
  VIEW.act={type, uid:p.uid, ...st};
  VIEW.pcPose = type==="nap" ? "lie" : "sit"; VIEW.pcFace="front";
  reorder(true); sfx.pop();
  const lab={nap:"낮잠 자는 중…",sit:"쉬는 중…",tv:"TV 보는 중…",game:"게임하는 중… (시간이 빨리 흘러요)"}[type];
  showActBar(label||lab);
}
function stopAct(){
  if(!VIEW.act) return;
  const p=S.placed.find(q=>q.uid===VIEW.act.uid);
  VIEW.act=null; VIEW.pcPose="stand"; hideActBar();
  if(p){ const s=spotsFor(p); const first=[...s][0]; if(first&&!canStand(S.pc.x,S.pc.y)){const [x,y]=first.split(",").map(Number);S.pc.x=(x+.5)*TILE;S.pc.y=(y+.5)*TILE;} }
  unstick(); reorder(true);
}
function nearestRestSpot(kinds){
  let best=null,bd=1e9;
  HERE().forEach(p=>{ if(p.seize) return; const G=GIX[p.id]; if(!kinds.includes(G.cat)||!(G.act||[]).some(a=>a==="nap"||a==="sit")) return;
    const b=itemBox(p), d=Math.hypot((b.x0+b.x1)/2-S.pc.x,(b.y0+b.y1)/2-S.pc.y); if(d<bd){bd=d;best=p;} });
  return best;
}
