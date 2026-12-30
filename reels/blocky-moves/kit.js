import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
export {THREE};
export const V=(x,y,z)=>new THREE.Vector3(x,y,z), cl=x=>Math.max(0,Math.min(1,x)), ez=x=>{x=cl(x);return x*x*(3-2*x)}, sp=(a,b,x)=>ez((x-a)/(b-a)), lerp=(a,b,x)=>a+(b-a)*x;
let sd=7; export const seed=s=>sd=s, R=(a=1,b)=>{sd=(sd*16807)%2147483647;const r=sd/2147483647;return b===undefined?r*a:a+r*(b-a)};
const mc={}; export const M=(c,o={})=>{const k=c+JSON.stringify(o);return mc[k]??=new THREE.MeshStandardMaterial({color:c,roughness:.75,...o})};
export const glow=(c,i=1.5)=>M('#1a1410',{emissive:c,emissiveIntensity:.55+i*.22});
export const mk=(g,m,x=0,y=0,z=0,p)=>{const o=new THREE.Mesh(g,typeof m=='object'?m:M(m));o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;p?.add(o);return o};
export const grp=(p,x=0,y=0,z=0)=>{const g=new THREE.Group();g.position.set(x,y,z);p?.add(g);return g};
const gc={},G=(k,f)=>gc[k]??=f();
export const box=(p,w,h,d,m,x,y,z,r=.05)=>mk(G(`b${w},${h},${d},${r}`,()=>r?new RoundedBoxGeometry(w,h,d,3,Math.min(r,w/2.01,h/2.01,d/2.01)):new THREE.BoxGeometry(w,h,d)),m,x,y,z,p);
export const cyl=(p,a,b,h,m,x,y,z,n=24)=>mk(G(`c${a},${b},${h},${n}`,()=>new THREE.CylinderGeometry(a,b,h,n)),m,x,y,z,p);
export const sph=(p,r,m,x,y,z)=>mk(G('s'+r,()=>new THREE.SphereGeometry(r,24,18)),m,x,y,z,p);
export const tor=(p,r,t,m,x,y,z)=>mk(G(`t${r},${t}`,()=>new THREE.TorusGeometry(r,t,12,36)),m,x,y,z,p);
export const rope=(p,pts,r,m)=>mk(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),40,r,8),m,0,0,0,p);
// painted textures
export function cv(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t}
const sh=(c,k)=>'#'+new THREE.Color(c).multiplyScalar(k).getHexString();
export function tex(kind,c,rx=1,ry=1){const t=cv(512,512,(x,W)=>{seed(11);x.fillStyle=sh(c,kind=='grass'||kind=='plaster'?1:.55);x.fillRect(0,0,W,W);
 const cell=(a,b,w,h,r)=>{x.fillStyle=sh(c,R(.82,1.12));x.beginPath();x.roundRect(a+3,b+3,w-6,h-6,r);x.fill()};
 if(kind=='cobble')for(let j=0;j<8;j++)for(let i=-1;i<8;i++)cell(i*64+(j%2)*32,j*64,64,64,20);
 if(kind=='brick')for(let j=0;j<12;j++)for(let i=-1;i<6;i++)cell(i*85.33+(j%2)*42,j*42.67,85.33,42.67,5);
 if(kind=='plank')for(let i=0;i<6;i++){cell(i*85.33,-20,85.33,W+40,3);x.strokeStyle='rgba(0,0,0,.12)';for(let k=0;k<4;k++){const a=i*85.33+R(12,72);x.beginPath();x.moveTo(a,0);x.bezierCurveTo(a+8,170,a-8,340,a,W);x.lineWidth=3;x.stroke()}}
 if(kind=='tile')for(let j=0;j<4;j++)for(let i=0;i<4;i++){x.fillStyle=sh(c,(i+j)%2?1.05:.72);x.fillRect(i*128+2,j*128+2,124,124)}
 if(kind=='grass')for(let i=0;i<2600;i++){x.fillStyle=sh(c,R(.75,1.25));x.fillRect(R(W),R(W),4,R(6,16))}
 if(kind=='plaster')for(let i=0;i<500;i++){x.fillStyle=`rgba(0,0,0,${R(.035)})`;x.beginPath();x.arc(R(W),R(W),R(5,40),0,7);x.fill()}
 });t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx,ry);return new THREE.MeshStandardMaterial({map:t,roughness:.85})}
export const floor=(p,m,w=60,d=60,z=0)=>{const o=mk(new THREE.PlaneGeometry(w,d),m,0,0,z,p);o.rotation.x=-Math.PI/2;return o};
export const wall=(p,m,w,h,x,y,z,ry=0)=>{const o=mk(new THREE.PlaneGeometry(w,h),m,x,y,z,p);o.rotation.y=ry;return o};
export const sign=(p,s,w,h,bg,fg,x,y,z,px=.5)=>{const L=s.split('\n');const o=mk(new THREE.PlaneGeometry(w,h),new THREE.MeshStandardMaterial({transparent:true,map:cv(512,512*h/w|0,(c,W,H)=>{if(bg){c.fillStyle=bg;c.beginPath();c.roundRect(4,4,W-8,H-8,24);c.fill()}c.fillStyle=fg;c.textAlign='center';c.textBaseline='middle';const q=H/L.length;let z=q*px*1.4;c.font=`700 ${z}px Fred`;const m=Math.max(...L.map(l=>c.measureText(l).width));if(m>W*.88)c.font=`700 ${z*W*.88/m}px Fred`;L.forEach((l,i)=>c.fillText(l,W/2,q*(i+.52)))})}),x,y,z,p);o.castShadow=false;return o};
export function light(s,o){s.background=cv(8,512,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);o.sky.forEach((k,i)=>g.addColorStop(i/(o.sky.length-1),k));c.fillStyle=g;c.fillRect(0,0,w,h)});if(o.fog)s.fog=new THREE.Fog(...o.fog);s.add(new THREE.HemisphereLight(o.h1,o.h2,o.hi));const d=new THREE.DirectionalLight(o.c,o.i);d.position.set(...o.p);d.castShadow=true;d.shadow.mapSize.set(2048,2048);const q=o.r||12;Object.assign(d.shadow.camera,{left:-q,right:q,top:q,bottom:-q,near:.5,far:70});d.shadow.bias=-.0004;d.shadow.normalBias=.03;d.shadow.radius=4;d.target.position.set(...(o.t||[0,1,0]));s.add(d,d.target);return d}
export const pt=(s,c,i,d,x,y,z)=>{const l=new THREE.PointLight(c,i,d,1.7);l.position.set(x,y,z);s.add(l);return l};
