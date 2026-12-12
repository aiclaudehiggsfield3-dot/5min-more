/* H01 설거지 — 누른 채 문질러 얼룩 지우기 */
GAME.register({
  id: "dish", where: "home", name: "설거지",
  desc: "문질러 닦기 · 30초 · 접시당 4코인",
  help: () => "누른 채 얼룩 위를 문지르세요. 하얀 밥풀은 더 오래 문질러야 지워져요.",
  start(root, api) {
    const CFG = {PLATES: 5, SEC: api.sec(30), COIN: 4, OIL_HP: 120, RICE_HP: 320, RICE_RATE: .3, BRUSH: 30};
    root.innerHTML = `<div style="background:#d6efe4;background-image:linear-gradient(#fff 3px,transparent 3px),linear-gradient(90deg,#fff 3px,transparent 3px);background-size:46px 46px;border:4px solid #4a2f24;border-radius:0;box-shadow:8px 8px 0 #c79a72;padding:10px">
      <canvas class="gc" width="760" height="440" style="cursor:none"></canvas></div>`;
    const cv = root.querySelector("canvas"), PS = pxStage(cv, 4), cx = PS.g, W = cv.width, H = cv.height, CX = W/2, CY = H/2 + 20, R = 140;
    const D = {spots: plate(), done: 0, t: CFG.SEC, bub: [], p: null, down: false, flash: 0, rack: []};
    function plate() {
      const n = api.rnd(4, 7), out = [], kind = api.pick(["plate","bowl"]);
      for (let i = 0; i < n; i++) {
        const a = Math.random() * Math.PI * 2, r = Math.random() * (R - 55), rice = Math.random() < CFG.RICE_RATE, max = rice ? CFG.RICE_HP : CFG.OIL_HP;
        out.push({x: CX + Math.cos(a)*r, y: CY + Math.sin(a)*r*0.92, r: rice ? 11 : 20 + Math.random()*18, hp: max, max, rice,
          c: rice ? "#f6f1df" : api.pick(["#a7742f","#8a4b2a","#b9932f","#c2552b"]), blobs: Array.from({length: 4}, () => [Math.random()*14-7, Math.random()*14-7, .55 + Math.random()*.4])});
      }
      out.kind = kind; out.rim = api.pick(["#9ec6e8","#ffb38f","#a8dcc0","#d4c0ee","#ffb3c1"]); return out;
    }
    api.pill("time", `${D.t}초`); api.pill("cnt", `0 / ${CFG.PLATES}`);
    const tick = setInterval(() => { D.t--; api.pill("time", `${D.t}초`, D.t <= 5); if (D.t <= 0) api.end(result()); }, 1000);
    const result = () => ({coins: D.done * CFG.COIN, rows: [["닦은 접시", `${D.done} / ${CFG.PLATES}`]]});
    let lastSq = 0;
    const down = e => { cv.setPointerCapture(e.pointerId); D.down = true; D.p = api.canvasPt(cv, e); };
    const up = () => D.down = false;
    const move = e => {
      const q = api.canvasPt(cv, e);
      if (D.down && D.p && !D.flash) {
        const dist = Math.hypot(q.x - D.p.x, q.y - D.p.y);
        D.spots.forEach(s => { if (Math.hypot(q.x - s.x, q.y - s.y) < s.r + CFG.BRUSH) s.hp = Math.max(0, s.hp - dist); });
        if (Math.random() < .55) D.bub.push({x: q.x + (Math.random()-.5)*50, y: q.y + (Math.random()-.5)*34, r: 4 + Math.random()*10, life: 1});
        const now = performance.now(); if (dist > 6 && now - lastSq > 140) { lastSq = now; api.sfx.tone(700 + Math.random()*500, .07, "triangle", .035, 1400); }
        if (D.spots.every(s => s.hp <= 0)) {
          D.done++; api.pill("cnt", `${D.done} / ${CFG.PLATES}`); D.flash = 1; api.sfx.good();
          setTimeout(() => { D.rack.push(D.spots.rim); if (D.done >= CFG.PLATES) api.end(result()); else { D.spots = plate(); D.flash = 0; } }, 550);
        }
      }
      D.p = q;
    };
    cv.addEventListener("pointerdown", down); cv.addEventListener("pointerup", up); cv.addEventListener("pointercancel", up);
    cv.addEventListener("pointerleave", () => { D.down = false; D.p = null; }); cv.addEventListener("pointermove", move);

    let raf = requestAnimationFrame(function loop() { draw(); raf = requestAnimationFrame(loop); });
    const O = "#4a2f24", r4 = PS.r;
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
    return { cleanup() { clearInterval(tick); cancelAnimationFrame(raf); }, snapshot: result };
  }
});

/* H02 빨래 개기 — 화살표 방향으로 스와이프해서 접기 */
GAME.register({
  id: "laundry", where: "home", name: "빨래 개기",
  desc: "스와이프로 접기 · 35초 · 한 벌당 4코인",
  help: () => "노란 화살표 방향으로 옷을 쓸어 넘기세요(드래그 또는 방향키). 다른 방향이면 다시!",
  start(root, api) {
    const CFG = {SEC: api.sec(35), COIN: 4};
    root.innerHTML = `<style>
      .lw{display:grid;grid-template-columns:120px minmax(0,1fr) 120px;gap:12px;align-items:stretch;background:#f3dcc0;border:3px solid #4a2f24;border-radius:22px;box-shadow:0 5px 0 #c79a72;padding:14px;
          background-image:repeating-linear-gradient(90deg,rgba(0,0,0,.03) 0 2px,transparent 2px 46px)}
      .lw .side{display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:6px;color:#4a2f24;font-family:"Do Hyeon";font-size:16px}
      .basket{width:100px;height:90px;border-radius:12px 12px 32px 32px;background:repeating-linear-gradient(45deg,#f1c99c 0 7px,#e6b98c 7px 14px);border:3px solid #4a2f24;position:relative;overflow:hidden}
      .basket i{position:absolute;left:10px;right:10px;height:22px;border-radius:12px;border:2px solid #4a2f24}
      .stack{width:100px;display:flex;flex-direction:column-reverse;gap:2px;min-height:120px;justify-content:flex-start}
      .stack i{height:15px;border-radius:6px;border:2px solid #4a2f24;box-shadow:inset 0 -3px 0 rgba(0,0,0,.08)}
      .board{position:relative;aspect-ratio:320/260;width:100%;max-width:560px;margin:0 auto;background:#fffaf2;border:3px solid #4a2f24;border-radius:18px;box-shadow:0 5px 0 #c79a72;touch-action:none;user-select:none;overflow:hidden;outline:none}
      .board .r,.board .fp{position:absolute}
      .board .r{border-radius:8px;box-shadow:inset 0 0 0 2.5px rgba(74,47,36,.7),inset 0 -5px 0 rgba(0,0,0,.06)}
      .board .fp{transition:transform .32s cubic-bezier(.5,0,.3,1);z-index:2}
      .board .fp .r{box-shadow:inset 0 0 0 2.5px rgba(74,47,36,.7),0 3px 6px rgba(74,47,36,.18)}
      .board .line{position:absolute;border:0 dashed #ff9f6b;z-index:3;pointer-events:none}
      .board .arr{position:absolute;z-index:4;pointer-events:none;font-family:"Do Hyeon",sans-serif;font-size:44px;color:#ff9f6b;-webkit-text-stroke:2px #4a2f24;text-shadow:0 3px 0 #fff;animation:nud .9s infinite}
      @keyframes nud{50%{translate:var(--nx) var(--ny)}}
      .board .done{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-family:"Do Hyeon",sans-serif;font-size:50px;color:#ff9f6b;-webkit-text-stroke:2.5px #4a2f24;z-index:6}
      .lw .board{border-radius:0;border-width:4px;box-shadow:8px 8px 0 #c79a72;background:url(${pixBoardURL()}) repeat 0 0/32px 24px;image-rendering:pixelated}
      .lw .basket{border-radius:0;border-width:4px;background:url(${pixWickerURL()}) repeat 0 0/24px 24px;image-rendering:pixelated;box-shadow:inset 0 8px 0 #c79a72}
      .lw .stack i{border-radius:0;border-width:4px;height:16px;box-shadow:inset 0 4px 0 rgba(255,255,255,.35),inset 0 -4px 0 rgba(0,0,0,.1)}.lw .board .r,.lw .board .fp .r,.lw .basket i{border-radius:0!important}.lw .board{border-radius:0}
      .lw .board .r{border-radius:0!important;image-rendering:pixelated;box-shadow:none!important}
      .lw .board .fp .r{box-shadow:6px 6px 0 rgba(74,47,36,.2)!important}
      .lw .side{font-family:"Do Hyeon"}.lw{border-radius:0!important;border-width:4px!important;box-shadow:8px 8px 0 #c79a72!important}
      @media(max-width:0px){.lw{grid-template-columns:1fr}.lw .side{flex-direction:row;justify-content:center}.stack{flex-direction:row;min-height:0;width:auto}.stack i{width:14px;height:30px}}
    </style>
    <div class="lw"><div class="side"><div class="basket" id="bk"></div><span id="bkN">빨래 바구니</span></div>
      <div class="board" id="bd" tabindex="0" aria-label="빨래판. 화살표 방향으로 스와이프"></div>
      <div class="side"><div class="stack" id="st"></div><span>개어 둔 옷</span></div></div>`;
    const bd = root.querySelector("#bd"), st = root.querySelector("#st"), bk = root.querySelector("#bk");
    const TEE = ["#ffb3b3","#a8d4f0","#b8e0c2","#ffe08a","#d4c0ee","#fff3e0","#ffc69e"], PANTS = ["#8fa6d6","#b89a85","#9aa6b5","#c9a98f"], TOWEL = ["#ffd6a8","#a9e0d6","#f9c0d6","#cfd6e0"];
    // 상태: stat=고정 사각형들, fold={rects, origin, dir}. 사각형 [x,y,w,h,뒷면?]
    const GARMENTS = {
      tee: () => [
        {stat:[[90,40,140,180],[230,40,60,60],[145,40,30,9,1]], fold:{rects:[[30,40,60,60]], origin:"right", dir:"R"}},
        {stat:[[90,40,140,180],[145,40,30,9,1],[90,40,60,60,1]], fold:{rects:[[230,40,60,60]], origin:"left", dir:"L"}},
        {stat:[[90,40,140,90],[90,40,60,60,1],[170,40,60,60,1],[145,40,30,9,1]], fold:{rects:[[90,130,140,90]], origin:"top", dir:"U"}},
        {stat:[[90,40,140,90,1]]}],
      pants: () => [
        {stat:[[160,30,60,30],[162,60,58,170]], fold:{rects:[[100,30,60,30],[100,60,58,170]], origin:"right", dir:"R"}},
        {stat:[[160,30,60,115,1]], fold:{rects:[[160,145,60,85,1]], origin:"top", dir:"U"}},
        {stat:[[160,30,60,115,1]]}],
      towel: () => [
        {stat:[[160,55,100,150]], fold:{rects:[[60,55,100,150]], origin:"right", dir:"R"}},
        {stat:[[160,55,100,75,1]], fold:{rects:[[160,130,100,75,1]], origin:"top", dir:"U"}},
        {stat:[[160,55,100,75,1]]}],
      shirtL: () => [ // 긴팔: 소매 길게 → 아래에서 위로 두 번
        {stat:[[95,35,130,190],[225,35,80,40],[145,35,30,9,1]], fold:{rects:[[15,35,80,40]], origin:"right", dir:"R"}},
        {stat:[[95,35,130,190],[95,35,80,40,1],[145,35,30,9,1]], fold:{rects:[[225,35,80,40]], origin:"left", dir:"L"}},
        {stat:[[95,35,130,95],[95,35,80,40,1],[145,35,80,40,1]], fold:{rects:[[95,130,130,95]], origin:"top", dir:"U"}},
        {stat:[[95,35,130,95,1]]}],
    };
    const POOL = [["tee",TEE],["tee",TEE],["pants",PANTS],["towel",TOWEL],["shirtL",TEE]];
    let g = null, step = 0, busy = false, folded = 0, t = CFG.SEC, queue = [];
    const pct = (v, of) => (v / of * 100) + "%";
    const col = (c, back) => back ? api.shade(c, -.16) : c;
    function rectHTML(r, c, ox = 0, oy = 0, bw = 320, bh = 260) {
      return `<div class="r" style="left:${pct(r[0]-ox,bw)};top:${pct(r[1]-oy,bh)};width:${pct(r[2],bw)};height:${pct(r[3],bh)};background:url(${pixGarmentURL(g ? g.k : "tee", c, r, r[4])}) no-repeat 0 0/100% 100%"></div>`;
    }
    function fillBasket() { bk.innerHTML = queue.slice(0, 4).map((q, i) => `<i style="bottom:${8 + i*16}px;background:${q.c}"></i>`).join(""); root.querySelector("#bkN").textContent = `빨래 바구니`; }
    function next() {
      while (queue.length < 5) { const [k, pal] = api.pick(POOL); queue.push({k, c: api.pick(pal)}); }
      const q = queue.shift(); fillBasket();
      g = {steps: GARMENTS[q.k](), c: q.c, k: q.k}; step = 0; busy = false; render();
    }
    function render() {
      const s = g.steps[step]; let h = s.stat.map(r => rectHTML(r, g.c)).join("");
      if (s.fold) {
        const R = s.fold.rects, x0 = Math.min(...R.map(r => r[0])), y0 = Math.min(...R.map(r => r[1])),
              x1 = Math.max(...R.map(r => r[0] + r[2])), y1 = Math.max(...R.map(r => r[1] + r[3])), w = x1 - x0, hh = y1 - y0;
        const org = {right:"right center", left:"left center", top:"center top", bottom:"center bottom"}[s.fold.origin];
        h += `<div class="fp" style="left:${pct(x0,320)};top:${pct(y0,260)};width:${pct(w,320)};height:${pct(hh,260)};transform-origin:${org}">${R.map(r => rectHTML(r, g.c, x0, y0, w, hh)).join("")}</div>`;
        const vert = s.fold.origin === "left" || s.fold.origin === "right", lx = s.fold.origin === "right" ? x1 : x0, ly = s.fold.origin === "top" ? y0 : y1;
        h += vert ? `<div class="line" style="left:${pct(lx,320)};top:${pct(y0-10,260)};height:${pct(hh+20,260)};border-left-width:3px"></div>`
                  : `<div class="line" style="top:${pct(ly,260)};left:${pct(x0-10,320)};width:${pct(w+20,320)};border-top-width:3px"></div>`;
        const ch = {R:"→",L:"←",U:"↑",D:"↓"}[s.fold.dir], nv = {R:["10px","0"],L:["-10px","0"],U:["0","-10px"],D:["0","10px"]}[s.fold.dir];
        h += `<div class="arr" style="left:calc(${pct(x0 + w/2,320)} - 16px);top:calc(${pct(y0 + hh/2,260)} - 26px);--nx:${nv[0]};--ny:${nv[1]}">${ch}</div>`;
      }
      bd.innerHTML = h;
    }
    function swipe(dir) {
      if (busy || !g) return; const s = g.steps[step]; if (!s.fold) return;
      if (dir !== s.fold.dir) { api.sfx.bad(); api.shakeEl(bd); return; }
      busy = true; api.sfx.tone(380, .12, "sine", .05, 260);
      const fp = bd.querySelector(".fp"); bd.querySelectorAll(".arr,.line").forEach(e => e.remove());
      fp.style.transform = (s.fold.origin === "left" || s.fold.origin === "right") ? "scaleX(-1)" : "scaleY(-1)";
      fp.querySelectorAll(".r").forEach(r => r.style.filter = "brightness(.86)");
      setTimeout(() => {
        step++;
        if (step >= g.steps.length - 1) {
          render(); folded++; api.pill("cnt", `${folded}벌`); api.sfx.good();
          bd.insertAdjacentHTML("beforeend", `<div class="done">착착!</div>`);
          st.insertAdjacentHTML("beforeend", `<i style="background:${g.c}"></i>`); if (st.children.length > 8) st.firstElementChild.remove();
          setTimeout(next, 420);
        } else { render(); busy = false; }
      }, 340);
    }
    let sx = 0, sy = 0, on = false;
    bd.addEventListener("pointerdown", e => { on = true; sx = e.clientX; sy = e.clientY; bd.setPointerCapture(e.pointerId); });
    bd.addEventListener("pointerup", e => {
      if (!on) return; on = false; const dx = e.clientX - sx, dy = e.clientY - sy;
      if (Math.hypot(dx, dy) < 30) return; swipe(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? "R" : "L") : (dy > 0 ? "D" : "U"));
    });
    const key = e => { const d = {ArrowRight:"R",ArrowLeft:"L",ArrowUp:"U",ArrowDown:"D"}[e.key]; if (d) { e.preventDefault(); swipe(d); } };
    window.addEventListener("keydown", key);
    api.pill("time", `${t}초`); api.pill("cnt", "0벌");
    const tick = setInterval(() => { t--; api.pill("time", `${t}초`, t <= 5); if (t <= 0) api.end(result()); }, 1000);
    const result = () => ({coins: folded * CFG.COIN, rows: [["개어 둔 옷", `${folded}벌`]]});
    next(); bd.focus();
    return { cleanup() { clearInterval(tick); window.removeEventListener("keydown", key); }, snapshot: result };
  }
});

/* H04 화분 물주기 — 화분 4개의 수분을 초록 구간에 맞춰 유지 */
GAME.register({
  id: "plants", where: "home", name: "화분 물주기",
  desc: "누르고 있으면 물 · 40초 · 최대 20코인",
  help: () => "화분을 누르고 있으면 물을 줘요(키보드 1~4도 가능). 게이지를 초록 구간에 오래 유지할수록 많이 받아요. 너무 많이 주면 뿌리가 썩어요.",
  start(root, api) {
    const CFG = {SEC: api.sec(40), MAX_COIN: 20, POUR: 26, BAND: [40, 75], ROT: 95, DRY: 15};
    const NAMES = ["몬스테라", "선인장", "고무나무", "허브"];
    const POTS = ["#ffb38f", "#9ec6e8", "#ffd36b", "#b8e0c2"];
    root.innerHTML = `<style>
      .pw{background:linear-gradient(#fff6e6 0 62%,#e6b98c 62% 100%);border:3px solid #4a2f24;border-radius:22px;box-shadow:0 5px 0 #c79a72;padding:18px 12px 12px;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;position:relative;overflow:hidden}
      .pw::before{content:"";position:absolute;left:8%;right:8%;top:10px;height:42%;background:linear-gradient(#cfe8f5,#eaf6fb);border:7px solid #fffaf2;outline:3px solid #4a2f24;border-radius:10px;opacity:1}
      .pt{position:relative;display:flex;flex-direction:column;align-items:center;gap:6px;touch-action:none;user-select:none;cursor:pointer;padding-top:40px}
      .pt svg{width:100%;max-width:150px;overflow:visible}.pt svg.pv{position:absolute;visibility:hidden}.pxp{width:132px;height:185px;display:grid;place-items:end center}.pxp img{display:block}
      .pt .can{position:absolute;top:0;left:50%;width:64px;transform:translateX(10%) rotate(0deg);transform-origin:20% 80%;transition:transform .15s;opacity:0}
      .pt.on .can{opacity:1;transform:translateX(10%) rotate(-28deg)}
      .pt .drops{position:absolute;top:44px;left:42%;width:30px;height:70px;opacity:0;background:repeating-linear-gradient(180deg,#5aa9e6 0 6px,transparent 6px 14px);border-radius:6px;animation:dr .3s linear infinite}
      .pt.on .drops{opacity:.8}@keyframes dr{to{background-position:0 14px}}
      .gauge{width:74%;height:16px;border-radius:8px;background:#fffaf2;border:2.5px solid #4a2f24;position:relative;overflow:hidden}
      .gauge .band{position:absolute;top:0;bottom:0;z-index:1;background:rgba(120,210,150,.4);border-left:2px dashed #5cae7a;border-right:2px dashed #5cae7a}
      .gauge .lv{position:absolute;left:0;top:0;bottom:0;background:#8fc6ea;transition:width .05s}
      .pt label{font-size:13px;color:#4a2f24;text-align:center;background:#fffaf2;border:2px solid #e2c3a2;border-radius:10px;padding:1px 8px}
      .pt .st{font-family:"Do Hyeon",sans-serif;font-size:16px}
      .pw{border-radius:6px!important;box-shadow:5px 5px 0 #c79a72!important;background:linear-gradient(#fff6e6 0 62%,#4a2f24 62% calc(62% + 3px),#e6b98c calc(62% + 3px) 100%)!important}
      .pw::before{border-radius:0!important;border-width:8px!important;background:linear-gradient(90deg,transparent calc(50% - 4px),#fffaf2 calc(50% - 4px) calc(50% + 4px),transparent calc(50% + 4px)),linear-gradient(#bfe3f5,#e3f3fb)!important}
      .gauge{border-radius:2px!important;border-width:3px!important}.gauge .lv{background:repeating-linear-gradient(90deg,#8fc6ea 0 6px,#a8d4f0 6px 12px)!important}
      .pt label{border-radius:3px!important;border:3px solid #4a2f24!important;box-shadow:3px 3px 0 rgba(74,47,36,.25)}
      .pt .drops{border-radius:0!important;background:repeating-linear-gradient(180deg,#5aa9e6 0 6px,transparent 6px 12px)!important;width:12px!important;box-shadow:12px 6px 0 -0px rgba(90,169,230,.6)}
      @media(max-width:0px){.pw{grid-template-columns:repeat(2,minmax(0,1fr))}}
    </style><div class="pw" id="pw"></div>`;
    const pw = root.querySelector("#pw");
    const PL = NAMES.map((n, i) => ({n, m: api.rnd(30, 70), rate: 2.2 + Math.random()*3.2, inBand: 0, rot: 0, on: false, grow: 0}));
    pw.innerHTML = PL.map((p, i) => `<div class="pt" data-i="${i}">
      <img class="can" src="${pixCanURL()}" style="image-rendering:pixelated;height:44px">
      <div class="drops"></div>
      <div class="pxp"></div>
      <div class="gauge"><div class="band" style="left:${CFG.BAND[0]}%;width:${CFG.BAND[1]-CFG.BAND[0]}%"></div><div class="lv"></div></div>
      <label><span class="st">${p.n}</span><br><span class="sx">좋아요</span> · 키 ${i+1}</label></div>`).join("");
    const els = [...pw.querySelectorAll(".pt")];
    const setOn = (i, v) => { PL[i].on = v; els[i].classList.toggle("on", v); };
    els.forEach((el, i) => {
      el.addEventListener("pointerdown", e => { el.setPointerCapture(e.pointerId); setOn(i, true); });
      ["pointerup","pointercancel","lostpointercapture"].forEach(ev => el.addEventListener(ev, () => setOn(i, false)));
    });
    const kd = e => { const i = +e.key - 1; if (i >= 0 && i < 4) setOn(i, true); }, ku = e => { const i = +e.key - 1; if (i >= 0 && i < 4) setOn(i, false); };
    window.addEventListener("keydown", kd); window.addEventListener("keyup", ku);

    function drawPlant(i, p) {
      const g = els[i].querySelector(".plant"), dry = p.m < 25, wet = p.m > 88 || p.rot > 0;
      const leaf = p.rot > 0 ? "#b39468" : dry ? "#d6cf7a" : wet ? "#8fbf6a" : "#7cc98a";
      const droop = dry ? Math.round((25 - p.m) * 1.6 / 6) * 6 : 0, h = Math.round((52 + p.grow * 26) / 4) * 4, sway = Math.round(Math.sin(performance.now()/700 + i) * 2);
      const ok = p.m >= CFG.BAND[0] && p.m <= CFG.BAND[1] && p.rot <= 0, mood = p.rot > 0 ? "x" : dry ? "sad" : ok ? "joy" : "meh";
      const hL = Math.round(h * 0.33), swL = Math.round(sway / 2), key = [leaf, droop, hL, swL, mood, p.grow > .6].join();
      if (els[i]._k !== key) { els[i]._k = key; const box = els[i].querySelector(".pxp"); let c = box.querySelector("canvas");
        if (!c) { box.innerHTML = ""; c = document.createElement("canvas"); c.width = 33; c.height = 46; c.style.cssText = "width:132px;height:184px;image-rendering:pixelated;display:block"; box.appendChild(c); }
        const x = c.getContext("2d"); x.clearRect(0, 0, 33, 46); x.drawImage(pixPlant(i, POTS[i], leaf, droop, hL, swL, mood, p.grow > .6), 0, 0); }
      els[i].querySelector(".lv").style.width = p.m + "%";
      els[i].querySelector(".sx").textContent = p.rot > 0 ? "뿌리가 썩어요!" : dry ? "목말라요" : p.m > CFG.BAND[1] ? "충분해요" : p.m >= CFG.BAND[0] ? "좋아요" : "조금 목말라요";
    }
    let t = CFG.SEC, last = performance.now(), elapsed = 0, raf, splash = 0;
    api.pill("time", `${t}초`); api.pill("score", "유지 0%");
    const score = () => elapsed ? PL.reduce((a, p) => a + p.inBand, 0) / (elapsed * 4) : 0;
    (function loop(now) {
      now = now || performance.now(); const dt = Math.min(.1, (now - last) / 1000); last = now; elapsed += dt;
      PL.forEach((p, i) => {
        if (Math.random() < dt * .15) p.rate = 2.2 + Math.random() * 3.2; // 햇빛 변화
        if (p.rot > 0) p.rot -= dt; else p.m -= p.rate * dt;
        if (p.on) { p.m += CFG.POUR * dt; if (performance.now() - splash > 120) { splash = performance.now(); api.sfx.tone(1200 + Math.random()*600, .03, "sine", .015); } }
        p.m = Math.max(0, Math.min(100, p.m));
        if (p.m >= CFG.ROT && p.rot <= 0) { p.rot = 3; api.sfx.bad(); }
        const ok = p.m >= CFG.BAND[0] && p.m <= CFG.BAND[1] && p.rot <= 0;
        if (ok) { p.inBand += dt; p.grow = Math.min(1, p.grow + dt * .03); }
        drawPlant(i, p);
      });
      api.pill("score", `유지 ${Math.round(score() * 100)}%`);
      raf = requestAnimationFrame(loop);
    })();
    const tick = setInterval(() => { t--; api.pill("time", `${t}초`, t <= 5); if (t <= 0) api.end(result()); }, 1000);
    const result = () => ({coins: Math.round(CFG.MAX_COIN * Math.min(1, score() / .85)), rows: [["초록 구간 유지율", `${Math.round(score()*100)}%`]], note: "유지율 85% 이상이면 최대 보상이에요. 집안일은 아무리 잘해도 보상이 늘지 않아요."});
    return { cleanup() { cancelAnimationFrame(raf); clearInterval(tick); window.removeEventListener("keydown", kd); window.removeEventListener("keyup", ku); }, snapshot: result };
  }
});

/* H05 요리 — 레시피 순서대로 재료 넣기 + 불 조절(꾹 눌렀다 초록에서 떼기) */
GAME.register({
  id: "cooking", where: "home", name: "요리",
  desc: "순서대로 넣고 불 조절 · 45초 · 한 그릇당 6코인",
  help: () => "레시피 순서대로 재료를 누르세요. '불' 단계는 버튼을 꾹 누르고 있다가 초록 구간에서 떼면 성공, 넘기면 타요.",
  start(root, api) {
    const CFG = {SEC: api.sec(45), COIN: 6, HEAT_RATE: 34, ZONE: [68, 90], LOCK: .8};
    const ING = {water:["물","#a8d4f0"], noodle:["면","#ffe3a0"], soup:["스프","#ff9f80"], oil:["기름","#fbe38f"], rice:["밥","#fffaf2"],
                 egg:["계란","#ffe066"], salt:["소금","#eef0f2"], kimchi:["김치","#ff8a80"], tofu:["두부","#fbf3e4"], onion:["파","#b5e3a0"]};
    const RECIPES = [
      {name:"라면", steps:["water","HEAT:물 끓이기","noodle","soup","HEAT:면 익히기"]},
      {name:"계란볶음밥", steps:["oil","rice","egg","HEAT:볶기","salt"]},
      {name:"김치찌개", steps:["kimchi","HEAT:김치 볶기","water","tofu","onion"]},
      {name:"계란국", steps:["water","HEAT:끓이기","egg","onion","salt"]},
    ];
    root.innerHTML = `<style>
      .ck{display:grid;grid-template-columns:210px minmax(0,1fr);gap:14px;padding:14px;color:#4a2f24;border:3px solid #4a2f24;border-radius:14px;box-shadow:0 5px 0 #c79a72;
          background:linear-gradient(transparent calc(100% - 56px),#e6b98c calc(100% - 56px),#e6b98c calc(100% - 52px),#d6a46e calc(100% - 52px)),
          linear-gradient(#cfe5da 3px,transparent 3px) 0 0/30px 30px,linear-gradient(90deg,#cfe5da 3px,#eef8f3 3px) 0 0/30px 30px}
      .ck img.px{image-rendering:pixelated;display:block}
      .rc{background:#fffaf0;background-image:repeating-linear-gradient(transparent 0 25px,#f0dcc4 25px 27px);color:#4a2f24;border:3px solid #4a2f24;border-radius:6px;padding:16px 12px 10px;box-shadow:4px 4px 0 rgba(74,47,36,.25);transform:rotate(-1.5deg);position:relative;font-family:"Galmuri11","Do Hyeon",sans-serif}
      .rc::before{content:"";position:absolute;left:50%;top:-10px;width:60px;height:18px;margin-left:-30px;background:rgba(255,179,193,.85);border:2px solid #4a2f24;transform:rotate(3deg)}
      .rc h3{font-size:22px;margin-bottom:6px;font-family:"Galmuri11","Do Hyeon",sans-serif}.rc ol{margin:0;padding-left:0;list-style:none;line-height:27px;font-size:14px}
      .rc li{display:flex;align-items:center;gap:5px;padding:0 4px}.rc li img{width:16px;height:16px}
      .rc li.now{background:#ffe08a;outline:2px solid #4a2f24}.rc li.ok{text-decoration:line-through;opacity:.45}
      .rc li::before{content:"□";font-size:12px}.rc li.ok::before{content:"■"}.rc li.now::before{content:"▶"}
      .stove{position:relative;display:flex;flex-direction:column;align-items:center;gap:6px;padding:4px 6px}
      .potwrap{position:relative;width:220px;height:170px;margin-top:40px}
      .pot{position:absolute;left:10px;bottom:38px;width:200px;height:120px;background:url(${pixPotURL()}) no-repeat bottom/200px 120px;image-rendering:pixelated}
      .pot .in{position:absolute;left:26px;right:26px;top:-14px;height:40px;overflow:visible}
      .pot .in img.ing{position:absolute;width:32px;height:32px;bottom:0;filter:drop-shadow(0 2px 0 rgba(74,47,36,.3))}
      .pot .wave{position:absolute;left:22px;right:22px;top:12px;height:10px;background:#9ec6e8;border:3px solid #4a2f24;opacity:0}
      .pot.wet .wave{opacity:1}
      .pot.burnt{filter:sepia(.6) brightness(.7)}
      .pot .steam{position:absolute;left:50px;top:-56px;width:100px;height:50px;opacity:0;background:url(${pixURL("steam")}) no-repeat center/48px 48px;image-rendering:pixelated;animation:stm 1s steps(4) infinite}
      .pot.hot .steam{opacity:1}@keyframes stm{to{transform:translateY(-12px);opacity:.2}}
      .burner{position:absolute;left:0;bottom:0;width:220px;height:60px}
      .burner img{position:absolute;inset:0;width:220px;height:60px}.burner .on{opacity:0}
      .pot.hot + .burner .on{opacity:1}
      .hgauge{width:300px;height:22px;background:#fff;border:3px solid #4a2f24;position:relative;overflow:hidden;box-shadow:3px 3px 0 rgba(74,47,36,.25)}
      .hgauge .z{position:absolute;top:0;bottom:0;background:repeating-linear-gradient(90deg,#8fd3b4 0 6px,#a8dcc0 6px 12px)}
      .hgauge .v{position:absolute;left:0;top:0;bottom:0;background:repeating-linear-gradient(90deg,#ff9a5c 0 6px,#ffb38f 6px 12px);border-right:3px solid #4a2f24}
      .shelf2{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px;width:100%}
      .shelf2 button{display:flex;flex-direction:column;align-items:center;gap:0;padding:3px 2px!important;min-height:0!important;color:#4a2f24;font-family:"Galmuri11","Do Hyeon",sans-serif;font-size:13px;border:3px solid #4a2f24!important;border-radius:6px!important;box-shadow:0 3px 0 rgba(74,47,36,.35)}
      .shelf2 button img{width:32px;height:32px}
      .fire{background:#ff9a5c;color:#fff;border:3px solid #4a2f24!important;border-radius:6px!important;box-shadow:0 4px 0 #b85d31!important;text-shadow:2px 2px 0 rgba(74,47,36,.35);font-family:"Galmuri11","Do Hyeon",sans-serif;font-size:18px;width:300px;min-height:40px!important;user-select:none;touch-action:none}
      .potwrap.top{width:320px;height:212px;margin-top:0}
      .potwrap.top .burner{left:0;bottom:0;width:320px;height:152px;z-index:0}.potwrap.top .burner img{width:320px;height:152px}
      .potwrap.top .pot{left:32px!important;bottom:20px!important;width:256px!important;height:160px!important;z-index:1;background:url(${pixPotTopURL()}) no-repeat 0 0/256px 160px}
      .potwrap.top .pot.hot ~ .burner .on{opacity:1}
      .potwrap.top .bowl{position:absolute;left:32px;top:16px;width:192px;height:88px;border-radius:50%;overflow:hidden}
      .potwrap.top .wave{position:absolute;inset:0;top:0;height:auto;border:0;background:#9ec6e8;opacity:0;box-shadow:inset 0 10px 0 rgba(255,255,255,.35)}
      .potwrap.top .pot.wet .wave{opacity:.92}.potwrap.top .pot.wet.ck_soup .wave,.potwrap.top .pot.wet.ck_kimchi .wave{background:#e8714a}
      .potwrap.top .pot.ck_oil:not(.wet) .wave{opacity:.75;background:#f6dc7a}
      .potwrap.top .salt{position:absolute;inset:0;opacity:0;background:radial-gradient(#fff 0 2px,transparent 2.5px) 0 0/22px 14px,radial-gradient(#fff 0 2px,transparent 2.5px) 11px 7px/22px 14px}
      .potwrap.top .pot.ck_salt .salt{opacity:.8}
      .potwrap.top .in{position:absolute;inset:0;left:0;right:0;top:0;height:auto}
      .potwrap.top .in img.ing{bottom:auto;width:32px;height:32px}
      .potwrap.top .ckbub{position:absolute;inset:0;opacity:0}
      .potwrap.top .ckbub::before,.potwrap.top .ckbub::after{content:"";position:absolute;left:0;top:0;width:8px;height:8px;border-radius:2px;box-shadow:40px 30px 0 #fff,104px 26px 0 #fff,154px 36px 0 #fff,120px 42px 0 #fff,146px 66px 0 #fff}
      .potwrap.top .ckbub::after{width:4px;height:4px;box-shadow:70px 52px 0 #fff,132px 56px 0 #fff,86px 70px 0 #fff,58px 46px 0 #fff,96px 50px 0 #fff}
      .potwrap.top .pot.hot.wet .ckbub{opacity:.85;animation:ckbub .4s steps(1) infinite}@keyframes ckbub{50%{transform:translate(4px,-4px)}}
      .potwrap.top .steam{left:104px;top:-30px;z-index:2}
      .fire.on{background:#ff7a4a;transform:translateY(3px);box-shadow:0 1px 0 #b85d31!important}
      .fire:disabled{background:#e6dccc;color:#a39484;box-shadow:0 4px 0 #c9b9a6!important;text-shadow:none}
      .ckmsg{min-height:24px;font-size:15px}
      @media(max-width:0px){.ck{grid-template-columns:1fr}.shelf2{grid-template-columns:repeat(5,minmax(0,1fr))}.shelf2 button{font-size:13px;padding:6px 2px}}
    </style>
    <div class="ck"><div class="rc" id="rc"></div>
      <div class="stove"><div class="potwrap top"><div class="pot" id="pot"><div class="steam"></div><div class="bowl"><div class="wave"></div><div class="salt"></div><div class="in" id="pin"></div><div class="ckbub"></div></div></div><div class="burner"><img class="px off" src="${pixStoveTopURL(0)}"><img class="px on" src="${pixStoveTopURL(1)}"></div></div>
        <div class="hgauge" id="hg"><div class="z" style="left:${CFG.ZONE[0]}%;width:${CFG.ZONE[1]-CFG.ZONE[0]}%"></div><div class="v" id="hv"></div></div>
        <button class="fire" id="fire">불 (꾹 누르기)</button>
        <div class="shelf2" id="sh">${Object.entries(ING).map(([k,[n,c]]) => `<button data-g="${k}" style="background:${c}">${pixImg(k, 32)}${n}</button>`).join("")}</div>
        <div class="ckmsg" id="cm"></div></div></div>`;
    const $ = s => root.querySelector(s);
    let rec, si, heat = 0, holding = false, lock = 0, dishes = 0, burnt = 0, t = CFG.SEC;
    function newDish() { rec = api.pick(RECIPES); si = 0; heat = 0; $("#pin").innerHTML = ""; $("#pot").className = "pot"; drawRecipe(); }
    function drawRecipe() {
      $("#rc").innerHTML = `<h3>${rec.name}</h3><ol>${rec.steps.map((s, i) => `<li class="${i < si ? "ok" : i === si ? "now" : ""}">${s.startsWith("HEAT:") ? "🔥 " + s.slice(5) : pixImg(s, 16) + ING[s][0] + " 넣기"}</li>`).join("")}</ol>`;
      const heatStep = rec.steps[si]?.startsWith("HEAT:"); $("#fire").disabled = !heatStep; $("#hv").style.width = heat + "%";
    }
    const msg = (m, bad) => { $("#cm").textContent = m; $("#cm").style.color = bad ? "#d64545" : "#2f9e5b"; };
    function advance() {
      si++; if (si >= rec.steps.length) { dishes++; api.pill("cnt", `${dishes}그릇`); api.sfx.good(); msg(`${rec.name} 완성!`); api.floatText($(".stove"), 120, 10, "완성!", "#ff9a5c"); setTimeout(newDish, 500); }
      drawRecipe();
    }
    $("#sh").onclick = e => {
      const b = e.target.closest("[data-g]"); if (!b || lock > 0) return; const step = rec.steps[si]; if (!step) return;
      if (step === b.dataset.g) {
        const [, c] = ING[step], n = step === "water" ? 1 : api.rnd(3, 6);
        if (step === "water") $("#pot").classList.add("wet");
        $("#pot").classList.add("ck_" + step);
        if (!["water", "oil", "salt", "soup"].includes(step)) { const cnt = $("#pin").children.length; for (let k = 0; k < 2; k++) { const n = cnt * 2 + k, a = n * 2.4 + api.rnd(0, 6) / 10, r = Math.min(.85, .3 + Math.sqrt(n + .5) * .2); $("#pin").insertAdjacentHTML("beforeend", `<img class="px ing" src="${pixURL(step)}" style="left:${Math.round(96 + Math.cos(a) * r * 72 - 16)}px;top:${Math.round(44 + Math.sin(a) * r * 30 - 16)}px;transform:rotate(${api.rnd(-20, 20)}deg)">`); } }
        api.sfx.pop(); advance();
      } else { lock = CFG.LOCK; api.sfx.bad(); api.shakeEl(b); msg(step.startsWith("HEAT:") ? "지금은 불을 켤 차례예요!" : "어? 그거 아닌데…", true); }
    };
    const fire = $("#fire");
    fire.addEventListener("pointerdown", e => { if (fire.disabled) return; fire.setPointerCapture(e.pointerId); holding = true; fire.classList.add("on"); $("#pot").classList.add("hot"); });
    const release = () => {
      if (!holding) return; holding = false; fire.classList.remove("on"); $("#pot").classList.remove("hot");
      if (heat >= CFG.ZONE[0] && heat <= CFG.ZONE[1]) { msg("딱 좋아요!"); heat = 0; advance(); }
      else if (heat > 0) msg("아직 덜 익었어요. 다시 꾹!", true);
    };
    ["pointerup","pointercancel"].forEach(ev => fire.addEventListener(ev, release));
    let last = performance.now(), raf;
    (function loop(now) {
      now = now || performance.now(); const dt = Math.min(.1, (now - last)/1000); last = now;
      if (lock > 0) lock -= dt;
      if (holding) { heat += CFG.HEAT_RATE * dt; if (Math.random() < dt*6) api.sfx.tone(180 + Math.random()*80, .05, "sawtooth", .01);
        if (heat > 100) { holding = false; fire.classList.remove("on"); $("#pot").classList.remove("hot"); burnt++; api.sfx.bad(); msg(`탔어요… ${rec.name} 처음부터`, true); $("#pot").classList.add("burnt"); setTimeout(newDish, 700); heat = 0; } }
      $("#hv").style.width = Math.min(100, heat) + "%";
      raf = requestAnimationFrame(loop);
    })();
    api.pill("time", `${t}초`); api.pill("cnt", "0그릇");
    const tick = setInterval(() => { t--; api.pill("time", `${t}초`, t <= 5); if (t <= 0) api.end(result()); }, 1000);
    const result = () => ({coins: dishes * CFG.COIN, rows: [["완성한 요리", `${dishes}그릇`], ["태운 요리", `${burnt}번`]], note: "직접 해 먹으면 식비가 조금 줄어요(보상에 포함). 집안일은 아무리 잘해도 보상이 늘지 않아요."});
    newDish();
    return { cleanup() { cancelAnimationFrame(raf); clearInterval(tick); }, snapshot: result };
  }
});

/* O01 지옥철 출근 (환상) — 인파를 헤치고 '회사역'에서 내리기 */
GAME.register({
  id: "subway", where: "out", stat: "stamina", name: "지옥철 출근",
  desc: "인파 헤치고 하차 · 환상 연출",
  tiers: ["1호선", "2호선 출근길", "끝나지 않는 환승"],
  help: t => ["방향키·WASD 또는 화면을 누른 채로 움직여요. '회사역'에서 문이 열리면 문 칸에 닿아 내리세요. 사람 사이에 끼이면 멘탈이 깎여요.",
              "숙련: 사람이 더 많고, 문이 열리면 타는 사람들이 밀고 들어와요. 브레이크 쏠림도 세져요.",
              "베테랑: 정거장이 늘고 문이 빨리 닫혀요. 멘탈이 낮아질수록 객차가 이상해집니다."][t-1],
  start(root, api) {
    const T = {1:{n:42,travel:7.5,door:4.6,stops:3,wave:1,inflow:0},
               2:{n:70,travel:6.5,door:3.8,stops:4,wave:1.5,inflow:1},
               3:{n:95,travel:5.5,door:3.1,stops:5,wave:2,inflow:1.7}}[api.tier];
    const NAMES = ["새벽", "월요일", "야근", "회의실", "적금", "마감", "환승의 늪"];
    const route = api.shuffle(NAMES).slice(0, T.stops - 1).map(s => s + "역").concat(["회사역"]);
    root.innerHTML = `<div style="background:#c9d3ea;border:4px solid #4a2f24;border-radius:0;box-shadow:8px 8px 0 #c79a72;padding:10px"><canvas class="gc" width="960" height="400"></canvas>
      <div class="pad"><span></span><button data-d="u" aria-label="위">▲</button><span></span><button data-d="l" aria-label="왼쪽">◀</button><button data-d="d" aria-label="아래">▼</button><button data-d="r" aria-label="오른쪽">▶</button></div></div>`;
    const cv = root.querySelector("canvas"), PS = pxStage(cv, 4), cx = PS.g, W = cv.width, H = cv.height;
    const X0 = 30, X1 = W - 30, Y0 = 70, Y1 = H - 40, DOORS = [190, 480, 770], DW = 80, R = 15;
    const crowd = Array.from({length: T.n}, () => {
      const x = X0 + 20 + Math.random() * (X1 - X0 - 40), y = Y0 + 20 + Math.random() * (Y1 - Y0 - 40);
      return {x, y, vx: 0, vy: 0, hx: x, hy: y, c: api.pick(["#9ec6e8","#ffc4a8","#c8e6bc","#e7c4e0","#f6e0a0","#b8b2d8","#c9ccd6"]), hc: api.pick(["#2b2422","#4a3127","#6e4630","#77717b","#a8876b"]), sk: api.pick(["#fbe4d6","#f3cfb4","#d9aa88"]), ph: Math.random()*7, tall: Math.random() < .25};
    });
    const me = {x: (X0 + X1) / 2, y: (Y0 + Y1) / 2, vx: 0, vy: 0};
    crowd.forEach(c => { if (Math.hypot(c.x - me.x, c.y - me.y) < 40) c.x += 60; });
    const G = {stop: 0, phase: "travel", pt: 0, side: "top", mental: 100, missed: 0, done: false, ok: false, wave: 0, waveDir: 1, time: 0, msg: "", msgT: 0};
    const keys = {}; let ptr = null;
    const kd = e => { const k = {ArrowUp:"u",KeyW:"u",ArrowDown:"d",KeyS:"d",ArrowLeft:"l",KeyA:"l",ArrowRight:"r",KeyD:"r"}[e.code]; if (k) { keys[k] = true; e.preventDefault(); } };
    const ku = e => { const k = {ArrowUp:"u",KeyW:"u",ArrowDown:"d",KeyS:"d",ArrowLeft:"l",KeyA:"l",ArrowRight:"r",KeyD:"r"}[e.code]; if (k) keys[k] = false; };
    window.addEventListener("keydown", kd); window.addEventListener("keyup", ku);
    cv.addEventListener("pointerdown", e => { cv.setPointerCapture(e.pointerId); ptr = api.canvasPt(cv, e); });
    cv.addEventListener("pointermove", e => { if (ptr) ptr = api.canvasPt(cv, e); });
    ["pointerup","pointercancel"].forEach(ev => cv.addEventListener(ev, () => ptr = null));
    root.querySelectorAll(".pad button").forEach(b => { const d = b.dataset.d;
      b.addEventListener("pointerdown", () => keys[d] = true); ["pointerup","pointerleave","pointercancel"].forEach(ev => b.addEventListener(ev, () => keys[d] = false)); });
    const say = m => { G.msg = m; G.msgT = 2.2; };
    function hud() { api.pill("stn", `${route[G.stop]}${G.phase === "door" ? " · 문 열림" : " 가는 중"}`, G.phase === "door" && G.stop === route.length - 1 + G.missed && false); api.pill("mnt", `멘탈 ${Math.round(G.mental)}`, G.mental < 30); }
    const isTarget = () => route[G.stop] === "회사역";
    function arrive() { G.phase = "door"; G.pt = 0; G.side = Math.random() < .5 ? "top" : "bot"; G.wave = .7; G.waveDir = 1; api.sfx.tone(880, .25, "sine", .05, 660); say(`${route[G.stop]}입니다. 내리실 문은 ${G.side === "top" ? "위쪽" : "아래쪽"}`); }
    function depart() {
      G.phase = "travel"; G.pt = 0; G.wave = .6; G.waveDir = -1;
      if (isTarget()) { G.missed++; say("회사역을 지나쳤다!"); api.sfx.bad(); if (G.missed >= 2) return finish(false); route.push("회사역"); }
      G.stop++;
    }
    function finish(ok) { G.done = true; G.ok = ok; setTimeout(() => api.end(result()), ok ? 900 : 1200); if (ok) api.sfx.good(); }
    let last = performance.now(), raf;
    function step(dt) {
      G.time += dt; G.pt += dt; G.msgT -= dt;
      if (!G.done) {
        if (G.phase === "travel" && G.pt >= T.travel) arrive();
        else if (G.phase === "door" && G.pt >= T.door) depart();
      }
      // 입력
      let ax = 0, ay = 0;
      if (keys.l) ax -= 1; if (keys.r) ax += 1; if (keys.u) ay -= 1; if (keys.d) ay += 1;
      if (ptr) { const dx = ptr.x - me.x, dy = ptr.y - me.y, d = Math.hypot(dx, dy); if (d > 8) { ax = dx / d; ay = dy / d; } }
      const al = Math.hypot(ax, ay) || 1, sp = 170 * (.55 + .45 * G.mental / 100);
      me.vx += (ax / al * sp - me.vx) * Math.min(1, dt * 8); me.vy += (ay / al * sp - me.vy) * Math.min(1, dt * 8);
      // 쏠림(브레이크)
      if (G.wave > 0) G.wave -= dt;
      const wf = G.wave > 0 ? Math.sin(G.wave / .7 * Math.PI) * 260 * T.wave * G.waveDir : 0;
      const doorY = G.side === "top" ? Y0 : Y1;
      crowd.forEach(c => {
        c.vx += ((c.hx - c.x) * 1.2 + wf + (Math.random() - .5) * 40) * dt; c.vy += ((c.hy - c.y) * 1.2 + (Math.random() - .5) * 40) * dt;
        if (G.phase === "door" && T.inflow) { // 타는 사람들이 밀고 들어옴
          DOORS.forEach(dx => { const d = Math.hypot(c.x - dx, c.y - doorY); if (d < 150) { c.vy += (G.side === "top" ? 1 : -1) * 220 * T.inflow * dt * (1 - d/150); } });
        }
        c.vx *= .9; c.vy *= .9; c.x += c.vx * dt; c.y += c.vy * dt;
      });
      me.vx += wf * .6 * dt * 10; me.x += me.vx * dt; me.y += me.vy * dt;
      // 충돌(밀어내기)
      const all = crowd.concat([me]); let squeeze = 0;
      for (let i = 0; i < all.length; i++) for (let j = i + 1; j < all.length; j++) {
        const a = all[i], b = all[j], dx = b.x - a.x, dy = b.y - a.y, d2 = dx*dx + dy*dy, m = 2*R;
        if (d2 < m*m && d2 > .01) { const d = Math.sqrt(d2), o = (m - d) / 2, nx = dx/d, ny = dy/d;
          const wa = a === me ? .75 : .5, wb = b === me ? .75 : .5; a.x -= nx*o*wa*2*.5; a.y -= ny*o*wa*2*.5; b.x += nx*o*wb*2*.5; b.y += ny*o*wb*2*.5;
          if (a === me || b === me) squeeze++; }
      }
      all.forEach(p => { p.x = Math.max(X0 + R, Math.min(X1 - R, p.x)); p.y = Math.max(Y0 + R, Math.min(Y1 - R, p.y)); });
      // 멘탈
      if (!G.done) { G.mental += (squeeze >= 3 ? -(squeeze - 2) * 2.6 : 3) * dt; if (G.wave > 0 && squeeze) G.mental -= 6 * dt * T.wave; G.mental = Math.max(0, Math.min(100, G.mental));
        if (G.mental <= 0) { say("멘탈이 바닥났다… 다음 역까지 멍하니"); G.mental = 25; G.missed += .5; } }
      // 하차 판정
      if (!G.done && G.phase === "door") {
        const atDoor = DOORS.some(dx => Math.abs(me.x - dx) < DW/2) && (G.side === "top" ? me.y < Y0 + R + 6 : me.y > Y1 - R - 6);
        if (atDoor) { if (isTarget()) { say("출근 성공!"); finish(true); } else if (G.msgT < 1) say(`여긴 ${route[G.stop]}… 아직 아니야`); }
      }
      hud();
    }
    const O = "#4a2f24", r4 = v => Math.round(v / 4);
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
    (function loop(now) { now = now || performance.now(); const dt = Math.min(.05, (now - last) / 1000); last = now; step(dt); draw(); raf = requestAnimationFrame(loop); })();
    function result() {
      const base = G.ok ? .55 + .5 * G.mental / 100 : .15, late = G.missed > 0 ? .7 : 1;
      return {score: base * late, rows: [["결과", G.ok ? (G.missed ? "지각 출근" : "정시 출근") : G.done ? "출근 실패" : "중도 포기"], ["남은 멘탈", Math.round(G.mental)], ["지나친 회사역", `${Math.floor(G.missed)}번`]],
        note: "출근만 해도 하루치 기운이 빠져요."};
    }
    return { cleanup() { cancelAnimationFrame(raf); window.removeEventListener("keydown", kd); window.removeEventListener("keyup", ku); }, snapshot: result };
  }
});

/* O02 편의점 알바 — 주문 기억 · 조합 · 계산 */
GAME.register({
  id: "store", where: "out", stat: "hand", name: "편의점 알바",
  desc: "주문 받고 계산 · 60초",
  tiers: ["알바", "숙련 알바", "점장 대리"],
  help: t => ["상품을 눌러 계산대에 올리고 「계산」. 손님 인내심이 닳기 전에!",
              "숙련: 주문 말풍선이 3초 뒤 사라져요(기억하세요). 도시락은 전자레인지로 데워야 해요.",
              "베테랑: 진상 손님이 주문을 중간에 바꿔요. 손님도 더 빨리 지칩니다."][t-1],
  start(root, api) {
    const T = {1:{spawn:6,pat:22,items:[1,2],memory:false,heat:false,jin:0,target:8},
               2:{spawn:4.5,pat:17,items:[2,3],memory:true,heat:true,jin:0,target:10},
               3:{spawn:3.6,pat:13,items:[2,3],memory:true,heat:true,jin:.35,target:12}}[api.tier];
    const SEC = api.sec(60), MEMO = 3;
    const PROD = [["kimbap","삼각김밥","#fffaf2"],["ramen","컵라면","#ffb38f"],["milk","바나나우유","#ffe9a0"],["coffee","캔커피","#d9b79c"],["snack","과자","#b5e3b8"],["dosirak","도시락","#b9dcf7"]];
    const PN = Object.fromEntries(PROD.map(p => [p[0], p[1]])), PC = Object.fromEntries(PROD.map(p => [p[0], p[2]]));
    const FACES = ["#f2c6a0","#e0a87e","#c98d62","#f7d7b8","#b67b52"], SHIRTS = ["#56606d","#7b5ea7","#3f7f6e","#a65d4c","#4a6fa5"];
    root.innerHTML = `<style>
      .sto{border:3px solid #4a2f24;border-radius:22px;box-shadow:0 5px 0 #c79a72;padding:14px;color:#4a2f24;background:linear-gradient(#e6f3ec 0 46%,#f6e7d3 46%);background-size:100% 100%}
      .sto .queue{display:flex;gap:12px;align-items:flex-end;min-height:200px;padding:8px 14px;border-bottom:12px solid #e6b98c;box-shadow:0 3px 0 #4a2f24;overflow-x:auto;background:linear-gradient(rgba(255,250,242,.5),rgba(255,250,242,.5)),url(${pixShelfURL()}) repeat 0 6px/192px 160px;image-rendering:pixelated}
      .cust{flex:none;width:92px;display:flex;flex-direction:column;align-items:center;gap:4px;opacity:.65;transition:width .2s}
      .cust.front{opacity:1;width:160px}
      .bubble{background:#fff;color:#4a2f24;border:2.5px solid #4a2f24;border-radius:14px;font-family:"Do Hyeon";font-size:16px!important;padding:6px 8px;font-size:13.5px;min-height:46px;width:100%;text-align:center;line-height:1.3;position:relative}
      .bubble::after{content:"";position:absolute;left:50%;bottom:-7px;border:7px solid transparent;border-top-color:#fff;border-bottom:0;transform:translateX(-50%)}
      .bubble.q{font-family:"Do Hyeon",sans-serif;font-size:28px}.bubble.shk{animation:shk .4s 2}
      .pat{width:100%;height:9px;background:#fff;border:2px solid #4a2f24;border-radius:5px;overflow:hidden}.pat i{display:block;height:100%}
      .shelf{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:8px;margin:14px 0}
      .prod{color:#4a2f24;font-family:"Do Hyeon";font-size:18px;padding:10px 4px;min-height:64px;border:2.5px solid #4a2f24!important;box-shadow:0 3px 0 rgba(74,47,36,.35)}
      .prod:active{transform:translateY(2px);box-shadow:none}
      .counter{display:flex;flex-wrap:wrap;gap:10px;align-items:center}
      .sto img.px{image-rendering:pixelated;display:block}
      .sto .prod{display:flex;flex-direction:column;align-items:center;gap:2px;padding:6px 4px!important;border-radius:8px!important;font-family:"Galmuri11","Do Hyeon",sans-serif;font-size:14px!important}
      .sto .prod img{filter:drop-shadow(0 2px 0 rgba(74,47,36,.25))}
      .sto .bubble{display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:2px;border-radius:10px!important;min-height:54px!important}
      .sto .bubble .oi{display:flex;flex-direction:column;align-items:center;font-size:10px;font-family:"Galmuri11","Do Hyeon",sans-serif;line-height:1}
      .sto .bubble .oi em{font-style:normal;color:#e8575a}
      .sto .tray button{display:flex;align-items:center;gap:2px;padding:2px 6px!important;border-radius:8px!important}
      .sto .tray button em{font-style:normal;font-size:13px}.sto .tray button i{font-style:normal;font-size:11px;opacity:.6;margin-left:2px}
      .sto .reg{filter:drop-shadow(0 3px 0 rgba(74,47,36,.25))}
      .sto .cust{background:linear-gradient(transparent 70%,rgba(255,250,242,.0))}
      .tray{flex:1 1 260px;min-height:52px;background:#fffaf2;border:2.5px dashed #c79a72;border-radius:12px;padding:6px;display:flex;flex-wrap:wrap;gap:6px}
      .tray button{min-height:38px;padding:4px 10px;font-size:13px;color:#4a2f24;border:2px solid #4a2f24!important}
      .act{background:#ff9f6b;color:#fff;border:2.5px solid #4a2f24!important;box-shadow:0 3px 0 #b85d31!important;font-family:"Do Hyeon",sans-serif;font-size:20px}.act.alt{background:#fffaf2;color:#4a2f24;box-shadow:0 3px 0 #c79a72!important}
      .smsg{min-height:26px;margin-top:8px;font-size:15px}
      @media(max-width:0px){.shelf{grid-template-columns:repeat(3,minmax(0,1fr))}}
    </style>
    <div class="sto"><div class="queue" id="q"></div>
      <div class="shelf" id="sh">${PROD.map(p => `<button class="prod" style="background:${p[2]}" data-p="${p[0]}">${pixImg(p[0], 48)}<span>${p[1]}</span></button>`).join("")}</div>
      <div class="counter">${pixImg("register", 64, "reg")}<div class="tray" id="tray"></div>
        ${T.heat ? `<button class="act alt" id="mic">전자레인지</button>` : ""}<button class="act alt" id="clr">비우기</button><button class="act" id="pay">계산</button></div>
      <div class="smsg" id="msg"></div></div>`;
    const $ = s => root.querySelector(s);
    const G = {t: SEC, q: [], tray: [], served: 0, miss: 0, wrong: 0, tips: 0, spawnT: 0, micro: 0, uid: 0};
    const rnd = api.rnd;
    const order = () => Array.from({length: rnd(...T.items)}, () => api.pick(PROD)[0]);
    const add = () => G.q.push({id: ++G.uid, order: order(), pat: T.pat, max: T.pat, look: (() => { const sx = api.pick(["f","m"]); return {sex: sx, hair: api.pick(LOOK_OPT.hair[sx])[0], hc: api.rnd(0, 4), outfit: api.rnd(0, 4), skin: api.rnd(0, 2), acc: api.pick(["none","none","phones","cross","beanie"])}; })(), jin: Math.random() < T.jin, changed: false, frontAt: G.t});
    const key = (p, hot) => p === "dosirak" && T.heat ? (hot ? "dosirak*" : "dosirak") : p;
    const say = (m, bad) => { $("#msg").textContent = m; $("#msg").style.color = bad ? "#d64545" : "#2f9e5b"; };
    function drawQ() {
      $("#q").innerHTML = G.q.map((k, i) => {
        const f = i === 0, hide = f && T.memory && (k.frontAt - G.t) > MEMO, r = k.pat / k.max;
        const txt = k.order.map(p => PN[p] + (p === "dosirak" && T.heat ? "(데워서)" : "")).join(", ");
        const bub = f ? `<div title="${txt}" class="bubble ${hide ? "q" : ""} ${k.shakeTo != null && G.t > k.shakeTo ? "shk" : ""}">${hide ? "?" : k.order.map(p => `<span class="oi">${pixImg(p, 32)}${p === "dosirak" && T.heat ? "<em>데워서</em>" : ""}</span>`).join("")}</div>` : `<div class="bubble" style="opacity:.35">…</div>`;
        return `<div class="cust ${f ? "front" : ""}">${bub}<div style="position:relative">${pxSVGImg(`<svg viewBox="-60 -166 120 172">${pcSVG("front", 1, "stand", k.look)}</svg>`, f ? 96 : 66, 0, 3)}${r < .3 ? `<span style="position:absolute;right:-4px;top:4px;font-size:${f ? 26 : 18}px">💢</span>` : r < .55 ? `<span style="position:absolute;right:0;top:8px;font-size:${f ? 20 : 14}px">💧</span>` : ""}</div>
          <div class="pat"><i style="width:${r*100}%;background:${r > .5 ? "var(--ok)" : r > .25 ? "var(--sig)" : "var(--bad)"}"></i></div></div>`;
      }).join("") || `<p style="opacity:.6;margin:auto">손님이 없어요</p>`;
      api.pill("srv", `응대 ${G.served}`);
    }
    function drawTray() {
      $("#tray").innerHTML = G.tray.map((x, i) => `<button style="background:${PC[x.p]}" data-i="${i}" title="${PN[x.p]} · 눌러서 빼기">${pixImg(x.p, 32)}${x.p === "dosirak" && T.heat ? (x.hot ? "<em>♨</em>" : "<em>❄</em>") : ""}<i>✕</i></button>`).join("") || `<span style="opacity:.5;padding:8px">계산대가 비었어요</span>`;
      if ($("#mic")) { $("#mic").disabled = G.micro > 0 || !G.tray.some(x => x.p === "dosirak" && !x.hot); $("#mic").textContent = G.micro > 0 ? "데우는 중…" : "전자레인지"; }
    }
    $("#tray").onclick = e => { const b = e.target.closest("[data-i]"); if (b) { G.tray.splice(+b.dataset.i, 1); drawTray(); } };
    $("#sh").onclick = e => { const b = e.target.closest("[data-p]"); if (!b) return; G.tray.push({p: b.dataset.p, hot: false}); api.sfx.tick(); drawTray(); };
    $("#clr").onclick = () => { G.tray = []; drawTray(); };
    if ($("#mic")) $("#mic").onclick = () => { G.micro = 1.5; drawTray(); };
    $("#pay").onclick = () => {
      const f = G.q[0]; if (!f) return say("손님이 없어요", true);
      const want = f.order.map(p => key(p, true)).sort().join(), got = G.tray.map(x => key(x.p, x.hot)).sort().join();
      if (want === got) { G.served++; const tip = Math.round(3 * f.pat / f.max); G.tips += tip; G.q.shift(); if (G.q[0]) G.q[0].frontAt = G.t; say(`계산 완료! 팁 +${tip}`); api.sfx.good(); }
      else { G.wrong++; f.pat -= f.max * .3; say("주문이랑 달라요! 손님이 짜증났어요", true); api.sfx.bad(); }
      G.tray = []; drawTray(); drawQ();
    };
    add(); drawTray();
    const iv = setInterval(() => {
      G.t -= .1; G.spawnT += .1;
      if (G.spawnT >= T.spawn && G.q.length < 5) { G.spawnT = 0; add(); }
      G.q.forEach(k => k.pat -= .1);
      const f = G.q[0];
      if (f && f.jin && !f.changed && f.pat < f.max * .6) {
        f.changed = true; const i = rnd(0, f.order.length - 1); let n; do { n = api.pick(PROD)[0]; } while (n === f.order[i]);
        f.order[i] = n; f.frontAt = G.t; f.shakeTo = G.t - .8; say("손님: 아 이거 말고…", true);
      }
      const gone = G.q.filter(k => k.pat <= 0).length; if (gone) { G.miss += gone; say("손님이 그냥 나갔어요…", true); api.sfx.bad(); }
      const was = G.q[0]; G.q = G.q.filter(k => k.pat > 0); if (G.q[0] && G.q[0] !== was) G.q[0].frontAt = G.t;
      if (G.micro > 0) { G.micro -= .1; if (G.micro <= 0) { G.tray.forEach(x => { if (x.p === "dosirak") x.hot = true; }); say("띵! 데우기 완료"); api.sfx.tone(1500, .15, "sine", .05); drawTray(); } }
      api.pill("time", `${Math.max(0, Math.ceil(G.t))}초`, G.t <= 5); drawQ();
      if (G.t <= 0) api.end(result());
    }, 100);
    function result() {
      const perf = Math.min(1.2, G.served / T.target), acc = G.served / Math.max(1, G.served + G.miss + G.wrong);
      return {score: perf * acc, bonus: G.tips, rows: [["응대 성공", `${G.served} / 목표 ${T.target}`], ["실수 · 놓친 손님", `${G.wrong} · ${G.miss}`]]};
    }
    return { cleanup() { clearInterval(iv); }, snapshot: result };
  }
});

/* O03 택배 분류 — 컨베이어 위 상자를 끌어 알맞은 레일로 */
GAME.register({
  id: "parcel", where: "out", stat: "focus", name: "택배 분류",
  desc: "끌어서 지역별 분류 · 60초",
  tiers: ["상하차 보조", "분류 담당", "허브 반장"],
  help: t => ["상자를 끌어 같은 색·같은 지역 레일에 넣으세요. 컨베이어 끝까지 가면 놓친 상자!",
              "숙련: 지역 표시는 그대로, 상자가 훨씬 빨리 그리고 자주 와요.",
              "베테랑: 빨간 '반송' 도장은 반송함으로. 20초마다 레일 순서가 바뀌어요."][t-1],
  start(root, api) {
    const T = {1:{speed:80,every:2.3,color:true,ret:0,shuffle:0,target:20},
               2:{speed:120,every:1.45,color:true,ret:0,shuffle:0,target:28},
               3:{speed:125,every:1.45,color:false,ret:.18,shuffle:20,target:32}}[api.tier];
    const SEC = api.sec(60);
    const REG = [
      {k:"seoul", n:"서울", c:"#f27a7f", d:["강남구","마포구","종로구","송파구","성동구","노원구"]},
      {k:"gg",    n:"경기", c:"#6aa8e0", d:["수원시","성남시","고양시","용인시","파주시","안양시"]},
      {k:"busan", n:"부산", c:"#f5b347", d:["해운대구","수영구","사하구","동래구","기장군","영도구"]},
      {k:"jeju",  n:"제주", c:"#5cbf8c", d:["제주시","서귀포시","애월읍","한림읍","조천읍","성산읍"]},
    ];
    const RET = {k:"ret", n:"반송함", c:"#a86a6a"};
    let lanes = T.ret ? [...REG, RET] : REG.slice();
    root.innerHTML = `<style>
      .pc{background:#f3e6d6;border:3px solid #4a2f24;border-radius:22px;box-shadow:0 5px 0 #c79a72;padding:14px;position:relative;overflow:hidden;user-select:none}
      .belt{position:relative;height:150px;border-radius:16px;background:#bdb5cf;border:3px solid #4a2f24;overflow:hidden;box-shadow:inset 0 -10px 0 #a69dbd}
      .belt::before{content:"";position:absolute;inset:18px 0;background:repeating-linear-gradient(90deg,#d2cbe2 0 26px,#c6bed9 26px 52px);animation:bm 1s steps(13) infinite}
      @keyframes bm{to{background-position:52px 0}}
      .belt .end{position:absolute;right:0;top:0;bottom:0;width:32px;background:url(${pixHazURL()}) repeat 0 0/32px 32px;image-rendering:pixelated;border-left:4px solid #4a2f24;z-index:1}
      .box{position:absolute;top:28px;width:110px;height:92px;border-radius:10px;background:linear-gradient(#f1c99c,#e2b07e);border:2.5px solid #4a2f24;box-shadow:0 4px 0 #b8875a;touch-action:none;cursor:grab;z-index:2}
      .box::before{content:"";position:absolute;left:46%;width:8%;top:0;bottom:0;background:#f7dcb8}
      .box .lb{position:absolute;left:8px;right:8px;bottom:8px;background:#fff;border:1.8px solid #4a2f24;border-radius:6px;padding:3px 5px;font-size:12px;line-height:1.25;color:#222}
      .box .lb b{display:block;font-size:15px}
      .box .lb i{display:block;height:8px;margin-top:2px;background:repeating-linear-gradient(90deg,#222 0 2px,transparent 2px 4px,#222 4px 5px,transparent 5px 8px)}
      .box .tag{position:absolute;left:0;right:0;top:0;height:11px;border-radius:7px 7px 0 0}
      .box .stamp{position:absolute;right:4px;top:12px;transform:rotate(-14deg);border:2px solid #c62828;color:#c62828;font-family:"Do Hyeon",sans-serif;font-size:16px;padding:0 4px;background:rgba(255,255,255,.75)}
      .box.drag{cursor:grabbing;z-index:20;box-shadow:0 14px 20px rgba(0,0,0,.35);position:absolute}
      .lanes{display:grid;gap:10px;margin-top:16px}
      .lane{height:150px;border-radius:16px;background:#fffaf2;box-shadow:0 4px 0 #c79a72;display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:10px 6px;border:3px solid #4a2f24;transition:border-color .15s,transform .15s}
      .lane.hov{border-color:#ff9f6b;border-style:dashed;transform:scale(1.03)}
      .lane b{font-family:"Do Hyeon",sans-serif;font-weight:400;font-size:24px;color:#fff;padding:2px 12px;border-radius:10px;border:2.5px solid #4a2f24;text-shadow:0 1px 0 rgba(0,0,0,.2)}
      .lane .cnt{font-size:14px;color:#4a2f24;font-family:"Do Hyeon"}.lane .hole{width:80%;height:40px;border-radius:12px;background:#8d6b4b;border:2.5px solid #4a2f24;box-shadow:inset 0 6px 8px rgba(0,0,0,.35)}
      .lane.ok{animation:okf .4s}.lane.no{animation:shk .35s}@keyframes okf{50%{background:#c8eed6}}
      .pc{border-radius:6px!important;box-shadow:5px 5px 0 #c79a72!important}
      .belt{border-radius:3px!important;box-shadow:inset 0 -10px 0 #a69dbd,inset 0 10px 0 #8e84a8!important}
      .belt::before{inset:16px 0!important;background:url(${pixBeltURL()}) repeat-x 0 0/52px 112px!important;image-rendering:pixelated}
      .box{border:0!important;border-radius:0!important;background:url(${pixBoxURL()}) no-repeat 0 0/112px 96px!important;width:112px!important;height:96px!important;image-rendering:pixelated;box-shadow:none!important;filter:drop-shadow(0 4px 0 rgba(74,47,36,.3))}
      .box::before{display:none}
      .box .lb{border-radius:2px!important;border-width:2px!important;bottom:8px!important;top:auto}
      .box .tag{border-radius:0!important;top:-6px!important;left:6px!important;right:auto!important;width:20px;height:16px!important;border:2px solid #4a2f24;z-index:3}
      .box.drag{filter:drop-shadow(0 12px 0 rgba(74,47,36,.3))}
      .lane{border-radius:4px!important;box-shadow:4px 4px 0 #c79a72!important}
      .lane b{border-radius:3px!important;border-width:3px!important}
      .lane .hole{border-radius:0!important;border-width:4px!important;box-shadow:none!important;background:url(${pixHoleURL()}) repeat-x 0 0/32px 40px!important;image-rendering:pixelated}
      .banner{position:absolute;left:50%;top:40%;transform:translate(-50%,-50%);font-family:"Do Hyeon",sans-serif;font-size:42px;color:#ff9f6b;-webkit-text-stroke:2.5px #4a2f24;text-shadow:0 3px 0 #fff;z-index:30;pointer-events:none;animation:fl 1.4s forwards}
    </style>
    <div class="pc" id="pc"><div class="belt" id="belt"><div class="end"></div></div><div class="lanes" id="lanes"></div></div>`;
    const $ = s => root.querySelector(s), belt = $("#belt"), pc = $("#pc"), pcK = () => pc.getBoundingClientRect().width / pc.offsetWidth || 1;
    const G = {t: SEC, boxes: [], ok: 0, wrong: 0, miss: 0, spawnT: 0, shufT: 0, uid: 0, drag: null, cnt: {}};
    function drawLanes() {
      $("#lanes").style.gridTemplateColumns = `repeat(${lanes.length},minmax(0,1fr))`;
      $("#lanes").innerHTML = lanes.map(l => `<div class="lane" data-k="${l.k}"><b style="background:${l.c}">${l.n}</b><div class="hole"></div><span class="cnt">${G.cnt[l.k] || 0}개</span></div>`).join("");
    }
    function spawn() {
      const ret = Math.random() < T.ret, r = api.pick(REG), d = api.pick(r.d);
      const el = document.createElement("div"); el.className = "box";
      el.innerHTML = `${T.color ? `<div class="tag" style="background:${r.c}"></div>` : ""}${ret ? `<span class="stamp">반송</span>` : ""}
        <div class="lb">${T.color ? `<b>${r.n}</b>${d}` : `<b>${d}</b>${api.rnd(10,99)}-${api.rnd(100,999)}`}<i></i></div>`;
      const b = {id: ++G.uid, el, x: -120, k: ret ? "ret" : r.k};
      el.style.left = b.x + "px"; belt.appendChild(el); G.boxes.push(b);
      el.addEventListener("pointerdown", e => grab(b, e));
    }
    function grab(b, e) {
      if (G.drag) return; e.preventDefault(); G.drag = b; b.el.setPointerCapture(e.pointerId);
      const r = b.el.getBoundingClientRect(), k = pcK(); b.ox = (e.clientX - r.left) / k; b.oy = (e.clientY - r.top) / k; pc.appendChild(b.el);
      b.el.classList.add("drag"); moveDrag(e); api.sfx.tick();
    }
    function laneAt(x, y) { return [...root.querySelectorAll(".lane")].find(l => { const r = l.getBoundingClientRect(); return x >= r.left && x <= r.right && y >= r.top - 40 && y <= r.bottom; }); }
    function moveDrag(e) {
      const b = G.drag; if (!b) return; const pr = pc.getBoundingClientRect(), k = pcK(); b.el.style.left = ((e.clientX - pr.left) / k - b.ox) + "px"; b.el.style.top = ((e.clientY - pr.top) / k - b.oy) + "px";
      root.querySelectorAll(".lane").forEach(l => l.classList.toggle("hov", l === laneAt(e.clientX, e.clientY)));
    }
    function drop(e) {
      const b = G.drag; if (!b) return; G.drag = null; const lane = laneAt(e.clientX, e.clientY);
      root.querySelectorAll(".lane").forEach(l => l.classList.remove("hov"));
      b.el.classList.remove("drag"); b.el.style.top = "";
      if (!lane) { belt.appendChild(b.el); b.el.style.left = b.x + "px"; return; }
      const k = pcK(), pr = pc.getBoundingClientRect(), lr0 = lane.getBoundingClientRect(), lr = {left: pr.left + (lr0.left - pr.left) / k, top: pr.top + (lr0.top - pr.top) / k, width: lr0.width / k};
      G.boxes = G.boxes.filter(x => x !== b); b.el.remove();
      if (lane.dataset.k === b.k) { G.ok++; G.cnt[b.k] = (G.cnt[b.k] || 0) + 1; lane.querySelector(".cnt").textContent = G.cnt[b.k] + "개"; api.sfx.good(); lane.classList.remove("ok"); void lane.offsetWidth; lane.classList.add("ok"); api.floatText(pc, lr.left - pr.left + lr.width/2 - 14, lr.top - pr.top, "+1"); }
      else { G.wrong++; api.sfx.bad(); lane.classList.remove("no"); void lane.offsetWidth; lane.classList.add("no"); api.floatText(pc, lr.left - pr.left + lr.width/2 - 30, lr.top - pr.top, "오분류!", "#ff6b6b"); }
      api.pill("ok", `분류 ${G.ok}`);
    }
    root.addEventListener("pointermove", moveDrag); root.addEventListener("pointerup", drop); root.addEventListener("pointercancel", drop);
    drawLanes(); api.pill("time", `${SEC}초`); api.pill("ok", "분류 0"); spawn();
    let last = performance.now(), raf;
    (function loop(now) {
      now = now || performance.now(); const dt = Math.min(.1, (now - last)/1000); last = now;
      G.t -= dt; G.spawnT += dt; G.shufT += dt;
      if (G.spawnT >= T.every) { G.spawnT = 0; spawn(); }
      if (T.shuffle && G.shufT >= T.shuffle) { G.shufT = 0; lanes = api.shuffle(lanes); drawLanes(); pc.insertAdjacentHTML("beforeend", `<div class="banner">라인 변경!</div>`); setTimeout(() => pc.querySelector(".banner")?.remove(), 1400); api.sfx.tone(440, .3, "square", .04, 330); }
      const W = belt.clientWidth;
      G.boxes.forEach(b => { if (b === G.drag) return; b.x += T.speed * dt; b.el.style.left = b.x + "px"; });
      const fell = G.boxes.filter(b => b !== G.drag && b.x > W - 40);
      fell.forEach(b => { b.el.remove(); G.miss++; api.sfx.tone(160, .2, "sawtooth", .04); });
      if (fell.length) G.boxes = G.boxes.filter(b => !fell.includes(b));
      api.pill("time", `${Math.max(0, Math.ceil(G.t))}초`, G.t <= 5);
      if (G.t <= 0) return api.end(result());
      raf = requestAnimationFrame(loop);
    })();
    function result() {
      const perf = Math.min(1.2, G.ok / T.target), acc = G.ok / Math.max(1, G.ok + G.wrong + G.miss);
      return {score: perf * acc, rows: [["분류 성공", `${G.ok} / 목표 ${T.target}`], ["오분류 · 놓친 상자", `${G.wrong} · ${G.miss}`]]};
    }
    return { cleanup() { cancelAnimationFrame(raf); }, snapshot: result };
  }
});

/* O04 배달 — 골목을 달려 가게에서 픽업 → 손님 집에 배달 */
GAME.register({
  id: "delivery", where: "out", stat: "road", name: "배달",
  desc: "픽업 → 배달 · 75초",
  tiers: ["동네 라이더", "우천 피크타임", "평점 4.9 라이더"],
  help: t => ["방향키·WASD(휴대폰은 오른쪽 아래 버튼)로 도로를 달려요. 가게 앞 → 픽업, 노란 표시 집 앞 → 배달. 차에 부딪히면 잠깐 멈춰요.",
              "숙련: 비가 와서 조금 느려지고, 주문을 2건까지 동시에 받아요. 차도 많아집니다.",
              "베테랑: 공사 구간이 생겼다 사라지고, 주문 시간이 빠듯해요. 평점이 떨어지면 성과급이 깎여요."][t-1],
  start(root, api) {
    const T = {1:{cars:4,step:.13,multi:1,time:20,cones:0,rain:false,target:6},
               2:{cars:7,step:.16,multi:2,time:22,cones:0,rain:true,target:9},
               3:{cars:9,step:.15,multi:2,time:17,cones:5,rain:false,target:11}}[api.tier];
    const SEC = api.sec(75), C = 15, Rr = 10, TS = 48, W = C*TS, H = Rr*TS;
    root.innerHTML = `<div style="background:#d9efd6;border:4px solid #4a2f24;border-radius:0;box-shadow:8px 8px 0 #c79a72;padding:10px"><canvas class="gc" width="${W}" height="${H}"></canvas>
      <div id="ol" style="display:flex;flex-wrap:wrap;gap:8px;margin-top:8px;min-height:44px"></div>
      <div class="pad"><span></span><button data-d="u" aria-label="위">▲</button><span></span><button data-d="l" aria-label="왼쪽">◀</button><button data-d="d" aria-label="아래">▼</button><button data-d="r" aria-label="오른쪽">▶</button></div></div>`;
    const cv = root.querySelector("canvas"), PS = pxStage(cv, 4), cx = PS.g, ol = root.querySelector("#ol");
    const road = (x, y) => x >= 0 && y >= 0 && x < C && y < Rr && (x % 3 === 1 || y % 3 === 0);
    const BCOL = ["#ffc8a8","#f6e0a0","#b8d4ec","#e7c4e0","#c8e6bc","#ffd9a0","#e9ddd0"];
    const bld = []; for (let y = 0; y < Rr; y++) for (let x = 0; x < C; x++) if (!road(x, y)) bld.push({x, y, c: api.pick(BCOL), h: 6 + Math.random()*10});
    const adjRoad = b => [[1,0],[-1,0],[0,1],[0,-1]].map(([dx, dy]) => [b.x+dx, b.y+dy]).filter(([x, y]) => road(x, y));
    const shops = api.shuffle(bld.filter(b => adjRoad(b).length)).slice(0, 4).map((b, i) => ({...b, name: "ABCD"[i], col: ["#ff8a7a","#6aa8e0","#5cbf8c","#b58be0"][i]}));
    const homes = bld.filter(b => adjRoad(b).length && !shops.some(s => s.x === b.x && s.y === b.y));
    const me = {x: 1, y: 3, fx: 1, fy: 3, stun: 0, dir: "r"};
    const cars = Array.from({length: T.cars}, (_, i) => {
      const horiz = i % 2 === 0; const line = horiz ? 3 * api.rnd(0, 3) : 3 * api.rnd(0, 4) + 1;
      return {horiz, line: Math.min(line, horiz ? Rr - 1 : C - 1), p: Math.random() * (horiz ? C : Rr), v: (Math.random() < .5 ? -1 : 1) * (1.6 + Math.random()*1.4), c: api.pick(["#ff9a9a","#9ec6e8","#fffaf2","#b6a6e0","#ffd36b"])};
    });
    let cones = [];
    const G = {t: SEC, orders: [], done: 0, late: 0, crash: 0, rating: 5, tips: 0, coneT: 0, uid: 0, msg: "", msgT: 0};
    const say = m => { G.msg = m; G.msgT = 1.6; };
    function newOrder() {
      const s = api.pick(shops), h = api.pick(homes.filter(b => Math.abs(b.x - s.x) + Math.abs(b.y - s.y) > 6));
      const dist = Math.abs(h.x - s.x) + Math.abs(h.y - s.y) + Math.abs(s.x - me.x) + Math.abs(s.y - me.y);
      G.orders.push({id: ++G.uid, shop: s, home: h, picked: false, t: T.time + dist * .25, max: T.time + dist * .25});
    }
    const near = (b) => adjRoad(b).some(([x, y]) => x === me.x && y === me.y);
    const blocked = (x, y) => !road(x, y) || cones.some(c => c.x === x && c.y === y);
    const keys = {};
    const KM = {ArrowUp:"u",KeyW:"u",ArrowDown:"d",KeyS:"d",ArrowLeft:"l",KeyA:"l",ArrowRight:"r",KeyD:"r"};
    const kd = e => { const k = KM[e.code]; if (k) { keys[k] = true; e.preventDefault(); } }, ku = e => { const k = KM[e.code]; if (k) keys[k] = false; };
    window.addEventListener("keydown", kd); window.addEventListener("keyup", ku);
    root.querySelectorAll(".pad button").forEach(b => { const d = b.dataset.d; b.addEventListener("pointerdown", () => keys[d] = true); ["pointerup","pointerleave","pointercancel"].forEach(ev => b.addEventListener(ev, () => keys[d] = false)); });
    let moveT = 0;
    function step(dt) {
      G.t -= dt; G.msgT -= dt;
      while (G.orders.length < T.multi) newOrder();
      // 이동
      me.stun -= dt; moveT -= dt;
      if (me.stun <= 0 && moveT <= 0) {
        const d = keys.u ? [0,-1,"u"] : keys.d ? [0,1,"d"] : keys.l ? [-1,0,"l"] : keys.r ? [1,0,"r"] : null;
        if (d) { me.dir = d[2]; const nx = me.x + d[0], ny = me.y + d[1]; if (!blocked(nx, ny)) { me.x = nx; me.y = ny; moveT = T.step + (T.rain && Math.random() < .2 ? .12 : 0); } else moveT = .08; }
      }
      me.fx += (me.x - me.fx) * Math.min(1, dt * 18); me.fy += (me.y - me.fy) * Math.min(1, dt * 18);
      // 차
      cars.forEach(c => {
        c.p += c.v * dt; const lim = c.horiz ? C : Rr; if (c.p < -1) c.p = lim; if (c.p > lim) c.p = -1;
        const cxp = c.horiz ? c.p : c.line, cyp = c.horiz ? c.line : c.p;
        if (me.stun <= 0 && Math.abs(cxp - me.fx) < .6 && Math.abs(cyp - me.fy) < .6) { me.stun = 1.2; G.crash++; G.rating = Math.max(1, G.rating - .25); say("쾅! 조심!"); api.sfx.bad(); }
      });
      // 공사 구간
      if (T.cones) { G.coneT -= dt; if (G.coneT <= 0) { G.coneT = 10; cones = []; for (let i = 0; i < T.cones; i++) { let x, y; do { x = api.rnd(0, C-1); y = api.rnd(0, Rr-1); } while (!road(x, y) || (x === me.x && y === me.y)); cones.push({x, y}); } say("공사 구간 변경!"); } }
      // 주문
      G.orders.forEach(o => {
        o.t -= dt;
        if (!o.picked && near(o.shop)) { o.picked = true; api.sfx.pop(); say(`${o.shop.name} 가게 픽업!`); }
        else if (o.picked && near(o.home)) { o.done = true; G.done++; const tip = Math.round(4 * Math.max(0, o.t) / o.max); G.tips += tip; api.sfx.good(); say(`배달 완료! 팁 +${tip}`); }
        if (!o.done && o.t <= 0) { o.done = true; G.late++; G.rating = Math.max(1, G.rating - .6); api.sfx.bad(); say("주문 취소… 평점 하락"); }
      });
      G.orders = G.orders.filter(o => !o.done);
      api.pill("time", `${Math.max(0, Math.ceil(G.t))}초`, G.t <= 5); api.pill("dn", `배달 ${G.done}`); api.pill("rt", `평점 ${G.rating.toFixed(1)}`, G.rating < 3.5);
      ol.innerHTML = G.orders.map(o => `<span style="display:flex;align-items:center;gap:6px;background:#fffaf2;color:#4a2f24;border:3px solid #4a2f24;border-radius:3px;box-shadow:3px 3px 0 rgba(74,47,36,.3);padding:5px 10px;font-size:14px;font-family:'Do Hyeon'">
        <b style="background:${o.shop.col};color:#fff;border-radius:8px;padding:0 7px;border:2px solid #4a2f24">${o.shop.name}</b>${o.picked ? "→ 손님 집" : "가게로"}
        <i style="display:block;width:70px;height:10px;border-radius:5px;background:#f1e4d3;border:1.8px solid #4a2f24;overflow:hidden"><i style="display:block;height:100%;width:${o.t/o.max*100}%;background:${o.t/o.max > .4 ? "#8fd3b4" : "#ff8a80"}"></i></i></span>`).join("");
      if (G.t <= 0) return true;
    }
    const O = "#4a2f24", T4 = 12;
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
    let last = performance.now(), raf;
    (function loop(now) { now = now || performance.now(); const dt = Math.min(.05, (now - last)/1000); last = now; if (step(dt)) return api.end(result()); draw(); raf = requestAnimationFrame(loop); })();
    function result() {
      const perf = Math.min(1.2, G.done / T.target);
      return {score: perf * (.5 + .5 * G.rating / 5), bonus: G.tips, rows: [["배달 완료", `${G.done} / 목표 ${T.target}`], ["취소 · 사고", `${G.late} · ${G.crash}`], ["평점", G.rating.toFixed(1)]]};
    }
    return { cleanup() { cancelAnimationFrame(raf); window.removeEventListener("keydown", kd); window.removeEventListener("keyup", ku); }, snapshot: result };
  }
});

