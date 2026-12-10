const fs=require('fs');let s=fs.readFileSync(__dirname+'/minigames.js','utf8');
const rep=(a,b,all)=>{const n=s.split(a).length-1;if(!n)throw new Error('missing: '+a);if(n>1&&!all)throw new Error('dup: '+a);s=s.split(a).join(b);};
// 시간 배율 (시연 모드 · 지침 상태)
rep('SEC: 30,','SEC: api.sec(30),');rep('SEC: 35,','SEC: api.sec(35),');rep('SEC: 40,','SEC: api.sec(40),');rep('SEC: 45,','SEC: api.sec(45),');
rep('const SEC = 60, MEMO = 3;','const SEC = api.sec(60), MEMO = 3;');rep('const SEC = 60;','const SEC = api.sec(60);');
rep('const SEC = 75, C = 15','const SEC = api.sec(75), C = 15');
// 택배: 확대·축소된 화면에서도 끌기가 맞도록 position:fixed 대신 무대 기준 좌표
rep('box-shadow:0 14px 20px rgba(0,0,0,.35);position:fixed}','box-shadow:0 14px 20px rgba(0,0,0,.35);position:absolute}');
rep('const r = b.el.getBoundingClientRect(); b.ox = e.clientX - r.left; b.oy = e.clientY - r.top;',
    'const r = b.el.getBoundingClientRect(), k = pcK(); b.ox = (e.clientX - r.left) / k; b.oy = (e.clientY - r.top) / k; pc.appendChild(b.el);');
rep('b.el.style.left = (e.clientX - b.ox) + "px"; b.el.style.top = (e.clientY - b.oy) + "px";',
    'const pr = pc.getBoundingClientRect(), k = pcK(); b.el.style.left = ((e.clientX - pr.left) / k - b.ox) + "px"; b.el.style.top = ((e.clientY - pr.top) / k - b.oy) + "px";');
rep('if (!lane) { b.el.style.left = b.x + "px"; return; }','if (!lane) { belt.appendChild(b.el); b.el.style.left = b.x + "px"; return; }');
rep('const pr = pc.getBoundingClientRect(), lr = lane.getBoundingClientRect();','const k = pcK(), pr = pc.getBoundingClientRect(), lr0 = lane.getBoundingClientRect(), lr = {left: pr.left + (lr0.left - pr.left) / k, top: pr.top + (lr0.top - pr.top) / k, width: lr0.width / k};');
rep('const $ = s => root.querySelector(s), belt = $("#belt"), pc = $("#pc");','const $ = s => root.querySelector(s), belt = $("#belt"), pc = $("#pc"), pcK = () => pc.getBoundingClientRect().width / pc.offsetWidth || 1;');
// 16:9 고정 무대에서는 휴대폰 폭 미디어쿼리가 오히려 레이아웃을 깨뜨리므로 끈다
s=s.replace(/@media\(max-width:\d+px\)/g,'@media(max-width:0px)');
fs.writeFileSync(__dirname+'/minigames_p.js',s);console.log('ok',s.length);
