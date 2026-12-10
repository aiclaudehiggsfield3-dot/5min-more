/* H01 설거지 — 누른 채 문질러 얼룩 지우기 */
GAME.register({
  id: "dish", where: "home", name: "설거지",
  desc: "문질러 닦기 · 30초 · 접시당 4코인",
  help: () => "누른 채 얼룩 위를 문지르세요. 하얀 밥풀은 더 오래 문질러야 지워져요.",
  start(root, api) {
    const CFG = {PLATES: 5, SEC: 30, COIN: 4, OIL_HP: 120, RICE_HP: 320, RICE_RATE: .3, BRUSH: 30};
    root.innerHTML = `<div style="background:linear-gradient(#cfe3ea,#8fb8c8);border-radius:18px;padding:10px;box-shadow:inset 0 0 0 6px #e8eef0">
      <canvas class="gc" width="760" height="440" style="cursor:none"></canvas></div>`;
    const cv = root.querySelector("canvas"), cx = cv.getContext("2d"), W = cv.width, H = cv.height, CX = W/2, CY = H/2 + 6, R = 170;
    const D = {spots: plate(), done: 0, t: CFG.SEC, bub: [], p: null, down: false, flash: 0, rack: []};
    function plate() {
      const n = api.rnd(4, 7), out = [], kind = api.pick(["plate","bowl"]);
      for (let i = 0; i < n; i++) {
        const a = Math.random() * Math.PI * 2, r = Math.random() * (R - 55), rice = Math.random() < CFG.RICE_RATE, max = rice ? CFG.RICE_HP : CFG.OIL_HP;
        out.push({x: CX + Math.cos(a)*r, y: CY + Math.sin(a)*r*0.92, r: rice ? 11 : 20 + Math.random()*18, hp: max, max, rice,
          c: rice ? "#f6f1df" : api.pick(["#a7742f","#8a4b2a","#b9932f","#c2552b"]), blobs: Array.from({length: 4}, () => [Math.random()*14-7, Math.random()*14-7, .55 + Math.random()*.4])});
      }
      out.kind = kind; out.rim = api.pick(["#7aa7c7","#d38b5d","#6aa57a","#b58bd1"]); return out;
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

    let raf; (function loop() { draw(); raf = requestAnimationFrame(loop); })();
    function draw() {
      cx.clearRect(0, 0, W, H);
      // 물결
      for (let i = 0; i < 7; i++) { cx.fillStyle = `rgba(255,255,255,${.1 + (i%3)*.03})`; cx.beginPath(); cx.ellipse(60 + i*110, H - 26 + (i%2)*12, 58, 12, 0, 0, 7); cx.fill(); }
      // 건조대
      cx.fillStyle = "rgba(255,255,255,.55)"; cx.fillRect(W - 120, 30, 100, 8);
      D.rack.forEach((c, i) => { cx.fillStyle = "#fbfbf8"; cx.beginPath(); cx.ellipse(W - 108 + i*18, 70, 7, 38, 0, 0, 7); cx.fill(); cx.strokeStyle = c; cx.lineWidth = 3; cx.stroke(); });
      const off = D.flash ? (D.flash += .06) * 300 : 0;
      cx.save(); cx.translate(off, 0);
      cx.fillStyle = "rgba(0,0,0,.14)"; cx.beginPath(); cx.ellipse(CX + 8, CY + 14, R, R*.92, 0, 0, 7); cx.fill();
      const g = cx.createRadialGradient(CX - 50, CY - 60, 20, CX, CY, R);
      g.addColorStop(0, "#ffffff"); g.addColorStop(1, D.spots.kind === "bowl" ? "#e6ebee" : "#f1f2ee");
      cx.fillStyle = g; cx.beginPath(); cx.ellipse(CX, CY, R, R*.92, 0, 0, 7); cx.fill();
      cx.strokeStyle = "#d7dde0"; cx.lineWidth = 3; cx.beginPath(); cx.ellipse(CX, CY, R - (D.spots.kind === "bowl" ? 50 : 36), (R - (D.spots.kind === "bowl" ? 50 : 36))*.92, 0, 0, 7); cx.stroke();
      cx.strokeStyle = D.spots.rim; cx.lineWidth = 5; cx.beginPath(); cx.ellipse(CX, CY, R - 11, (R - 11)*.92, 0, 0, 7); cx.stroke();
      D.spots.forEach(s => {
        if (s.hp <= 0) return; cx.globalAlpha = Math.max(.1, s.hp / s.max);
        s.blobs.forEach(([dx, dy, k]) => { cx.fillStyle = s.c; cx.beginPath(); cx.arc(s.x + dx, s.y + dy, s.r * k, 0, 7); cx.fill(); });
        if (s.rice) { cx.strokeStyle = "#c9c1a6"; cx.lineWidth = 2; cx.beginPath(); cx.ellipse(s.x, s.y, s.r, s.r*.6, .6, 0, 7); cx.stroke(); }
      });
      cx.globalAlpha = 1;
      if (D.flash) { cx.fillStyle = "#2f9e5b"; cx.font = "44px 'Do Hyeon'"; cx.textAlign = "center"; cx.fillText("반짝!", CX, CY + 14); }
      cx.restore();
      D.bub = D.bub.filter(b => (b.life -= .012) > 0);
      D.bub.forEach(b => { cx.globalAlpha = b.life; cx.strokeStyle = "#fff"; cx.lineWidth = 2; cx.fillStyle = "rgba(255,255,255,.35)"; cx.beginPath(); cx.arc(b.x, b.y - (1-b.life)*24, b.r, 0, 7); cx.fill(); cx.stroke(); });
      cx.globalAlpha = 1;
      if (D.p) { const p = D.p, wob = D.down ? Math.sin(performance.now()/40)*2 : 0;
        cx.fillStyle = D.down ? "#f2d14b" : "#f6dd6e"; cx.beginPath(); cx.roundRect(p.x - 36, p.y - 24 + wob, 72, 30, 9); cx.fill();
        cx.fillStyle = "#4c9a3a"; cx.beginPath(); cx.roundRect(p.x - 36, p.y + 4 + wob, 72, 16, 6); cx.fill(); }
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
    const CFG = {SEC: 35, COIN: 4};
    root.innerHTML = `<style>
      .lw{display:grid;grid-template-columns:120px minmax(0,1fr) 120px;gap:12px;align-items:stretch;background:#e9d6bf;border-radius:18px;padding:14px;
          background-image:repeating-linear-gradient(90deg,rgba(0,0,0,.03) 0 2px,transparent 2px 46px)}
      .lw .side{display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:6px;color:#5a3e26;font-size:13px}
      .basket{width:100px;height:90px;border-radius:10px 10px 30px 30px;background:repeating-linear-gradient(45deg,#c69a62 0 6px,#b4874f 6px 12px);position:relative;overflow:hidden}
      .basket i{position:absolute;left:10px;right:10px;height:22px;border-radius:12px}
      .stack{width:100px;display:flex;flex-direction:column-reverse;gap:2px;min-height:120px;justify-content:flex-start}
      .stack i{height:14px;border-radius:4px;box-shadow:inset 0 -3px 0 rgba(0,0,0,.15)}
      .board{position:relative;aspect-ratio:320/260;width:100%;max-width:560px;margin:0 auto;background:#f8efe3;border-radius:14px;box-shadow:0 6px 0 #c9b292;touch-action:none;user-select:none;overflow:hidden;outline:none}
      .board .r,.board .fp{position:absolute}
      .board .r{border-radius:5px;box-shadow:inset 0 -4px 0 rgba(0,0,0,.08)}
      .board .fp{transition:transform .32s cubic-bezier(.5,0,.3,1);z-index:2}
      .board .fp .r{box-shadow:inset 0 -4px 0 rgba(0,0,0,.08),0 2px 6px rgba(0,0,0,.12)}
      .board .line{position:absolute;border:0 dashed #e0a82e;z-index:3;pointer-events:none}
      .board .arr{position:absolute;z-index:4;pointer-events:none;font-family:"Do Hyeon",sans-serif;font-size:44px;color:#e0a82e;text-shadow:0 2px 0 #fff;animation:nud .9s infinite}
      @keyframes nud{50%{translate:var(--nx) var(--ny)}}
      .board .done{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-family:"Do Hyeon",sans-serif;font-size:46px;color:#2f9e5b;z-index:6}
      @media(max-width:600px){.lw{grid-template-columns:1fr}.lw .side{flex-direction:row;justify-content:center}.stack{flex-direction:row;min-height:0;width:auto}.stack i{width:14px;height:30px}}
    </style>
    <div class="lw"><div class="side"><div class="basket" id="bk"></div><span id="bkN">빨래 바구니</span></div>
      <div class="board" id="bd" tabindex="0" aria-label="빨래판. 화살표 방향으로 스와이프"></div>
      <div class="side"><div class="stack" id="st"></div><span>개어 둔 옷</span></div></div>`;
    const bd = root.querySelector("#bd"), st = root.querySelector("#st"), bk = root.querySelector("#bk");
    const TEE = ["#e57373","#64b5f6","#81c784","#ffd54f","#ba68c8","#f5f5f5","#ff8a65"], PANTS = ["#3f51b5","#6d4c41","#455a64","#8d6e63"], TOWEL = ["#ffcc80","#80cbc4","#f48fb1","#b0bec5"];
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
      return `<div class="r" style="left:${pct(r[0]-ox,bw)};top:${pct(r[1]-oy,bh)};width:${pct(r[2],bw)};height:${pct(r[3],bh)};background:${col(c, r[4])}"></div>`;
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
    const CFG = {SEC: 40, MAX_COIN: 20, POUR: 26, BAND: [40, 75], ROT: 95, DRY: 15};
    const NAMES = ["몬스테라", "선인장", "고무나무", "허브"];
    const POTS = ["#c96f4a", "#6f8fb0", "#d9b35a", "#8a9a5b"];
    root.innerHTML = `<style>
      .pw{background:linear-gradient(#fff6e6 0 62%,#d8b48a 62% 100%);border-radius:18px;padding:18px 12px 12px;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;position:relative;overflow:hidden}
      .pw::before{content:"";position:absolute;left:8%;right:8%;top:10px;height:42%;background:linear-gradient(#cfe8f5,#eaf6fb);border:8px solid #fff;border-radius:8px;opacity:.9}
      .pt{position:relative;display:flex;flex-direction:column;align-items:center;gap:6px;touch-action:none;user-select:none;cursor:pointer;padding-top:40px}
      .pt svg{width:100%;max-width:150px;overflow:visible}
      .pt .can{position:absolute;top:0;left:50%;width:64px;transform:translateX(10%) rotate(0deg);transform-origin:20% 80%;transition:transform .15s;opacity:0}
      .pt.on .can{opacity:1;transform:translateX(10%) rotate(-28deg)}
      .pt .drops{position:absolute;top:44px;left:42%;width:30px;height:70px;opacity:0;background:repeating-linear-gradient(180deg,#5aa9e6 0 6px,transparent 6px 14px);border-radius:6px;animation:dr .3s linear infinite}
      .pt.on .drops{opacity:.8}@keyframes dr{to{background-position:0 14px}}
      .gauge{width:70%;height:14px;border-radius:7px;background:#5b4a3a;position:relative;overflow:hidden}
      .gauge .band{position:absolute;top:0;bottom:0;z-index:1;background:rgba(80,200,110,.35);border-left:2px solid #fff;border-right:2px solid #fff}
      .gauge .lv{position:absolute;left:0;top:0;bottom:0;background:#5aa9e6;transition:width .05s}
      .pt label{font-size:13px;color:#5a3e26;text-align:center}
      .pt .st{font-family:"Do Hyeon",sans-serif;font-size:16px}
      @media(max-width:600px){.pw{grid-template-columns:repeat(2,minmax(0,1fr))}}
    </style><div class="pw" id="pw"></div>`;
    const pw = root.querySelector("#pw");
    const PL = NAMES.map((n, i) => ({n, m: api.rnd(30, 70), rate: 2.2 + Math.random()*3.2, inBand: 0, rot: 0, on: false, grow: 0}));
    pw.innerHTML = PL.map((p, i) => `<div class="pt" data-i="${i}">
      <svg class="can" viewBox="0 0 64 44"><path d="M8 14h30v24H8z" fill="#6aa0c8"/><path d="M38 20l22-12 2 4-22 14z" fill="#6aa0c8"/><path d="M14 14c0-10 18-10 18 0" stroke="#4d7fa5" stroke-width="4" fill="none"/></svg>
      <div class="drops"></div>
      <svg viewBox="0 0 100 140"><g class="plant"></g>
        <path d="M22 92h56l-7 44H29z" fill="${POTS[i]}"/><rect x="18" y="86" width="64" height="10" rx="3" fill="${api.shade(POTS[i], -.15)}"/>
        <ellipse cx="50" cy="88" rx="28" ry="4" fill="#4a3a2a"/></svg>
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
      const leaf = p.rot > 0 ? "#8a6a3a" : dry ? "#b5b04a" : wet ? "#6f8f3a" : "#4f9d4a";
      const droop = dry ? (25 - p.m) * 1.6 : 0, h = 52 + p.grow * 26, sway = Math.sin(performance.now()/700 + i) * 2;
      let s = "";
      if (i === 1) { // 선인장
        s = `<rect x="42" y="${88-h}" width="16" height="${h}" rx="8" fill="${leaf}"/><rect x="28" y="${80-h*.6}" width="10" height="${h*.35}" rx="5" fill="${leaf}"/><rect x="62" y="${84-h*.7}" width="10" height="${h*.3}" rx="5" fill="${leaf}"/>${p.grow > .6 ? `<circle cx="50" cy="${86-h}" r="5" fill="#e86f8a"/>` : ""}`;
      } else {
        s = `<path d="M50 88 Q${50+sway} ${88-h/2} ${50+sway} ${88-h}" stroke="#4a6a2a" stroke-width="3" fill="none"/>`;
        const n = i === 3 ? 7 : 5;
        for (let k = 0; k < n; k++) {
          const side = k % 2 ? 1 : -1, y = 88 - h * (0.35 + k / n * 0.65), ang = side * (35 + droop) ;
          const rx = i === 0 ? 15 : i === 2 ? 11 : 7, ry = i === 0 ? 9 : i === 2 ? 6 : 4;
          s += `<ellipse cx="${50 + sway + side*rx*.8}" cy="${y}" rx="${rx}" ry="${ry}" fill="${leaf}" transform="rotate(${ang} ${50+sway} ${y})"/>`;
        }
      }
      g.innerHTML = s;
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
    const CFG = {SEC: 45, COIN: 6, HEAT_RATE: 34, ZONE: [68, 90], LOCK: .8};
    const ING = {water:["물","#8fc6ea"], noodle:["면","#f1d48a"], soup:["스프","#d9552b"], oil:["기름","#f3d36b"], rice:["밥","#fbfaf3"],
                 egg:["계란","#ffd84a"], salt:["소금","#e8e8e8"], kimchi:["김치","#d8432f"], tofu:["두부","#f4efe2"], onion:["파","#79b84b"]};
    const RECIPES = [
      {name:"라면", steps:["water","HEAT:물 끓이기","noodle","soup","HEAT:면 익히기"]},
      {name:"계란볶음밥", steps:["oil","rice","egg","HEAT:볶기","salt"]},
      {name:"김치찌개", steps:["kimchi","HEAT:김치 볶기","water","tofu","onion"]},
      {name:"계란국", steps:["water","HEAT:끓이기","egg","onion","salt"]},
    ];
    root.innerHTML = `<style>
      .ck{display:grid;grid-template-columns:200px minmax(0,1fr);gap:14px;background:#2f2a26;border-radius:18px;padding:14px;color:#f4ede4}
      .rc{background:#fffaf0;color:#3a2616;border-radius:10px;padding:12px 14px;box-shadow:0 4px 0 #c9b292;transform:rotate(-1.2deg)}
      .rc h3{font-size:26px;margin-bottom:6px}.rc ol{margin:0;padding-left:20px;line-height:1.9}
      .rc li.now{font-weight:700;background:#ffe8a8;border-radius:4px}.rc li.ok{text-decoration:line-through;opacity:.5}
      .stove{position:relative;background:#3d3631;border-radius:14px;padding:14px;display:flex;flex-direction:column;align-items:center;gap:10px}
      .pot{position:relative;width:min(300px,80%);aspect-ratio:1.5;border-radius:12px 12px 50% 50%/12px 12px 40% 40%;background:linear-gradient(#5d6670,#3a4048);box-shadow:inset 0 10px 0 #737d88}
      .pot .in{position:absolute;left:10%;right:10%;top:16%;bottom:16%;border-radius:0 0 50% 50%/0 0 40% 40%;overflow:hidden;background:#2b2f34}
      .pot .in i{position:absolute;border-radius:50%;}
      .pot .steam{position:absolute;left:30%;right:30%;top:-50px;height:50px;opacity:0;transition:opacity .2s;background:radial-gradient(circle at 30% 80%,rgba(255,255,255,.5) 0 12px,transparent 13px),radial-gradient(circle at 70% 50%,rgba(255,255,255,.4) 0 10px,transparent 11px);animation:stm 1s infinite}
      .pot.hot .steam{opacity:1}@keyframes stm{to{transform:translateY(-12px);opacity:.2}}
      .flame{width:min(300px,80%);height:16px;border-radius:8px;background:#222;overflow:hidden}
      .flame i{display:block;height:100%;width:0;background:linear-gradient(90deg,#ffb347,#ff5e3a)}
      .hgauge{width:min(300px,80%);height:18px;border-radius:9px;background:#1d1a18;position:relative;overflow:hidden}
      .hgauge .z{position:absolute;top:0;bottom:0;background:rgba(47,158,91,.6)}.hgauge .v{position:absolute;left:0;top:0;bottom:0;background:#ff8c42}
      .shelf2{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:8px;width:100%}
      .shelf2 button{color:#2a221b;font-weight:700;box-shadow:0 3px 0 rgba(0,0,0,.4);font-size:15px}
      .fire{background:#ff6b3d;color:#fff;font-family:"Do Hyeon",sans-serif;font-size:22px;width:min(300px,80%);user-select:none;touch-action:none}
      .fire.on{background:#ff3d1f;box-shadow:0 0 20px #ff6b3d}
      .ckmsg{min-height:24px;font-size:15px}
      @media(max-width:640px){.ck{grid-template-columns:1fr}.shelf2{grid-template-columns:repeat(5,minmax(0,1fr))}.shelf2 button{font-size:13px;padding:6px 2px}}
    </style>
    <div class="ck"><div class="rc" id="rc"></div>
      <div class="stove"><div class="pot" id="pot"><div class="steam"></div><div class="in" id="pin"></div></div>
        <div class="hgauge" id="hg"><div class="z" style="left:${CFG.ZONE[0]}%;width:${CFG.ZONE[1]-CFG.ZONE[0]}%"></div><div class="v" id="hv"></div></div>
        <button class="fire" id="fire">불 (꾹 누르기)</button>
        <div class="shelf2" id="sh">${Object.entries(ING).map(([k,[n,c]]) => `<button data-g="${k}" style="background:${c}">${n}</button>`).join("")}</div>
        <div class="ckmsg" id="cm"></div></div></div>`;
    const $ = s => root.querySelector(s);
    let rec, si, heat = 0, holding = false, lock = 0, dishes = 0, burnt = 0, t = CFG.SEC;
    function newDish() { rec = api.pick(RECIPES); si = 0; heat = 0; $("#pin").innerHTML = ""; drawRecipe(); }
    function drawRecipe() {
      $("#rc").innerHTML = `<h3>${rec.name}</h3><ol>${rec.steps.map((s, i) => `<li class="${i < si ? "ok" : i === si ? "now" : ""}">${s.startsWith("HEAT:") ? "불 · " + s.slice(5) : ING[s][0] + " 넣기"}</li>`).join("")}</ol>`;
      const heatStep = rec.steps[si]?.startsWith("HEAT:"); $("#fire").disabled = !heatStep; $("#hv").style.width = heat + "%";
    }
    const msg = (m, bad) => { $("#cm").textContent = m; $("#cm").style.color = bad ? "#ff9b8a" : "#b7f5c9"; };
    function advance() {
      si++; if (si >= rec.steps.length) { dishes++; api.pill("cnt", `${dishes}그릇`); api.sfx.good(); msg(`${rec.name} 완성!`); api.floatText($(".stove"), 140, 40, "완성!", "#ffd23f"); setTimeout(newDish, 500); }
      drawRecipe();
    }
    $("#sh").onclick = e => {
      const b = e.target.closest("[data-g]"); if (!b || lock > 0) return; const step = rec.steps[si]; if (!step) return;
      if (step === b.dataset.g) {
        const [, c] = ING[step], n = step === "water" ? 1 : api.rnd(3, 6);
        for (let k = 0; k < n; k++) $("#pin").insertAdjacentHTML("beforeend", step === "water"
          ? `<i style="left:0;right:0;bottom:0;height:60%;border-radius:0;background:${c};opacity:.55"></i>`
          : `<i style="left:${10 + Math.random()*70}%;top:${30 + Math.random()*50}%;width:${14 + Math.random()*14}%;aspect-ratio:1.3;background:${c}"></i>`);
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
        if (heat > 100) { holding = false; fire.classList.remove("on"); $("#pot").classList.remove("hot"); burnt++; api.sfx.bad(); msg(`탔어요… ${rec.name} 처음부터`, true); $("#pin").innerHTML = `<i style="left:0;right:0;bottom:0;height:70%;border-radius:0;background:#1b1410"></i>`; setTimeout(newDish, 700); heat = 0; } }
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
  tiers: ["T1 1호선", "T2 2호선 출근길", "T3 끝나지 않는 환승"],
  help: t => ["방향키·WASD 또는 화면을 누른 채로 움직여요. '회사역'에서 문이 열리면 문 칸에 닿아 내리세요. 사람 사이에 끼이면 멘탈이 깎여요.",
              "T2: 사람이 더 많고, 문이 열리면 타는 사람들이 밀고 들어와요. 브레이크 쏠림도 세져요.",
              "T3: 정거장이 늘고 문이 빨리 닫혀요. 멘탈이 낮아질수록 객차가 이상해집니다."][t-1],
  start(root, api) {
    const T = {1:{n:42,travel:7.5,door:4.6,stops:3,wave:1,inflow:0},
               2:{n:70,travel:6.5,door:3.8,stops:4,wave:1.5,inflow:1},
               3:{n:95,travel:5.5,door:3.1,stops:5,wave:2,inflow:1.7}}[api.tier];
    const NAMES = ["새벽", "월요일", "야근", "회의실", "적금", "마감", "환승의 늪"];
    const route = api.shuffle(NAMES).slice(0, T.stops - 1).map(s => s + "역").concat(["회사역"]);
    root.innerHTML = `<div style="background:#0d1020;border-radius:18px;padding:10px"><canvas class="gc" width="960" height="400"></canvas>
      <div class="pad"><span></span><button data-d="u" aria-label="위">▲</button><span></span><button data-d="l" aria-label="왼쪽">◀</button><button data-d="d" aria-label="아래">▼</button><button data-d="r" aria-label="오른쪽">▶</button></div></div>`;
    const cv = root.querySelector("canvas"), cx = cv.getContext("2d"), W = cv.width, H = cv.height;
    const X0 = 30, X1 = W - 30, Y0 = 70, Y1 = H - 40, DOORS = [190, 480, 770], DW = 80, R = 15;
    const crowd = Array.from({length: T.n}, () => {
      const x = X0 + 20 + Math.random() * (X1 - X0 - 40), y = Y0 + 20 + Math.random() * (Y1 - Y0 - 40);
      return {x, y, vx: 0, vy: 0, hx: x, hy: y, c: `hsl(220 ${6 + Math.random()*8}% ${38 + Math.random()*18}%)`, ph: Math.random()*7, tall: Math.random() < .25};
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
    function draw() {
      const madness = 1 - G.mental / 100, tt = G.time;
      cx.fillStyle = "#0d1020"; cx.fillRect(0, 0, W, H);
      // 창밖 빛줄기(달리는 중)
      if (G.phase === "travel") for (let i = 0; i < 14; i++) { const x = ((i * 137 + tt * 900 * (1 + madness)) % (W + 200)) - 100; cx.fillStyle = `rgba(255,${200 - madness*120},${120 + madness*100},.35)`; cx.fillRect(W - x, 22 + (i % 3) * 12, 80, 3); cx.fillRect(W - x * .8, H - 24 + (i % 2) * 8, 60, 3); }
      // 객차 (멘탈이 낮으면 숨쉬듯 일렁임)
      const br = Math.sin(tt * 2) * 6 * madness;
      cx.fillStyle = "#c9ccd2"; cx.beginPath(); cx.roundRect(X0 - 12 - br, Y0 - 14 - br, X1 - X0 + 24 + 2*br, Y1 - Y0 + 28 + 2*br, 18); cx.fill();
      const fl = cx.createLinearGradient(0, Y0, 0, Y1); fl.addColorStop(0, "#8c929c"); fl.addColorStop(1, "#6e737d");
      cx.fillStyle = fl; cx.fillRect(X0, Y0, X1 - X0, Y1 - Y0);
      for (let x = X0; x < X1; x += 40) { cx.fillStyle = "rgba(0,0,0,.05)"; cx.fillRect(x, Y0, 20, Y1 - Y0); }
      // 문
      DOORS.forEach(dx => ["top","bot"].forEach(s => {
        const y = s === "top" ? Y0 - 14 : Y1, open = G.phase === "door" && G.side === s, k = open ? Math.min(1, G.pt * 3) : 0;
        if (open) { const lg = cx.createLinearGradient(0, y, 0, s === "top" ? y + 120 : y - 120); lg.addColorStop(0, isTarget() ? "rgba(255,230,120,.55)" : "rgba(180,220,255,.4)"); lg.addColorStop(1, "rgba(0,0,0,0)"); cx.fillStyle = lg; cx.fillRect(dx - DW/2, s === "top" ? y : y - 106, DW, 120); }
        cx.fillStyle = "#5b616b"; cx.fillRect(dx - DW/2 - k*DW/2, y, DW/2, 14); cx.fillRect(dx + k*DW/2, y, DW/2, 14);
        cx.fillStyle = open ? (isTarget() ? "#ffd23f" : "#9ed0ff") : "#2a2e35"; cx.fillRect(dx - 3, y + (s === "top" ? -8 : 16), 6, 6);
      }));
      // 사람들 (환상: 멘탈이 낮을수록 모두 같은 얼굴, 그림자가 길어짐)
      const ppl = crowd.map(c => ({...c, me: false})).concat([{...me, me: true}]).sort((a, b) => a.y - b.y);
      ppl.forEach(p => {
        const bob = Math.sin(tt * 3 + (p.ph || 0)) * 1.5;
        cx.fillStyle = `rgba(0,0,0,${.18 + madness*.25})`; cx.beginPath(); cx.ellipse(p.x + 4, p.y + 8 + madness*6, R, R*.45 + madness*4, 0, 0, 7); cx.fill();
        if (p.me) {
          cx.fillStyle = "#ffd23f"; cx.beginPath(); cx.arc(p.x, p.y + bob, R + 1, 0, 7); cx.fill(); cx.strokeStyle = "#7a5a00"; cx.lineWidth = 3; cx.stroke();
          cx.fillStyle = "#3e6bd6"; cx.beginPath(); cx.roundRect(p.x - 9, p.y + bob - 2, 18, 14, 4); cx.fill();
          cx.fillStyle = "#222"; cx.beginPath(); cx.arc(p.x - 5, p.y + bob - 5, 2, 0, 7); cx.arc(p.x + 5, p.y + bob - 5, 2, 0, 7); cx.fill();
        } else {
          const rr = p.tall ? R + 2 : R;
          cx.fillStyle = p.c; cx.beginPath(); cx.arc(p.x, p.y + bob, rr, 0, 7); cx.fill();
          cx.fillStyle = "#2c3038"; cx.beginPath(); cx.arc(p.x, p.y + bob - 3, rr * .62, Math.PI, 0); cx.fill();
          if (madness > .45) { cx.fillStyle = `rgba(240,240,245,${(madness - .45) * 1.8})`; cx.beginPath(); cx.ellipse(p.x, p.y + bob + 2, rr*.55, rr*.45, 0, 0, 7); cx.fill(); cx.fillStyle = "#111"; cx.fillRect(p.x - 5, p.y + bob, 3, 2); cx.fillRect(p.x + 2, p.y + bob, 3, 2); }
          else { cx.fillStyle = "rgba(120,180,255,.85)"; cx.fillRect(p.x - 4, p.y + bob + 4, 8, 5); }
        }
      });
      // 비네트
      const vg = cx.createRadialGradient(W/2, H/2, 120, W/2, H/2, 560); vg.addColorStop(0, "rgba(0,0,0,0)"); vg.addColorStop(1, `rgba(20,0,30,${.15 + madness*.6})`);
      cx.fillStyle = vg; cx.fillRect(0, 0, W, H);
      // 노선도
      cx.font = "16px 'Do Hyeon'"; cx.textAlign = "center";
      const vis = route.slice(0, Math.max(route.length, 1)), sx = 120, ex = W - 120;
      cx.strokeStyle = "#3a4a7a"; cx.lineWidth = 4; cx.beginPath(); cx.moveTo(sx, 16); cx.lineTo(ex, 16); cx.stroke();
      vis.forEach((s, i) => { const x = vis.length > 1 ? sx + (ex - sx) * i / (vis.length - 1) : sx;
        cx.fillStyle = i < G.stop ? "#3a4a7a" : i === G.stop ? "#ffd23f" : "#9fb0e0"; cx.beginPath(); cx.arc(x, 16, 7, 0, 7); cx.fill();
        cx.fillStyle = s === "회사역" ? "#ffd23f" : "#c9d2ee"; cx.fillText(s, x, 46); });
      if (G.msgT > 0) { cx.font = "30px 'Do Hyeon'"; cx.fillStyle = "#fff"; cx.strokeStyle = "#000"; cx.lineWidth = 5; cx.strokeText(G.msg, W/2, H/2); cx.fillText(G.msg, W/2, H/2); }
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
  tiers: ["T1 알바", "T2 숙련 알바", "T3 점장 대리"],
  help: t => ["상품을 눌러 계산대에 올리고 「계산」. 손님 인내심이 닳기 전에!",
              "T2: 주문 말풍선이 3초 뒤 사라져요(기억하세요). 도시락은 전자레인지로 데워야 해요.",
              "T3: 진상 손님이 주문을 중간에 바꿔요. 손님도 더 빨리 지칩니다."][t-1],
  start(root, api) {
    const T = {1:{spawn:6,pat:22,items:[1,2],memory:false,heat:false,jin:0,target:8},
               2:{spawn:4.5,pat:17,items:[2,3],memory:true,heat:true,jin:0,target:10},
               3:{spawn:3.6,pat:13,items:[2,3],memory:true,heat:true,jin:.35,target:12}}[api.tier];
    const SEC = 60, MEMO = 3;
    const PROD = [["kimbap","삼각김밥","#ffffff"],["ramen","컵라면","#ff8a65"],["milk","바나나우유","#ffe066"],["coffee","캔커피","#a1887f"],["snack","과자","#81c784"],["dosirak","도시락","#90caf9"]];
    const PN = Object.fromEntries(PROD.map(p => [p[0], p[1]])), PC = Object.fromEntries(PROD.map(p => [p[0], p[2]]));
    const FACES = ["#f2c6a0","#e0a87e","#c98d62","#f7d7b8","#b67b52"], SHIRTS = ["#56606d","#7b5ea7","#3f7f6e","#a65d4c","#4a6fa5"];
    root.innerHTML = `<style>
      .sto{background:#2a3038;border-radius:18px;padding:14px;color:#e9edf2;background-image:linear-gradient(#323a44 0 46%,#2a3038 46%)}
      .sto .queue{display:flex;gap:12px;align-items:flex-end;min-height:200px;padding:8px;border-bottom:8px solid #8d6b4b;overflow-x:auto}
      .cust{flex:none;width:92px;display:flex;flex-direction:column;align-items:center;gap:4px;opacity:.65;transition:width .2s}
      .cust.front{opacity:1;width:160px}
      .bubble{background:#fff;color:#222;border-radius:12px;padding:6px 8px;font-size:13.5px;min-height:46px;width:100%;text-align:center;line-height:1.3;position:relative}
      .bubble::after{content:"";position:absolute;left:50%;bottom:-7px;border:7px solid transparent;border-top-color:#fff;border-bottom:0;transform:translateX(-50%)}
      .bubble.q{font-family:"Do Hyeon",sans-serif;font-size:28px}.bubble.shk{animation:shk .4s 2}
      .pat{width:100%;height:6px;background:#111;border-radius:3px;overflow:hidden}.pat i{display:block;height:100%}
      .shelf{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:8px;margin:14px 0}
      .prod{color:#1d1d1d;font-weight:700;padding:10px 4px;min-height:64px;font-size:14px;box-shadow:0 3px 0 rgba(0,0,0,.35)}
      .prod:active{transform:translateY(2px);box-shadow:none}
      .counter{display:flex;flex-wrap:wrap;gap:10px;align-items:center}
      .tray{flex:1 1 260px;min-height:52px;background:#1b1f25;border-radius:10px;padding:6px;display:flex;flex-wrap:wrap;gap:6px}
      .tray button{min-height:38px;padding:4px 10px;font-size:13px;color:#1d1d1d}
      .act{background:var(--sig);color:#222;font-family:"Do Hyeon",sans-serif;font-size:20px}.act.alt{background:#4b5563;color:#e9edf2}
      .smsg{min-height:26px;margin-top:8px;font-size:15px}
      @media(max-width:600px){.shelf{grid-template-columns:repeat(3,minmax(0,1fr))}}
    </style>
    <div class="sto"><div class="queue" id="q"></div>
      <div class="shelf" id="sh">${PROD.map(p => `<button class="prod" style="background:${p[2]}" data-p="${p[0]}">${p[1]}</button>`).join("")}</div>
      <div class="counter"><div class="tray" id="tray"></div>
        ${T.heat ? `<button class="act alt" id="mic">전자레인지</button>` : ""}<button class="act alt" id="clr">비우기</button><button class="act" id="pay">계산</button></div>
      <div class="smsg" id="msg"></div></div>`;
    const $ = s => root.querySelector(s);
    const G = {t: SEC, q: [], tray: [], served: 0, miss: 0, wrong: 0, tips: 0, spawnT: 0, micro: 0, uid: 0};
    const rnd = api.rnd;
    const order = () => Array.from({length: rnd(...T.items)}, () => api.pick(PROD)[0]);
    const add = () => G.q.push({id: ++G.uid, order: order(), pat: T.pat, max: T.pat, face: api.pick(FACES), shirt: api.pick(SHIRTS), jin: Math.random() < T.jin, changed: false, frontAt: G.t});
    const key = (p, hot) => p === "dosirak" && T.heat ? (hot ? "dosirak*" : "dosirak") : p;
    const say = (m, bad) => { $("#msg").textContent = m; $("#msg").style.color = bad ? "#ff9b9b" : "#b7f5c9"; };
    function drawQ() {
      $("#q").innerHTML = G.q.map((k, i) => {
        const f = i === 0, hide = f && T.memory && (k.frontAt - G.t) > MEMO, r = k.pat / k.max;
        const txt = k.order.map(p => PN[p] + (p === "dosirak" && T.heat ? "(데워서)" : "")).join(", ");
        const bub = f ? `<div class="bubble ${hide ? "q" : ""} ${k.shakeTo != null && G.t > k.shakeTo ? "shk" : ""}">${hide ? "?" : txt}</div>` : `<div class="bubble" style="opacity:.35">…</div>`;
        return `<div class="cust ${f ? "front" : ""}">${bub}<svg viewBox="0 0 60 72" width="${f ? 74 : 52}"><rect x="10" y="42" width="40" height="30" rx="12" fill="${k.shirt}"/><circle cx="30" cy="26" r="18" fill="${k.face}"/><path d="M12 22 Q30 0 48 22" fill="#2b2420"/>
          <circle cx="24" cy="27" r="2.4" fill="#222"/><circle cx="36" cy="27" r="2.4" fill="#222"/><path d="M23 ${r > .4 ? 34 : 37} Q30 ${r > .4 ? 38 : 32} 37 ${r > .4 ? 34 : 37}" stroke="#222" stroke-width="2" fill="none"/>${r < .3 ? `<path d="M20 20 l7 3 M40 20 l-7 3" stroke="#222" stroke-width="2"/>` : ""}</svg>
          <div class="pat"><i style="width:${r*100}%;background:${r > .5 ? "var(--ok)" : r > .25 ? "var(--sig)" : "var(--bad)"}"></i></div></div>`;
      }).join("") || `<p style="opacity:.6;margin:auto">손님이 없어요</p>`;
      api.pill("srv", `응대 ${G.served}`);
    }
    function drawTray() {
      $("#tray").innerHTML = G.tray.map((x, i) => `<button style="background:${PC[x.p]}" data-i="${i}" title="눌러서 빼기">${PN[x.p]}${x.p === "dosirak" && T.heat ? (x.hot ? " 따뜻" : " 차가움") : ""} ✕</button>`).join("") || `<span style="opacity:.5;padding:8px">계산대가 비었어요</span>`;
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
  tiers: ["T1 상하차 보조", "T2 분류 담당", "T3 허브 반장"],
  help: t => ["상자를 끌어 같은 색·같은 지역 레일에 넣으세요. 컨베이어 끝까지 가면 놓친 상자!",
              "T2: 지역 표시는 그대로, 상자가 훨씬 빨리 그리고 자주 와요.",
              "T3: 빨간 '반송' 도장은 반송함으로. 20초마다 레일 순서가 바뀌어요."][t-1],
  start(root, api) {
    const T = {1:{speed:80,every:2.3,color:true,ret:0,shuffle:0,target:20},
               2:{speed:120,every:1.45,color:true,ret:0,shuffle:0,target:28},
               3:{speed:125,every:1.45,color:false,ret:.18,shuffle:20,target:32}}[api.tier];
    const SEC = 60;
    const REG = [
      {k:"seoul", n:"서울", c:"#e5484d", d:["강남구","마포구","종로구","송파구","성동구","노원구"]},
      {k:"gg",    n:"경기", c:"#3e8ed0", d:["수원시","성남시","고양시","용인시","파주시","안양시"]},
      {k:"busan", n:"부산", c:"#f0a020", d:["해운대구","수영구","사하구","동래구","기장군","영도구"]},
      {k:"jeju",  n:"제주", c:"#2fa36b", d:["제주시","서귀포시","애월읍","한림읍","조천읍","성산읍"]},
    ];
    const RET = {k:"ret", n:"반송함", c:"#7a2e2e"};
    let lanes = T.ret ? [...REG, RET] : REG.slice();
    root.innerHTML = `<style>
      .pc{background:#3a3f45;border-radius:18px;padding:14px;position:relative;overflow:hidden;user-select:none}
      .belt{position:relative;height:150px;border-radius:12px;background:#22262b;overflow:hidden;box-shadow:inset 0 -10px 0 #15181c}
      .belt::before{content:"";position:absolute;inset:18px 0;background:repeating-linear-gradient(90deg,#2f343a 0 26px,#272b30 26px 52px);animation:bm 1s linear infinite}
      @keyframes bm{to{background-position:52px 0}}
      .belt .end{position:absolute;right:0;top:0;bottom:0;width:36px;background:repeating-linear-gradient(45deg,#ffd23f 0 10px,#222 10px 20px);opacity:.8}
      .box{position:absolute;top:28px;width:110px;height:92px;border-radius:6px;background:linear-gradient(#c99a62,#b1814a);box-shadow:0 4px 0 #7d5a33;touch-action:none;cursor:grab;z-index:2}
      .box::before{content:"";position:absolute;left:46%;width:8%;top:0;bottom:0;background:#d9b98a}
      .box .lb{position:absolute;left:8px;right:8px;bottom:8px;background:#fff;border-radius:3px;padding:3px 5px;font-size:12px;line-height:1.25;color:#222}
      .box .lb b{display:block;font-size:15px}
      .box .lb i{display:block;height:8px;margin-top:2px;background:repeating-linear-gradient(90deg,#222 0 2px,transparent 2px 4px,#222 4px 5px,transparent 5px 8px)}
      .box .tag{position:absolute;left:0;right:0;top:0;height:10px;border-radius:6px 6px 0 0}
      .box .stamp{position:absolute;right:4px;top:12px;transform:rotate(-14deg);border:2px solid #c62828;color:#c62828;font-family:"Do Hyeon",sans-serif;font-size:16px;padding:0 4px;background:rgba(255,255,255,.75)}
      .box.drag{cursor:grabbing;z-index:20;box-shadow:0 14px 20px rgba(0,0,0,.35);position:fixed}
      .lanes{display:grid;gap:10px;margin-top:16px}
      .lane{height:150px;border-radius:12px;background:#2b2f35;display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:10px 6px;border:3px dashed transparent;transition:border-color .15s,transform .15s}
      .lane.hov{border-color:#ffd23f;transform:scale(1.03)}
      .lane b{font-family:"Do Hyeon",sans-serif;font-weight:400;font-size:24px;color:#fff;padding:2px 12px;border-radius:8px}
      .lane .cnt{font-size:13px;color:#cfd6df}.lane .hole{width:80%;height:40px;border-radius:8px;background:#121417;box-shadow:inset 0 6px 8px #000}
      .lane.ok{animation:okf .4s}.lane.no{animation:shk .35s}@keyframes okf{50%{background:#2f9e5b}}
      .banner{position:absolute;left:50%;top:40%;transform:translate(-50%,-50%);font-family:"Do Hyeon",sans-serif;font-size:42px;color:#ffd23f;text-shadow:0 3px 0 #000;z-index:30;pointer-events:none;animation:fl 1.4s forwards}
    </style>
    <div class="pc" id="pc"><div class="belt" id="belt"><div class="end"></div></div><div class="lanes" id="lanes"></div></div>`;
    const $ = s => root.querySelector(s), belt = $("#belt"), pc = $("#pc");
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
      const r = b.el.getBoundingClientRect(); b.ox = e.clientX - r.left; b.oy = e.clientY - r.top;
      b.el.classList.add("drag"); moveDrag(e); api.sfx.tick();
    }
    function laneAt(x, y) { return [...root.querySelectorAll(".lane")].find(l => { const r = l.getBoundingClientRect(); return x >= r.left && x <= r.right && y >= r.top - 40 && y <= r.bottom; }); }
    function moveDrag(e) {
      const b = G.drag; if (!b) return; b.el.style.left = (e.clientX - b.ox) + "px"; b.el.style.top = (e.clientY - b.oy) + "px";
      root.querySelectorAll(".lane").forEach(l => l.classList.toggle("hov", l === laneAt(e.clientX, e.clientY)));
    }
    function drop(e) {
      const b = G.drag; if (!b) return; G.drag = null; const lane = laneAt(e.clientX, e.clientY);
      root.querySelectorAll(".lane").forEach(l => l.classList.remove("hov"));
      b.el.classList.remove("drag"); b.el.style.top = "";
      if (!lane) { b.el.style.left = b.x + "px"; return; }
      const pr = pc.getBoundingClientRect(), lr = lane.getBoundingClientRect();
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
  tiers: ["T1 동네 라이더", "T2 우천 피크타임", "T3 평점 4.9 라이더"],
  help: t => ["방향키·WASD(휴대폰은 오른쪽 아래 버튼)로 도로를 달려요. 가게 앞 → 픽업, 노란 표시 집 앞 → 배달. 차에 부딪히면 잠깐 멈춰요.",
              "T2: 비가 와서 조금 느려지고, 주문을 2건까지 동시에 받아요. 차도 많아집니다.",
              "T3: 공사 구간이 생겼다 사라지고, 주문 시간이 빠듯해요. 평점이 떨어지면 성과급이 깎여요."][t-1],
  start(root, api) {
    const T = {1:{cars:4,step:.13,multi:1,time:20,cones:0,rain:false,target:6},
               2:{cars:7,step:.16,multi:2,time:22,cones:0,rain:true,target:9},
               3:{cars:9,step:.15,multi:2,time:17,cones:5,rain:false,target:11}}[api.tier];
    const SEC = 75, C = 15, Rr = 10, TS = 48, W = C*TS, H = Rr*TS;
    root.innerHTML = `<div style="background:#1d2a1f;border-radius:18px;padding:10px"><canvas class="gc" width="${W}" height="${H}"></canvas>
      <div id="ol" style="display:flex;flex-wrap:wrap;gap:8px;margin-top:8px;min-height:44px"></div>
      <div class="pad"><span></span><button data-d="u" aria-label="위">▲</button><span></span><button data-d="l" aria-label="왼쪽">◀</button><button data-d="d" aria-label="아래">▼</button><button data-d="r" aria-label="오른쪽">▶</button></div></div>`;
    const cv = root.querySelector("canvas"), cx = cv.getContext("2d"), ol = root.querySelector("#ol");
    const road = (x, y) => x >= 0 && y >= 0 && x < C && y < Rr && (x % 3 === 1 || y % 3 === 0);
    const BCOL = ["#d98c5f","#c9b27c","#8fa6b8","#b88fb0","#9fb88f","#e0b26a","#a59a8f"];
    const bld = []; for (let y = 0; y < Rr; y++) for (let x = 0; x < C; x++) if (!road(x, y)) bld.push({x, y, c: api.pick(BCOL), h: 6 + Math.random()*10});
    const adjRoad = b => [[1,0],[-1,0],[0,1],[0,-1]].map(([dx, dy]) => [b.x+dx, b.y+dy]).filter(([x, y]) => road(x, y));
    const shops = api.shuffle(bld.filter(b => adjRoad(b).length)).slice(0, 4).map((b, i) => ({...b, name: "ABCD"[i], col: ["#ff6b4a","#3aa0ff","#2fb36b","#c86bff"][i]}));
    const homes = bld.filter(b => adjRoad(b).length && !shops.some(s => s.x === b.x && s.y === b.y));
    const me = {x: 1, y: 3, fx: 1, fy: 3, stun: 0, dir: "r"};
    const cars = Array.from({length: T.cars}, (_, i) => {
      const horiz = i % 2 === 0; const line = horiz ? 3 * api.rnd(0, 3) : 3 * api.rnd(0, 4) + 1;
      return {horiz, line: Math.min(line, horiz ? Rr - 1 : C - 1), p: Math.random() * (horiz ? C : Rr), v: (Math.random() < .5 ? -1 : 1) * (1.6 + Math.random()*1.4), c: api.pick(["#e04848","#3b6fd8","#f2f2f2","#222831","#f0b429"])};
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
      ol.innerHTML = G.orders.map(o => `<span style="display:flex;align-items:center;gap:6px;background:#2c3a2e;color:#e9f0e9;border-radius:10px;padding:6px 10px;font-size:14px">
        <b style="background:${o.shop.col};color:#fff;border-radius:6px;padding:0 7px">${o.shop.name}</b>${o.picked ? "→ 손님 집" : "가게로"}
        <i style="display:block;width:70px;height:8px;border-radius:4px;background:#111;overflow:hidden"><i style="display:block;height:100%;width:${o.t/o.max*100}%;background:${o.t/o.max > .4 ? "#2f9e5b" : "#d64545"}"></i></i></span>`).join("");
      if (G.t <= 0) return true;
    }
    function draw() {
      cx.fillStyle = "#6f9d5c"; cx.fillRect(0, 0, W, H);
      for (let y = 0; y < Rr; y++) for (let x = 0; x < C; x++) if (road(x, y)) {
        cx.fillStyle = "#4b4f56"; cx.fillRect(x*TS, y*TS, TS, TS);
        cx.fillStyle = "rgba(255,255,255,.35)"; if (y % 3 === 0 && x % 3 !== 1) cx.fillRect(x*TS + 8, y*TS + TS/2 - 1, TS - 16, 3); if (x % 3 === 1 && y % 3 !== 0) cx.fillRect(x*TS + TS/2 - 1, y*TS + 8, 3, TS - 16);
      }
      const tgt = new Set(); G.orders.forEach(o => { const b = o.picked ? o.home : o.shop; tgt.add(b.x + "," + b.y); });
      bld.forEach(b => {
        const s = shops.find(q => q.x === b.x && q.y === b.y), px = b.x*TS, py = b.y*TS;
        cx.fillStyle = "rgba(0,0,0,.2)"; cx.fillRect(px + 6, py + 8, TS - 8, TS - 8);
        cx.fillStyle = s ? "#f4efe6" : b.c; cx.fillRect(px + 3, py + 3 - b.h*.3, TS - 8, TS - 8);
        cx.fillStyle = api.shade(s ? "#f4efe6" : b.c, -.22); cx.fillRect(px + 3, py + TS - 5 - b.h*.3, TS - 8, 6);
        if (s) { cx.fillStyle = s.col; cx.fillRect(px + 3, py + 3 - b.h*.3, TS - 8, 12); cx.fillStyle = "#fff"; cx.font = "13px 'Do Hyeon'"; cx.textAlign = "center"; cx.fillText(s.name, px + TS/2 - 1, py + 14 - b.h*.3); }
        else { cx.fillStyle = "rgba(255,255,255,.55)"; cx.fillRect(px + 10, py + 14 - b.h*.3, 8, 8); cx.fillRect(px + 26, py + 14 - b.h*.3, 8, 8); }
        if (tgt.has(b.x + "," + b.y)) { const pul = 4 + Math.sin(performance.now()/180) * 3; cx.strokeStyle = s ? s.col : "#ffd23f"; cx.lineWidth = 4; cx.strokeRect(px - pul + 2, py - pul + 2 - b.h*.3, TS - 4 + 2*pul, TS - 4 + 2*pul); }
      });
      cones.forEach(c => { const px = c.x*TS + TS/2, py = c.y*TS + TS/2; cx.fillStyle = "#ff8a00"; cx.beginPath(); cx.moveTo(px, py - 14); cx.lineTo(px + 11, py + 12); cx.lineTo(px - 11, py + 12); cx.fill(); cx.fillStyle = "#fff"; cx.fillRect(px - 6, py, 12, 4); });
      cars.forEach(c => { const x = (c.horiz ? c.p : c.line) * TS, y = (c.horiz ? c.line : c.p) * TS; cx.fillStyle = "rgba(0,0,0,.25)"; cx.beginPath(); cx.roundRect(x + 8, y + 10, TS - 12, TS - 12, 6); cx.fill(); cx.fillStyle = c.c; cx.beginPath(); cx.roundRect(x + 5, y + 6, TS - 12, TS - 12, 6); cx.fill(); cx.fillStyle = "rgba(170,210,240,.85)"; cx.fillRect(x + 12, y + 12, TS - 26, 8); });
      // 라이더
      const px = me.fx*TS + TS/2, py = me.fy*TS + TS/2, bl = me.stun > 0 && Math.floor(performance.now()/100) % 2;
      if (!bl) { cx.fillStyle = "rgba(0,0,0,.3)"; cx.beginPath(); cx.ellipse(px + 3, py + 12, 14, 5, 0, 0, 7); cx.fill();
        cx.fillStyle = "#222"; cx.beginPath(); cx.roundRect(px - 12, py - 4, 24, 14, 6); cx.fill();
        cx.fillStyle = G.orders.some(o => o.picked) ? "#ffd23f" : "#2fb36b"; cx.fillRect(px - 9, py - 16, 18, 13);
        cx.fillStyle = "#ffffff"; cx.beginPath(); cx.arc(px + (me.dir === "l" ? -8 : 8), py - 6, 7, 0, 7); cx.fill(); cx.fillStyle = "#2b2b2b"; cx.fillRect(px + (me.dir === "l" ? -13 : 3), py - 8, 10, 3); }
      if (T.rain) { cx.strokeStyle = "rgba(200,220,255,.35)"; cx.lineWidth = 1.5; for (let i = 0; i < 90; i++) { const x = (i * 97 + performance.now()*.4) % W, y = (i * 53 + performance.now()*.9) % H; cx.beginPath(); cx.moveTo(x, y); cx.lineTo(x - 4, y + 12); cx.stroke(); } }
      if (G.msgT > 0) { cx.font = "28px 'Do Hyeon'"; cx.textAlign = "center"; cx.fillStyle = "#fff"; cx.strokeStyle = "#000"; cx.lineWidth = 5; cx.strokeText(G.msg, W/2, 34); cx.fillText(G.msg, W/2, 34); }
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

