/* ---------- 로고 ---------- */
function logoSVG(w){
  const O="#4a2f24", T=(x,y,size,txt,fill,extra="")=>`<text x="${x}" y="${y}" font-size="${size}" font-family="Do Hyeon, 'Arial Rounded MT Bold', sans-serif" ${extra}
      stroke="${O}" stroke-width="${size*0.2}" stroke-linejoin="round" fill="${O}">${txt}</text>
    <text x="${x}" y="${y}" font-size="${size}" font-family="Do Hyeon, 'Arial Rounded MT Bold', sans-serif" ${extra} stroke="#fffaf2" stroke-width="${size*0.09}" stroke-linejoin="round" fill="#fffaf2">${txt}</text>
    <text x="${x}" y="${y}" font-size="${size}" font-family="Do Hyeon, 'Arial Rounded MT Bold', sans-serif" ${extra} fill="${fill}">${txt}</text>`;
  return `<svg class="logoSvg" viewBox="0 0 520 210" width="${w||520}" xmlns="http://www.w3.org/2000/svg">
    <g class="lgClock" transform="translate(98 112)">
      <ellipse cx="0" cy="82" rx="70" ry="10" fill="rgba(74,47,36,.16)"/>
      <path d="M-44 62 l-12 18 M44 62 l12 18" stroke="${O}" stroke-width="9" stroke-linecap="round"/>
      <g class="lgBell"><path d="M-74 -40 a26 26 0 0 1 40 -32 z" fill="#ffb3c1" stroke="${O}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M74 -40 a26 26 0 0 0 -40 -32 z" fill="#ffb3c1" stroke="${O}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M0 -76 v-12 M-12 -88 h24" stroke="${O}" stroke-width="6" stroke-linecap="round"/></g>
      <circle r="76" fill="#ff9f6b" stroke="${O}" stroke-width="6"/>
      <circle r="60" fill="#fffaf2" stroke="${O}" stroke-width="4"/>
      ${[...Array(12)].map((_,i)=>{const a=i*Math.PI/6;return `<circle cx="${(50*Math.sin(a)).toFixed(1)}" cy="${(-50*Math.cos(a)).toFixed(1)}" r="${i%3?2.2:3.6}" fill="#d9b9a0"/>`;}).join("")}
      ${T(-26,33,98,"5","#ff8a5c")}
      <path d="M24 -6 q6 4 12 0 M-36 -6 q6 4 12 0" stroke="${O}" stroke-width="3" fill="none" stroke-linecap="round" opacity="0"/>
    </g>
    ${T(188,100,70,"min","#8fb3d9")}
    ${T(184,182,96,"more","#ffb07a")}
    <g class="lgZ" fill="#a796c8" stroke="${O}" stroke-width="2.4" font-family="Do Hyeon, sans-serif" paint-order="stroke">
      <text x="340" y="70" font-size="34">z</text><text x="370" y="46" font-size="26">z</text><text x="394" y="28" font-size="20">z</text></g>
  </svg>`;
}

/* ---------- 오프닝 ---------- */
const OPEN={step:0,timers:[]};
function openSceneSVG(){
  const O="#4a2f24";
  const lk={...DEFAULT_LOOK};
  return `<svg viewBox="0 0 960 540" preserveAspectRatio="xMidYMid slice" class="opSvg">
    <defs><linearGradient id="opSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd9b8"/><stop offset="1" stop-color="#fff1dc"/></linearGradient></defs>
    <rect width="960" height="540" fill="#f6e3cf"/>
    <rect y="0" width="960" height="380" fill="#f9ead8"/>
    ${[...Array(24)].map((_,i)=>`<rect x="${i*40}" y="0" width="20" height="380" fill="#f4dfc8" opacity=".6"/>`).join("")}
    <rect y="380" width="960" height="160" fill="#e7c49c"/>${[...Array(8)].map((_,i)=>`<path d="M0 ${392+i*20} H960" stroke="#d9b088" stroke-width="2"/>`).join("")}
    <rect y="372" width="960" height="12" fill="#fff4e4" stroke="${O}" stroke-width="3"/>
    <g transform="translate(560 60)"><rect width="250" height="190" rx="10" fill="#ffe2c4" stroke="${O}" stroke-width="6"/><rect x="3" y="100" width="244" height="87" fill="#fff0dc"/>
      <g class="opSun"><circle cx="70" cy="160" r="34" fill="#ffc37a"/></g>
      <path d="M125 0 v190 M0 95 h250" stroke="${O}" stroke-width="5"/>
      <path d="M-14 -10 h278" stroke="${O}" stroke-width="10" stroke-linecap="round"/>
      <path d="M-6 -6 q30 120 6 214 l-24 0 q16 -110 -4 -214z" fill="#f7a8c0" stroke="${O}" stroke-width="4"/>
      <path d="M256 -6 q-30 120 -6 214 l24 0 q-16 -110 4 -214z" fill="#f7a8c0" stroke="${O}" stroke-width="4"/></g>
    <g transform="translate(120 70)"><rect width="120" height="90" rx="8" fill="#fff8ee" stroke="${O}" stroke-width="4"/><rect x="12" y="12" width="96" height="66" rx="4" fill="#bfe0d0"/><circle cx="60" cy="48" r="20" fill="#ffd36b"/></g>
    <!-- 침대 -->
    <g transform="translate(110 250)">
      <rect x="-10" y="0" width="40" height="190" rx="14" fill="#c9926b" stroke="${O}" stroke-width="5"/>
      <rect x="20" y="120" width="460" height="64" rx="14" fill="#d9a77c" stroke="${O}" stroke-width="5"/>
      <rect x="20" y="96" width="460" height="40" rx="16" fill="#fffaf2" stroke="${O}" stroke-width="5"/>
      <rect x="40" y="66" width="130" height="46" rx="20" fill="#fff" stroke="${O}" stroke-width="5"/>
      <g class="opSleeper" transform="translate(178 98) rotate(-90) scale(1.05)">${pcSVG("front",0,"lie",lk)}</g>
      <path class="opBlanket" d="M150 100 C160 34 300 22 380 44 C440 60 470 78 474 110 L474 130 L150 130 Z" fill="#9ec6e8" stroke="${O}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M172 80 C210 52 300 44 380 62" fill="none" stroke="#c8e0f3" stroke-width="6" stroke-linecap="round"/>
      ${[...Array(6)].map((_,i)=>`<circle cx="${200+i*45}" cy="${100+(i%2)*10}" r="5" fill="#fffaf2" opacity=".8"/>`).join("")}
      <g class="opHand"><path d="M200 60 q-6 -40 30 -52" fill="none" stroke="${O}" stroke-width="18" stroke-linecap="round"/><path d="M200 60 q-6 -40 30 -52" fill="none" stroke="#34446e" stroke-width="12" stroke-linecap="round"/><circle cx="232" cy="6" r="9" fill="#fbe4d6" stroke="${O}" stroke-width="3"/></g>
    </g>
    <!-- 협탁 + 알람 -->
    <g transform="translate(610 300)">
      <rect x="0" y="40" width="150" height="110" rx="12" fill="#e6b98c" stroke="${O}" stroke-width="5"/><rect x="18" y="80" width="114" height="10" rx="5" fill="#c9926b"/><circle cx="75" cy="112" r="6" fill="${O}"/>
      <g class="opClock" transform="translate(75 2)">
        <circle cx="-22" cy="-28" r="12" fill="#ffb3c1" stroke="${O}" stroke-width="4"/><circle cx="22" cy="-28" r="12" fill="#ffb3c1" stroke="${O}" stroke-width="4"/>
        <circle r="34" fill="#ff9f6b" stroke="${O}" stroke-width="5"/><circle r="26" fill="#fffaf2" stroke="${O}" stroke-width="3"/>
        <text x="0" y="8" text-anchor="middle" font-family="Do Hyeon" font-size="20" fill="${O}">07:00</text>
        <path d="M-22 30 l-8 10 M22 30 l8 10" stroke="${O}" stroke-width="5" stroke-linecap="round"/></g>
      <g class="opRing" font-family="Do Hyeon" font-size="34" fill="#ff6b6b" stroke="${O}" stroke-width="2" paint-order="stroke">
        <text x="-10" y="-56" transform="rotate(-12)">따르릉!</text><path d="M128 -40 l18 -12 M134 -20 l22 -2 M18 -46 l-16 -14" stroke="#ff6b6b" stroke-width="5" stroke-linecap="round"/></g>
    </g>
    <g class="opTalk" transform="translate(230 200)"><path d="M0 0 h210 q16 0 16 16 v40 q0 16 -16 16 h-150 l-26 22 l4 -22 h-38 q-16 0 -16 -16 v-40 q0 -16 16 -16z" fill="#fffaf2" stroke="${O}" stroke-width="4"/>
      <text x="105" y="48" text-anchor="middle" font-family="Do Hyeon" font-size="34" fill="${O}">5분만 더…</text></g>
    <g class="opZ" font-family="Do Hyeon" fill="#a796c8" stroke="${O}" stroke-width="2" paint-order="stroke"><text x="200" y="250" font-size="40">Z</text><text x="236" y="216" font-size="30">z</text><text x="262" y="190" font-size="22">z</text></g>
  </svg>`;
}
function startOpening(){
  show("open"); OPEN.step=0; OPEN.timers.forEach(clearTimeout); OPEN.timers=[];
  const el=$("#scrOpen"); el.className="scr on";
  $("#opScene").innerHTML=openSceneSVG(); $("#opLogo").innerHTML=logoSVG(470);
  pxifySVG($("#opScene svg"), 4, [".opHand",".opClock",".opRing",".opTalk",".opZ",".opSun"]); pxLogo($("#opLogo svg"), 470);
  const at=(ms,c)=>OPEN.timers.push(setTimeout(()=>{ el.classList.add(c); if(c==="s1") ring(); if(c==="s2"){ stopRing(); try{sfx.pop();}catch(e){} } },ms));
  at(200,"s1"); at(2600,"s2"); at(4300,"s3"); at(5200,"s4");
}
let ringIv=null;
function ring(){ stopRing(); ringIv=setInterval(()=>{ if(AC&&AC.state==="running"){ try{ sfx.tone(1250,.07,"square",.025); setTimeout(()=>sfx.tone(1250,.07,"square",.025),110);}catch(e){} } },420); }
function stopRing(){ clearInterval(ringIv); ringIv=null; }
function openTap(){
  try{ AC=AC||new AudioContext(); if(AC.state==="suspended") AC.resume(); }catch(e){}
  const el=$("#scrOpen");
  if(!el.classList.contains("s4")){ OPEN.timers.forEach(clearTimeout); stopRing(); ["s1","s2","s3","s4"].forEach(c=>el.classList.add(c)); el.classList.add("skip"); return; }
  stopRing(); renderTitle(); show("title");
}

/* ---------- 캐릭터 만들기 ---------- */
const MAKE={mode:"full", look:{...DEFAULT_LOOK}, face:"front", iv:null, t:0};
function openMake(mode){
  MAKE.mode=mode; MAKE.look={...DEFAULT_LOOK}; MAKE.face="front";
  show("make"); renderMake();
  clearInterval(MAKE.iv); MAKE.iv=setInterval(()=>{ if(APP.screen!=="make"){ clearInterval(MAKE.iv); return; } MAKE.t+=0.1; drawMakePreview(); },100);
}
function drawMakePreview(){
  const p=$("#mkPrev"); if(!p) return;
  const bl=MAKE.face!=="back"&&(MAKE.t%4.6)<0.14, svg=`<svg viewBox="-70 -172 140 182">${pcSVG(MAKE.face,bl?4.65:1.2,"stand",MAKE.look)}</svg>`;
  if(p._k===svg) return; const im=pxReadyImg(svg,0,340,4);
  if(im){ p._k=svg; p.innerHTML=im; } else if(!p.querySelector("img")) p.innerHTML=pxSVGImg(svg,0,340,4);
}
function headThumb(lk){ return pxSVGImg(`<svg viewBox="-58 -164 116 106">${pcSVG("front",1.2,"stand",lk)}</svg>`,0,56,2); }
// 로고: 그림은 픽셀, 글씨는 픽셀 폰트 벡터
function pxLogo(svg, w){ if(svg) pxifySVG(svg, Math.max(3,Math.round(4*520/w)), [".lgBell",".lgZ"]); }
function renderMake(){
  const L=MAKE.look, sw=(k,arr,fn)=>arr.map((v,i)=>`<button class="sw ${L[k]===i?"on":""}" data-k="${k}" data-v="${i}" style="background:${fn(v)}" aria-label="${v[1]||v.n}" title="${v[1]||v.n}"></button>`).join("");
  $("#mkOpts").innerHTML=`
    <div class="mkRow"><h4>성별</h4><div class="seg">${LOOK_OPT.sex.map(([v,n])=>`<button class="${L.sex===v?"on":""}" data-k="sex" data-v="${v}">${n}</button>`).join("")}</div></div>
    <div class="mkRow"><h4>머리 모양</h4><div class="hairs">${LOOK_OPT.hair[L.sex].map(([v,n])=>`<button class="hairb ${L.hair===v?"on":""}" data-k="hair" data-v="${v}">${headThumb({...L,hair:v,acc:"none"})}<span>${n}</span></button>`).join("")}</div></div>
    <div class="mkRow"><h4>머리색</h4><div class="sws">${sw("hc",LOOK_OPT.hc,v=>v[0])}</div></div>
    <div class="mkRow"><h4>옷</h4><div class="sws">${LOOK_OPT.outfit.map((o,i)=>`<button class="sw two ${L.outfit===i?"on":""}" data-k="outfit" data-v="${i}" title="${o.n}" aria-label="${o.n}" style="background:linear-gradient(${o.top} 0 60%,${o.pants} 60%)"></button>`).join("")}</div>
      <h4 class="sub">피부</h4><div class="sws">${sw("skin",LOOK_OPT.skin,v=>v[0])}</div></div>
    <div class="mkRow"><h4>소품</h4><div class="seg acc">${LOOK_OPT.acc.map(([v,n])=>`<button class="${L.acc===v?"on":""}" data-k="acc" data-v="${v}">${n}</button>`).join("")}</div></div>`;
  $("#mkMode").textContent=CFG.MODES[MAKE.mode].name;
  drawMakePreview();
}
function makeClick(e){
  const b=e.target.closest("button"); if(!b) return;
  if(b.dataset.k){ const k=b.dataset.k, raw=b.dataset.v, v=["hc","outfit","skin"].includes(k)?+raw:raw;
    MAKE.look[k]=v; if(k==="sex") MAKE.look.hair=LOOK_OPT.hair[v][0][0];
    try{sfx.tick();}catch(e){} renderMake(); return; }
  if(b.id==="mkRand"){ const pick=a=>a[Math.floor(Math.random()*a.length)], sex=pick(["f","m"]);
    MAKE.look={sex, hair:pick(LOOK_OPT.hair[sex])[0], hc:Math.floor(Math.random()*5), outfit:Math.floor(Math.random()*5), skin:Math.floor(Math.random()*3), acc:pick(LOOK_OPT.acc)[0]};
    try{sfx.pop();}catch(e){} renderMake(); return; }
  if(b.id==="mkTurn"){ MAKE.face=MAKE.face==="front"?"back":"front"; drawMakePreview(); return; }
  if(b.id==="mkBack"){ show("title"); return; }
  if(b.id==="mkGo"){ clearInterval(MAKE.iv); startGame(MAKE.mode,false,{...MAKE.look}); }
}
