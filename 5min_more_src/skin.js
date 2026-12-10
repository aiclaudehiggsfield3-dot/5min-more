// 미니게임 재스킨: 집 화면과 같은 그림체(크림·파스텔·진갈색 외곽선)
const fs=require('fs');const F=__dirname+'/minigames_p.js';let s=fs.readFileSync(F,'utf8');
const rep=(a,b,all)=>{const n=s.split(a).length-1;if(!n)throw new Error('missing: '+a.slice(0,90));if(n>1&&!all)throw new Error('dup: '+a.slice(0,90));s=s.split(a).join(b);};
const cut=(from,to,b)=>{const i=s.indexOf(from);if(i<0)throw new Error('cut from: '+from.slice(0,60));const j=s.indexOf(to,i);if(j<0)throw new Error('cut to: '+to.slice(0,60));s=s.slice(0,i)+b+s.slice(j);};
const O='#4a2f24';
const BOX=`border:3px solid ${O};border-radius:22px;box-shadow:0 5px 0 #c79a72`;

/* ---------- 설거지 ---------- */
rep('<div style="background:linear-gradient(#cfe3ea,#8fb8c8);border-radius:18px;padding:10px;box-shadow:inset 0 0 0 6px #e8eef0">',
    `<div style="background:#d6efe4;background-image:linear-gradient(#fff 3px,transparent 3px),linear-gradient(90deg,#fff 3px,transparent 3px);background-size:46px 46px;${BOX};padding:10px">`);
rep('cx.fillStyle = g; cx.beginPath(); cx.ellipse(CX, CY, R, R*.92, 0, 0, 7); cx.fill();',
    `cx.fillStyle = g; cx.beginPath(); cx.ellipse(CX, CY, R, R*.92, 0, 0, 7); cx.fill(); cx.strokeStyle = "${O}"; cx.lineWidth = 5; cx.stroke();`);
rep('cx.fillStyle = "rgba(0,0,0,.14)"; cx.beginPath(); cx.ellipse(CX + 8, CY + 14','cx.fillStyle = "rgba(74,47,36,.16)"; cx.beginPath(); cx.ellipse(CX + 8, CY + 14');
rep('D.rack.forEach((c, i) => { cx.fillStyle = "#fbfbf8"; cx.beginPath(); cx.ellipse(W - 108 + i*18, 70, 7, 38, 0, 0, 7); cx.fill(); cx.strokeStyle = c; cx.lineWidth = 3; cx.stroke(); });',
    `D.rack.forEach((c, i) => { cx.fillStyle = c; cx.beginPath(); cx.ellipse(W - 108 + i*18, 70, 8, 38, 0, 0, 7); cx.fill(); cx.strokeStyle = "${O}"; cx.lineWidth = 3; cx.stroke(); });`);
rep('cx.fillStyle = "rgba(255,255,255,.55)"; cx.fillRect(W - 120, 30, 100, 8);',`cx.fillStyle = "#e6b98c"; cx.strokeStyle = "${O}"; cx.lineWidth = 3; cx.beginPath(); cx.roundRect(W - 124, 100, 108, 12, 6); cx.fill(); cx.stroke();`);
rep('if (D.flash) { cx.fillStyle = "#2f9e5b"; cx.font = "44px \'Do Hyeon\'"; cx.textAlign = "center"; cx.fillText("반짝!", CX, CY + 14); }',
    `if (D.flash) { cx.strokeStyle = "${O}"; cx.lineWidth = 3.5; cx.lineCap = "round"; cx.beginPath(); cx.arc(CX - 40, CY - 4, 12, Math.PI*1.1, Math.PI*1.9); cx.stroke(); cx.beginPath(); cx.arc(CX + 40, CY - 4, 12, Math.PI*1.1, Math.PI*1.9); cx.stroke(); cx.beginPath(); cx.arc(CX, CY + 18, 14, .15*Math.PI, .85*Math.PI); cx.stroke();
        cx.fillStyle = "rgba(255,150,160,.45)"; cx.beginPath(); cx.ellipse(CX - 62, CY + 16, 14, 8, 0, 0, 7); cx.ellipse(CX + 62, CY + 16, 14, 8, 0, 0, 7); cx.fill();
        cx.font = "40px 'Do Hyeon'"; cx.textAlign = "center"; cx.lineWidth = 7; cx.lineJoin = "round"; cx.strokeText("반짝!", CX, CY - 60); cx.fillStyle = "#ff9f6b"; cx.fillText("반짝!", CX, CY - 60); }`);
rep(`cx.fillStyle = D.down ? "#f2d14b" : "#f6dd6e"; cx.beginPath(); cx.roundRect(p.x - 36, p.y - 24 + wob, 72, 30, 9); cx.fill();
        cx.fillStyle = "#4c9a3a"; cx.beginPath(); cx.roundRect(p.x - 36, p.y + 4 + wob, 72, 16, 6); cx.fill(); }`,
    `cx.strokeStyle = "${O}"; cx.lineWidth = 3; cx.fillStyle = D.down ? "#ffd36b" : "#ffe08a"; cx.beginPath(); cx.roundRect(p.x - 36, p.y - 24 + wob, 72, 30, 10); cx.fill(); cx.stroke();
        cx.fillStyle = "#8fd3b4"; cx.beginPath(); cx.roundRect(p.x - 36, p.y + 4 + wob, 72, 16, 7); cx.fill(); cx.stroke();
        cx.fillStyle = "${O}"; cx.beginPath(); cx.arc(p.x - 10, p.y - 10 + wob, 2.6, 0, 7); cx.arc(p.x + 10, p.y - 10 + wob, 2.6, 0, 7); cx.fill(); }`);
rep('out.rim = api.pick(["#7aa7c7","#d38b5d","#6aa57a","#b58bd1"]);','out.rim = api.pick(["#9ec6e8","#ffb38f","#a8dcc0","#d4c0ee","#ffb3c1"]);');

/* ---------- 빨래 ---------- */
rep('.lw{display:grid;grid-template-columns:120px minmax(0,1fr) 120px;gap:12px;align-items:stretch;background:#e9d6bf;border-radius:18px;padding:14px;',
    `.lw{display:grid;grid-template-columns:120px minmax(0,1fr) 120px;gap:12px;align-items:stretch;background:#f3dcc0;${BOX};padding:14px;`);
rep('.lw .side{display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:6px;color:#5a3e26;font-size:13px}',
    `.lw .side{display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:6px;color:${O};font-family:"Do Hyeon";font-size:16px}`);
rep('.basket{width:100px;height:90px;border-radius:10px 10px 30px 30px;background:repeating-linear-gradient(45deg,#c69a62 0 6px,#b4874f 6px 12px);position:relative;overflow:hidden}',
    `.basket{width:100px;height:90px;border-radius:12px 12px 32px 32px;background:repeating-linear-gradient(45deg,#f1c99c 0 7px,#e6b98c 7px 14px);border:3px solid ${O};position:relative;overflow:hidden}`);
rep('.basket i{position:absolute;left:10px;right:10px;height:22px;border-radius:12px}',`.basket i{position:absolute;left:10px;right:10px;height:22px;border-radius:12px;border:2px solid ${O}}`);
rep('.stack i{height:14px;border-radius:4px;box-shadow:inset 0 -3px 0 rgba(0,0,0,.15)}',`.stack i{height:15px;border-radius:6px;border:2px solid ${O};box-shadow:inset 0 -3px 0 rgba(0,0,0,.08)}`);
rep('background:#f8efe3;border-radius:14px;box-shadow:0 6px 0 #c9b292;',`background:#fffaf2;border:3px solid ${O};border-radius:18px;box-shadow:0 5px 0 #c79a72;`);
rep('.board .r{border-radius:5px;box-shadow:inset 0 -4px 0 rgba(0,0,0,.08)}',`.board .r{border-radius:8px;box-shadow:inset 0 0 0 2.5px rgba(74,47,36,.7),inset 0 -5px 0 rgba(0,0,0,.06)}`);
rep('.board .fp .r{box-shadow:inset 0 -4px 0 rgba(0,0,0,.08),0 2px 6px rgba(0,0,0,.12)}',`.board .fp .r{box-shadow:inset 0 0 0 2.5px rgba(74,47,36,.7),0 3px 6px rgba(74,47,36,.18)}`);
rep('color:#e0a82e;text-shadow:0 2px 0 #fff;animation:nud .9s infinite}',`color:#ff9f6b;-webkit-text-stroke:2px ${O};text-shadow:0 3px 0 #fff;animation:nud .9s infinite}`);
rep('.board .line{position:absolute;border:0 dashed #e0a82e;',`.board .line{position:absolute;border:0 dashed #ff9f6b;`);
rep('font-family:"Do Hyeon",sans-serif;font-size:46px;color:#2f9e5b;z-index:6}',`font-family:"Do Hyeon",sans-serif;font-size:50px;color:#ff9f6b;-webkit-text-stroke:2.5px ${O};z-index:6}`);
rep('const TEE = ["#e57373","#64b5f6","#81c784","#ffd54f","#ba68c8","#f5f5f5","#ff8a65"], PANTS = ["#3f51b5","#6d4c41","#455a64","#8d6e63"], TOWEL = ["#ffcc80","#80cbc4","#f48fb1","#b0bec5"];',
    'const TEE = ["#ffb3b3","#a8d4f0","#b8e0c2","#ffe08a","#d4c0ee","#fff3e0","#ffc69e"], PANTS = ["#8fa6d6","#b89a85","#9aa6b5","#c9a98f"], TOWEL = ["#ffd6a8","#a9e0d6","#f9c0d6","#cfd6e0"];');

/* ---------- 화분 ---------- */
rep('.pw{background:linear-gradient(#fff6e6 0 62%,#d8b48a 62% 100%);border-radius:18px;',`.pw{background:linear-gradient(#fff6e6 0 62%,#e6b98c 62% 100%);${BOX};`);
rep('border:8px solid #fff;border-radius:8px;opacity:.9}',`border:7px solid #fffaf2;outline:3px solid ${O};border-radius:10px;opacity:1}`);
rep('.gauge{width:70%;height:14px;border-radius:7px;background:#5b4a3a;position:relative;overflow:hidden}',`.gauge{width:74%;height:16px;border-radius:8px;background:#fffaf2;border:2.5px solid ${O};position:relative;overflow:hidden}`);
rep('.gauge .band{position:absolute;top:0;bottom:0;z-index:1;background:rgba(80,200,110,.35);border-left:2px solid #fff;border-right:2px solid #fff}','.gauge .band{position:absolute;top:0;bottom:0;z-index:1;background:rgba(120,210,150,.4);border-left:2px dashed #5cae7a;border-right:2px dashed #5cae7a}');
rep('.gauge .lv{position:absolute;left:0;top:0;bottom:0;background:#5aa9e6;transition:width .05s}','.gauge .lv{position:absolute;left:0;top:0;bottom:0;background:#8fc6ea;transition:width .05s}');
rep('.pt label{font-size:13px;color:#5a3e26;text-align:center}',`.pt label{font-size:13px;color:${O};text-align:center;background:#fffaf2;border:2px solid #e2c3a2;border-radius:10px;padding:1px 8px}`);
rep('const POTS = ["#c96f4a", "#6f8fb0", "#d9b35a", "#8a9a5b"];','const POTS = ["#ffb38f", "#9ec6e8", "#ffd36b", "#b8e0c2"];');
rep('<svg class="can" viewBox="0 0 64 44"><path d="M8 14h30v24H8z" fill="#6aa0c8"/><path d="M38 20l22-12 2 4-22 14z" fill="#6aa0c8"/><path d="M14 14c0-10 18-10 18 0" stroke="#4d7fa5" stroke-width="4" fill="none"/></svg>',
    `<svg class="can" viewBox="0 0 64 44"><path d="M14 14c0-10 18-10 18 0" stroke="${O}" stroke-width="4" fill="none"/><path d="M38 20l22-12 2 4-22 14z" fill="#ffb3c1" stroke="${O}" stroke-width="2"/><rect x="8" y="14" width="30" height="24" rx="5" fill="#ffb3c1" stroke="${O}" stroke-width="2.4"/></svg>`);
rep('<path d="M22 92h56l-7 44H29z" fill="${POTS[i]}"/><rect x="18" y="86" width="64" height="10" rx="3" fill="${api.shade(POTS[i], -.15)}"/>\n        <ellipse cx="50" cy="88" rx="28" ry="4" fill="#4a3a2a"/></svg>',
    `<path d="M22 92h56l-7 42q-1 4 -5 4H34q-4 0 -5 -4z" fill="\${POTS[i]}" stroke="${O}" stroke-width="2.6" stroke-linejoin="round"/><rect x="17" y="85" width="66" height="11" rx="5" fill="\${api.shade(POTS[i], -.12)}" stroke="${O}" stroke-width="2.6"/>
        <ellipse cx="50" cy="88" rx="27" ry="3.5" fill="#8a5a3c"/><g class="pface"></g></svg>`);
rep('const leaf = p.rot > 0 ? "#8a6a3a" : dry ? "#b5b04a" : wet ? "#6f8f3a" : "#4f9d4a";','const leaf = p.rot > 0 ? "#b39468" : dry ? "#d6cf7a" : wet ? "#8fbf6a" : "#7cc98a";');
rep('s = `<rect x="42" y="${88-h}" width="16" height="${h}" rx="8" fill="${leaf}"/><rect x="28" y="${80-h*.6}" width="10" height="${h*.35}" rx="5" fill="${leaf}"/><rect x="62" y="${84-h*.7}" width="10" height="${h*.3}" rx="5" fill="${leaf}"/>',
    `s = \`<rect x="42" y="\${88-h}" width="16" height="\${h}" rx="8" fill="\${leaf}" stroke="${O}" stroke-width="2"/><rect x="28" y="\${80-h*.6}" width="10" height="\${h*.35}" rx="5" fill="\${leaf}" stroke="${O}" stroke-width="2"/><rect x="62" y="\${84-h*.7}" width="10" height="\${h*.3}" rx="5" fill="\${leaf}" stroke="${O}" stroke-width="2"/>`);
rep('stroke="#4a6a2a" stroke-width="3" fill="none"/>`;',`stroke="${O}" stroke-width="3" fill="none"/>\`;`);
rep('fill="${leaf}" transform="rotate(${ang} ${50+sway} ${y})"/>`;',`fill="\${leaf}" stroke="${O}" stroke-width="1.8" transform="rotate(\${ang} \${50+sway} \${y})"/>\`;`);
rep('      g.innerHTML = s;\n      els[i].querySelector(".lv")',
    `      g.innerHTML = s;
      const ok = p.m >= CFG.BAND[0] && p.m <= CFG.BAND[1] && p.rot <= 0, mood = p.rot > 0 ? "x" : dry ? "sad" : ok ? "joy" : "meh";
      const pf = els[i].querySelector(".pface"); if (pf.dataset.m !== mood) { pf.dataset.m = mood;
        pf.innerHTML = (mood === "x" ? '<path d="M38 104l6 6M44 104l-6 6M56 104l6 6M62 104l-6 6" stroke="${O}" stroke-width="2.4" stroke-linecap="round"/>'
          : mood === "joy" ? '<path d="M37 108q4 -5 8 0M55 108q4 -5 8 0" stroke="${O}" stroke-width="2.6" fill="none" stroke-linecap="round"/>'
          : '<circle cx="41" cy="107" r="2.8" fill="${O}"/><circle cx="59" cy="107" r="2.8" fill="${O}"/>')
          + (mood === "joy" ? '<path d="M45 114q5 5 10 0" stroke="${O}" stroke-width="2.4" fill="#ff9fa8" stroke-linecap="round"/>' : mood === "sad" || mood === "x" ? '<path d="M45 117q5 -5 10 0" stroke="${O}" stroke-width="2.4" fill="none" stroke-linecap="round"/>' : '<path d="M46 115h8" stroke="${O}" stroke-width="2.4" stroke-linecap="round"/>')
          + '<ellipse cx="33" cy="113" rx="5" ry="3" fill="#ff9fa8" opacity=".55"/><ellipse cx="67" cy="113" rx="5" ry="3" fill="#ff9fa8" opacity=".55"/>'; }
      els[i].querySelector(".lv")`);

/* ---------- 요리 ---------- */
rep('.ck{display:grid;grid-template-columns:200px minmax(0,1fr);gap:14px;background:#2f2a26;border-radius:18px;padding:14px;color:#f4ede4}',
    `.ck{display:grid;grid-template-columns:200px minmax(0,1fr);gap:14px;background:#e3f1ea;background-image:linear-gradient(#fff 3px,transparent 3px),linear-gradient(90deg,#fff 3px,transparent 3px);background-size:40px 40px;${BOX};padding:14px;color:${O}}`);
rep('.rc{background:#fffaf0;color:#3a2616;border-radius:10px;padding:12px 14px;box-shadow:0 4px 0 #c9b292;transform:rotate(-1.2deg)}',
    `.rc{background:#fffaf0;color:${O};border:2.5px solid ${O};border-radius:12px;padding:12px 14px;box-shadow:0 4px 0 #c79a72;transform:rotate(-1.2deg)}`);
rep('.stove{position:relative;background:#3d3631;border-radius:14px;',`.stove{position:relative;background:#fffaf2;border:3px solid ${O};box-shadow:0 4px 0 #c79a72;border-radius:18px;`);
rep('background:linear-gradient(#5d6670,#3a4048);box-shadow:inset 0 10px 0 #737d88}',`background:linear-gradient(#ffc4cf,#f59fb1);box-shadow:inset 0 10px 0 #ffdce3;border:3px solid ${O}}`);
rep('overflow:hidden;background:#2b2f34}',`overflow:hidden;background:#fff3e6;border:2.5px solid ${O}}`);
rep('.flame{width:min(300px,80%);height:16px;border-radius:8px;background:#222;overflow:hidden}',`.flame{width:min(300px,80%);height:16px;border-radius:8px;background:#fff;border:2px solid ${O};overflow:hidden}`);
rep('.hgauge{width:min(300px,80%);height:18px;border-radius:9px;background:#1d1a18;position:relative;overflow:hidden}',`.hgauge{width:min(300px,80%);height:20px;border-radius:10px;background:#fff;border:2.5px solid ${O};position:relative;overflow:hidden}`);
rep('.hgauge .z{position:absolute;top:0;bottom:0;background:rgba(47,158,91,.6)}.hgauge .v{position:absolute;left:0;top:0;bottom:0;background:#ff8c42}','.hgauge .z{position:absolute;top:0;bottom:0;background:rgba(120,210,150,.65)}.hgauge .v{position:absolute;left:0;top:0;bottom:0;background:#ffb38f}');
rep('.shelf2 button{color:#2a221b;font-weight:700;box-shadow:0 3px 0 rgba(0,0,0,.4);font-size:15px}',`.shelf2 button{color:${O};font-family:"Do Hyeon";font-size:17px;border:2.5px solid ${O}!important;box-shadow:0 3px 0 rgba(74,47,36,.35)}`);
rep('.fire{background:#ff6b3d;color:#fff;font-family:"Do Hyeon",sans-serif;font-size:22px;',`.fire{background:#ff9f6b;color:#fff;border:2.5px solid ${O}!important;box-shadow:0 3px 0 #b85d31!important;text-shadow:0 1px 0 rgba(0,0,0,.2);font-family:"Do Hyeon",sans-serif;font-size:22px;`);
rep('.fire.on{background:#ff3d1f;box-shadow:0 0 20px #ff6b3d}','.fire.on{background:#ff7a4a;box-shadow:0 0 18px #ffb38f!important}');
rep('const ING = {water:["물","#8fc6ea"], noodle:["면","#f1d48a"], soup:["스프","#d9552b"], oil:["기름","#f3d36b"], rice:["밥","#fbfaf3"],\n                 egg:["계란","#ffd84a"], salt:["소금","#e8e8e8"], kimchi:["김치","#d8432f"], tofu:["두부","#f4efe2"], onion:["파","#79b84b"]};',
    'const ING = {water:["물","#a8d4f0"], noodle:["면","#ffe3a0"], soup:["스프","#ff9f80"], oil:["기름","#fbe38f"], rice:["밥","#fffaf2"],\n                 egg:["계란","#ffe066"], salt:["소금","#eef0f2"], kimchi:["김치","#ff8a80"], tofu:["두부","#fbf3e4"], onion:["파","#b5e3a0"]};');
rep('$("#cm").style.color = bad ? "#ff9b8a" : "#b7f5c9"; };','$("#cm").style.color = bad ? "#d64545" : "#2f9e5b"; };');
rep('background:#1b1410"></i>`; setTimeout(newDish, 700);','background:#6b4a3a"></i>`; setTimeout(newDish, 700);');

/* ---------- 지하철 ---------- */
rep('<div style="background:#0d1020;border-radius:18px;padding:10px"><canvas class="gc" width="960" height="400"></canvas>',`<div style="background:#c9d3ea;${BOX};padding:10px"><canvas class="gc" width="960" height="400"></canvas>`);
rep('c: `hsl(220 ${6 + Math.random()*8}% ${38 + Math.random()*18}%)`,',
    'c: api.pick(["#9ec6e8","#ffc4a8","#c8e6bc","#e7c4e0","#f6e0a0","#b8b2d8","#c9ccd6"]), hc: api.pick(["#2b2422","#4a3127","#6e4630","#77717b","#a8876b"]), sk: api.pick(["#fbe4d6","#f3cfb4","#d9aa88"]),');
cut('      cx.fillStyle = "#0d1020"; cx.fillRect(0, 0, W, H);','      // 문\n',
`      cx.fillStyle = "#c9d3ea"; cx.fillRect(0, 0, W, H);
      if (G.phase === "travel") for (let i = 0; i < 14; i++) { const x = ((i * 137 + tt * 900 * (1 + madness)) % (W + 200)) - 100; cx.fillStyle = \`rgba(255,255,255,\${.55 - madness*.3})\`; cx.fillRect(W - x, 22 + (i % 3) * 12, 80, 4); cx.fillRect(W - x * .8, H - 24 + (i % 2) * 8, 60, 4); }
      const br = Math.sin(tt * 2) * 6 * madness;
      cx.fillStyle = "#fffaf2"; cx.strokeStyle = "${O}"; cx.lineWidth = 4; cx.beginPath(); cx.roundRect(X0 - 12 - br, Y0 - 14 - br, X1 - X0 + 24 + 2*br, Y1 - Y0 + 28 + 2*br, 22); cx.fill(); cx.stroke();
      const fl = cx.createLinearGradient(0, Y0, 0, Y1); fl.addColorStop(0, "#f1e8f8"); fl.addColorStop(1, "#e2d7ef");
      cx.fillStyle = fl; cx.fillRect(X0, Y0, X1 - X0, Y1 - Y0);
      for (let x = X0; x < X1; x += 40) { cx.fillStyle = "rgba(150,120,190,.07)"; cx.fillRect(x, Y0, 20, Y1 - Y0); }
      const ed = [X0].concat(DOORS.map(d => [d - DW/2 - 12, d + DW/2 + 12]).flat()).concat([X1]);
      for (let k = 0; k < ed.length; k += 2) [Y0 + 2, Y1 - 16].forEach(sy => { cx.fillStyle = "#9ec6e8"; cx.strokeStyle = "${O}"; cx.lineWidth = 2.5; cx.beginPath(); cx.roundRect(ed[k] + 6, sy, ed[k+1] - ed[k] - 12, 14, 7); cx.fill(); cx.stroke(); });
      for (let x = X0 + 40; x < X1 - 20; x += 64) { cx.strokeStyle = "rgba(74,47,36,.35)"; cx.lineWidth = 2; cx.beginPath(); cx.arc(x, (Y0 + Y1) / 2, 7, 0, 7); cx.stroke(); }
`);
rep('cx.fillStyle = "#5b616b"; cx.fillRect(dx - DW/2 - k*DW/2, y, DW/2, 14); cx.fillRect(dx + k*DW/2, y, DW/2, 14);',
    `cx.fillStyle = "#b8c6e0"; cx.strokeStyle = "${O}"; cx.lineWidth = 2.5; cx.beginPath(); cx.roundRect(dx - DW/2 - k*DW/2, y, DW/2, 14, 4); cx.roundRect(dx + k*DW/2, y, DW/2, 14, 4); cx.fill(); cx.stroke();`);
rep('cx.fillStyle = open ? (isTarget() ? "#ffd23f" : "#9ed0ff") : "#2a2e35";','cx.fillStyle = open ? (isTarget() ? "#ffd23f" : "#9ed0ff") : "#a3abbd";');
cut('      ppl.forEach(p => {','      // 비네트',
`      const LK = typeof curLook === "function" ? curLook() : null;
      const meC = LK ? {c: LOOK_OPT.outfit[LK.outfit].top, hc: LOOK_OPT.hc[LK.hc][0], sk: LOOK_OPT.skin[LK.skin][0]} : {c: "#ffb07a", hc: "#4a3127", sk: "#fbe4d6"};
      ppl.forEach(p => {
        const bob = Math.sin(tt * 3 + (p.ph || 0)) * 1.5, q = p.me ? meC : p, rr = (p.tall ? R + 2 : R) + (p.me ? 1 : 0), y = p.y + bob;
        cx.fillStyle = \`rgba(74,47,36,\${.14 + madness*.25})\`; cx.beginPath(); cx.ellipse(p.x + 3, p.y + 10 + madness*6, rr, rr*.45 + madness*4, 0, 0, 7); cx.fill();
        cx.strokeStyle = "${O}"; cx.lineWidth = p.me ? 3 : 2.2;
        cx.fillStyle = q.c; cx.beginPath(); cx.ellipse(p.x, y + 7, rr + 2, rr * .62, 0, 0, 7); cx.fill(); cx.stroke();
        cx.fillStyle = q.sk; cx.beginPath(); cx.arc(p.x, y - 2, rr * .82, 0, 7); cx.fill(); cx.stroke();
        cx.fillStyle = q.hc; cx.beginPath(); cx.arc(p.x, y - 2, rr * .82, Math.PI * 1.02, Math.PI * 1.98); cx.closePath(); cx.fill(); cx.stroke();
        if (!p.me && madness > .45) { cx.fillStyle = \`rgba(250,250,255,\${(madness - .45) * 1.8})\`; cx.beginPath(); cx.ellipse(p.x, y + 1, rr*.6, rr*.5, 0, 0, 7); cx.fill(); cx.fillStyle = "#2b2422"; cx.fillRect(p.x - 5, y, 3, 2); cx.fillRect(p.x + 2, y, 3, 2); }
        else { cx.fillStyle = "${O}"; cx.beginPath(); cx.arc(p.x - 4, y + 2, 1.6, 0, 7); cx.arc(p.x + 4, y + 2, 1.6, 0, 7); cx.fill(); if (!p.me) { cx.fillStyle = "rgba(160,200,240,.9)"; cx.fillRect(p.x - 4, y + 6, 8, 5); } }
        if (p.me) { cx.fillStyle = "#ff9f6b"; cx.strokeStyle = "${O}"; cx.lineWidth = 2.5; cx.beginPath(); cx.moveTo(p.x - 9, y - rr - 18); cx.lineTo(p.x + 9, y - rr - 18); cx.lineTo(p.x, y - rr - 7); cx.closePath(); cx.fill(); cx.stroke(); }
      });
`);
rep('vg.addColorStop(1, `rgba(20,0,30,${.15 + madness*.6})`);','vg.addColorStop(1, `rgba(70,40,110,${.08 + madness*.6})`);');
rep('cx.strokeStyle = "#3a4a7a"; cx.lineWidth = 4;',`cx.strokeStyle = "${O}"; cx.lineWidth = 4;`);
rep('cx.fillStyle = i < G.stop ? "#3a4a7a" : i === G.stop ? "#ffd23f" : "#9fb0e0"; cx.beginPath(); cx.arc(x, 16, 7, 0, 7); cx.fill();',
    `cx.fillStyle = i < G.stop ? "${O}" : i === G.stop ? "#ffd23f" : "#fffaf2"; cx.beginPath(); cx.arc(x, 16, 8, 0, 7); cx.fill(); cx.lineWidth = 2.5; cx.stroke();`);
rep('cx.fillStyle = s === "회사역" ? "#ffd23f" : "#c9d2ee"; cx.fillText(s, x, 46); });',`cx.fillStyle = s === "회사역" ? "#e07a45" : "${O}"; cx.fillText(s, x, 46); });`);
rep('cx.strokeStyle = "#000"; cx.lineWidth = 5;',`cx.strokeStyle = "${O}"; cx.lineWidth = 6; cx.lineJoin = "round";`,true);

/* ---------- 편의점 ---------- */
rep('.sto{background:#2a3038;border-radius:18px;padding:14px;color:#e9edf2;background-image:linear-gradient(#323a44 0 46%,#2a3038 46%)}',
    `.sto{${BOX};padding:14px;color:${O};background:linear-gradient(#e6f3ec 0 46%,#f6e7d3 46%);background-size:100% 100%}`);
rep('min-height:200px;padding:8px;border-bottom:8px solid #8d6b4b;overflow-x:auto}',`min-height:200px;padding:8px;border-bottom:12px solid #e6b98c;box-shadow:0 3px 0 ${O};overflow-x:auto;background:repeating-linear-gradient(90deg,transparent 0 120px,rgba(158,198,232,.25) 120px 124px)}`);
rep('.bubble{background:#fff;color:#222;border-radius:12px;',`.bubble{background:#fff;color:${O};border:2.5px solid ${O};border-radius:14px;font-family:"Do Hyeon";font-size:16px!important;`);
rep('.pat{width:100%;height:6px;background:#111;border-radius:3px;overflow:hidden}',`.pat{width:100%;height:9px;background:#fff;border:2px solid ${O};border-radius:5px;overflow:hidden}`);
rep('.prod{color:#1d1d1d;font-weight:700;padding:10px 4px;min-height:64px;font-size:14px;box-shadow:0 3px 0 rgba(0,0,0,.35)}',`.prod{color:${O};font-family:"Do Hyeon";font-size:18px;padding:10px 4px;min-height:64px;border:2.5px solid ${O}!important;box-shadow:0 3px 0 rgba(74,47,36,.35)}`);
rep('.tray{flex:1 1 260px;min-height:52px;background:#1b1f25;border-radius:10px;',`.tray{flex:1 1 260px;min-height:52px;background:#fffaf2;border:2.5px dashed #c79a72;border-radius:12px;`);
rep('.tray button{min-height:38px;padding:4px 10px;font-size:13px;color:#1d1d1d}',`.tray button{min-height:38px;padding:4px 10px;font-size:13px;color:${O};border:2px solid ${O}!important}`);
rep('.act{background:var(--sig);color:#222;font-family:"Do Hyeon",sans-serif;font-size:20px}.act.alt{background:#4b5563;color:#e9edf2}',
    `.act{background:#ff9f6b;color:#fff;border:2.5px solid ${O}!important;box-shadow:0 3px 0 #b85d31!important;font-family:"Do Hyeon",sans-serif;font-size:20px}.act.alt{background:#fffaf2;color:${O};box-shadow:0 3px 0 #c79a72!important}`);
rep('const PROD = [["kimbap","삼각김밥","#ffffff"],["ramen","컵라면","#ff8a65"],["milk","바나나우유","#ffe066"],["coffee","캔커피","#a1887f"],["snack","과자","#81c784"],["dosirak","도시락","#90caf9"]];',
    'const PROD = [["kimbap","삼각김밥","#fffaf2"],["ramen","컵라면","#ffb38f"],["milk","바나나우유","#ffe9a0"],["coffee","캔커피","#d9b79c"],["snack","과자","#b5e3b8"],["dosirak","도시락","#b9dcf7"]];');
rep('$("#msg").style.color = bad ? "#ff9b9b" : "#b7f5c9"; };','$("#msg").style.color = bad ? "#d64545" : "#2f9e5b"; };');
rep('face: api.pick(FACES), shirt: api.pick(SHIRTS),',
    'look: (() => { const sx = api.pick(["f","m"]); return {sex: sx, hair: api.pick(LOOK_OPT.hair[sx])[0], hc: api.rnd(0, 4), outfit: api.rnd(0, 4), skin: api.rnd(0, 2), acc: api.pick(["none","none","phones","cross","beanie"])}; })(),');
cut('<svg viewBox="0 0 60 72" width="${f ? 74 : 52}">','<div class="pat">',
    '<div style="position:relative"><svg viewBox="-60 -166 120 172" width="${f ? 96 : 64}">${pcSVG("front", 1, "stand", k.look)}</svg>${r < .3 ? `<span style="position:absolute;right:-4px;top:4px;font-size:${f ? 26 : 18}px">💢</span>` : r < .55 ? `<span style="position:absolute;right:0;top:8px;font-size:${f ? 20 : 14}px">💧</span>` : ""}</div>\n          ');

/* ---------- 택배 ---------- */
rep('.pc{background:#3a3f45;border-radius:18px;padding:14px;',`.pc{background:#f3e6d6;${BOX};padding:14px;`);
rep('.belt{position:relative;height:150px;border-radius:12px;background:#22262b;overflow:hidden;box-shadow:inset 0 -10px 0 #15181c}',`.belt{position:relative;height:150px;border-radius:16px;background:#bdb5cf;border:3px solid ${O};overflow:hidden;box-shadow:inset 0 -10px 0 #a69dbd}`);
rep('background:repeating-linear-gradient(90deg,#2f343a 0 26px,#272b30 26px 52px);','background:repeating-linear-gradient(90deg,#d2cbe2 0 26px,#c6bed9 26px 52px);');
rep('background:repeating-linear-gradient(45deg,#ffd23f 0 10px,#222 10px 20px);opacity:.8}',`background:repeating-linear-gradient(45deg,#ffd36b 0 10px,${O} 10px 20px);opacity:.85}`);
rep('border-radius:6px;background:linear-gradient(#c99a62,#b1814a);box-shadow:0 4px 0 #7d5a33;',`border-radius:10px;background:linear-gradient(#f1c99c,#e2b07e);border:2.5px solid ${O};box-shadow:0 4px 0 #b8875a;`);
rep('.box::before{content:"";position:absolute;left:46%;width:8%;top:0;bottom:0;background:#d9b98a}','.box::before{content:"";position:absolute;left:46%;width:8%;top:0;bottom:0;background:#f7dcb8}');
rep('.box .lb{position:absolute;left:8px;right:8px;bottom:8px;background:#fff;border-radius:3px;',`.box .lb{position:absolute;left:8px;right:8px;bottom:8px;background:#fff;border:1.8px solid ${O};border-radius:6px;`);
rep('.box .tag{position:absolute;left:0;right:0;top:0;height:10px;border-radius:6px 6px 0 0}','.box .tag{position:absolute;left:0;right:0;top:0;height:11px;border-radius:7px 7px 0 0}');
rep('.lane{height:150px;border-radius:12px;background:#2b2f35;',`.lane{height:150px;border-radius:16px;background:#fffaf2;box-shadow:0 4px 0 #c79a72;`);
rep('border:3px dashed transparent;transition:border-color .15s,transform .15s}',`border:3px solid ${O};transition:border-color .15s,transform .15s}`);
rep('.lane.hov{border-color:#ffd23f;transform:scale(1.03)}','.lane.hov{border-color:#ff9f6b;border-style:dashed;transform:scale(1.03)}');
rep('font-size:24px;color:#fff;padding:2px 12px;border-radius:8px}',`font-size:24px;color:#fff;padding:2px 12px;border-radius:10px;border:2.5px solid ${O};text-shadow:0 1px 0 rgba(0,0,0,.2)}`);
rep('.lane .cnt{font-size:13px;color:#cfd6df}.lane .hole{width:80%;height:40px;border-radius:8px;background:#121417;box-shadow:inset 0 6px 8px #000}',
    `.lane .cnt{font-size:14px;color:${O};font-family:"Do Hyeon"}.lane .hole{width:80%;height:40px;border-radius:12px;background:#8d6b4b;border:2.5px solid ${O};box-shadow:inset 0 6px 8px rgba(0,0,0,.35)}`);
rep('@keyframes okf{50%{background:#2f9e5b}}','@keyframes okf{50%{background:#c8eed6}}');
rep('color:#ffd23f;text-shadow:0 3px 0 #000;z-index:30;',`color:#ff9f6b;-webkit-text-stroke:2.5px ${O};text-shadow:0 3px 0 #fff;z-index:30;`);
rep('{k:"seoul", n:"서울", c:"#e5484d",','{k:"seoul", n:"서울", c:"#f27a7f",');
rep('{k:"gg",    n:"경기", c:"#3e8ed0",','{k:"gg",    n:"경기", c:"#6aa8e0",');
rep('{k:"busan", n:"부산", c:"#f0a020",','{k:"busan", n:"부산", c:"#f5b347",');
rep('{k:"jeju",  n:"제주", c:"#2fa36b",','{k:"jeju",  n:"제주", c:"#5cbf8c",');
rep('const RET = {k:"ret", n:"반송함", c:"#7a2e2e"};','const RET = {k:"ret", n:"반송함", c:"#a86a6a"};');

/* ---------- 배달 ---------- */
rep('<div style="background:#1d2a1f;border-radius:18px;padding:10px"><canvas class="gc" width="${W}" height="${H}"></canvas>',`<div style="background:#d9efd6;${BOX};padding:10px"><canvas class="gc" width="\${W}" height="\${H}"></canvas>`);
rep('const BCOL = ["#d98c5f","#c9b27c","#8fa6b8","#b88fb0","#9fb88f","#e0b26a","#a59a8f"];','const BCOL = ["#ffc8a8","#f6e0a0","#b8d4ec","#e7c4e0","#c8e6bc","#ffd9a0","#e9ddd0"];');
rep('col: ["#ff6b4a","#3aa0ff","#2fb36b","#c86bff"][i]','col: ["#ff8a7a","#6aa8e0","#5cbf8c","#b58be0"][i]');
rep('c: api.pick(["#e04848","#3b6fd8","#f2f2f2","#222831","#f0b429"])','c: api.pick(["#ff9a9a","#9ec6e8","#fffaf2","#b6a6e0","#ffd36b"])');
cut('      cx.fillStyle = "#6f9d5c"; cx.fillRect(0, 0, W, H);','      if (T.rain)',
`      cx.fillStyle = "#c6e6b8"; cx.fillRect(0, 0, W, H);
      for (let i = 0; i < 60; i++) { cx.fillStyle = "rgba(255,255,255,.5)"; cx.beginPath(); cx.arc((i * 131) % W, (i * 77) % H, 2.5, 0, 7); cx.fill(); }
      for (let y = 0; y < Rr; y++) for (let x = 0; x < C; x++) if (road(x, y)) {
        cx.fillStyle = "#e3ddec"; cx.fillRect(x*TS, y*TS, TS, TS);
        cx.fillStyle = "#fffaf2"; if (y % 3 === 0 && x % 3 !== 1) cx.fillRect(x*TS + 10, y*TS + TS/2 - 2, TS - 20, 4); if (x % 3 === 1 && y % 3 !== 0) cx.fillRect(x*TS + TS/2 - 2, y*TS + 10, 4, TS - 20);
      }
      const tgt = new Set(); G.orders.forEach(o => { const b = o.picked ? o.home : o.shop; tgt.add(b.x + "," + b.y); });
      cx.lineJoin = "round";
      bld.forEach(b => {
        const s = shops.find(q => q.x === b.x && q.y === b.y), px = b.x*TS, py = b.y*TS, lift = b.h*.3;
        cx.fillStyle = "rgba(74,47,36,.16)"; cx.beginPath(); cx.roundRect(px + 6, py + 8, TS - 8, TS - 8, 8); cx.fill();
        cx.strokeStyle = "${O}"; cx.lineWidth = 2.5;
        cx.fillStyle = s ? "#fffaf2" : b.c; cx.beginPath(); cx.roundRect(px + 3, py + 4 - lift, TS - 8, TS - 8, 8); cx.fill(); cx.stroke();
        if (s) { cx.fillStyle = s.col; cx.beginPath(); cx.roundRect(px + 3, py + 4 - lift, TS - 8, 15, [8, 8, 3, 3]); cx.fill(); cx.stroke();
          for (let k = 0; k < 4; k++) { cx.fillStyle = "rgba(255,255,255,.55)"; cx.fillRect(px + 7 + k*10, py + 6 - lift, 4, 11); }
          cx.font = "15px 'Do Hyeon'"; cx.textAlign = "center"; cx.lineWidth = 3; cx.strokeText(s.name, px + TS/2 - 1, py + 34 - lift); cx.fillStyle = "#fff"; cx.fillText(s.name, px + TS/2 - 1, py + 34 - lift); }
        else { cx.fillStyle = api.shade(b.c, -.18); cx.beginPath(); cx.roundRect(px + 3, py + 4 - lift, TS - 8, 9, [8, 8, 2, 2]); cx.fill(); cx.stroke();
          cx.fillStyle = "#fffaf2"; cx.lineWidth = 1.8; [[10, 17], [25, 17]].forEach(([wx, wy]) => { cx.beginPath(); cx.roundRect(px + wx, py + wy - lift, 9, 9, 2); cx.fill(); cx.stroke(); });
          cx.fillStyle = api.shade(b.c, -.25); cx.beginPath(); cx.roundRect(px + 17, py + 30 - lift, 9, 10, [4, 4, 0, 0]); cx.fill(); cx.stroke(); }
        if (tgt.has(b.x + "," + b.y)) { const pul = 4 + Math.sin(performance.now()/180) * 3; cx.strokeStyle = s ? s.col : "#ff9f6b"; cx.lineWidth = 4; cx.setLineDash([8, 5]); cx.beginPath(); cx.roundRect(px - pul + 2, py - pul + 2 - lift, TS - 4 + 2*pul, TS - 4 + 2*pul, 12); cx.stroke(); cx.setLineDash([]); }
      });
      cones.forEach(c => { const px = c.x*TS + TS/2, py = c.y*TS + TS/2; cx.fillStyle = "#ffb38f"; cx.strokeStyle = "${O}"; cx.lineWidth = 2.2; cx.beginPath(); cx.moveTo(px, py - 14); cx.lineTo(px + 11, py + 12); cx.lineTo(px - 11, py + 12); cx.closePath(); cx.fill(); cx.stroke(); cx.fillStyle = "#fff"; cx.fillRect(px - 6, py, 12, 4); });
      cars.forEach(c => { const x = (c.horiz ? c.p : c.line) * TS, y = (c.horiz ? c.line : c.p) * TS; cx.fillStyle = "rgba(74,47,36,.2)"; cx.beginPath(); cx.roundRect(x + 8, y + 10, TS - 12, TS - 12, 10); cx.fill();
        cx.fillStyle = c.c; cx.strokeStyle = "${O}"; cx.lineWidth = 2.5; cx.beginPath(); cx.roundRect(x + 5, y + 6, TS - 12, TS - 12, 10); cx.fill(); cx.stroke();
        cx.fillStyle = "#cfe6f7"; cx.lineWidth = 1.8; cx.beginPath(); cx.roundRect(x + 11, y + 11, TS - 24, 9, 3); cx.fill(); cx.stroke();
        cx.fillStyle = "${O}"; cx.beginPath(); cx.arc(x + 15, y + 30, 2, 0, 7); cx.arc(x + TS - 17, y + 30, 2, 0, 7); cx.fill(); });
      const LK = typeof curLook === "function" ? curLook() : null, hcol = LK ? LOOK_OPT.hc[LK.hc][0] : "#4a3127", skc = LK ? LOOK_OPT.skin[LK.skin][0] : "#fbe4d6";
      const px = me.fx*TS + TS/2, py = me.fy*TS + TS/2, bl = me.stun > 0 && Math.floor(performance.now()/100) % 2, fx = me.dir === "l" ? -1 : 1;
      if (!bl) { cx.fillStyle = "rgba(74,47,36,.25)"; cx.beginPath(); cx.ellipse(px + 3, py + 14, 15, 5, 0, 0, 7); cx.fill();
        cx.strokeStyle = "${O}"; cx.lineWidth = 2.4;
        cx.fillStyle = "#8fd3b4"; cx.beginPath(); cx.roundRect(px - 14, py - 2, 28, 13, 7); cx.fill(); cx.stroke();
        cx.fillStyle = "${O}"; cx.beginPath(); cx.arc(px - 9, py + 12, 4, 0, 7); cx.arc(px + 9, py + 12, 4, 0, 7); cx.fill();
        cx.fillStyle = G.orders.some(o => o.picked) ? "#ffd36b" : "#fffaf2"; cx.beginPath(); cx.roundRect(px - fx*14 - 8, py - 16, 16, 14, 3); cx.fill(); cx.stroke();
        cx.fillStyle = skc; cx.beginPath(); cx.arc(px + fx*5, py - 10, 8, 0, 7); cx.fill(); cx.stroke();
        cx.fillStyle = "#ff9f6b"; cx.beginPath(); cx.arc(px + fx*5, py - 11, 8.6, Math.PI, 0); cx.closePath(); cx.fill(); cx.stroke();
        cx.fillStyle = hcol; cx.fillRect(px + fx*5 - 7, py - 11, 14, 3);
        cx.fillStyle = "${O}"; cx.beginPath(); cx.arc(px + fx*8, py - 7, 1.5, 0, 7); cx.fill(); }
`);
rep('background:#2c3a2e;color:#e9f0e9;border-radius:10px;padding:6px 10px;font-size:14px">',`background:#fffaf2;color:${O};border:2.5px solid ${O};border-radius:12px;padding:5px 10px;font-size:14px;font-family:'Do Hyeon'">`);
rep('<b style="background:${o.shop.col};color:#fff;border-radius:6px;padding:0 7px">',`<b style="background:\${o.shop.col};color:#fff;border-radius:8px;padding:0 7px;border:2px solid ${O}">`);
rep('<i style="display:block;width:70px;height:8px;border-radius:4px;background:#111;overflow:hidden">',`<i style="display:block;width:70px;height:10px;border-radius:5px;background:#f1e4d3;border:1.8px solid ${O};overflow:hidden">`);
rep('width:${o.t/o.max*100}%;background:${o.t/o.max > .4 ? "#2f9e5b" : "#d64545"}','width:${o.t/o.max*100}%;background:${o.t/o.max > .4 ? "#8fd3b4" : "#ff8a80"}');

fs.writeFileSync(F,s);console.log('skin ok',s.length);
