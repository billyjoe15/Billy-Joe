// node render.mjs <outdir> all | t1,t2,...
import {createRequire} from 'module'; import http from 'http'; import fs from 'fs'; import path from 'path';
const require=createRequire(import.meta.url); let pw; try{pw=require('playwright')}catch{pw=createRequire('/opt/node22/lib/node_modules/')('playwright')}
const dir=path.dirname(new URL(import.meta.url).pathname),[out,what]=process.argv.slice(2),FPS=30,N=Math.round(JSON.parse(fs.readFileSync(path.join(path.dirname(new URL(import.meta.url).pathname),'data.json'))).dur*FPS);
fs.mkdirSync(out,{recursive:true});
const srv=http.createServer((q,r)=>{const f=path.join(dir,path.basename(q.url)||'index.html');fs.existsSync(f)&&fs.statSync(f).isFile()?r.end(fs.readFileSync(f)):(r.statusCode=404,r.end())}).listen(0);
await new Promise(r=>srv.on('listening',r)); const url=`http://127.0.0.1:${srv.address().port}/index.html`;
const all=what=='all'; const jobs=all?[...Array(N).keys()].map(i=>[i/FPS,`f${String(i).padStart(4,'0')}.jpg`]):what.split(',').map((t,i)=>[+t,`s${String(i).padStart(2,'0')}.jpg`]);
const W=4,b=await pw.chromium.launch(); let n=0; const t0=Date.now();
await Promise.all([...Array(W).keys()].map(async w=>{const p=await b.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>{console.log('ERR',e.message);process.exitCode=1});
 await p.goto(url); const S=await p.evaluate(()=>window.ready); if(!w)fs.writeFileSync(path.join(dir,'shots.json'),JSON.stringify(S.shots));
 for(let j;(j=jobs.shift());){const d=await p.evaluate(t=>window.frame(t),j[0]);fs.writeFileSync(path.join(out,j[1]),Buffer.from(d.slice(23),'base64'));if(++n%200==0)console.log(n,((Date.now()-t0)/1000|0)+'s')}}));
console.log('done',n,((Date.now()-t0)/1000).toFixed(1)+'s'); await b.close(); srv.close();
