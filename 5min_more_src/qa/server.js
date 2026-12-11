const http=require('http'),fs=require('fs'),path=require('path');
const GAME=path.join(__dirname,"../../5min_more.html"), D=__dirname;
const HOOK=`<script>window.__errs=[];window.__imgErr=[];
addEventListener('error',e=>{ if(e.message) __errs.push('ERR '+e.message+' @'+(e.lineno||'')+':'+(e.colno||'')); },true);
addEventListener('unhandledrejection',e=>__errs.push('REJ '+(e.reason&&(e.reason.stack||e.reason.message)||e.reason)));
(function(){const ce=console.error;console.error=function(){__errs.push('CE '+[].map.call(arguments,String).join(' ').slice(0,200));return ce.apply(console,arguments)};
const d=Object.getOwnPropertyDescriptor(HTMLImageElement.prototype,'src');Object.defineProperty(HTMLImageElement.prototype,'src',{set(v){ if(!this.__h){this.__h=1;this.addEventListener('error',()=>{const s=String(this.getAttribute('src')||'');if(!/gif;base64,R0lGOD/.test(s))__imgErr.push(s.slice(0,40)+'… len '+s.length+' | '+decodeURIComponent(s.slice(s.indexOf(',')+1,s.indexOf(',')+260)));});} d.set.call(this,v)},get(){return d.get.call(this)}});})();
</script>`;
http.createServer((q,r)=>{
  if(q.method==='POST'){ let b='';q.on('data',c=>b+=c);q.on('end',()=>{fs.appendFileSync(D+'/results.log',new Date().toISOString()+' '+b+'\n');r.writeHead(200,{'Access-Control-Allow-Origin':'*'});r.end('ok')});return; }
  const u=q.url.split('?')[0];
  if(u==='/game.html'){ let h=fs.readFileSync(GAME,'utf8').replace('<head>','<head>'+HOOK); r.writeHead(200,{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'}); return r.end(h); }
  const f=path.join(D,u==='/'?'test.html':u); if(fs.existsSync(f)&&fs.statSync(f).isFile()){ r.writeHead(200,{'Content-Type':f.endsWith('.html')?'text/html; charset=utf-8':'text/javascript','Cache-Control':'no-store'}); return r.end(fs.readFileSync(f)); }
  r.writeHead(404);r.end();
}).listen(8766,'0.0.0.0',()=>console.log('qa on 8766'));
