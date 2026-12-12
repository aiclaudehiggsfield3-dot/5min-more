/* 부업: 인형 눈 붙이기 (기획서 8장) — 흔들리는 인형 얼굴에 타이밍 맞춰 눈 붙이기. 짝눈이면 불량 */
GAME.register({
  id: "doll", where: "home", name: "인형 눈 붙이기",
  desc: "타이밍 맞춰 눈 붙이기",
  help: () => "시간 제한 없어요. 화면을 누르거나 스페이스바를 누르면 위에서 눈이 떨어져요. 점선 자리에 맞추세요. 왼쪽 눈 → 오른쪽 눈 순서. 짝눈이면 불량! 인형 5개를 만들면 끝나요.",
  start(root, api) {
    const N = CFG.DOLL.per, TOL = 30; // 허용 오차 (넓을수록 쉬움)
    root.innerHTML = `<div style="background:#fffaf2;border:3px solid #4a2f24;border-radius:6px;padding:8px;box-shadow:5px 5px 0 #c79a72">
      <canvas class="gc" width="760" height="400" style="cursor:pointer"></canvas></div>`;
    const cv = root.querySelector("canvas"), mx = cv.getContext("2d"), W = cv.width, H = cv.height, DX = W/2, FY = 250;
    const KINDS = [["곰","#d9a877","ear"],["토끼","#f7f3ee","bunny"],["고양이","#f2c4a0","cat"],["병아리","#ffe07a","none"],["양","#ffffff","sheep"]];
    const G = {done: 0, bad: 0, eyes: 0, doll: null, drop: null, flash: 0, msg: "", msgT: 0, speed: 0.75, phase: 0, stack: []};
    function newDoll() {
      const k = api.pick(KINDS);
      G.doll = {k, placed: [], ok: [], x: -200, enter: true, phase: Math.random()*6, amp: 80 + Math.random()*40};
    }
    newDoll();
    // 시간 제한 없음: 인형 N개(완성+불량)를 만들면 한 판 끝
    api.pill("cnt", `인형 0 / ${N}`); api.pill("ok", "완성 0");
    const tick = null;
    const result = () => ({eyes: G.eyes, rows: [["완성 인형", `${G.done}개`], ["불량 (짝눈)", `${G.bad}개`], ["붙인 눈 (정상)", `${G.eyes}개`]]});
    function faceX() { const d = G.doll; return d.enter ? d.x : DX + Math.sin(d.phase) * d.amp; }
    // 자동 녹화(시연 영상)용: 지금 인형 위치를 읽기만 한다
    APP.dollPeek = () => { const d = G.doll; return {DX, W, fx: faceX(), busy: !d || d.enter || d.leave || !!G.drop || d.placed.length >= 2, target: d.placed.length === 0 ? -40 : 40, phase: d.phase, amp: d.amp, speed: G.speed}; };
    function fire() {
      const d = G.doll; if (!d || d.enter || d.leave || G.drop || d.placed.length >= 2) return;
      G.drop = {y: 40, x: DX}; api.sfx.tone(700, .05, "sine", .04, 500);
    }
    const tap = e => { e.preventDefault(); fire(); };
    cv.addEventListener("pointerdown", tap);
    const key = e => { if (e.code === "Space" || e.key === " " || e.key === "Enter") { e.preventDefault(); fire(); } };
    window.addEventListener("keydown", key);
    /* ---- 픽셀 아트 (픽셀 하나하나 판정해서 칠함, K=4 → 190×100) ---- */
    const K = 4, LW = Math.round(W / K), LH = Math.round(H / K), O = "#4a2f24";
    const lo = document.createElement("canvas"); lo.width = LW; lo.height = LH; const g = lo.getContext("2d");
    cv.style.imageRendering = "pixelated";
    const BG = PA.make(LW, LH, P => {
      const BY = LH - 18;
      // 민트 타일 벽 (12px 타일)
      P.rect(0, 0, LW, BY, "#e3f3ea");
      for (let y = 0; y < BY; y += 12) for (let x = 0; x < LW; x += 12) { P.rect(x, y, 12, 1, "#c5e2d3"); P.rect(x, y, 1, 12, "#c5e2d3"); P.rect(x + 2, y + 2, 2, 1, "#f4fbf7"); P.set(x + 2, y + 3, "#f4fbf7"); }
      // 창문
      P.box(10, 7, 34, 26, "#fffaf2"); P.rect(12, 9, 30, 22, "#bfe3f5"); P.rect(12, 22, 30, 9, "#d7eefa"); P.rect(26, 9, 2, 22, "#fffaf2"); P.rect(12, 19, 30, 2, "#fffaf2");
      P.rect(15, 11, 4, 1, "#ffffff"); P.rect(14, 12, 7, 2, "#ffffff"); P.rect(32, 13, 6, 2, "#ffffff");
      P.rect(7, 33, 40, 2, "#cf9f70"); P.rect(7, 35, 40, 1, O);
      // 선반 + 재료 통 4개
      const SX = LW - 58; P.rect(SX, 32, 52, 2, "#cf9f70"); P.rect(SX, 34, 52, 1, O); P.rect(SX + 3, 35, 2, 3, "#b8875a"); P.rect(SX + 47, 35, 2, 3, "#b8875a");
      [["#ff9fa8", 0], ["#9ec6e8", 13], ["#ffe07a", 26], ["#f2c4a0", 39]].forEach(([c, dx]) => { const x = SX + 1 + dx;
        P.box(x, 21, 11, 11, c); P.rect(x, 20, 11, 1, O); P.rect(x + 1, 21, 9, 1, shade(c, -0.2));
        P.rect(x + 2, 25, 7, 3, "#fffaf2"); P.rect(x + 3, 26, 5, 1, shade(c, -0.25)); P.rect(x + 1, 23, 1, 2, shade(c, 0.25)); });
      // 원목 작업대
      P.rect(0, BY - 1, LW, 1, O); P.rect(0, BY, LW, LH - BY, "#e2b98d"); P.rect(0, BY, LW, 2, "#efcfa8");
      for (let y = BY + 6; y < LH; y += 6) P.rect(0, y, LW, 1, "#cf9f70");
      [[22, 0], [74, 1], [128, 2], [46, 2], [158, 0], [104, 1]].forEach(([x, r]) => P.rect(x, BY + 2 + r * 6, 1, 4, "#cf9f70"));
      [[9, 1], [90, 0], [142, 2]].forEach(([x, r]) => P.rect(x, BY + 3 + r * 6, 3, 1, "#d6a878"));
      // 눈알 통
      P.box(LW - 30, BY - 11, 24, 12, "#fffaf2"); P.rect(LW - 29, BY - 10, 22, 1, "#ffffff");
      for (let k = 0; k < 7; k++) { const ex = LW - 27 + (k % 4) * 5 + (k > 3 ? 2 : 0), ey = BY - 8 + (k > 3 ? 4 : 0); P.rect(ex, ey, 2, 2, "#2b1d16"); P.set(ex + 1, ey, "#ffffff"); }
    });
    const EYE = PA.make(7, 7, P => { P.shape(PA.ell(3.5, 3.5, 3.3, 3.3), (x, y) => (x + y > 8 ? "#1a110d" : "#2b1d16"), "#2b1d16"); P.rect(4, 1, 2, 2, "#ffffff"); P.set(2, 5, "#8a7a74"); });
    const SPOT = PA.make(11, 11, P => { for (let y = 0; y < 11; y++) for (let x = 0; x < 11; x++) { const u = x + .5 - 5.5, v = y + .5 - 5.5, r = Math.sqrt(u * u + v * v); if (r > 3.6 && r < 4.6 && (x + y) % 2 === 0) P.set(x, y, "#b8875a"); } });
    // 인형 얼굴 스프라이트 (종류별 1번만) — 중심 (42,50)
    const DOLL = {};
    function dollSprite(k) {
      const [, col, ear] = k; if (DOLL[k[0]]) return DOLL[k[0]];
      return DOLL[k[0]] = PA.make(84, 80, P => {
        const cx = 42, cy = 50, pink = "#ffb3c4", earC = ear === "sheep" ? "#e8ddd0" : col, S = 0.78, q = v => v * S;
        if (ear === "ear" || ear === "sheep") [-1, 1].forEach(s => { P.shape(PA.ell(cx + s * q(20), cy - q(20), 6.5, 6.5), PA.round(cx + s * q(20), cy - q(20), 6.5, 6.5, earC)); P.shape(PA.ell(cx + s * q(20), cy - q(20), 3, 3), ear === "sheep" ? "#d6c9ba" : pink, earC); });
        if (ear === "bunny") [-1, 1].forEach(s => { P.shape(PA.ell(cx + s * 8, cy - q(33), 4.6, 12.5), PA.round(cx + s * 8, cy - q(33), 4.6, 12.5, col)); P.shape(PA.ell(cx + s * 8, cy - q(32), 1.8, 8.5), pink, col); });
        if (ear === "cat") [-1, 1].forEach(s => { P.shape(PA.tri(cx + s * 7, cy - 17, cx + s * 20, cy - 27, cx + s * 20, cy - 9), shade(col, -0.05)); P.shape(PA.tri(cx + s * 11, cy - 18, cx + s * 17.5, cy - 23, cx + s * 17.5, cy - 14), pink, shade(col, -0.05)); });
        // 얼굴
        P.shape(PA.ell(cx, cy, 22, 19.5), PA.round(cx, cy, 22, 19.5, col));
        if (ear === "sheep") [[-12, -15], [-4.5, -18], [4.5, -18], [12, -15]].forEach(([x, y]) => P.shape(PA.ell(cx + x, cy + y, 5.5, 4.8), PA.round(cx + x, cy + y, 5.5, 4.8, "#f6f1ea")));
        if (ear === "none") { P.shape(PA.ell(cx, cy - 20.5, 2.2, 3.5), "#ffd04a"); P.shape(PA.ell(cx + 3.5, cy - 20, 1.8, 2.7), "#ffd04a"); }
        // 볼터치
        [-1, 1].forEach(s => { for (let y = 0; y < 2; y++) for (let x = 0; x < 5; x++) if (y === 0 ? true : (x % 2 === 0)) P.set(cx + s * 14 - 2 + x, cy + 4 + y, "#ffb3b3"); });
        // 입
        if (ear === "none") { P.rect(cx - 3, cy + 3, 7, 1, O); P.rect(cx - 2, cy + 4, 5, 1, "#f59b3a"); P.rect(cx - 1, cy + 5, 3, 1, "#e07a20"); P.set(cx - 3, cy + 4, O); P.set(cx + 3, cy + 4, O); P.set(cx - 2, cy + 5, O); P.set(cx + 2, cy + 5, O); P.set(cx, cy + 6, O); }
        else P.dots([[cx - 3, cy + 6], [cx - 2, cy + 7], [cx - 1, cy + 6], [cx, cy + 6], [cx + 1, cy + 7], [cx + 2, cy + 6]], O);
        if (ear === "ear" || ear === "cat") P.rect(cx - 1, cy + 4, 2, 1, ear === "cat" ? "#ff9fb0" : "#7a4e34");
      });
    }
    // 완성 인형 미니 (바구니)
    const MINI = {};
    const mini = c => MINI[c] || (MINI[c] = PA.make(10, 10, P => { P.shape(PA.ell(5, 5, 4.2, 4), PA.round(5, 5, 4.2, 4, c)); if (c !== "#b9aaa0") { P.set(3, 5, "#2b1d16"); P.set(6, 5, "#2b1d16"); } else { P.set(3, 5, "#2b1d16"); P.set(7, 4, "#2b1d16"); } }));
    const r3 = v => Math.round(v / K);
    let last = performance.now(), raf;
    (function loop(now) {
      now = now || performance.now(); const dt = Math.min(.05, (now - last) / 1000); last = now;
      const d = G.doll;
      if (d.enter) { d.x += 900 * dt; if (d.x >= DX + Math.sin(d.phase) * d.amp) d.enter = false; }
      else if (!d.leave) d.phase += dt * G.speed;
      if (d.leave) { d.x = (d.x ?? faceX()) + 1100 * dt; if (d.x > W + 220) { if (G.done + G.bad >= N) { api.end(result()); return; } newDoll(); } }
      if (G.drop) {
        G.drop.y += 1800 * dt;
        if (G.drop.y >= FY - 22) {
          const rel = G.drop.x - faceX(), idx = d.placed.length, target = idx === 0 ? -40 : 40;
          const ok = Math.abs(rel - target) <= TOL; d.placed.push(rel); d.ok.push(ok); G.drop = null;
          api.sfx[ok ? "pop" : "bad"]();
          if (d.placed.length === 2) {
            const good = d.ok[0] && d.ok[1];
            if (good) { G.done++; G.eyes += 2; G.msg = "완성!"; api.sfx.good(); } else { G.bad++; G.msg = "짝눈… 불량"; }
            G.msgT = .9; api.pill("cnt", `인형 ${G.done + G.bad} / ${N}`); api.pill("ok", `완성 ${G.done}`); G.stack.push(good ? d.k[1] : "#b9aaa0");
            G.speed = Math.min(1.5, G.speed + .04);
            setTimeout(() => { d.x = faceX(); d.leave = true; }, 350);
          }
        }
      }
      if (G.msgT > 0) G.msgT -= dt;
      draw(); raf = requestAnimationFrame(loop);
    })();
    function draw() {
      g.clearRect(0, 0, LW, LH); g.drawImage(BG, 0, 0);
      // 완성 바구니
      G.stack.slice(-10).forEach((c, i) => g.drawImage(mini(c), 4 + i * 10, LH - 13));
      // 집게 + 안내 점선
      const cxp = r3(DX);
      g.fillStyle = O; g.fillRect(cxp - 2, 0, 5, 9); g.fillStyle = "#c9cdd2"; g.fillRect(cxp - 1, 0, 3, 8); g.fillStyle = "#eef1f4"; g.fillRect(cxp - 1, 0, 1, 8);
      g.fillStyle = O; g.fillRect(cxp - 5, 8, 11, 4); g.fillStyle = "#8a9099"; g.fillRect(cxp - 4, 9, 9, 2); g.fillStyle = "#b8bec6"; g.fillRect(cxp - 4, 9, 9, 1);
      g.fillStyle = "#b8875a"; for (let y = 15; y < r3(FY) - 11; y += 3) g.fillRect(cxp, y, 1, 1);
      // 배경은 픽셀 격자로, 움직이는 인형·눈은 1px 단위로 부드럽게 (그림 픽셀 크기는 그대로)
      mx.imageSmoothingEnabled = false; mx.clearRect(0, 0, W, H); mx.drawImage(pxD() >= 2 ? pxScale2x(lo) : lo, 0, 0, LW * K, LH * K);
      const d = G.doll, fx = Math.round(d.leave ? d.x : faceX()), fy = FY, put = (im, x, y) => mx.drawImage(pxFine(im), Math.round(x), Math.round(y), im.width * K, im.height * K);
      put(dollSprite(d.k), fx - 42 * K, fy - 50 * K);
      [-40, 40].forEach((tx, i) => { if (d.placed[i] === undefined) put(SPOT, fx + tx - 5 * K - 2, fy - 10 - 5 * K - 2); });
      d.placed.forEach(rx => put(EYE, fx + rx - 3 * K - 2, fy - 10 - 3 * K - 2));
      if (G.drop) put(EYE, G.drop.x - 3 * K - 2, G.drop.y - 3 * K - 2);
      if (G.msgT > 0) { mx.font = "45px dazelDS15"; mx.textAlign = "center"; mx.lineWidth = 9; mx.strokeStyle = "#fffaf2"; mx.lineJoin = "round"; mx.strokeText(G.msg, W - 140, 200); mx.fillStyle = G.msg === "완성!" ? "#2f9e5b" : "#d64545"; mx.fillText(G.msg, W - 140, 200); }
    }
    return { cleanup() { cancelAnimationFrame(raf); window.removeEventListener("keydown", key); APP.dollPeek = null; }, snapshot: result };
  }
});
