// Sirve una carpeta como Cloudflare Pages: _headers y 404.html. Uso: node sirve.mjs carpeta puerto
import http from 'node:http';import fs from 'node:fs';import path from 'node:path';
const [dir,puerto]=[process.argv[2],+process.argv[3]];
const T={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.svg':'image/svg+xml','.png':'image/png','.ico':'image/x-icon','.webp':'image/webp','.woff2':'font/woff2','.txt':'text/plain; charset=utf-8'};
function reglas(){const f=path.join(dir,'_headers');if(!fs.existsSync(f))return[];const r=[];for(const l of fs.readFileSync(f,'utf8').split('\n')){if(!l.trim()||l.trim()[0]==='#')continue;if(!/^\s/.test(l))r.push([l.trim(),[]]);else{const i=l.indexOf(':');r.at(-1)[1].push([l.slice(0,i).trim(),l.slice(i+1).trim()])}}return r}
http.createServer((q,s)=>{let u=decodeURIComponent(new URL(q.url,'http://x').pathname);let f=path.join(dir,u.endsWith('/')?u+'index.html':u);let code=200;
if(!fs.existsSync(f)&&fs.existsSync(f+'.html'))f+='.html';
if(!f.startsWith(path.normalize(dir))||!fs.existsSync(f)||path.basename(f)==='_headers'){f=path.join(dir,'404.html');code=404;if(!fs.existsSync(f)){s.writeHead(404);return s.end('404')}}
for(const[p,hs]of reglas())if(new RegExp('^'+p.replace(/[.+?^${}()|[\]\\]/g,'\\$&').replace(/\*/g,'.*')+'$').test(u))for(const[k,v]of hs)s.setHeader(k,v);
s.setHeader('content-type',T[path.extname(f)]||'application/octet-stream');s.writeHead(code);s.end(fs.readFileSync(f))}).listen(puerto,'127.0.0.1');
