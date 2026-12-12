/* ---- 화면 밀도: 큰 화면(전체화면)에선 픽셀을 반으로 잘게 ---- */
function pxD(){ return (typeof APP!=="undefined"&&APP.pxd)||1; }
// Scale2x(EPX): 픽셀 그림을 2배로 키우며 계단만 다듬는다 → 픽셀이 절반 굵기로 보인다
function pxScale2x(src){
  const w=src.width, h=src.height, sg=src.getContext("2d",{willReadFrequently:true}), a=sg.getImageData(0,0,w,h).data;
  const c=document.createElement("canvas"); c.width=w*2; c.height=h*2; const g=c.getContext("2d"), od=g.createImageData(w*2,h*2), o=new Uint32Array(od.data.buffer), A=new Uint32Array(a.buffer.slice(0));
  const at=(x,y)=>A[(y<0?0:y>=h?h-1:y)*w+(x<0?0:x>=w?w-1:x)];
  for(let y=0;y<h;y++) for(let x=0;x<w;x++){ const E=A[y*w+x], B=at(x,y-1), D=at(x-1,y), F=at(x+1,y), H=at(x,y+1);
    let e0=E,e1=E,e2=E,e3=E;
    if(B!==H&&D!==F){ if(D===B) e0=D; if(B===F) e1=F; if(D===H) e2=D; if(H===F) e3=F; }
    const i=(y*2)*(w*2)+x*2; o[i]=e0; o[i+1]=e1; o[i+w*2]=e2; o[i+w*2+1]=e3; }
  g.putImageData(od,0,0); return c;
}
var _px2 = new WeakMap();
function pxFine(c){ if(pxD()<2) return c; let r=_px2.get(c); if(!r){ r=pxScale2x(c); _px2.set(c,r); } return r; }
function pxOut(c){ return (pxD()>=2?pxScale2x(c):c).toDataURL(); }

/* ---------- 픽셀 아트 스프라이트 ---------- */
// 문자 격자 → 캔버스 → dataURL. '.' = 투명. 확대는 CSS image-rendering:pixelated
const PXPAL = {
  o:"#4a2f24", O:"#2b1d17", w:"#fffaf2", W:"#ffffff", g:"#e6dccc", G:"#cbbfae", k:"#8f8478", K:"#5e554d",
  r:"#e8575a", R:"#b83a3f", p:"#ff9fa8", P:"#f27a86", y:"#ffd84a", Y:"#f2b630", h:"#fff2a8",
  n:"#ff9a5c", N:"#e0703a", b:"#9ec6e8", B:"#5f93c4", c:"#d7eefa", e:"#8fd3b4", E:"#4fa37a", f:"#2f6b4a",
  m:"#c99067", M:"#9a6646", t:"#e9c49a", T:"#d6a46e", u:"#b590d8", U:"#8a62b8", s:"#c5ccd6", S:"#8e98a8", l:"#6b4a3a",
};
const SPR = {
  kimbap:[
"................",
"......oooo......",
".....owrrwo.....",
".....owrrwo.....",
"....owwrrwwo....",
"....owwwwwwo....",
"...owwwwwwwwo...",
"...owwffffwwo...",
"..owwffffffwwo..",
"..owwfffEffwwo..",
".owwwffffffwwwo.",
".owwwffffffwwwo.",
".ogwwffffffwwgo.",
".oggggggggggggo.",
"..oooooooooooo..",
"................"],
  ramen:[
"................",
".oooooooooooooo.",
".owwwwwwwwwwwwo.",
".ogrrggggggrrgo.",
".oooooooooooooo.",
"..onnnnnnnnnno..",
"..onhhhhhhhhno..",
"..onhrrrrrrhno..",
"...onhrRRrhno...",
"...onhhhhhhno...",
"...onnnnnnnno...",
"...onnwnnwnno...",
"....onnnnnno....",
"....oNNNNNNo....",
".....oooooo.....",
"................"],
  milk:[
"................",
"......oooo......",
"......owwo......",
".....oooooo.....",
".....ohyyyo.....",
"....ohyyyyyo....",
"...ohyyyyyyyo...",
"...ohyyyyyyyo...",
"...oyyttttyyo...",
"...oyytYYtyyo...",
"...oyyttttyyo...",
"...oyyyyyyyyo...",
"...oyyyyyyyYo...",
"....oYyyyyYo....",
".....oooooo.....",
"................"],
  coffee:[
"................",
".....oooooo.....",
"....osssssso....",
"....oSsooSSo....",
"....oooooooo....",
"....oMmmmmmo....",
"....oMwwwwmo....",
"....oMwlllmo....",
"....oMwlllmo....",
"....oMwwwwmo....",
"....oMmmmmmo....",
"....oMmhhmmo....",
"....oMmmmmmo....",
"....osssssso....",
".....oooooo.....",
"................"],
  snack:[
"................",
"..oooooooooooo..",
"..oKgKgKgKgKgo..",
"..oeeeeeeeeeeo..",
"..oehhheeeeeeo..",
"..oeeeeyyyyeeo..",
"..oeeeyYYyyyeo..",
"..oeeeyyyYyyeo..",
"..oeeeeyyyyeeo..",
"..oewwwwwwwweo..",
"..oewrrrrrrweo..",
"..oewwwwwwwweo..",
"..oEEEEEEEEEEo..",
"..oKgKgKgKgKgo..",
"..oooooooooooo..",
"................"],
  dosirak:[
"................",
"................",
".oooooooooooooo.",
".occccccccccWco.",
".oooooooooooooo.",
".owwwwwoRrrrRro.",
".owwwwwoRrrrRro.",
".owwwwwooooooo..",
".owwwwwoyyhyyo..",
".owwfwwoyyyyyo..",
".oooooooooooooo.",
".oeeEeeoMmmmMmo.",
".oeEeeEoMmmmmmo.",
".oooooooooooooo.",
"................",
"................"],
  water:[
"................",
"................",
"....oooooooo....",
"....occcccco....",
"....ocWcccco....",
"....ocWcccco....",
"....obbbbbbo....",
"....obcbbbbo....",
"....obbbbbbo....",
"....obbbbbbo....",
"....obbbbbbo....",
"....oBBBBBBo....",
".....oooooo.....",
"................",
"................",
"................"],
  noodle:[
"................",
"................",
"..oooooooooooo..",
"..ohyhyhyhyhyo..",
"..oyhYhyhYhyho..",
"..ohYhyhYhyhyo..",
"..oyhyhYhyhYho..",
"..ohyhYhyhyhyo..",
"..oyhYhyhYhyho..",
"..ohyhyhYhyhyo..",
"..oYYYYYYYYYYo..",
"..oooooooooooo..",
"................",
"................",
"................",
"................"],
  soup:[
"................",
"................",
"...oooooooooo...",
"...oKgKgKgKgo...",
"...orrrrrrrro...",
"...orwwwwwwro...",
"...orwnnnnwro...",
"...orwnNNnwro...",
"...orwwwwwwro...",
"...orrrrrrrro...",
"...oRRRRRRRRo...",
"...oKgKgKgKgo...",
"...oooooooooo...",
"................",
"................",
"................"],
  oil:[
"................",
"......oooo......",
"......onno......",
"......oooo......",
".....ohyyo......",
".....ohyyo......",
"....ohyyyyo.....",
"....ohyyyyo.....",
"...ohyyyyyyo....",
"...ohwwwwwyo....",
"...ohwEEEwyo....",
"...ohwwwwwyo....",
"...oyyyyyyYo....",
"...oYYYYYYYo....",
"....ooooooo.....",
"................"],
  rice:[
"................",
"................",
"................",
".....oooooo.....",
"...oowwwwwwoo...",
"..owwwwWwwwwwo..",
".owwWwwwwwWwwwo.",
".oooooooooooooo.",
".obbbbbbbbbbbbo.",
"..obbwbbbbwbbo..",
"..obbbbbbbbbbo..",
"...oBBBBBBBBo...",
"....oooooooo....",
".....oBBBBo.....",
".....oooooo.....",
"................"],
  egg:[
"................",
"................",
"......oooo......",
".....owwwwo.....",
"....owwwwwwo....",
"....owWwwwwo....",
"...owWwwwwwwo...",
"...owwwwwwwwo...",
"...owwwwwwwwo...",
"...owwwwwwwgo...",
"...owwwwwwggo...",
"....owwwwggo....",
".....oggggo.....",
"......oooo......",
"................",
"................"],
  salt:[
"................",
"......oooo......",
".....osSsSo.....",
".....oooooo.....",
"....owwwwwwo....",
"....owWwwwwo....",
"....owWwwwwo....",
"....owwwwwwo....",
"....obbbbbbo....",
"....obwbbwbo....",
"....obbbbbbo....",
"....owwwwwwo....",
"....oggggggo....",
".....oooooo.....",
"................",
"................"],
  kimchi:[
"................",
"................",
"................",
"....oooooooo....",
"..oorrRrrrRroo..",
".orRrrnrRrrnrRo.",
".orrEerrrEerrro.",
".oooooooooooooo.",
".owwwwwwwwwwwwo.",
"..owwwwwwwwwwo..",
"..owgggggggggo..",
"...oggggggggo...",
"....oooooooo....",
"................",
"................",
"................"],
  tofu:[
"................",
"................",
"................",
"................",
"....oooooooooo..",
"...owwwwwwwwwo..",
"..owwwwwwwwwwo..",
"..oooooooooowo..",
"..owwwwwwwwogo..",
"..owWwwwwwwogo..",
"..owwwwwwwwogo..",
"..owwwwwwwwogo..",
"..owwwwwwwwoo...",
"..oggggggggo....",
"..oooooooooo....",
"................"],
  onion:[
"................",
".........oo.....",
"........oEeo....",
".......oEeo.....",
"......oEeo......",
".....oEeoo......",
"....oeEoEeo.....",
"....oeoEeo......",
"...oeeEeo.......",
"...oweeo........",
"..owweo.........",
"..owwo..........",
".owwo...........",
".ogo............",
".oo.............",
"................"],
  steam:[
"................",
"....w.....w.....",
"...w.....w......",
"...w......w.....",
"....w......w....",
".....w....w.....",
"....w....w......",
"................"],
  register:[
"................",
"...oooooooooo...",
"...oeeEeeEeeo...",
"...oooooooooo...",
".oooooooooooooo.",
".osssssssssssso.",
".oswKwKwKwKwsso.",
".oswKwKwKwKwsso.",
".oswKwKwKwrwsso.",
".osssssssssssso.",
".oSSSSSSSSSSSSo.",
".oSSSSooooSSSSo.",
".oSSSSSSSSSSSSo.",
".oooooooooooooo.",
"................",
"................"],
};
const _pxCache = {};
function pixURL(name){
  if(_pxCache[name]) return _pxCache[name];
  const rows=SPR[name]; if(!rows) return "";
  const h=rows.length, w=Math.max(...rows.map(r=>r.length));
  const c=document.createElement("canvas"); c.width=w; c.height=h; const x=c.getContext("2d");
  rows.forEach((r,yy)=>[...r].forEach((ch,xx)=>{ const col=PXPAL[ch]; if(col){ x.fillStyle=col; x.fillRect(xx,yy,1,1); } }));
  return _pxCache[name]=pxOut(c);
}
function pixImg(name, size, cls){ return `<img class="px ${cls||""}" src="${pixURL(name)}" width="${size}" height="${size}" alt="" draggable="false">`; }

// 픽셀 장면(가로로 긴 배경 타일): 편의점 선반
function pixShelfURL(){
  if(_pxCache.__shelf) return _pxCache.__shelf;
  const W=48, H=40, c=document.createElement("canvas"); c.width=W; c.height=H; const x=c.getContext("2d");
  const f=(col,a,b,w,h)=>{ x.fillStyle=col; x.fillRect(a,b,w,h); };
  f("#eef7f2",0,0,W,H);
  [11,25,39].forEach(y=>{ f("#d6a46e",0,y,W,3); f("#4a2f24",0,y+3,W,1); });
  const cols=["#ff9a5c","#ffd84a","#9ec6e8","#e8575a","#8fd3b4","#b590d8","#fffaf2","#c99067"];
  for(let row=0;row<3;row++) for(let i=0;i<8;i++){ const col=cols[(i*3+row*5)%cols.length], hh=5+((i+row)%3), xx=i*6+1, yy=[11,25,39][row]-hh;
    f("#4a2f24",xx,yy,5,hh); f(col,xx+1,yy+1,3,hh-1); f("rgba(255,255,255,.5)",xx+1,yy+1,1,1); }
  return _pxCache.__shelf=pxOut(c);
}

// 캔버스 미니게임용: 낮은 해상도로 그린 뒤 확대해 픽셀 느낌
// pal: 이 게임에서 쓰는 색 목록 → 매 프레임 모든 픽셀을 가장 가까운 팔레트 색으로 맞춘다
// (안티앨리어싱 중간색이 사라져 가장자리가 또렷한 도트가 된다)
function pixCanvas(cv, k, pal){
  const lo=document.createElement("canvas"); lo.width=Math.round(cv.width/k); lo.height=Math.round(cv.height/k);
  const lx=lo.getContext("2d",{willReadFrequently:true}); lx.imageSmoothingEnabled=false; lx.scale(1/k,1/k);
  const mx=cv.getContext("2d"); cv.style.imageRendering="pixelated";
  let P=null; const memo=new Map();
  if(pal&&pal.length){ const set=new Set();
    pal.forEach(h=>{ set.add(h); set.add(shade(h,-0.12)); set.add(shade(h,0.12)); set.add(shade(h,-0.25)); });
    P=[...set].map(h=>{ const n=parseInt(h.slice(1),16); return [n>>16&255,n>>8&255,n&255]; }); }
  const near=(r,g,b)=>{ const key=(r<<16)|(g<<8)|b; let v=memo.get(key); if(v) return v;
    let best=0,bd=1e9; for(let i=0;i<P.length;i++){ const q=P[i], dr=r-q[0], dg=g-q[1], db=b-q[2], d=dr*dr*.3+dg*dg*.59+db*db*.11; if(d<bd){bd=d;best=i;} }
    v=P[best]; if(memo.size>60000) memo.clear(); memo.set(key,v); return v; };
  return {cx:lx, blit(){
    if(P){ const d=lx.getImageData(0,0,lo.width,lo.height), a=d.data;
      for(let i=0;i<a.length;i+=4){ if(a[i+3]<128){ a[i+3]=0; continue; } const q=near(a[i],a[i+1],a[i+2]); a[i]=q[0]; a[i+1]=q[1]; a[i+2]=q[2]; a[i+3]=255; }
      lx.putImageData(d,0,0); }
    mx.imageSmoothingEnabled=false; mx.clearRect(0,0,cv.width,cv.height); mx.drawImage(lo,0,0,cv.width,cv.height); }};
}

// 큰 픽셀 소품: 냄비(옆모습) · 가스레인지
function pixDraw(key, W, H, fn){
  if(_pxCache[key]) return _pxCache[key];
  const c=document.createElement("canvas"); c.width=W; c.height=H; const x=c.getContext("2d");
  const f=(col,a,b,w,h)=>{ x.fillStyle=col; x.fillRect(a,b,w,h); };
  const box=(col,a,b,w,h)=>{ f("#4a2f24",a,b,w,h); f(col,a+1,b+1,w-2,h-2); };
  fn(f,box); return _pxCache[key]=pxOut(c);
}
function pixPotURL(){ return pixDraw("pot",40,24,(f,box)=>{
  box("#c5ccd6",0,7,6,4); box("#c5ccd6",34,7,6,4);
  box("#fffaf2",3,2,34,4); f("#e6dccc",4,4,32,1);
  box("#ffb3c1",4,5,32,17); f("#ffd0da",5,6,30,2); f("#ff9fb0",5,18,30,3); f("#ffe3ea",6,8,2,8);
  f("#4a2f24",4,21,32,1); f("#4a2f24",5,22,30,1);
  // 하트
  f("#f27a86",18,11,2,1); f("#f27a86",21,11,2,1); f("#f27a86",17,12,7,2); f("#f27a86",18,14,5,1); f("#f27a86",19,15,3,1); f("#f27a86",20,16,1,1);
}); }
function pixStoveURL(on){ return pixDraw("stove"+(on?1:0),44,12,(f,box)=>{
  box("#5e554d",0,6,44,6); f("#8f8478",1,7,42,1);
  for(let i=0;i<6;i++) f("#2b1d17",6+i*6,4,2,3);
  f("#2b1d17",4,4,36,1);
  if(on){ const fl=[[8,2],[12,1],[16,2],[20,0],[24,2],[28,1],[32,2],[36,1]]; fl.forEach(([a,b])=>{ f("#ff9a5c",a,b,3,4-b); f("#ffd84a",a+1,b+1,1,3-b); }); }
  box("#e6dccc",2,8,5,4); box("#e6dccc",37,8,5,4);
}); }

// 집 화면 픽셀 마감: 가구마다 진한 갈색 픽셀 외곽선(pxO) + 방 전체를 픽셀 블록으로(pxW)
const PXB = 4; // 픽셀 블록 크기 (SVG 단위)
function pixRoomDefs(vb){
  const [x,y,w,h]=vb.map(n=>Math.round(n)), X=x-(x%PXB), Y=y-(y%PXB);
  return `<filter id="pxO" x="-8%" y="-8%" width="116%" height="116%" color-interpolation-filters="sRGB">
      <feMorphology in="SourceAlpha" operator="dilate" radius="5.5" result="d"/>
      <feFlood flood-color="#4a2f24"/><feComposite in2="d" operator="in" result="o"/>
      <feMerge><feMergeNode in="o"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    <filter id="pxW" filterUnits="userSpaceOnUse" primitiveUnits="userSpaceOnUse" x="${X}" y="${Y}" width="${w+PXB*2}" height="${h+PXB*2}" color-interpolation-filters="sRGB">
      <feFlood x="${X+PXB/2}" y="${Y+PXB/2}" width="1" height="1" flood-color="#000"/>
      <feComposite x="${X}" y="${Y}" width="${PXB}" height="${PXB}"/>
      <feTile result="a"/>
      <feComposite in="SourceGraphic" in2="a" operator="in"/>
      <feMorphology operator="dilate" radius="${PXB/2}"/></filter>`;
}

// 픽셀 원목 바닥: 판자마다 색을 조금씩 다르게 + 진한 이음매
function pixFloor(I,col,W,D){
  const PW=0.25, tones=[0,-0.035,0.03,-0.015], seam=shade(col,-0.2), hi=shade(col,0.1);
  for(let r=0,b=0;b<D-1e-6;b+=PW,r++){
    const b1=Math.min(D,b+PW), t=tones[r%4];
    if(t) I.flat([[0,b,0.0015],[W,b,0.0015],[W,b1,0.0015],[0,b1,0.0015]],shade(col,t));
    I.line([0,b1,0.002],[W,b1,0.002],seam,2.6);
    I.line([0,b+0.03,0.002],[W,b+0.03,0.002],hi,1.6);
    for(let a=0.35+(r%3)*0.55;a<W-0.05;a+=1.4) I.line([a,b,0.002],[a,b1,0.002],seam,2.6);
  }
}
// 벽: 아래쪽 징두리 판벽 + 몰딩
function pixWall(I,T,onL,onB,W,D){
  const wc=shade(T.wall,-0.07), wcL=shade(T.wallL,-0.07), rail="#c79a72", Z=0.85;
  I.poly([onL(0,0),onL(D,0),onL(D,Z),onL(0,Z)],wcL); I.poly([onB(0,0),onB(W,0),onB(W,Z),onB(0,Z)],wc);
  for(let a=0.25;a<D;a+=0.25) I.line(onL(a,0.08),onL(a,Z),shade(T.wallL,-0.14),2);
  const DR=DOOR_(); for(let a=0.25;a<W;a+=0.25) if(!DR||a<DOOR_().x0-0.08||a>DOOR_().x1+0.08) I.line(onB(a,0.08),onB(a,Z),shade(T.wall,-0.14),2);
  I.line(onL(0,Z),onL(D,Z),rail,5); I.line(onB(0,Z),onB(W,Z),rail,5);
  I.line(onL(0,Z+0.025),onL(D,Z+0.025),"#e9c49a",2); I.line(onB(0,Z+0.025),onB(W,Z+0.025),"#e9c49a",2);
  I.line(onL(0,WALL_H-0.06),onL(D,WALL_H-0.06),"#e2c39c",4); I.line(onB(0,WALL_H-0.06),onB(W,WALL_H-0.06),"#e2c39c",4);
}

// HTML 요소용 픽셀 필터 (#pxH): CSS filter:url(#pxH)
(function(){
  const add=()=>{ if(document.getElementById("pxHdefs")) return; const B=3;
    document.body.insertAdjacentHTML("beforeend",`<svg id="pxHdefs" width="0" height="0" style="position:absolute;width:0;height:0" aria-hidden="true"><defs>
      <filter id="pxH" x="0" y="0" width="1" height="1" color-interpolation-filters="sRGB">
        <feFlood x="${B/2}" y="${B/2}" width="1" height="1" flood-color="#000"/>
        <feComposite x="0" y="0" width="${B}" height="${B}"/><feTile result="a"/>
        <feComposite in="SourceGraphic" in2="a" operator="in"/>
        <feMorphology operator="dilate" radius="${B/2}"/></filter>
      <filter id="pxHO" x="-4%" y="-4%" width="108%" height="108%" color-interpolation-filters="sRGB">
        <feMorphology in="SourceAlpha" operator="dilate" radius="2" result="d"/>
        <feFlood flood-color="#4a2f24"/><feComposite in2="d" operator="in" result="o"/>
        <feMerge result="m"><feMergeNode in="o"/><feMergeNode in="SourceGraphic"/></feMerge>
        <feFlood x="${B/2}" y="${B/2}" width="1" height="1" flood-color="#000"/>
        <feComposite x="0" y="0" width="${B}" height="${B}"/><feTile result="a"/>
        <feComposite in="m" in2="a" operator="in"/>
        <feMorphology operator="dilate" radius="${B/2}"/></filter></defs></svg>`);
    document.documentElement.style.setProperty("--pxTown",`url(${pixTownURL()})`); };
  if(document.body) add(); else document.addEventListener("DOMContentLoaded",add);
})();
// 택배 상자 (크래프트 박스)
function pixBoxURL(){ return pixDraw("pbox",28,24,(f,box)=>{
  box("#e2b07e",0,3,28,21); f("#f1c99c",1,4,26,6); f("#d6a46e",1,18,26,5);
  f("#4a2f24",0,9,28,1); f("#f7dcb8",12,3,4,7); f("#e9c49a",12,10,4,13);
  f("#c99067",2,20,3,1); f("#c99067",22,12,3,1);
  box("#f1c99c",0,0,28,4); f("#f7dcb8",12,1,4,2);
}); }

// 마을 배경: 픽셀 스카이라인 (가로로 반복)
function pixTownURL(){ return pixDraw("town",160,60,(f,box)=>{
  const B=[[0,26,22,"#c9d6ec"],[20,14,18,"#d8cdea"],[36,30,26,"#bfd2e8"],[60,8,20,"#e6d7ef"],[78,22,24,"#c6dcea"],[100,34,16,"#d9cde8"],[114,16,26,"#c4d0ea"],[138,28,22,"#e0d4ee"]];
  B.forEach(([x,y,w,c])=>{ box(c,x,y,w,60-y); f(shade(c,.12),x+1,y+1,w-2,2);
    for(let wy=y+5;wy<54;wy+=6) for(let wx=x+3;wx<x+w-3;wx+=5) f((wx*7+wy*3)%11<3?"#ffe9a8":"#f4f7fb",wx,wy,2,3); });
  f("#4a2f24",0,57,160,1); f("#b9a6cc",0,58,160,2);
  // 구름
  [[10,4],[70,2],[120,6]].forEach(([x,y])=>{ f("#ffffff",x+2,y,10,2); f("#ffffff",x,y+2,14,3); });
}); }

/* ============ 진짜 픽셀 렌더러 ============
   벡터 SVG → 안티앨리어싱 없이 저해상도로 래스터화 → 투명도 0/1 정리 → 1px 진한 외곽선
   → 최근접 확대(image-rendering:pixelated). 필터로 흐리게 뭉개던 방식을 대체한다. */

const PXR = { B:2, cache:new Map(), pending:new Map() };
function pxMeasure(inner){
  let m=document.getElementById("pxMeas");
  if(!m){ document.body.insertAdjacentHTML("beforeend",'<svg id="pxMeas" xmlns="http://www.w3.org/2000/svg" style="position:absolute;left:-99999px;top:0;width:10px;height:10px;overflow:hidden" aria-hidden="true"></svg>'); m=document.getElementById("pxMeas"); }
  m.innerHTML=inner; let b; try{ b=m.getBBox(); }catch(e){ b={x:0,y:0,width:0,height:0}; } m.innerHTML=""; return b;
}
// 얇은 선은 1픽셀 이상으로 (안 그러면 끊긴 점선이 된다)
function pxFat(svg,B){ return svg.replace(/stroke-width="([\d.]+)"/g,(m,v)=>+v>0?`stroke-width="${Math.max(+v,B).toFixed(2)}"`:m); }
function pxPost(g,W,H,o){
  const d=g.getImageData(0,0,W,H), a=d.data;
  for(let i=3;i<a.length;i+=4) a[i]=a[i]>100?255:0;
  if(o.outline!==false){
    const mark=new Uint8Array(W*H), A=i=>a[i*4+3];
    for(let y=0;y<H;y++) for(let x=0;x<W;x++){ const i=y*W+x; if(A(i)) continue;
      if((x>0&&A(i-1))||(x<W-1&&A(i+1))||(y>0&&A(i-W))||(y<H-1&&A(i+W))) mark[i]=1; }
    const oc=o.oc||[0x4a,0x2f,0x24];
    for(let i=0;i<W*H;i++) if(mark[i]){ a[i*4]=oc[0]; a[i*4+1]=oc[1]; a[i*4+2]=oc[2]; a[i*4+3]=255; }
  }
  g.putImageData(d,0,0);
}
// key 로 캐시. 준비되면 cb(r) — r = {url, x, y, w, h} (원래 좌표계 기준)
function pxSprite(key, inner, box, B, o, cb){
  const hit=PXR.cache.get(key); if(hit) return hit;
  if(PXR.pending.has(key)){ PXR.pending.get(key).push(cb); return null; }
  PXR.pending.set(key,[cb]);
  if(PXR.cache.size>400) PXR.cache.clear();
  const x=Math.floor(box.x/B)*B-B*2, y=Math.floor(box.y/B)*B-B*2;
  const W=Math.ceil((box.x+box.width-x)/B)+3, H=Math.ceil((box.y+box.height-y)/B)+3;
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="${x} ${y} ${W*B} ${H*B}" shape-rendering="crispEdges"><style>*{shape-rendering:crispEdges}text{font-family:sans-serif;font-weight:700}</style>${pxFat(inner,B*(o.sw||1))}</svg>`;
  const img=new Image();
  img.onload=()=>{ let url; try{ const cv=document.createElement("canvas"); cv.width=W; cv.height=H; const g=cv.getContext("2d",{willReadFrequently:true});
    g.drawImage(img,0,0); pxPost(g,W,H,o||{}); url=cv.toDataURL(); }catch(e){ url=img.src; }
    const r={url,x,y,w:W*B,h:H*B}; PXR.cache.set(key,r);
    const cbs=PXR.pending.get(key)||[]; PXR.pending.delete(key); cbs.forEach(f=>f&&f(r)); };
  img.onerror=()=>{ const r={url:img.src,x,y,w:W*B,h:H*B}; PXR.cache.set(key,r); const cbs=PXR.pending.get(key)||[]; PXR.pending.delete(key); cbs.forEach(f=>f&&f(r)); };
  img.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(svg);
  return null;
}
function pxImageTag(r){ return `<image class="pxi" href="${r.url}" x="${r.x}" y="${r.y}" width="${r.w}" height="${r.h}" preserveAspectRatio="none" pointer-events="none" style="image-rendering:pixelated"/>`; }
function pxHash(s){ let h=5381; for(let i=0;i<s.length;i++) h=((h<<5)+h+s.charCodeAt(i))|0; return (h>>>0).toString(36)+":"+s.length; }
// SVG <g> 하나를 픽셀 스프라이트로: 벡터는 투명하게 남겨 클릭 판정에만 쓴다
function pxAttach(g, markup, o={}){
  const B=(o.B||PXR.B)/pxD(), key="g"+B+":"+pxHash(markup);
  const put=r=>{ if(!g.isConnected&&!o.force) {} g.innerHTML=`<g class="vec" opacity="0">${markup}</g>`+pxImageTag(r); };
  const r=pxSprite(key, markup, o.box||pxMeasure(markup), B, o, rr=>{ if(g._pxKey===key) put(rr); });
  g._pxKey=key;
  if(r) put(r); else g.innerHTML=markup;
}
// HTML 안의 독립 SVG 문자열 → 픽셀 <img>
function pxSVGImg(svgStr, cssW, cssH, B, cls){
  B=(B||2)/pxD();
  const vb=(svgStr.match(/viewBox="([^"]+)"/)||[])[1]; if(!vb) return svgStr;
  const [vx,vy,vw,vh]=vb.split(/[\s,]+/).map(Number);
  if(!cssW) cssW=cssH*vw/vh; if(!cssH) cssH=cssW*vh/vw;
  const W=Math.max(1,Math.round(cssW/B)), H=Math.max(1,Math.round(cssH/B)), key="i"+B+":"+W+"x"+H+":"+pxHash(svgStr);
  const hit=PXR.cache.get(key);
  if(!hit && !PXR.pending.has(key)){
    PXR.pending.set(key,[]);
    let s=svgStr.replace(/<svg\b([^>]*)>/,(m,attrs)=>`<svg${attrs.replace(/\s(xmlns|width|height|class|style|x|y|shape-rendering)="[^"]*"/g,"")} xmlns="http://www.w3.org/2000/svg" width="${W-2}" height="${H-2}" x="1" y="1" shape-rendering="crispEdges">`);
    if(!/xmlns=/.test(s.split(">")[0])) s=s.replace("<svg","<svg xmlns=\"http://www.w3.org/2000/svg\"");
    const wrap=`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><style>*{shape-rendering:crispEdges}text{font-family:sans-serif;font-weight:700}</style>${pxFat(s,vw/W*0.9)}</svg>`;
    const img=new Image();
    const raw="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(wrap);
    // 원본 그림 그대로(예비용) — 감싸지 않아 어떤 브라우저든 그대로 읽힌다
    const plain="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(/xmlns=/.test(svgStr.split(">")[0])?svgStr:svgStr.replace("<svg","<svg xmlns=\"http://www.w3.org/2000/svg\""));
    // 픽셀화가 실패하거나(일부 휴대폰 브라우저) 늦으면 원본 그림이라도 보여준다
    const done=url=>{ if(PXR.cache.has(key)) return; PXR.cache.set(key,{url}); PXR.pending.delete(key);
      document.querySelectorAll(`img[data-pxk="${key}"]`).forEach(e=>{ e.src=url; e.classList.add("rdy"); }); };
    const fb=setTimeout(()=>done(plain),2500);
    img.onload=()=>{ clearTimeout(fb); let url=raw; try{ const cv=document.createElement("canvas"); cv.width=W; cv.height=H; const g=cv.getContext("2d",{willReadFrequently:true}); g.drawImage(img,0,0); pxPost(g,W,H,{}); url=cv.toDataURL(); }catch(e){ url=raw; } done(url); };
    img.onerror=()=>{ clearTimeout(fb); done(plain); };
    img.src=raw;
  }
  return `<img class="pxs ${cls||""} ${hit?"rdy":""}" data-pxk="${key}" width="${Math.round(cssW)}" height="${Math.round(cssH)}" src="${hit?hit.url:"data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw=="}" alt="" draggable="false">`;
}
// 매 프레임 바뀌는 SVG: 준비된 스프라이트만 반환(아직이면 만들기 시작하고 null)
function pxReadyImg(svgStr, w, h, B){
  const html=pxSVGImg(svgStr,w,h,B);
  return html.includes(' rdy"') ? html : null;
}

/* ============ 손으로 찍는 픽셀 도구 ============
   곡선을 축소하지 않고 픽셀 하나하나를 판정해서 칠한다 → 고른 1px 외곽선, 떠돌이 점 없음 */
const PA = {
  rgb(h){ const n=parseInt(h.slice(1),16); return [n>>16&255,n>>8&255,n&255]; },
  // w×h 캔버스에 paint(P) — P.set(x,y,col), P.shape(inside, fillAt, out)
  make(w,h,paint){
    const c=document.createElement("canvas"); c.width=w; c.height=h; const x=c.getContext("2d"), d=x.createImageData(w,h), a=d.data;
    const P={ w, h,
      set(px,py,col){ px|=0; py|=0; if(px<0||py<0||px>=w||py>=h||!col) return; const v=PA.rgb(col), i=(py*w+px)*4; a[i]=v[0]; a[i+1]=v[1]; a[i+2]=v[2]; a[i+3]=255; },
      rect(px,py,rw,rh,col){ for(let yy=0;yy<rh;yy++) for(let xx=0;xx<rw;xx++) P.set(px+xx,py+yy,col); },
      box(px,py,rw,rh,col,out="#4a2f24"){ P.rect(px,py,rw,rh,out); P.rect(px+1,py+1,rw-2,rh-2,col); },
      shape(inside, fillAt, out="#4a2f24"){
        for(let yy=0;yy<h;yy++) for(let xx=0;xx<w;xx++) if(!inside(xx,yy)&&(inside(xx-1,yy)||inside(xx+1,yy)||inside(xx,yy-1)||inside(xx,yy+1))) P.set(xx,yy,out);
        for(let yy=0;yy<h;yy++) for(let xx=0;xx<w;xx++) if(inside(xx,yy)) P.set(xx,yy,typeof fillAt==="function"?fillAt(xx,yy):fillAt);
      },
      dots(list,col){ list.forEach(([px,py])=>P.set(px,py,col)); },
    };
    paint(P); x.putImageData(d,0,0); return c;
  },
  ell(cx,cy,rx,ry){ return (x,y)=>{ const u=(x+.5-cx)/rx, v=(y+.5-cy)/ry; return u*u+v*v<=1; }; },
  tri(ax,ay,bx,by,qx,qy){ return (x,y)=>{ x+=.5; y+=.5; const s=(p1x,p1y,p2x,p2y)=>(x-p2x)*(p1y-p2y)-(p1x-p2x)*(y-p2y);
    const d1=s(ax,ay,bx,by), d2=s(bx,by,qx,qy), d3=s(qx,qy,ax,ay); return !((d1<0||d2<0||d3<0)&&(d1>0||d2>0||d3>0)); }; },
  // 둥근 덩어리 채색: 기본색 + 오른쪽 아래 그늘 + 왼쪽 위 하이라이트
  round(cx,cy,rx,ry,col){ const L=PA.rgb(col).reduce((a,b)=>a+b,0)/765, sh=L>0.93?"#eadccd":shade(col,-0.13), hi=L>0.93?"#ffffff":shade(col,0.18);
    return (x,y)=>{ const u=(x+.5-cx)/rx, v=(y+.5-cy)/ry, r=u*u+v*v;
      if(r>0.62 && u*0.6+v>0.35) return sh;
      const hu=u+0.5, hv=v+0.55; if(hu*hu*0.7+hv*hv*1.6<0.012) return hi;
      return col; }; },
};

// 캔버스 미니게임용 픽셀 무대: 저해상도(K배) 캔버스에 정수 좌표로 그리고 최근접 확대
const BAYER4 = [[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]];
function pxStage(cv, K){
  const W=cv.width, H=cv.height, LW=Math.round(W/K), LH=Math.round(H/K);
  const lo=document.createElement("canvas"); lo.width=LW; lo.height=LH; const g=lo.getContext("2d");
  const mx=cv.getContext("2d"); cv.style.imageRendering="pixelated";
  const S={ K, W, H, LW, LH, g, mx, r:v=>Math.round(v/K),
    rect(x,y,w,h,c){ g.fillStyle=c; g.fillRect(x|0,y|0,w|0,h|0); },
    box(x,y,w,h,c,o="#4a2f24"){ S.rect(x,y,w,h,o); S.rect(x+1,y+1,w-2,h-2,c); },
    img(im,x,y){ g.drawImage(im,Math.round(x),Math.round(y)); },
    clear(){ g.clearRect(0,0,LW,LH); },
    blit(){ mx.imageSmoothingEnabled=false; mx.clearRect(0,0,W,H); if(pxD()>=2) mx.drawImage(pxScale2x(lo),0,0,LW*K,LH*K); else mx.drawImage(lo,0,0,LW*K,LH*K); },
    text(t,x,y,size,col,stroke="#fffaf2"){ mx.font=`${size}px dazelDS15`; mx.textAlign="center"; mx.lineJoin="round"; mx.lineWidth=Math.max(4,size/5); mx.strokeStyle=stroke; mx.strokeText(t,x,y); mx.fillStyle=col; mx.fillText(t,x,y); },
  };
  return S;
}
// 스프라이트를 디더로 옅게 (k: 0~16 단계)
function pxDither(im, k){
  const key="__d"+k; if(im[key]) return im[key];
  const c=document.createElement("canvas"); c.width=im.width; c.height=im.height; const x=c.getContext("2d"); x.drawImage(im,0,0);
  const d=x.getImageData(0,0,c.width,c.height), a=d.data;
  for(let yy=0;yy<c.height;yy++) for(let xx=0;xx<c.width;xx++) if(BAYER4[yy%4][xx%4]>=k) a[(yy*c.width+xx)*4+3]=0;
  x.putImageData(d,0,0); return im[key]=c;
}
// 둥근 사각형 판정
PA.rrect=(x0,y0,w,h,r)=>(x,y)=>{ x+=.5; y+=.5; if(x<x0||y<y0||x>x0+w||y>y0+h) return false;
  const cx=Math.min(Math.max(x,x0+r),x0+w-r), cy=Math.min(Math.max(y,y0+r),y0+h-r); return (x-cx)**2+(y-cy)**2<=r*r; };
PA.url=(key,w,h,paint)=>_pxCache[key]||(_pxCache[key]=pxOut(PA.make(w,h,paint)));
// 냄비 (옆모습) 50×30 → 4배 200×120
pixPotURL=function(){ return PA.url("pot4",50,30,P=>{
  const O="#4a2f24";
  // 손잡이
  [[0,9],[44,9]].forEach(([x,y])=>{ P.shape(PA.rrect(x,y,6,5,2),"#c5ccd6"); P.set(x+1,y+1,"#eef1f4"); });
  // 몸통 (둥근 아래)
  P.shape(PA.rrect(5,6,40,23,4),(x,y)=>{ if(y>=25) return "#f08ea0"; if(x>=39) return "#ff9fb0"; if(y<=8) return "#ffd0da"; return "#ffb3c1"; });
  P.rect(7,10,2,11,"#ffe3ea"); P.rect(7,22,1,2,"#ffe3ea");
  // 띠
  P.rect(6,12,38,1,"#ff9fb0");
  // 테두리(뚜껑 없는 입구)
  P.shape(PA.rrect(3,3,44,5,2),(x,y)=>y===4?"#ffffff":"#f2ebe0"); P.rect(5,6,40,1,"#e6dccc");
  // 하트
  [[22,15,2],[26,15,2],[21,16,7],[21,17,7],[22,18,5],[23,19,3],[24,20,1]].forEach(([x,y,w])=>P.rect(x,y,w,1,"#f27a86")); P.set(22,16,"#ffd0da");
}); };
pixStoveURL=function(on){ return PA.url("stove4"+(on?1:0),55,15,P=>{
  const O="#4a2f24";
  P.shape(PA.rrect(1,7,53,8,2),(x,y)=>y===8?"#8f8478":"#5e554d");
  // 받침(삼발이)
  P.rect(8,5,39,1,"#2b1d17"); for(let i=0;i<6;i++) P.rect(9+i*7,5,2,3,"#2b1d17");
  if(on){ for(let i=0;i<9;i++){ const x=10+i*4, h=2+(i*5)%3; P.rect(x,7-h,3,h,"#ff9a5c"); P.rect(x+1,8-h,1,h-1,"#ffd84a"); } P.rect(9,6,37,1,"#ffb38f"); }
  // 손잡이 다이얼
  [[4,10],[46,10]].forEach(([x,y])=>{ P.shape(PA.ell(x+2.5,y+2,2.6,2.2),on?"#ff9fa8":"#e6dccc"); P.set(x+2,y+1,O); });
}); };
// 요리: 위에서 비스듬히 내려다본 냄비 64×40 → 4배 256×160 (안쪽은 HTML로 채움)
const pixPotTopURL=()=>PA.url("potTop5",64,40,P=>{
  const O="#4a2f24", CX=32, CY=15, RX=26, RY=13, H=9;
  // 손잡이
  [[1,14],[56,14]].forEach(([x,y])=>{ P.shape(PA.rrect(x,y,7,6,2),"#c5ccd6"); P.rect(x+2,y+1,3,1,"#eef1f4"); });
  // 몸통(옆면) = 아래 타원 + 사이 직사각형
  const bot=PA.ell(CX,CY+H,RX,RY), mid=(x,y)=>x+.5>=CX-RX&&x+.5<=CX+RX&&y+.5>=CY&&y+.5<=CY+H;
  P.shape((x,y)=>bot(x,y)||mid(x,y),(x,y)=>{ const u=(x+.5-CX)/RX; if(u>0.72) return "#f08ea0"; if(u<-0.78) return "#ffd0da"; if(y>CY+H+4) return "#f6a0b1"; return "#ffb3c1"; });
  P.rect(CX-RX+3,CY+8,2,8,"#ffe3ea");
  // 하트
  [[29,29,2],[33,29,2],[28,30,7],[28,31,7],[29,32,5],[30,33,3],[31,34,1]].forEach(([x,y,w])=>P.rect(x,y,w,1,"#f27a86")); P.set(29,30,"#ffd0da");
  // 입구 테두리
  P.shape(PA.ell(CX,CY,RX+1,RY+1),(x,y)=>y<CY-RY+1?"#ffffff":"#f2ebe0");
  // 안쪽: 안쪽 벽(위쪽 어둡게) + 바닥
  P.shape(PA.ell(CX,CY,RX-2,RY-2),(x,y)=>{ const u=(x+.5-CX)/(RX-2), v=(y+.5-CY)/(RY-2); return v<-0.25&&u*u+v*v>0.35?"#c9bdb4":"#ddd3cb"; },"#b8aba1");
});
// 요리: 위에서 본 가스레인지 상판 76×30 → 304×120
const pixStoveTopURL=on=>PA.url("stoveTop6"+(on?1:0),80,38,P=>{
  const O="#4a2f24", CX=40, CY=17;
  P.shape(PA.rrect(1,1,78,35,4),(x,y)=>y<=2?"#8f8478":y>=32?"#4f4740":"#5e554d");
  const ring=(x,y)=>PA.ell(CX,CY,30,14)(x,y)&&!PA.ell(CX,CY,27,12)(x,y);
  for(let y=0;y<38;y++) for(let x=0;x<80;x++) if(ring(x,y)) P.set(x,y,"#2b1d17");
  if(on){ for(let i=0;i<26;i++){ const a=i/26*Math.PI*2, x=Math.round(CX+Math.cos(a)*32.5), y=Math.round(CY+Math.sin(a)*15.5);
      P.rect(x-1,y-1,3,2,"#ff9a5c"); P.set(x,y-2,"#ff9a5c"); P.set(x,y-1,"#ffd84a"); P.set(x,y-3,"#ffb38f"); } }
  [[5,30],[69,30]].forEach(([x,y])=>{ P.shape(PA.ell(x+2.5,y+2,3,2.2),on?"#ff9fa8":"#e6dccc"); P.set(x+2,y+1,O); });
});
// 택배 상자 28×24 → 4배
pixBoxURL=function(){ return PA.url("pbox4",28,24,P=>{
  const O="#4a2f24";
  P.box(0,4,28,20,"#e2b07e"); P.rect(1,5,26,4,"#efc493"); P.rect(1,19,26,4,"#d29e6b"); P.rect(26,5,1,18,"#d29e6b");
  P.rect(12,4,4,19,"#f3d4a8"); P.rect(12,4,1,19,"#f9e3c2");
  P.box(0,0,28,5,"#f1c99c"); P.rect(1,1,26,1,"#f9e0bd"); P.rect(12,1,4,3,"#f7dcb8");
  P.dots([[3,7],[5,8],[22,7],[20,16],[4,15]],"#d6a46e");
}); };
const pixBeltURL=()=>PA.url("belt4",13,28,P=>{
  P.rect(0,0,13,28,"#bdb5cf");
  P.shape(PA.rrect(1,1,10,26,3),(x,y)=>x<=2?"#ece8f4":x>=9?"#a69dbd":"#d2cbe2","#6f6488");
  P.rect(5,3,1,22,"#c6bed9");
});
const pixHazURL=()=>PA.url("haz4",8,8,P=>{ for(let y=0;y<8;y++) for(let x=0;x<8;x++) P.set(x,y,((x+y)%8)<4?"#ffd36b":"#4a2f24"); });
const pixHoleURL=()=>PA.url("hole4",8,10,P=>{ P.rect(0,0,8,10,"#7a5a3c"); P.rect(0,0,8,3,"#4f3626"); P.rect(3,3,1,7,"#8d6b4b"); P.rect(7,3,1,7,"#694b32"); });
PA.rell=(cx,cy,rx,ry,ang)=>{ const c=Math.cos(ang), s=Math.sin(ang); return (x,y)=>{ const dx=x+.5-cx, dy=y+.5-cy, u=(dx*c+dy*s)/rx, v=(-dx*s+dy*c)/ry; return u*u+v*v<=1; }; };
// 화분 + 식물 33×46 (4배 → 132×184)
function pixPlant(i, pot, leaf, droop, h, sway, mood, flower){
  return PA.make(33,46,P=>{
    const O="#4a2f24", bx=16, by=27, dk=shade(leaf,-0.16), hi=shade(leaf,0.16);
    if(i===1){ // 선인장
      const ch=Math.round(h*0.95);
      const arm=(x,y,w,hh)=>P.shape(PA.rrect(x,y,w,hh,2),(xx,yy)=>xx<=x+1?hi:xx>=x+w-2?dk:leaf);
      arm(8,by-Math.round(ch*.62),5,Math.round(ch*.36)); arm(21,by-Math.round(ch*.74),5,Math.round(ch*.32));
      P.rect(12,by-Math.round(ch*.40),3,2,leaf); P.rect(19,by-Math.round(ch*.50),3,2,leaf);
      P.shape(PA.rrect(13,by-ch,8,ch+1,4),(xx,yy)=>xx<=14?hi:xx>=19?dk:leaf);
      for(let y=by-ch+4;y<by-2;y+=4){ P.set(15,y,"#f4f7e8"); P.set(18,y+2,"#f4f7e8"); }
      if(flower){ P.shape(PA.ell(17,by-ch-1,2.6,2.2),"#e86f8a"); P.set(17,by-ch-1,"#ffd36b"); }
    } else {
      // 줄기
      for(let k=0;k<=h;k++){ const t=k/h, x=Math.round(bx+sway*t*t); P.set(x,by-k,"#5e8a4a"); }
      const n=i===3?7:5, rx=i===0?5.2:i===2?3.8:2.6, ry=i===0?3.2:i===2?2.2:1.6;
      for(let k=0;k<n;k++){
        const side=k%2?1:-1, t=0.35+k/n*0.65, y=by-h*t, sx=bx+sway*t*t, a=(30-droop)*Math.PI/180;
        const cx=sx+side*Math.cos(a)*rx*0.9, cy=y-Math.sin(a)*rx*0.9, ang=side>0?-a:Math.PI+a;
        const f=PA.rell(cx,cy,rx,ry,ang);
        P.shape(f,(xx,yy)=>{ const dy=yy+.5-cy; return dy>ry*0.35?dk:dy<-ry*0.5?hi:leaf; });
        if(i===0){ P.set(Math.round(cx),Math.round(cy),dk); }
      }
      if(i===0||i===2){ P.shape(PA.rell(sway+bx,by-h-1,i===0?3.4:2.4,i===0?4.4:3.2,0),(xx,yy)=>xx+.5<sway+bx?hi:leaf); }
    }
    // 화분
    const pd=shade(pot,-0.12), ps=shade(pot,-0.2), ph=shade(pot,0.18);
    P.shape((x,y)=>{ if(y<30||y>45) return false; const t=(y-30)/15, hw=11.5-t*3; return Math.abs(x+.5-16.5)<=hw && !(y===45&&Math.abs(x+.5-16.5)>hw-1); },
      (x,y)=>{ const t=(y-30)/15, hw=11.5-t*3, d=x+.5-16.5; return d>hw-3?ps:d<-hw+2?ph:pot; });
    P.shape(PA.rrect(3,26,27,5,1),(x,y)=>y===27?shade(pd,0.15):pd);
    P.rect(5,27,23,1,"#8a5a3c"); P.rect(6,27,21,1,"#7a4e34");
    // 얼굴
    const fy=35;
    if(mood==="x"){ [[11,fy],[20,fy]].forEach(([x,y])=>{ P.set(x,y,O); P.set(x+2,y,O); P.set(x+1,y+1,O); P.set(x,y+2,O); P.set(x+2,y+2,O); }); }
    else if(mood==="joy"){ [[11,fy],[20,fy]].forEach(([x,y])=>{ P.set(x,y+1,O); P.set(x+1,y,O); P.set(x+2,y+1,O); }); }
    else { P.rect(11,fy,2,2,O); P.rect(21,fy,2,2,O); P.set(11,fy,"#8a6a5a"); P.set(21,fy,"#8a6a5a"); }
    if(mood==="joy"){ P.rect(15,fy+3,4,1,O); P.rect(16,fy+4,2,1,"#ff9fa8"); P.set(15,fy+4,O); P.set(18,fy+4,O); P.rect(16,fy+5,2,1,O); }
    else if(mood==="sad"||mood==="x"){ P.rect(16,fy+3,2,1,O); P.set(15,fy+4,O); P.set(18,fy+4,O); }
    else P.rect(15,fy+4,4,1,O);
    P.rect(8,fy+3,3,1,"#ff9fa8"); P.rect(23,fy+3,3,1,"#ff9fa8");
  });
}
const pixCanURL=()=>PA.url("can4",16,11,P=>{
  for(let a=0;a<=12;a++){ const t=Math.PI*a/12, x=Math.round(6+Math.cos(t)*3.4), y=Math.round(4-Math.sin(t)*3.4); P.set(x,y,"#4a2f24"); }
  P.shape(PA.tri(10,7,15.5,2,16,3.6),"#ffb3c1");
  P.shape(PA.rrect(1,4,10,7,2),(x,y)=>x<=2?"#ffd0da":x>=9?"#f08ea0":"#ffb3c1");
  P.rect(4,6,4,2,"#fffaf2");
});
// 빨래: 천 무늬 타일 8×8 (4배 → 32px)
function pixFabricURL(c, kind, back){
  const b=back?shade(c,-0.14):c, d=shade(b,-0.08), l=shade(b,0.1);
  return PA.url("fab"+c+kind+(back?1:0),8,8,P=>{
    P.rect(0,0,8,8,b);
    if(kind==="pants"){ for(let y=0;y<8;y++) P.set((y*3)%8,y,d); P.rect(0,7,8,1,shade(b,-0.04)); P.set(4,3,l); }
    else if(kind==="towel"){ P.rect(0,0,8,1,l); P.rect(0,4,8,1,d); for(let x=0;x<8;x+=2){ P.set(x,2,l); P.set(x+1,6,d); } }
    else { P.set(1,1,l); P.set(5,5,l); P.set(2,2,d); P.set(6,6,d); if(kind==="shirtL"){ P.rect(0,3,8,1,d); } }
  });
}
const pixBoardURL=()=>PA.url("lboard",8,6,P=>{ P.rect(0,0,8,6,"#fffaf2"); P.rect(0,5,8,1,"#f3e3cc"); P.set(2,2,"#fff3e2"); });
const pixWickerURL=()=>PA.url("wick",6,6,P=>{ P.rect(0,0,6,6,"#e6b98c"); for(let y=0;y<6;y++) for(let x=0;x<6;x++) if(((x>>1)+(y>>1))%2===0) P.set(x,y,"#f1c99c"); P.rect(0,2,6,1,"#d6a46e"); P.rect(0,5,6,1,"#d6a46e"); });
// 문자 격자 → 스프라이트 (팔레트 객체)
PA.grid=(rows,pal)=>PA.make(rows[0].length,rows.length,P=>rows.forEach((r,y)=>[...r].forEach((ch,x)=>{ if(pal[ch]) P.set(x,y,pal[ch]); })));
// 빨래 옷 조각: 판 좌표(320×260) 기준 사각형마다 디테일을 픽셀로 (2.5단위 = 1픽셀)
function pixGarmentURL(kind, c, r, back){
  const U=2.5, w=Math.max(3,Math.round(r[2]/U)), h=Math.max(3,Math.round(r[3]/U)), key="gar"+kind+c+r.join(",");
  return PA.url(key,w,h,P=>{
    const O="#4a2f24", base=back?shade(c,-0.12):c, dk=shade(base,-0.2), dk2=shade(base,-0.4), lt=shade(base,0.14), st=shade(base,0.35);
    const X=u=>Math.round((u-r[0])/U), Y=v=>Math.round((v-r[1])/U), inX=(a,b)=>[Math.max(1,X(a)),Math.min(w-2,X(b))], inY=(a,b)=>[Math.max(1,Y(a)),Math.min(h-2,Y(b))];
    const hl=(y,col,dash)=>{ if(y<1||y>h-2) return; for(let x=1;x<w-1;x++) if(!dash||x%2) P.set(x,y,col); };
    const vl=(x,col,dash,y0=1,y1=h-2)=>{ if(x<1||x>w-2) return; for(let y=Math.max(1,y0);y<=Math.min(h-2,y1);y++) if(!dash||y%2) P.set(x,y,col); };
    P.rect(0,0,w,h,base);
    // 천 결
    for(let y=1;y<h-1;y++) for(let x=1;x<w-1;x++) if((x*7+y*13)%29===0) P.set(x,y,lt);
    if(kind==="tee"||kind==="shirtL"){
      const body=r[2]>=120, tag=r[3]<=12;
      if(tag){ P.rect(0,0,w,h,dk2); for(let x=1;x<w-1;x+=2) P.set(x,1,dk); }
      else if(body){
        const hemY=kind==="tee"?220:225; hl(Y(hemY)-3,dk2,false); hl(Y(hemY)-2,st,true); vl(w-2,dk,false); vl(w-3,shade(base,-0.08),false); vl(1,lt,false);
        if(!back){
          // 둥근 목선
          const nx=X(160), ny=Y(kind==="tee"?49:44)-2;
          if(ny>=0&&ny<h) for(let y=0;y<7;y++) for(let x=-8;x<=8;x++){ const v=(x*x)/64+(y*y)/36; if(v<=0.62) P.set(nx+x,ny+y,shade(c,-0.45)); else if(v<=1) P.set(nx+x,ny+y,"#4a2f24"); else if(v<=1.5) P.set(nx+x,ny+y,st); }
          if(kind==="tee"){ const px=X(185), py=Y(70); if(py>0&&py<h-6){ for(let x=0;x<8;x++){ P.set(px+x,py,dk2); P.set(px+x,py+7,dk2);} for(let y=0;y<8;y++){ P.set(px,py+y,dk2); P.set(px+7,py+y,dk2);} for(let x=1;x<7;x++){ P.set(px+x,py+1,st); P.set(px+x,py+2,dk);}  } }
          else { for(let y=Y(50);y<Y(222);y+=6) if(y>1&&y<h-2){ P.rect(X(160)-1,y,2,2,"#fffaf2"); P.set(X(160)-1,y,dk2); } vl(X(160)+2,dk,false,Y(45),Y(222)); }
        } else { vl(X(160),dk,true,Y(60),Y(205)); }
      } else {
        // 소매: 바깥쪽 끝에 소맷단
        const left=r[0]+r[2]/2<160; const ex=left?1:w-2, dir=left?1:-1;
        vl(ex,dk2,false); vl(ex+dir,dk,false); vl(ex+dir*2,st,true); vl(ex+dir*3,dk,false);
        hl(h-2,dk,false);
      }
    } else if(kind==="pants"){
      const waist=r[3]<=32;
      if(waist){ P.rect(1,1,w-2,h-2,dk); hl(1,lt,false); for(let x=3;x<w-2;x+=6) P.rect(x,1,1,h-2,dk2); if(!back){ const bx=Math.round(w*0.82); P.rect(bx,Math.floor(h/2)-1,2,2,"#e9c46a"); } }
      else {
        // 허리 밴드가 포함된 접힌 조각
        if(Y(30)===0&&r[3]>100){ P.rect(1,1,w-2,Math.min(h-2,Y(60)),dk); for(let x=3;x<w-2;x+=6) P.rect(x,1,1,Y(60),dk2); }
        const sx="#f0b766";
        vl(2,sx,true,Y(62)); vl(w-3,sx,true,Y(62));
        // 주머니 곡선 (윗부분 바깥)
        const py=Y(64); if(py>1&&py<h-8){ const outer=r[0]<150?1:w-2, d=outer===1?1:-1; for(let k=0;k<7;k++) P.set(outer+d*(7-k),py+k,dk2); }
        // 앞섶
        if(!back){ const fx=r[0]+r[2]>=158&&r[0]+r[2]<=162?w-2:r[0]>=158&&r[0]<=162?1:-1; if(fx>0) vl(fx===1?3:w-4,dk2,false,Y(62),Y(110)); }
        // 밑단
        const cy=Y(230); if(cy>2&&cy<=h){ hl(cy-3,dk2,false); hl(cy-2,shade(base,-0.05),false); hl(cy-4,sx,true); }
      }
    } else if(kind==="towel"){
      const band=(y0,y1,col)=>{ const [a,b]=inY(y0,y1); for(let y=a;y<=b;y++) for(let x=1;x<w-1;x++) P.set(x,y,col); };
      band(67,72,"#fffaf2"); band(75,77,lt); band(183,185,lt); band(188,193,"#fffaf2");
      // 올 (위아래 끝 술)
      [Y(55),Y(205)-1].forEach(y=>{ if(y>=0&&y<h) for(let x=1;x<w-1;x+=2) P.set(x,y,dk); });
      // 파일 결
      for(let y=3;y<h-2;y+=4) for(let x=2+(y%8?0:2);x<w-2;x+=4) P.set(x,y,lt);
    }
    // 외곽선 + 하이라이트/그늘
    P.rect(0,0,w,1,O); P.rect(0,h-1,w,1,O); P.rect(0,0,1,h,O); P.rect(w-1,0,1,h,O);
    if(h>4) P.rect(1,1,w-2,1,back?base:lt);
  });
}

/* 장면 SVG 픽셀화: 움직이는 그룹(anim)은 따로, 나머지는 연속된 덩어리끼리 묶어 래스터.
   <text>는 픽셀 폰트(다젤) 그대로 벡터로 남긴다 */
function pxAttachT(g, B){
  B=B/pxD();
  const tx=[...g.children].filter(c=>c.tagName.toLowerCase()==="text"); const texts=tx.map(t=>t.outerHTML).join(""); tx.forEach(t=>t.remove());
  const markup=g.innerHTML; if(!markup.trim()){ g.innerHTML=texts; return; }
  const key="t"+B+":"+pxHash(markup), put=r=>{ g.innerHTML=pxImageTag(r)+texts; };
  const r=pxSprite(key, markup, pxMeasure(markup), B, {}, rr=>{ if(g._pxKey===key) put(rr); });
  g._pxKey=key; if(r) put(r); else g.innerHTML=markup+texts;
}
function pxifySVG(root, B, anim){
  const NS="http://www.w3.org/2000/svg", isA=el=>anim.some(s=>el.matches(s)), hasA=el=>anim.some(s=>el.querySelector(s));
  const walk=parent=>{ let run=[];
    const flush=()=>{ if(!run.length) return; const g=document.createElementNS(NS,"g"); parent.insertBefore(g,run[0]); run.forEach(c=>g.appendChild(c)); pxAttachT(g,B); run=[]; };
    [...parent.children].forEach(c=>{ const t=c.tagName.toLowerCase();
      if(t==="defs"||t==="style"){ flush(); return; }
      if(isA(c)){ flush(); if(hasA(c)) walk(c); else if(t==="g") pxAttachT(c,B); }
      else if(hasA(c)){ flush(); walk(c); }
      else run.push(c); });
    flush(); };
  walk(root);
}
