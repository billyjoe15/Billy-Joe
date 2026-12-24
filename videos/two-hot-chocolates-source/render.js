// node render.js still t1,t2..  |  node render.js film
const {chromium}=require('playwright'),fs=require('fs');const [,,mode,ts]=process.argv,D=__dirname;
(async()=>{const b=await chromium.launch(),N=Math.round(25.315*30),dir=D+(mode=='still'?'/stills':'/frames');fs.rmSync(dir,{recursive:true,force:true});fs.mkdirSync(dir);
const jobs=mode=='still'?ts.split(',').map((t,i)=>[+t,i]):Array.from({length:N},(_,i)=>[i/30,i]);
await Promise.all([0,1,2,3].map(async()=>{const p=await b.newPage();p.on('pageerror',e=>{console.error(e);process.exit(1)});await p.goto('file://'+D+'/index.html');await p.evaluate(async u=>{const f=new FontFace('Fredoka',`url(${u})`);document.fonts.add(await f.load())},'data:font/woff2;base64,'+fs.readFileSync(D+'/fredoka.woff2','base64'));
while(jobs.length){const [t,i]=jobs.shift();const d=await p.evaluate(t=>{draw(t);return document.getElementById('c').toDataURL('image/jpeg',.94)},t);fs.writeFileSync(`${dir}/${String(i).padStart(4,'0')}.jpg`,Buffer.from(d.split(',')[1],'base64'))}}));await b.close()})()
