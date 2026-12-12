// 5차: 미니게임을 손으로 찍는 픽셀(K=4)로 다시 그림
const fs=require('fs');const F=__dirname+'/minigames_p.js';let s=fs.readFileSync(F,'utf8');
const rep=(a,b)=>{const n=s.split(a).length-1;if(n!==1)throw new Error((n?'dup: ':'missing: ')+a.slice(0,90));s=s.replace(a,()=>b);};
const cutBetween=(from,to,b)=>{const i=s.indexOf(from);if(i<0)throw new Error('from: '+from.slice(0,60));const j=s.indexOf(to,i);if(j<0)throw new Error('to: '+to.slice(0,60));s=s.slice(0,i)+b+s.slice(j);};
const reRep=(re,b)=>{const m=s.match(re);if(!m)throw new Error('re: '+re);s=s.replace(re,()=>b);};

/* ================= 설거지 ================= */
reRep(/const cv = root\.querySelector\("canvas"\), PXC = pixCanvas\(cv, 3, \[[^\]]*\]\), cx = PXC\.cx, W = cv\.width, H = cv\.height, CX = W\/2, CY = H\/2 \+ 20, R = 140;/,
  'const cv = root.querySelector("canvas"), PS = pxStage(cv, 4), cx = PS.g, W = cv.width, H = cv.height, CX = W/2, CY = H/2 + 20, R = 140;');
rep('let raf; (function loop() { draw(); PXC.blit(); raf = requestAnimationFrame(loop); })();','let raf = requestAnimationFrame(function loop() { draw(); raf = requestAnimationFrame(loop); });');
cutBetween('    function draw() {\n      const rr = (x, y, w, h, r, fill, lw)','    return { cleanup() { clearInterval(tick); cancelAnimationFrame(raf); }, snapshot: result };',
String.raw`    const O = "#4a2f24", r4 = PS.r;
    const BG = PA.make(PS.LW, PS.LH, P => {
      // 타일 벽 + 원목 조리대
      P.rect(0, 0, PS.LW, 10, "#e3f3ea"); for (let x = 0; x < PS.LW; x += 10) { P.rect(x, 0, 1, 10, "#c5e2d3"); P.rect(x + 2, 2, 2, 1, "#f4fbf7"); } P.rect(0, 5, PS.LW, 1, "#c5e2d3");
      P.rect(0, 10, PS.LW, 1, O); P.rect(0, 11, PS.LW, PS.LH - 11, "#efd6b4");
      for (let y = 19, r = 0; y < PS.LH; y += 8, r++) { P.rect(0, y, PS.LW, 1, "#e2c39c"); for (let x = (r % 2) * 23 + 7; x < PS.LW; x += 46) P.rect(x, y - 7, 1, 7, "#e2c39c"); P.rect(((r * 37) % 170) + 4, y - 4, 3, 1, "#f5e2c8"); }
      // 싱크대
      P.shape(PA.rrect(40, 13, 110, 96, 7), "#dde4ea"); P.rect(42, 14, 106, 1, "#f2f5f7");
      P.shape(PA.rrect(44, 17, 102, 88, 5), (x, y) => y < 30 ? "#b7c3ce" : "#c6d0d9", "#8e98a8");
      P.shape(PA.rrect(46, 31, 98, 72, 4), (x, y) => ((x * 3 + y * 7) % 23 === 0 ? "#d2e6f6" : "#a9cbe6"), "#8fb4d6");
      [[54, 40, 9], [118, 52, 7], [70, 88, 8], [104, 94, 6], [130, 70, 5]].forEach(([x, y, w]) => P.rect(x, y, w, 1, "#e4f1fb"));
      P.shape(PA.ell(133, 96, 4.5, 3.5), "#8e98a8"); P.rect(131, 96, 5, 1, O); P.rect(133, 94, 1, 4, O);
      // 수도꼭지
      P.shape(PA.rrect(76, 4, 38, 9, 3), "#eef1f4"); P.rect(78, 5, 34, 1, "#ffffff");
      P.shape(PA.rrect(91, 11, 8, 14, 2), "#c5ccd6"); P.rect(92, 12, 1, 12, "#e6ebef");
      P.shape(PA.rrect(88, 23, 14, 6, 2), "#eef1f4");
      P.shape(PA.ell(69, 8, 4.5, 4.5), PA.round(69, 8, 4.5, 4.5, "#ff9fa8")); P.shape(PA.ell(121, 8, 4.5, 4.5), PA.round(121, 8, 4.5, 4.5, "#9ec6e8"));
      // 세제
      P.shape(PA.rrect(14, 12, 9, 3, 1), "#fffaf2"); P.shape(PA.rrect(16, 15, 5, 6, 1), "#fffaf2");
      P.shape(PA.rrect(8, 21, 21, 33, 5), PA.round(18.5, 37, 10.5, 16.5, "#ffb3c1"));
      P.box(12, 30, 13, 15, "#fffaf2"); P.rect(14, 34, 9, 2, "#f27a86"); P.rect(14, 38, 6, 2, "#f27a86"); P.rect(10, 24, 1, 5, "#ffd6de");
      // 수세미
      P.shape(PA.rrect(6, 66, 26, 9, 2), PA.round(19, 70, 13, 5, "#ffe08a")); P.shape(PA.rrect(6, 74, 26, 6, 2), "#8fd3b4");
      [[10, 63], [17, 61], [25, 64]].forEach(([x, y]) => { P.shape(PA.ell(x, y, 2.2, 2.2), "#ffffff", "#9ec6e8"); });
      // 건조대
      P.shape(PA.rrect(154, 92, 34, 7, 2), "#c5ccd6"); P.rect(156, 93, 30, 1, "#e6ebef");
      for (let i = 0; i < 7; i++) { P.rect(157 + i * 5, 58, 2, 35, O); P.set(157 + i * 5, 58, "#e6ebef"); }
    });
    const PLATE = {};
    function plateSpr(kind, rim) {
      const k = kind + rim; if (PLATE[k]) return PLATE[k];
      return PLATE[k] = PA.make(78, 72, P => {
        const cx0 = 39, cy0 = 36, rx = 35, ry = 32, inner = kind === "bowl" ? 12.5 : 9;
        P.shape(PA.ell(cx0, cy0, rx, ry), (x, y) => { const u = (x + .5 - cx0) / rx, v = (y + .5 - cy0) / ry, d = Math.sqrt(u * u + v * v);
          const band = d > (rx - 4.6) / rx && d < (rx - 2.2) / rx, ring = Math.abs(d - (rx - inner) / rx) < 0.035;
          if (band) return rim; if (ring) return "#d7dde0";
          if (d > 0.7 && u * 0.6 + v > 0.4) return kind === "bowl" ? "#e1e7ea" : "#eceee8";
          return "#ffffff"; });
        for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; P.set(Math.round(cx0 + Math.cos(a) * (rx - 7)), Math.round(cy0 + Math.sin(a) * (ry - 6.5)), rim); }
        P.rect(cx0 - 18, cy0 - 21, 6, 1, "#ffffff"); P.rect(cx0 - 21, cy0 - 19, 2, 3, "#ffffff");
      });
    }
    const SHADOW = PA.make(78, 72, P => { for (let y = 0; y < 72; y++) for (let x = 0; x < 78; x++) if (PA.ell(39, 36, 35, 32)(x, y) && (x + y) % 2 === 0) P.set(x, y, "#7fa6c8"); });
    function stainSpr(st) {
      if (st._spr) return st._spr;
      const R0 = Math.ceil(st.r / 4) + 6, sz = R0 * 2 + 2;
      return st._spr = PA.make(sz, sz, P => {
        const c0 = sz / 2, parts = st.blobs.map(([dx, dy, k]) => PA.ell(c0 + dx / 4, c0 + dy / 4, Math.max(1.6, st.r * k / 4), Math.max(1.6, st.r * k / 4)));
        const inside = (x, y) => parts.some(f => f(x, y));
        if (st.rice) P.shape(inside, (x, y) => (x + y) % 3 ? "#f6f1df" : "#fffdf3", "#c9c1a6");
        else P.shape(inside, (x, y) => ((x * 5 + y * 3) % 7 === 0 ? shade(st.c, 0.15) : st.c), shade(st.c, -0.22));
      });
    }
    const BUB = {}; const bubSpr = r => BUB[r] || (BUB[r] = PA.make(r * 2 + 3, r * 2 + 3, P => { P.shape(PA.ell(r + 1.5, r + 1.5, r, r), "#eaf6ff", "#ffffff"); P.set(r, r - 1 + (r > 1 ? 0 : 1), "#ffffff"); }));
    const SPONGE = [0, 1].map(dn => PA.make(22, 14, P => {
      P.shape(PA.rrect(1, 1, 20, 8, 2), PA.round(11, 5, 10, 4, dn ? "#ffd36b" : "#ffe08a")); P.shape(PA.rrect(1, 8, 20, 5, 2), "#8fd3b4");
      P.set(7, 4, O); P.set(14, 4, O); P.set(10, 6, O); P.set(11, 6, O); P.rect(4, 6, 2, 1, "#ffb3b3"); P.rect(16, 6, 2, 1, "#ffb3b3"); }));
    const RACKP = {}; const rackSpr = c => RACKP[c] || (RACKP[c] = PA.make(9, 33, P => { P.shape(PA.ell(4.5, 16.5, 3.6, 15.5), (x, y) => (Math.abs(x - 4) <= 1 && y > 3 && y < 29 ? c : "#ffffff")); }));
    function draw() {
      PS.clear(); PS.img(BG, 0, 0);
      D.rack.forEach((c, i) => PS.img(rackSpr(c), 154 + i * 5, 60));
      const off = D.flash ? Math.round((D.flash += .06) * 300 / 4) : 0, px = r4(CX) - 39 + off, py = r4(CY) - 36;
      PS.img(SHADOW, px + 2, py + 3); PS.img(plateSpr(D.spots.kind, D.spots.rim), px, py);
      D.spots.forEach(st => { if (st.hp <= 0) return; const spr = stainSpr(st), lv = Math.max(2, Math.ceil(st.hp / st.max * 16));
        PS.img(lv >= 16 ? spr : pxDither(spr, lv), r4(st.x) + off - spr.width / 2, r4(st.y) - spr.height / 2); });
      if (D.flash) { const fx = r4(CX) + off, fy = r4(CY);
        [[-10, 0], [10, 0]].forEach(([dx]) => { PS.rect(fx + dx - 2, fy - 1, 1, 1, O); PS.rect(fx + dx - 1, fy - 2, 3, 1, O); PS.rect(fx + dx + 2, fy - 1, 1, 1, O); });
        PS.rect(fx - 3, fy + 4, 7, 1, O); PS.rect(fx - 2, fy + 5, 5, 1, "#ff9fa8"); PS.rect(fx - 18, fy + 3, 4, 2, "#ffb3b3"); PS.rect(fx + 15, fy + 3, 4, 2, "#ffb3b3"); }
      D.bub = D.bub.filter(b => (b.life -= .012) > 0);
      D.bub.forEach(b => { const rr0 = Math.max(1, Math.round(b.r / 4)), spr = bubSpr(rr0), lv = Math.ceil(b.life * 16); PS.img(lv >= 16 ? spr : pxDither(spr, lv), r4(b.x) - rr0, r4(b.y - (1 - b.life) * 24) - rr0); });
      if (D.p) { const wob = D.down ? Math.round(Math.sin(performance.now() / 40)) : 0; PS.img(SPONGE[D.down ? 1 : 0], r4(D.p.x) - 11, r4(D.p.y) - 7 + wob); }
      PS.blit();
      if (D.flash) PS.text("반짝!", CX + off * 4, CY - 70, 44, "#ff9f6b");
    }
`);

/* ================= 요리: 아이콘 정수 배율 ================= */
rep('.rc li img{width:20px;height:20px}','.rc li img{width:16px;height:16px}');
rep('.pot .in img.ing{position:absolute;width:36px;height:36px;','.pot .in img.ing{position:absolute;width:32px;height:32px;');
rep('.shelf2 button img{width:34px;height:34px}','.shelf2 button img{width:32px;height:32px}');
rep('background:url(${pixURL("steam")}) no-repeat center/100px 50px;','background:url(${pixURL("steam")}) no-repeat center/48px 48px;');
rep('${pixImg(k, 34)}${n}</button>','${pixImg(k, 32)}${n}</button>');
rep(': pixImg(s, 20) + ING[s][0] + " 넣기"',': pixImg(s, 16) + ING[s][0] + " 넣기"');

/* ================= 편의점: 정수 배율 + 손님 픽셀 크게 ================= */
rep('url(${pixShelfURL()}) repeat 0 6px/288px 240px','url(${pixShelfURL()}) repeat 0 6px/192px 160px');
rep('</svg>`, f ? 96 : 64, 0, 2)}','</svg>`, f ? 96 : 66, 0, 3)}');
rep('${pixImg(p[0], 44)}<span>','${pixImg(p[0], 48)}<span>');
rep('pixImg("register", 60, "reg")','pixImg("register", 64, "reg")');
rep('<span class="oi">${pixImg(p, 36)}','<span class="oi">${pixImg(p, 32)}');
rep('${pixImg(x.p, 28)}','${pixImg(x.p, 32)}');

/* ================= 택배: 상자·컨베이어·투입구 픽셀 4배 ================= */
rep('background:url(${pixBoxURL()}) no-repeat 0 0/110px 94px!important;','background:url(${pixBoxURL()}) no-repeat 0 0/112px 96px!important;width:112px!important;height:96px!important;');
rep('.belt::before{background:repeating-linear-gradient(90deg,#d2cbe2 0 24px,#4a2f24 24px 27px,#c6bed9 27px 51px,#4a2f24 51px 54px)!important}',
    '.belt::before{inset:16px 0!important;background:url(${pixBeltURL()}) repeat-x 0 0/52px 112px!important;image-rendering:pixelated}');
rep('.belt .end{position:absolute;right:0;top:0;bottom:0;width:36px;background:repeating-linear-gradient(45deg,#ffd36b 0 10px,#4a2f24 10px 20px);opacity:.85}',
    '.belt .end{position:absolute;right:0;top:0;bottom:0;width:32px;background:url(${pixHazURL()}) repeat 0 0/32px 32px;image-rendering:pixelated;border-left:4px solid #4a2f24;z-index:1}');
rep('.lane .hole{border-radius:2px!important;border-width:3px!important;background:repeating-linear-gradient(90deg,#8d6b4b 0 8px,#7a5a3c 8px 16px)!important}',
    '.lane .hole{border-radius:0!important;border-width:4px!important;box-shadow:none!important;background:url(${pixHoleURL()}) repeat-x 0 0/32px 40px!important;image-rendering:pixelated}');
rep('animation:bm 1s linear infinite}','animation:bm 1s steps(13) infinite}');

/* ================= 화분: 손으로 찍은 픽셀 ================= */
cutBetween('      let s = "";\n      if (i === 1) { // 선인장','      els[i].querySelector(".lv").style.width = p.m + "%";',
`      const ok = p.m >= CFG.BAND[0] && p.m <= CFG.BAND[1] && p.rot <= 0, mood = p.rot > 0 ? "x" : dry ? "sad" : ok ? "joy" : "meh";
      const hL = Math.round(h * 0.33), swL = Math.round(sway / 2), key = [leaf, droop, hL, swL, mood, p.grow > .6].join();
      if (els[i]._k !== key) { els[i]._k = key; const box = els[i].querySelector(".pxp"); let c = box.querySelector("canvas");
        if (!c) { box.innerHTML = ""; c = document.createElement("canvas"); c.width = 33; c.height = 46; c.style.cssText = "width:132px;height:184px;image-rendering:pixelated;display:block"; box.appendChild(c); }
        const x = c.getContext("2d"); x.clearRect(0, 0, 33, 46); x.drawImage(pixPlant(i, POTS[i], leaf, droop, hL, swL, mood, p.grow > .6), 0, 0); }
`);
reRep(/<svg class="can" viewBox="0 0 64 44">[\s\S]*?<\/svg>/, '<img class="can" src="${pixCanURL()}" style="image-rendering:pixelated;height:44px">');
reRep(/<svg class="pv" viewBox="0 0 100 140">[\s\S]*?<g class="pface"><\/g><\/svg>/, '');

/* ================= 빨래: 천 무늬 픽셀 타일 ================= */
rep('background:${col(c, r[4])}"></div>`;','background:url(${pixGarmentURL(g ? g.k : "tee", c, r, r[4])}) no-repeat 0 0/100% 100%"></div>`;');
rep('.lw .board .r{border-radius:3px!important;box-shadow:inset 0 0 0 3px #4a2f24,inset 0 6px 0 rgba(255,255,255,.35),inset 0 -6px 0 rgba(0,0,0,.08)!important;background-image:repeating-linear-gradient(0deg,rgba(74,47,36,.07) 0 3px,transparent 3px 9px),repeating-linear-gradient(90deg,rgba(255,255,255,.12) 0 3px,transparent 3px 12px)!important}',
    '.lw .board .r{border-radius:0!important;image-rendering:pixelated;box-shadow:none!important}');
rep('.lw .board .fp .r{box-shadow:inset 0 0 0 3px #4a2f24,inset 0 6px 0 rgba(255,255,255,.35),5px 5px 0 rgba(74,47,36,.2)!important}',
    '.lw .board .fp .r{box-shadow:6px 6px 0 rgba(74,47,36,.2)!important}');
rep('.lw .board{border-radius:4px;box-shadow:5px 5px 0 #c79a72;background:#fffaf2 repeating-linear-gradient(0deg,transparent 0 21px,#f3e3cc 21px 24px)}',
    '.lw .board{border-radius:0;border-width:4px;box-shadow:8px 8px 0 #c79a72;background:url(${pixBoardURL()}) repeat 0 0/32px 24px;image-rendering:pixelated}');
rep('.lw .basket{border-radius:4px 4px 14px 14px;background:repeating-linear-gradient(90deg,#f1c99c 0 6px,#e6b98c 6px 12px),#f1c99c;background-blend-mode:multiply}',
    '.lw .basket{border-radius:0;border-width:4px;background:url(${pixWickerURL()}) repeat 0 0/24px 24px;image-rendering:pixelated;box-shadow:inset 0 8px 0 #c79a72}');
rep('.lw .stack i{border-radius:0;border-width:3px}','.lw .stack i{border-radius:0;border-width:4px;height:16px;box-shadow:inset 0 4px 0 rgba(255,255,255,.35),inset 0 -4px 0 rgba(0,0,0,.1)}');

rep('.lw .side{font-family:"Do Hyeon"}','.lw .side{font-family:"Do Hyeon"}.lw{border-radius:0!important;border-width:4px!important;box-shadow:8px 8px 0 #c79a72!important}');
rep('background-size:46px 46px;border:3px solid #4a2f24;border-radius:22px;box-shadow:0 5px 0 #c79a72;padding:10px">','background-size:46px 46px;border:4px solid #4a2f24;border-radius:0;box-shadow:8px 8px 0 #c79a72;padding:10px">');

/* ================= 지옥철: 손으로 찍은 픽셀 (K=4) ================= */
reRep(/const cv = root\.querySelector\("canvas"\), PXC = pixCanvas\(cv, 2, \[[^\]]*\]\), cx = PXC\.cx, W = cv\.width, H = cv\.height;/,
  'const cv = root.querySelector("canvas"), PS = pxStage(cv, 4), cx = PS.g, W = cv.width, H = cv.height;');
rep('step(dt); draw(); PXC.blit(); raf = requestAnimationFrame(loop); })();','step(dt); draw(); raf = requestAnimationFrame(loop); })();');
rep('<div style="background:#c9d3ea;border:3px solid #4a2f24;border-radius:22px;box-shadow:0 5px 0 #c79a72;padding:10px"><canvas class="gc" width="960" height="400">',
    '<div style="background:#c9d3ea;border:4px solid #4a2f24;border-radius:0;box-shadow:8px 8px 0 #c79a72;padding:10px"><canvas class="gc" width="960" height="400">');
cutBetween('    function draw() {\n      const madness = 1 - G.mental / 100, tt = G.time;','    (function loop(now) {',
String.raw`    const O = "#4a2f24", r4 = v => Math.round(v / 4);
    const PERSON = ["..OOOOO..", ".OhhhhhO.", "OhhhhhhhO", "OhssssshO", "OsesssesO", "OsssssssO", ".OOsssOO.", "OccppccdO", "OccccccdO", ".OOOOOOO."];
    const BLANK  = ["..OOOOO..", ".OhhhhhO.", "OhhhhhhhO", "OhwwwwwhO", "OwkwwwkwO", "OwwwwwwwO", ".OOwwwOO.", "OccccccdO", "OccccccdO", ".OOOOOOO."];
    const ME     = ["..OOOOO..", ".OhhhhhO.", "OhhhhhhhO", "OhssssshO", "OsesssesO", "OsbsssbsO", ".OOsssOO.", "OccccccdO", "OccccccdO", ".OOOOOOO."];
    const SPR = new Map();
    function personSpr(q, kind) { const k = kind + q.c + q.hc + q.sk; if (SPR.has(k)) return SPR.get(k);
      const im = PA.grid(kind === "me" ? ME : kind === "blank" ? BLANK : PERSON, {O, h: q.hc, s: q.sk, e: "#2b1d16", c: q.c, d: shade(q.c, -0.15), p: "#a0c8f0", w: "#eeeef8", k: "#2b2422", b: "#ffb3b3"});
      SPR.set(k, im); return im; }
    const SHADOW = PA.make(11, 4, P => { for (let y = 0; y < 4; y++) for (let x = 0; x < 11; x++) if (PA.ell(5.5, 2, 5.5, 2)(x, y)) P.set(x, y, "#ddd0ec"); });
    const ARROW = PA.grid(["OOOOOOO", "OaaaaaO", ".OaaaO.", "..OaO..", "...O..."], {O, a: "#ff9f6b"});
    const VIG = []; for (let lv = 0; lv <= 8; lv++) VIG.push(PA.make(PS.LW, PS.LH, P => { const m = lv / 8;
      for (let y = 0; y < PS.LH; y++) for (let x = 0; x < PS.LW; x++) { const ex = Math.abs(x - PS.LW / 2) / (PS.LW / 2), ey = Math.abs(y - PS.LH / 2) / (PS.LH / 2), e = Math.max(0, Math.hypot(ex, ey * 0.9) - 0.55) / 0.75;
        if (e * m * 1.1 > 0.08 + BAYER4[y % 4][x % 4] / 40) P.set(x, y, e * m > .45 ? "#3d2860" : "#5a3d80"); } }));
    function draw() {
      const madness = 1 - G.mental / 100, tt = G.time, g = cx;
      PS.clear(); PS.rect(0, 0, PS.LW, PS.LH, "#c9d3ea");
      if (G.phase === "travel") for (let i = 0; i < 14; i++) { const x = r4(((i * 137 + tt * 900 * (1 + madness)) % (W + 200)) - 100); PS.rect(PS.LW - x, 5 + (i % 3) * 3, 20, 1, madness > .5 ? "#dfe5f3" : "#ffffff"); PS.rect(PS.LW - Math.round(x * .8), PS.LH - 6 + (i % 2) * 2, 15, 1, "#ffffff"); }
      const br = Math.round(Math.sin(tt * 2) * 1.5 * madness), bx0 = r4(X0) - 3 - br, by0 = r4(Y0) - 4 - br, bw = r4(X1 - X0) + 6 + 2 * br, bh = r4(Y1 - Y0) + 8 + 2 * br;
      PS.rect(bx0 + 2, by0, bw - 4, bh, O); PS.rect(bx0, by0 + 2, bw, bh - 4, O); PS.rect(bx0 + 1, by0 + 1, bw - 2, bh - 2, O);
      PS.rect(bx0 + 2, by0 + 1, bw - 4, bh - 2, "#fffaf2"); PS.rect(bx0 + 1, by0 + 2, bw - 2, bh - 4, "#fffaf2");
      const fx0 = r4(X0), fy0 = r4(Y0), fw = r4(X1 - X0), fh = r4(Y1 - Y0);
      PS.rect(fx0, fy0, fw, fh, "#f1e8f8"); for (let x = fx0; x < fx0 + fw; x += 10) PS.rect(x, fy0, 5, fh, "#ebe0f4");
      for (let y = fy0 + fh - 6; y < fy0 + fh; y++) PS.rect(fx0, y, fw, 1, "#e2d7ef");
      // 좌석
      const ed = [X0].concat(DOORS.map(d => [d - DW/2 - 12, d + DW/2 + 12]).flat()).concat([X1]);
      for (let k = 0; k < ed.length; k += 2) [fy0, fy0 + fh - 4].forEach(sy => { const x = r4(ed[k]) + 2, w = r4(ed[k+1] - ed[k]) - 4; PS.box(x, sy, w, 4, "#9ec6e8"); PS.rect(x + 1, sy + 1, w - 2, 1, "#c4def4"); for (let sx = x + 6; sx < x + w - 2; sx += 6) PS.rect(sx, sy + 1, 1, 2, "#7fb0dc"); });
      // 손잡이
      for (let x = X0 + 40; x < X1 - 20; x += 64) { const hx = r4(x), hy = r4((Y0 + Y1) / 2); PS.rect(hx - 1, hy - 2, 3, 1, "#b7a8c8"); PS.rect(hx - 1, hy + 2, 3, 1, "#b7a8c8"); PS.rect(hx - 2, hy - 1, 1, 3, "#b7a8c8"); PS.rect(hx + 2, hy - 1, 1, 3, "#b7a8c8"); }
      // 문
      DOORS.forEach(dx => ["top","bot"].forEach(s => {
        const y = s === "top" ? r4(Y0 - 14) : r4(Y1), open = G.phase === "door" && G.side === s, k = open ? Math.min(1, G.pt * 3) : 0, cxd = r4(dx), hw = r4(DW / 2);
        if (open) { const col = isTarget() ? "#ffe680" : "#bfe0ff"; for (let i = 0; i < 26; i++) { const yy = s === "top" ? y + 4 + i : y - 1 - i; for (let xx = cxd - hw; xx < cxd + hw; xx++) if (BAYER4[yy & 3][xx & 3] < 10 - i * .4) PS.rect(xx, yy, 1, 1, col); } }
        const sh = Math.round(k * hw); PS.box(cxd - hw - sh, y, hw, 4, "#b8c6e0"); PS.box(cxd + sh, y, hw, 4, "#b8c6e0"); PS.rect(cxd - hw - sh + 1, y + 1, hw - 2, 1, "#d6e0f0"); PS.rect(cxd + sh + 1, y + 1, hw - 2, 1, "#d6e0f0");
        PS.box(cxd - 1, s === "top" ? y - 3 : y + 5, 3, 3, open ? (isTarget() ? "#ffd23f" : "#9ed0ff") : "#a3abbd");
      }));
      // 사람들
      const ppl = crowd.map(c => ({...c, me: false})).concat([{...me, me: true}]).sort((a, b) => a.y - b.y);
      const LK = typeof curLook === "function" ? curLook() : null;
      const meC = LK ? {c: LOOK_OPT.outfit[LK.outfit].top, hc: LOOK_OPT.hc[LK.hc][0], sk: LOOK_OPT.skin[LK.skin][0]} : {c: "#ffb07a", hc: "#4a3127", sk: "#fbe4d6"};
      ppl.forEach(p => { const bob = Math.round(Math.sin(tt * 3 + (p.ph || 0)) * .6), px = r4(p.x), py = r4(p.y) + bob - (p.tall ? 1 : 0);
        PS.img(SHADOW, px - 5, r4(p.y) + 3 + Math.round(madness * 2));
        PS.img(personSpr(p.me ? meC : p, p.me ? "me" : madness > .5 ? "blank" : "p"), px - 4, py - 6);
        if (p.me) PS.img(ARROW, px - 3, py - 13 + Math.round(Math.sin(tt * 6))); });
      if (madness > .15) PS.img(VIG[Math.round(madness * 8)], 0, 0);
      // 노선도
      const vis = route, sx = r4(120), ex = r4(W - 120);
      PS.rect(sx, 3, ex - sx, 2, O);
      const xs = vis.map((s, i) => vis.length > 1 ? Math.round(sx + (ex - sx) * i / (vis.length - 1)) : sx);
      vis.forEach((s, i) => { PS.box(xs[i] - 2, 2, 5, 5, i < G.stop ? O : i === G.stop ? "#ffd23f" : "#fffaf2"); });
      PS.blit();
      vis.forEach((s, i) => PS.text(s, xs[i] * 4 + 2, 46, 18, s === "회사역" ? "#e07a45" : O));
      if (G.msgT > 0) PS.text(G.msg, W/2, H/2, 32, "#ffffff", O);
    }
`);

/* ================= 배달: 손으로 찍은 픽셀 (K=4, 타일 12px) ================= */
reRep(/const cv = root\.querySelector\("canvas"\), PXC = pixCanvas\(cv, 2, \[[^\]]*\]\), cx = PXC\.cx, ol = root\.querySelector\("#ol"\);/,
  'const cv = root.querySelector("canvas"), PS = pxStage(cv, 4), cx = PS.g, ol = root.querySelector("#ol");');
rep('if (step(dt)) return api.end(result()); draw(); PXC.blit(); raf = requestAnimationFrame(loop); })();','if (step(dt)) return api.end(result()); draw(); raf = requestAnimationFrame(loop); })();');
rep('<div style="background:#d9efd6;border:3px solid #4a2f24;border-radius:22px;box-shadow:0 5px 0 #c79a72;padding:10px"><canvas class="gc" width="${W}" height="${H}">',
    '<div style="background:#d9efd6;border:4px solid #4a2f24;border-radius:0;box-shadow:8px 8px 0 #c79a72;padding:10px"><canvas class="gc" width="${W}" height="${H}">');
cutBetween('    function draw() {\n      cx.fillStyle = "#c6e6b8"; cx.fillRect(0, 0, W, H);','    let last = performance.now(), raf;',
String.raw`    const O = "#4a2f24", T4 = 12;
    const HOUSE = ["..OOOOOOOO..", ".OrrrrrrrrO.", "OrRrrrrrrrrO", "OOOOOOOOOOOO", "ObbbbbbbbbdO", "ObOOObbOOOdO", "ObOgObbOgOdO", "ObOOObbOOOdO", "ObbbbOObbbdO", "ObbbbOkObbdO", "ObbbbOkObbdO", "OOOOOOOOOOOO"];
    const SHOP  = ["OOOOOOOOOOOO", "OaWaWaWaWaWO", "OaWaWaWaWaWO", "OOOOOOOOOOOO", "OwwwwwwwwwwO", "OwwwwwwwwwwO", "OwwwwwwwwwwO", "OwOOOOOOOOwO", "OwOggOOggOwO", "OwOggOkkgOwO", "OwOOOOkkOOwO", "OOOOOOOOOOOO"];
    const CAR   = [".OOOOOOOO.", "OccccccccO", "OcOOOOOOcO", "OcOggggOcO", "OcOOOOOOcO", "OclllllcO.".slice(0, 0) + "OcllllllcO", "OccccccccO", "OcccccccdO", "kOOOOOOOOk", ".k......k."];
    const CONE  = ["...O...", "..OoO..", "..OoO..", ".OwwwO.", ".OoooO.", "OoooooO", "OOOOOOO"];
    const SPR = new Map(), spr = (k, f) => SPR.get(k) || (SPR.set(k, f()), SPR.get(k));
    const house = c => spr("h" + c, () => PA.grid(HOUSE, {O, r: shade(c, -0.25), R: shade(c, -0.1), b: c, d: shade(c, -0.12), g: "#cfe6f7", k: shade(c, -0.35)}));
    const shop = c => spr("s" + c, () => PA.grid(SHOP, {O, a: c, W: "#fffaf2", w: "#fffaf2", g: "#cfe6f7", k: shade(c, -0.2)}));
    const car = c => spr("c" + c, () => PA.grid(CAR, {O, c, d: shade(c, -0.15), l: shade(c, 0.15), g: "#cfe6f7", k: "#2b1d16"}));
    const cone = spr("cone", () => PA.grid(CONE, {O, o: "#ffb38f", w: "#ffffff"}));
    function rider(hc, sk, boxC, left) { return spr("r" + hc + sk + boxC + left, () => { const im = PA.make(16, 14, P => {
        [3.5, 12.5].forEach(x => { P.shape(PA.ell(x, 11.5, 2.3, 2.3), "#4a2f24", O); P.set(Math.floor(x), 11, "#8a7a74"); });
        P.shape(PA.rrect(2, 8, 13, 3, 1), (x, y) => y === 8 ? "#b8ead4" : "#8fd3b4");
        P.rect(12, 3, 1, 6, O); P.rect(11, 3, 3, 1, O);
        P.box(0, 2, 6, 6, boxC); P.rect(1, 4, 4, 1, shade(boxC, -0.15));
        P.shape(PA.ell(9, 4.5, 3.2, 3.2), (x, y) => y < 4 ? "#ff9f6b" : y === 4 ? hc : sk); P.set(11, 5, O); P.set(8, 2, "#ffc49e");
      });
      if (!left) return im; const f = document.createElement("canvas"); f.width = 16; f.height = 14; const fx = f.getContext("2d"); fx.translate(16, 0); fx.scale(-1, 1); fx.drawImage(im, 0, 0); return f; }); }
    const GROUND = PA.make(W / 4, H / 4, P => {
      P.rect(0, 0, W / 4, H / 4, "#c6e6b8");
      for (let i = 0; i < 70; i++) { const x = (i * 131) % (W / 4), y = (i * 77) % (H / 4); P.set(x, y, i % 3 ? "#b4dca4" : "#ffffff"); if (i % 3 === 0) P.set(x + 1, y, "#ffe08a"); }
      for (let y = 0; y < Rr; y++) for (let x = 0; x < C; x++) if (road(x, y)) { const px = x * T4, py = y * T4;
        P.rect(px, py, T4, T4, "#e3ddec");
        if (y % 3 === 0 && x % 3 !== 1) { P.rect(px + 3, py + 5, 6, 2, "#fffaf2"); }
        if (x % 3 === 1 && y % 3 !== 0) { P.rect(px + 5, py + 3, 2, 6, "#fffaf2"); }
        if (!road(x, y - 1)) P.rect(px, py, T4, 1, "#cfc6dc"); if (!road(x, y + 1)) P.rect(px, py + T4 - 1, T4, 1, "#cfc6dc");
        if (!road(x - 1, y)) P.rect(px, py, 1, T4, "#cfc6dc"); if (!road(x + 1, y)) P.rect(px + T4 - 1, py, 1, T4, "#cfc6dc"); }
      bld.forEach(b => P.rect(b.x * T4 + 1, b.y * T4 + 2, T4 - 1, T4 - 1, "#a9d49a"));
    });
    function draw() {
      PS.clear(); PS.img(GROUND, 0, 0);
      const tgt = new Set(); G.orders.forEach(o => { const b = o.picked ? o.home : o.shop; tgt.add(b.x + "," + b.y); });
      const tick = Math.floor(performance.now() / 160);
      bld.forEach(b => { const s = shops.find(q => q.x === b.x && q.y === b.y), px = b.x * T4, py = b.y * T4;
        PS.img(s ? shop(s.col) : house(b.c), px, py - 1);
        if (tgt.has(b.x + "," + b.y)) { const col = s ? s.col : "#ff9f6b", pul = 1 + (tick % 2), x0 = px - pul - 1, y0 = py - pul - 2, sz = T4 + 2 * pul + 2;
          for (let i = 0; i < sz; i++) if (((i + tick) >> 1) % 2 === 0) { PS.rect(x0 + i, y0, 1, 1, col); PS.rect(x0 + i, y0 + sz - 1, 1, 1, col); PS.rect(x0, y0 + i, 1, 1, col); PS.rect(x0 + sz - 1, y0 + i, 1, 1, col); } }
      });
      cones.forEach(c => PS.img(cone, c.x * T4 + 2, c.y * T4 + 2));
      cars.forEach(c => { const x = Math.round((c.horiz ? c.p : c.line) * T4), y = Math.round((c.horiz ? c.line : c.p) * T4); PS.rect(x + 2, y + 3, 10, 9, "#b9b0cc"); PS.img(car(c.c), x + 1, y + 1); });
      const LK = typeof curLook === "function" ? curLook() : null, hcol = LK ? LOOK_OPT.hc[LK.hc][0] : "#4a3127", skc = LK ? LOOK_OPT.skin[LK.skin][0] : "#fbe4d6";
      const bl = me.stun > 0 && Math.floor(performance.now() / 100) % 2;
      if (!bl) { const px = Math.round(me.fx * T4), py = Math.round(me.fy * T4); PS.rect(px, py + 10, 13, 2, "#b9b0cc");
        PS.img(rider(hcol, skc, G.orders.some(o => o.picked) ? "#ffd36b" : "#fffaf2", me.dir === "l"), px - 2, py - 2); }
      if (T.rain) { const t = performance.now(); for (let i = 0; i < 90; i++) { const x = Math.floor(((i * 97 + t * .4) % W) / 4), y = Math.floor(((i * 53 + t * .9) % H) / 4); PS.rect(x, y, 1, 3, "#dfe9ff"); } }
      PS.blit();
      shops.forEach(s => PS.text(s.name, s.x * TS + TS / 2, s.y * TS + 26, 18, "#ffffff", O));
      if (G.msgT > 0) PS.text(G.msg, W / 2, 34, 28, "#ffffff", O);
    }
`);

/* ================= 요리: 위에서 비스듬히 내려다보는 시점 ================= */
rep('<div class="stove"><div class="potwrap"><div class="pot" id="pot"><div class="steam"></div><div class="wave"></div><div class="in" id="pin"></div></div><div class="burner"><img class="px off" src="${pixStoveURL(0)}"><img class="px on" src="${pixStoveURL(1)}"></div></div>',
    '<div class="stove"><div class="potwrap top"><div class="pot" id="pot"><div class="steam"></div><div class="bowl"><div class="wave"></div><div class="salt"></div><div class="in" id="pin"></div><div class="ckbub"></div></div></div><div class="burner"><img class="px off" src="${pixStoveTopURL(0)}"><img class="px on" src="${pixStoveTopURL(1)}"></div></div>');
rep('      .fire.on{background:#ff7a4a;','      .potwrap.top{width:320px;height:212px;margin-top:0}\n      .potwrap.top .burner{left:0;bottom:0;width:320px;height:152px;z-index:0}.potwrap.top .burner img{width:320px;height:152px}\n      .potwrap.top .pot{left:32px!important;bottom:20px!important;width:256px!important;height:160px!important;z-index:1;background:url(${pixPotTopURL()}) no-repeat 0 0/256px 160px}\n      .potwrap.top .pot.hot ~ .burner .on{opacity:1}\n      .potwrap.top .bowl{position:absolute;left:32px;top:16px;width:192px;height:88px;border-radius:50%;overflow:hidden}\n      .potwrap.top .wave{position:absolute;inset:0;top:0;height:auto;border:0;background:#9ec6e8;opacity:0;box-shadow:inset 0 10px 0 rgba(255,255,255,.35)}\n      .potwrap.top .pot.wet .wave{opacity:.92}.potwrap.top .pot.wet.ck_soup .wave,.potwrap.top .pot.wet.ck_kimchi .wave{background:#e8714a}\n      .potwrap.top .pot.ck_oil:not(.wet) .wave{opacity:.75;background:#f6dc7a}\n      .potwrap.top .salt{position:absolute;inset:0;opacity:0;background:radial-gradient(#fff 0 2px,transparent 2.5px) 0 0/22px 14px,radial-gradient(#fff 0 2px,transparent 2.5px) 11px 7px/22px 14px}\n      .potwrap.top .pot.ck_salt .salt{opacity:.8}\n      .potwrap.top .in{position:absolute;inset:0;left:0;right:0;top:0;height:auto}\n      .potwrap.top .in img.ing{bottom:auto;width:32px;height:32px}\n      .potwrap.top .ckbub{position:absolute;inset:0;opacity:0}\n      .potwrap.top .ckbub::before,.potwrap.top .ckbub::after{content:"";position:absolute;left:0;top:0;width:8px;height:8px;border-radius:2px;box-shadow:40px 30px 0 #fff,104px 26px 0 #fff,154px 36px 0 #fff,120px 42px 0 #fff,146px 66px 0 #fff}\n      .potwrap.top .ckbub::after{width:4px;height:4px;box-shadow:70px 52px 0 #fff,132px 56px 0 #fff,86px 70px 0 #fff,58px 46px 0 #fff,96px 50px 0 #fff}\n      .potwrap.top .pot.hot.wet .ckbub{opacity:.85;animation:ckbub .4s steps(1) infinite}@keyframes ckbub{50%{transform:translate(4px,-4px)}}\n      .potwrap.top .steam{left:104px;top:-30px;z-index:2}\n      .fire.on{background:#ff7a4a;');
rep('        else { const cnt = $("#pin").children.length; $("#pin").insertAdjacentHTML("beforeend", `<img class="px ing" src="${pixURL(step)}" style="left:${(cnt * 37 + 4) % 120}px;bottom:${(cnt % 2) * 10}px;transform:rotate(${api.rnd(-14, 14)}deg)">`); }',
    '        $("#pot").classList.add("ck_" + step);\n        if (!["water", "oil", "salt", "soup"].includes(step)) { const cnt = $("#pin").children.length; for (let k = 0; k < 2; k++) { const n = cnt * 2 + k, a = n * 2.4 + api.rnd(0, 6) / 10, r = Math.min(.85, .3 + Math.sqrt(n + .5) * .2); $("#pin").insertAdjacentHTML("beforeend", `<img class="px ing" src="${pixURL(step)}" style="left:${Math.round(96 + Math.cos(a) * r * 72 - 16)}px;top:${Math.round(44 + Math.sin(a) * r * 30 - 16)}px;transform:rotate(${api.rnd(-20, 20)}deg)">`); } }');
rep('$("#pot").classList.remove("wet", "burnt");','$("#pot").className = "pot";');
fs.writeFileSync(F,s);console.log('skin3 ok');
