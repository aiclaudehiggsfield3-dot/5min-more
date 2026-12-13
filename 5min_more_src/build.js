const fs=require('fs'),D=__dirname;
// 테두리 한 단계 얇게 (2026-12-13 "테두리가 너무 굵어"): 6·5→4, 4→3, 3.5→2.5, 3→2, 2.5→2px. 원본 값은 그대로 두고 빌드 때만 바꾼다.
const THIN={6:4,5:4,4:3,3.5:2.5,3:2,2.5:2};
const thin=t=>t.replace(/(border(?:-left|-right|-top|-bottom)?(?:-width)?\s*:\s*)(\d+(?:\.\d+)?)px/g,(m,a,v)=>a+(THIN[+v]??v)+'px');
const js=thin(['lib_furn.js','g_room.js','g_core.js','g_view.js','g_ui.js','g_intro.js','g_pix.js','minigames_p.js','g_doll.js','g_demo.js'].map(f=>`/* ===== ${f} ===== */\n`+fs.readFileSync(D+'/'+f,'utf8')).join('\n')+'\nboot();\n');
fs.writeFileSync(D+'/all.js',js);
let h=fs.readFileSync(D+'/shell.html','utf8');
h=h.replace('/*__CSS__*/',()=>thin(fs.readFileSync(D+'/style.css','utf8'))).replace('/*__JS__*/',()=>js);
// 글꼴: 다젤DS15를 파일 안에 넣고 모든 글꼴을 이걸로
const FONT=fs.readFileSync(D+'/dazelDS15.woff').toString('base64');
h=h.replace(/<link rel="preconnect" href="https:\/\/fonts.googleapis.com">\s*<link href="https:\/\/fonts.googleapis.com[^>]*>/,'');
h=h.replace('<style>',`<style>@font-face{font-family:"dazelDS15";src:url(data:font/woff;base64,${FONT}) format("woff");font-display:block}\n`);
h=h.replace(/Do Hyeon|Gowun Dodum|Galmuri11/g,'dazelDS15');
fs.writeFileSync(process.argv[2],h);console.log('built',h.length);
