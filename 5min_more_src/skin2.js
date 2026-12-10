// 2차 스킨: 픽셀 아트 상품 이미지 · 픽셀 주방 · 픽셀 싱크대 · 숙련도 표기
const fs=require('fs');const F=__dirname+'/minigames_p.js';let s=fs.readFileSync(F,'utf8');
const rep=(a,b,all)=>{const n=s.split(a).length-1;if(!n)throw new Error('missing: '+a.slice(0,90));if(n>1&&!all)throw new Error('dup: '+a.slice(0,90));s=s.split(a).join(b);};
const cut=(from,to,b,keepTo)=>{const i=s.indexOf(from);if(i<0)throw new Error('cut from: '+from.slice(0,60));const j=s.indexOf(to,i);if(j<0)throw new Error('cut to: '+to.slice(0,60));s=s.slice(0,i)+b+s.slice(keepTo?j:j+to.length);};
const O='#4a2f24', PXF=`font-family:"Galmuri11","Do Hyeon",sans-serif`;

/* 숙련도 표기: T1/T2/T3 → 신입/숙련/베테랑 */
s=s.replace(/tiers: \["T1 ([^"]+)", "T2 ([^"]+)", "T3 ([^"]+)"\]/g,'tiers: ["$1", "$2", "$3"]');
s=s.replace(/"T2: /g,'"숙련: ').replace(/"T3: /g,'"베테랑: ');

/* ---------- 편의점: 상품 픽셀 이미지 ---------- */
rep('<button class="prod" style="background:${p[2]}" data-p="${p[0]}">${p[1]}</button>',
    '<button class="prod" style="background:${p[2]}" data-p="${p[0]}">${pixImg(p[0], 44)}<span>${p[1]}</span></button>');
rep('${hide ? "?" : txt}</div>`','${hide ? "?" : k.order.map(p => `<span class="oi">${pixImg(p, 36)}${p === "dosirak" && T.heat ? "<em>데워서</em>" : ""}</span>`).join("")}</div>`');
rep('<div class="bubble ${hide ? "q" : ""}','<div title="${txt}" class="bubble ${hide ? "q" : ""}');
rep('`<button style="background:${PC[x.p]}" data-i="${i}" title="눌러서 빼기">${PN[x.p]}${x.p === "dosirak" && T.heat ? (x.hot ? " 따뜻" : " 차가움") : ""} ✕</button>`',
    '`<button style="background:${PC[x.p]}" data-i="${i}" title="${PN[x.p]} · 눌러서 빼기">${pixImg(x.p, 28)}${x.p === "dosirak" && T.heat ? (x.hot ? "<em>♨</em>" : "<em>❄</em>") : ""}<i>✕</i></button>`');
rep('background:repeating-linear-gradient(90deg,transparent 0 120px,rgba(158,198,232,.25) 120px 124px)}',
    'background:linear-gradient(rgba(255,250,242,.5),rgba(255,250,242,.5)),url(${pixShelfURL()}) repeat 0 6px/288px 240px;image-rendering:pixelated}');
rep('<div class="counter"><div class="tray" id="tray"></div>','<div class="counter">${pixImg("register", 60, "reg")}<div class="tray" id="tray"></div>');
rep('      .counter{display:flex;flex-wrap:wrap;gap:10px;align-items:center}',
`      .counter{display:flex;flex-wrap:wrap;gap:10px;align-items:center}
      .sto img.px{image-rendering:pixelated;display:block}
      .sto .prod{display:flex;flex-direction:column;align-items:center;gap:2px;padding:6px 4px!important;border-radius:8px!important;${PXF};font-size:14px!important}
      .sto .prod img{filter:drop-shadow(0 2px 0 rgba(74,47,36,.25))}
      .sto .bubble{display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:2px;border-radius:10px!important;min-height:54px!important}
      .sto .bubble .oi{display:flex;flex-direction:column;align-items:center;font-size:10px;${PXF};line-height:1}
      .sto .bubble .oi em{font-style:normal;color:#e8575a}
      .sto .tray button{display:flex;align-items:center;gap:2px;padding:2px 6px!important;border-radius:8px!important}
      .sto .tray button em{font-style:normal;font-size:13px}.sto .tray button i{font-style:normal;font-size:11px;opacity:.6;margin-left:2px}
      .sto .reg{filter:drop-shadow(0 3px 0 rgba(74,47,36,.25))}
      .sto .cust{background:linear-gradient(transparent 70%,rgba(255,250,242,.0))}`);
rep('.sto .queue{display:flex;gap:12px;align-items:flex-end;min-height:200px;padding:8px;','.sto .queue{display:flex;gap:12px;align-items:flex-end;min-height:200px;padding:8px 14px;');

/* ---------- 요리: 픽셀 주방 ---------- */
cut('      .ck{display:grid;','      .ckmsg{min-height:24px;font-size:15px}',
`      .ck{display:grid;grid-template-columns:210px minmax(0,1fr);gap:14px;padding:14px;color:${O};border:3px solid ${O};border-radius:14px;box-shadow:0 5px 0 #c79a72;
          background:linear-gradient(transparent calc(100% - 56px),#e6b98c calc(100% - 56px),#e6b98c calc(100% - 52px),#d6a46e calc(100% - 52px)),
          linear-gradient(#cfe5da 3px,transparent 3px) 0 0/30px 30px,linear-gradient(90deg,#cfe5da 3px,#eef8f3 3px) 0 0/30px 30px}
      .ck img.px{image-rendering:pixelated;display:block}
      .rc{background:#fffaf0;background-image:repeating-linear-gradient(transparent 0 25px,#f0dcc4 25px 27px);color:${O};border:3px solid ${O};border-radius:6px;padding:16px 12px 10px;box-shadow:4px 4px 0 rgba(74,47,36,.25);transform:rotate(-1.5deg);position:relative;${PXF}}
      .rc::before{content:"";position:absolute;left:50%;top:-10px;width:60px;height:18px;margin-left:-30px;background:rgba(255,179,193,.85);border:2px solid ${O};transform:rotate(3deg)}
      .rc h3{font-size:22px;margin-bottom:6px;${PXF}}.rc ol{margin:0;padding-left:0;list-style:none;line-height:27px;font-size:14px}
      .rc li{display:flex;align-items:center;gap:5px;padding:0 4px}.rc li img{width:20px;height:20px}
      .rc li.now{background:#ffe08a;outline:2px solid ${O}}.rc li.ok{text-decoration:line-through;opacity:.45}
      .rc li::before{content:"□";font-size:12px}.rc li.ok::before{content:"■"}.rc li.now::before{content:"▶"}
      .stove{position:relative;display:flex;flex-direction:column;align-items:center;gap:6px;padding:4px 6px}
      .potwrap{position:relative;width:220px;height:170px;margin-top:40px}
      .pot{position:absolute;left:10px;bottom:38px;width:200px;height:120px;background:url(\${pixPotURL()}) no-repeat bottom/200px 120px;image-rendering:pixelated}
      .pot .in{position:absolute;left:26px;right:26px;top:-14px;height:40px;overflow:visible}
      .pot .in img.ing{position:absolute;width:36px;height:36px;bottom:0;filter:drop-shadow(0 2px 0 rgba(74,47,36,.3))}
      .pot .wave{position:absolute;left:22px;right:22px;top:12px;height:10px;background:#9ec6e8;border:3px solid ${O};opacity:0}
      .pot.wet .wave{opacity:1}
      .pot.burnt{filter:sepia(.6) brightness(.7)}
      .pot .steam{position:absolute;left:50px;top:-56px;width:100px;height:50px;opacity:0;background:url(\${pixURL("steam")}) no-repeat center/100px 50px;image-rendering:pixelated;animation:stm 1s steps(4) infinite}
      .pot.hot .steam{opacity:1}@keyframes stm{to{transform:translateY(-12px);opacity:.2}}
      .burner{position:absolute;left:0;bottom:0;width:220px;height:60px}
      .burner img{position:absolute;inset:0;width:220px;height:60px}.burner .on{opacity:0}
      .pot.hot + .burner .on{opacity:1}
      .hgauge{width:300px;height:22px;background:#fff;border:3px solid ${O};position:relative;overflow:hidden;box-shadow:3px 3px 0 rgba(74,47,36,.25)}
      .hgauge .z{position:absolute;top:0;bottom:0;background:repeating-linear-gradient(90deg,#8fd3b4 0 6px,#a8dcc0 6px 12px)}
      .hgauge .v{position:absolute;left:0;top:0;bottom:0;background:repeating-linear-gradient(90deg,#ff9a5c 0 6px,#ffb38f 6px 12px);border-right:3px solid ${O}}
      .shelf2{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px;width:100%}
      .shelf2 button{display:flex;flex-direction:column;align-items:center;gap:0;padding:3px 2px!important;min-height:0!important;color:${O};${PXF};font-size:13px;border:3px solid ${O}!important;border-radius:6px!important;box-shadow:0 3px 0 rgba(74,47,36,.35)}
      .shelf2 button img{width:34px;height:34px}
      .fire{background:#ff9a5c;color:#fff;border:3px solid ${O}!important;border-radius:6px!important;box-shadow:0 4px 0 #b85d31!important;text-shadow:2px 2px 0 rgba(74,47,36,.35);${PXF};font-size:18px;width:300px;min-height:40px!important;user-select:none;touch-action:none}
      .fire.on{background:#ff7a4a;transform:translateY(3px);box-shadow:0 1px 0 #b85d31!important}
      .fire:disabled{background:#e6dccc;color:#a39484;box-shadow:0 4px 0 #c9b9a6!important;text-shadow:none}
`,true);
rep('<div class="stove"><div class="pot" id="pot"><div class="steam"></div><div class="in" id="pin"></div></div>',
    '<div class="stove"><div class="potwrap"><div class="pot" id="pot"><div class="steam"></div><div class="wave"></div><div class="in" id="pin"></div></div><div class="burner"><img class="px off" src="${pixStoveURL(0)}"><img class="px on" src="${pixStoveURL(1)}"></div></div>');
rep('`<button data-g="${k}" style="background:${c}">${n}</button>`','`<button data-g="${k}" style="background:${c}">${pixImg(k, 34)}${n}</button>`');
rep('${s.startsWith("HEAT:") ? "불 · " + s.slice(5) : ING[s][0] + " 넣기"}','${s.startsWith("HEAT:") ? "🔥 " + s.slice(5) : pixImg(s, 20) + ING[s][0] + " 넣기"}');
cut('        for (let k = 0; k < n; k++) $("#pin").insertAdjacentHTML("beforeend", step === "water"','        api.sfx.pop(); advance();',
`        if (step === "water") $("#pot").classList.add("wet");
        else { const cnt = $("#pin").children.length; $("#pin").insertAdjacentHTML("beforeend", \`<img class="px ing" src="\${pixURL(step)}" style="left:\${(cnt * 37 + 4) % 120}px;bottom:\${(cnt % 2) * 10}px;transform:rotate(\${api.rnd(-14, 14)}deg)">\`); }
`,true);
rep('function newDish() { rec = api.pick(RECIPES); si = 0; heat = 0; $("#pin").innerHTML = "";','function newDish() { rec = api.pick(RECIPES); si = 0; heat = 0; $("#pin").innerHTML = ""; $("#pot").classList.remove("wet", "burnt");');
rep('$("#pin").innerHTML = `<i style="left:0;right:0;bottom:0;height:70%;border-radius:0;background:#6b4a3a"></i>`;','$("#pot").classList.add("burnt");');
rep('api.floatText($(".stove"), 140, 40, "완성!", "#ffd23f");','api.floatText($(".stove"), 120, 10, "완성!", "#ff9a5c");');

/* ---------- 설거지: 픽셀 싱크대 ---------- */
rep('const cv = root.querySelector("canvas"), cx = cv.getContext("2d"), W = cv.width, H = cv.height, CX = W/2, CY = H/2 + 6, R = 170;',
    'const cv = root.querySelector("canvas"), PXC = pixCanvas(cv, 3), cx = PXC.cx, W = cv.width, H = cv.height, CX = W/2, CY = H/2 + 20, R = 140;');
rep('let raf; (function loop() { draw(); raf = requestAnimationFrame(loop); })();','let raf; (function loop() { draw(); PXC.blit(); raf = requestAnimationFrame(loop); })();');
cut('      cx.clearRect(0, 0, W, H);','      const off = D.flash',
`      const rr = (x, y, w, h, r, fill, lw) => { cx.fillStyle = fill; cx.beginPath(); cx.roundRect(x, y, w, h, r); cx.fill(); if (lw) { cx.strokeStyle = "${O}"; cx.lineWidth = lw; cx.stroke(); } };
      // 조리대(원목) + 타일 벽
      cx.fillStyle = "#efd6b4"; cx.fillRect(0, 0, W, H);
      for (let y = 48; y < H; y += 33) { cx.fillStyle = "#e2c39c"; cx.fillRect(0, y, W, 3); for (let x = (y / 33 % 2) * 90; x < W; x += 180) cx.fillRect(x, y - 30, 3, 30); }
      cx.fillStyle = "#e3f3ea"; cx.fillRect(0, 0, W, 40); cx.fillStyle = "#c5e2d3"; for (let x = 0; x < W; x += 40) cx.fillRect(x, 0, 3, 40); cx.fillRect(0, 18, W, 3);
      cx.fillStyle = "${O}"; cx.fillRect(0, 40, W, 4);
      // 싱크볼
      const bx = CX - 210, by = 58, bw = 420, bh = 370;
      rr(bx - 10, by - 10, bw + 20, bh + 20, 34, "#d9e0e6", 6);
      const sg = cx.createLinearGradient(0, by, 0, by + bh); sg.addColorStop(0, "#b7c3ce"); sg.addColorStop(1, "#dbe3ea");
      rr(bx + 8, by + 8, bw - 16, bh - 16, 26, sg, 4);
      cx.fillStyle = "rgba(158,198,232,.55)"; cx.beginPath(); cx.roundRect(bx + 14, by + 60, bw - 28, bh - 74, 22); cx.fill();
      for (let i = 0; i < 6; i++) { cx.fillStyle = "rgba(255,255,255,.55)"; cx.fillRect(bx + 40 + i * 64, by + 80 + (i % 3) * 90, 34, 6); }
      cx.fillStyle = "${O}"; cx.beginPath(); cx.arc(bx + bw - 60, by + bh - 50, 18, 0, 7); cx.fill(); cx.fillStyle = "#8e98a8"; cx.beginPath(); cx.arc(bx + bw - 60, by + bh - 50, 13, 0, 7); cx.fill();
      cx.fillStyle = "${O}"; cx.fillRect(bx + bw - 72, by + bh - 52, 24, 4); cx.fillRect(bx + bw - 62, by + bh - 62, 4, 24);
      // 수도꼭지
      rr(CX - 70, 30, 140, 34, 14, "#e6ebef", 5); rr(CX - 14, 46, 28, 64, 10, "#c5ccd6", 5); rr(CX - 22, 100, 44, 22, 8, "#e6ebef", 5);
      rr(CX - 110, 28, 36, 36, 18, "#ff9fa8", 5); rr(CX + 74, 28, 36, 36, 18, "#9ec6e8", 5);
      // 왼쪽: 세제 · 수세미
      rr(34, 92, 76, 130, 22, "#ffb3c1", 5); rr(50, 120, 44, 56, 8, "#fffaf2", 3); cx.fillStyle = "#f27a86"; cx.fillRect(60, 138, 24, 6); cx.fillRect(60, 152, 16, 6);
      rr(58, 64, 28, 34, 6, "#fffaf2", 5); rr(70, 46, 30, 16, 6, "#fffaf2", 5);
      rr(26, 270, 98, 62, 12, "#ffe08a", 5); rr(26, 310, 98, 22, 8, "#8fd3b4", 5);
      cx.fillStyle = "rgba(255,255,255,.8)"; [[44, 286], [70, 280], [96, 290]].forEach(([a, b]) => { cx.beginPath(); cx.arc(a, b, 6, 0, 7); cx.fill(); });
      // 오른쪽: 건조대
      const rx = W - 148, ry = 120;
      rr(rx, ry + 250, 136, 24, 8, "#c5ccd6", 5);
      for (let i = 0; i < 7; i++) { cx.fillStyle = "${O}"; cx.fillRect(rx + 10 + i * 19, ry + 150, 5, 104); cx.fillStyle = "#e6ebef"; cx.fillRect(rx + 11 + i * 19, ry + 151, 3, 102); }
      D.rack.forEach((c, i) => { cx.fillStyle = "#fffaf2"; cx.strokeStyle = "${O}"; cx.lineWidth = 5; cx.beginPath(); cx.ellipse(rx + 20 + i * 22, ry + 190, 11, 62, 0, 0, 7); cx.fill(); cx.stroke(); cx.strokeStyle = c; cx.lineWidth = 5; cx.beginPath(); cx.ellipse(rx + 20 + i * 22, ry + 190, 6, 52, 0, 0, 7); cx.stroke(); });
      for (let i = D.rack.length; i < 5; i++) { cx.strokeStyle = "rgba(74,47,36,.2)"; cx.setLineDash([8, 8]); cx.lineWidth = 3; cx.beginPath(); cx.ellipse(rx + 20 + i * 22, ry + 190, 11, 62, 0, 0, 7); cx.stroke(); cx.setLineDash([]); }
`,true);
rep('cx.fillStyle = "rgba(74,47,36,.16)"; cx.beginPath(); cx.ellipse(CX + 8, CY + 14','cx.fillStyle = "rgba(74,47,36,.22)"; cx.beginPath(); cx.ellipse(CX + 10, CY + 16');
// 접시 테두리 무늬
rep('cx.strokeStyle = D.spots.rim; cx.lineWidth = 5; cx.beginPath(); cx.ellipse(CX, CY, R - 11, (R - 11)*.92, 0, 0, 7); cx.stroke();',
    'cx.strokeStyle = D.spots.rim; cx.lineWidth = 7; cx.beginPath(); cx.ellipse(CX, CY, R - 13, (R - 13)*.92, 0, 0, 7); cx.stroke(); cx.fillStyle = D.spots.rim; for (let k = 0; k < 16; k++) { const a = k / 16 * Math.PI * 2; cx.beginPath(); cx.arc(CX + Math.cos(a) * (R - 26), CY + Math.sin(a) * (R - 26) * .92, 4, 0, 7); cx.fill(); }');


/* ---------- 3차: 남은 미니게임 픽셀화 ---------- */
// 지옥철 · 배달: 캔버스를 낮은 해상도로 그린 뒤 확대
rep('const cv = root.querySelector("canvas"), cx = cv.getContext("2d"), W = cv.width, H = cv.height;','const cv = root.querySelector("canvas"), PXC = pixCanvas(cv, 2), cx = PXC.cx, W = cv.width, H = cv.height;');
rep('last = now; step(dt); draw(); raf = requestAnimationFrame(loop); })();','last = now; step(dt); draw(); PXC.blit(); raf = requestAnimationFrame(loop); })();');
rep('const cv = root.querySelector("canvas"), cx = cv.getContext("2d"), ol = root.querySelector("#ol");','const cv = root.querySelector("canvas"), PXC = pixCanvas(cv, 2), cx = PXC.cx, ol = root.querySelector("#ol");');
rep('if (step(dt)) return api.end(result()); draw(); raf = requestAnimationFrame(loop); })();','if (step(dt)) return api.end(result()); draw(); PXC.blit(); raf = requestAnimationFrame(loop); })();');
rep('<span style="display:flex;align-items:center;gap:6px;background:#fffaf2;color:#4a2f24;border:2.5px solid #4a2f24;border-radius:12px;','<span style="display:flex;align-items:center;gap:6px;background:#fffaf2;color:#4a2f24;border:3px solid #4a2f24;border-radius:3px;box-shadow:3px 3px 0 rgba(74,47,36,.3);',true);

// 빨래: 빨래판 · 바구니 · 개어 둔 옷 픽셀
rep('      @media(max-width:0px){.lw{grid-template-columns:1fr}',`      .lw .board{border-radius:4px;box-shadow:5px 5px 0 #c79a72;background:#fffaf2 repeating-linear-gradient(0deg,transparent 0 21px,#f3e3cc 21px 24px)}
      .lw .basket{border-radius:4px 4px 14px 14px;background:repeating-linear-gradient(90deg,#f1c99c 0 6px,#e6b98c 6px 12px),#f1c99c;background-blend-mode:multiply}
      .lw .stack i{border-radius:2px;border-width:3px}
      .lw .board .r{border-radius:3px!important;box-shadow:inset 0 0 0 3px #4a2f24,inset 0 6px 0 rgba(255,255,255,.35),inset 0 -6px 0 rgba(0,0,0,.08)!important;background-image:repeating-linear-gradient(0deg,rgba(74,47,36,.07) 0 3px,transparent 3px 9px),repeating-linear-gradient(90deg,rgba(255,255,255,.12) 0 3px,transparent 3px 12px)!important}
      .lw .board .fp .r{box-shadow:inset 0 0 0 3px #4a2f24,inset 0 6px 0 rgba(255,255,255,.35),5px 5px 0 rgba(74,47,36,.2)!important}
      .lw .side{font-family:"Do Hyeon"}
      @media(max-width:0px){.lw{grid-template-columns:1fr}`);
// 화분: 식물·화분·물뿌리개 픽셀, 창문은 각진 픽셀 창틀
rep('      @media(max-width:0px){.pw{grid-template-columns:repeat(2,minmax(0,1fr))}}',`      .pw{border-radius:6px!important;box-shadow:5px 5px 0 #c79a72!important;background:linear-gradient(#fff6e6 0 62%,#4a2f24 62% calc(62% + 3px),#e6b98c calc(62% + 3px) 100%)!important}
      .pw::before{border-radius:0!important;border-width:8px!important;background:linear-gradient(90deg,transparent calc(50% - 4px),#fffaf2 calc(50% - 4px) calc(50% + 4px),transparent calc(50% + 4px)),linear-gradient(#bfe3f5,#e3f3fb)!important}
      .gauge{border-radius:2px!important;border-width:3px!important}.gauge .lv{background:repeating-linear-gradient(90deg,#8fc6ea 0 6px,#a8d4f0 6px 12px)!important}
      .pt label{border-radius:3px!important;border:3px solid #4a2f24!important;box-shadow:3px 3px 0 rgba(74,47,36,.25)}
      .pt .drops{border-radius:0!important;background:repeating-linear-gradient(180deg,#5aa9e6 0 6px,transparent 6px 12px)!important;width:12px!important;box-shadow:12px 6px 0 -0px rgba(90,169,230,.6)}
      @media(max-width:0px){.pw{grid-template-columns:repeat(2,minmax(0,1fr))}}`);
// 택배: 크래프트 박스 픽셀 이미지 · 각진 레인 · 픽셀 벨트
rep('      .banner{position:absolute;left:50%;top:40%;',`      .pc{border-radius:6px!important;box-shadow:5px 5px 0 #c79a72!important}
      .belt{border-radius:3px!important;box-shadow:inset 0 -10px 0 #a69dbd,inset 0 10px 0 #8e84a8!important}
      .belt::before{background:repeating-linear-gradient(90deg,#d2cbe2 0 24px,#4a2f24 24px 27px,#c6bed9 27px 51px,#4a2f24 51px 54px)!important}
      .box{border:0!important;border-radius:0!important;background:url(\${pixBoxURL()}) no-repeat 0 0/110px 94px!important;image-rendering:pixelated;box-shadow:none!important;filter:drop-shadow(0 4px 0 rgba(74,47,36,.3))}
      .box::before{display:none}
      .box .lb{border-radius:2px!important;border-width:2px!important;bottom:8px!important;top:auto}
      .box .tag{border-radius:0!important;top:-6px!important;left:6px!important;right:auto!important;width:20px;height:16px!important;border:2px solid #4a2f24;z-index:3}
      .box.drag{filter:drop-shadow(0 12px 0 rgba(74,47,36,.3))}
      .lane{border-radius:4px!important;box-shadow:4px 4px 0 #c79a72!important}
      .lane b{border-radius:3px!important;border-width:3px!important}
      .lane .hole{border-radius:2px!important;border-width:3px!important;background:repeating-linear-gradient(90deg,#8d6b4b 0 8px,#7a5a3c 8px 16px)!important}
      .banner{position:absolute;left:50%;top:40%;`);

/* ---------- 4차: 진짜 픽셀 (팔레트 스냅 · 스프라이트) ---------- */
const sec=(a,b)=>{const i=s.indexOf(a), j=b?s.indexOf(b,i):s.length; return s.slice(i,j);};
const palOf=t=>JSON.stringify([...new Set((t.match(/#[0-9a-fA-F]{6}\b/g)||[]).map(x=>x.toLowerCase()))].concat(["#4a2f24","#ffffff","#fffaf2"]));
{ const P1=palOf(sec('id: "dish"','id: "laundry"')), P2=palOf(sec('id: "subway"','id: "store"')), P3=palOf(sec('id: "delivery"'));
  rep('PXC = pixCanvas(cv, 3), cx = PXC.cx, W = cv.width, H = cv.height, CX','PXC = pixCanvas(cv, 3, '+P1+'), cx = PXC.cx, W = cv.width, H = cv.height, CX');
  rep('PXC = pixCanvas(cv, 2), cx = PXC.cx, W = cv.width, H = cv.height;','PXC = pixCanvas(cv, 2, '+P2+'), cx = PXC.cx, W = cv.width, H = cv.height;');
  rep('PXC = pixCanvas(cv, 2), cx = PXC.cx, ol = root','PXC = pixCanvas(cv, 2, '+P3+'), cx = PXC.cx, ol = root'); }
// 빨래: 둥근 모서리 → 각진 픽셀 사각형
rep('      .lw .stack i{border-radius:2px;border-width:3px}','      .lw .stack i{border-radius:0;border-width:3px}.lw .board .r,.lw .board .fp .r,.lw .basket i{border-radius:0!important}.lw .board{border-radius:0}');
// 화분: 움직임을 몇 단계로 묶고, 식물+화분+얼굴 전체를 픽셀 스프라이트로
rep('sway = Math.sin(performance.now()/700 + i) * 2;','sway = Math.round(Math.sin(performance.now()/700 + i) * 2);');
rep('const droop = dry ? (25 - p.m) * 1.6 : 0, h = 52 + p.grow * 26,','const droop = dry ? Math.round((25 - p.m) * 1.6 / 6) * 6 : 0, h = Math.round((52 + p.grow * 26) / 4) * 4,');
rep('      els[i].querySelector(".lv").style.width = p.m + "%";',`      { const sv = els[i].querySelector("svg.pv"), html = sv.outerHTML.replace(' class="pv"', '');
        if (els[i]._pxh !== html) { const im = pxReadyImg(html, 132, 185, 3), box = els[i].querySelector(".pxp");
          if (im) { els[i]._pxh = html; box.innerHTML = im; } else if (!box.firstChild) box.innerHTML = pxSVGImg(html, 132, 185, 3); } }
      els[i].querySelector(".lv").style.width = p.m + "%";`);
rep('<svg viewBox="0 0 100 140"><g class="plant"></g>','<div class="pxp"></div><svg class="pv" viewBox="0 0 100 140"><g class="plant"></g>');
rep('      .pt svg{width:100%;max-width:150px;overflow:visible}','      .pt svg{width:100%;max-width:150px;overflow:visible}.pt svg.pv{position:absolute;visibility:hidden}.pxp{width:132px;height:185px;display:grid;place-items:end center}.pxp img{display:block}');

// 편의점 손님도 픽셀 스프라이트
rep('<svg viewBox="-60 -166 120 172" width="${f ? 96 : 64}">${pcSVG("front", 1, "stand", k.look)}</svg>','${pxSVGImg(`<svg viewBox="-60 -166 120 172">${pcSVG("front", 1, "stand", k.look)}</svg>`, f ? 96 : 64, 0, 2)}');

fs.writeFileSync(F,s);console.log('skin2 ok',s.length);
