// blocky game-style avatar with bending elbows and finger shapes; move.js animates it
import {THREE,V,cl,sp,ez,lerp,seed,R,M,glow,mk,grp,box,cyl,sph,tor,rope,tex,floor,wall,sign,light as _light,pt} from './kit.js';
import {xface} from './move.js';
import {mat,sky,grass,leaves} from './real.js';
const HP=Math.PI/2,pl=c=>mat(c);
export const gold=()=>M('#ffc62e',{metalness:.5,roughness:.3});
export const light=(s,o)=>{const d=_light(s,{...o,hi:o.hi*.35,i:o.i*1.25});sky(s,o);return d};
export const DAY={sky:['#2c6fc4','#7fb4e6','#dbeaf5'],fog:['#cfe0ee',30,95],h1:'#dff0ff',h2:'#9fc48a',hi:1.7,c:'#fff3d6',i:2.8,p:[7,14,10],r:14};
export function avatar(p,o={}){o={skin:'#ffc98f',shirt:'#8b9099',pants:'#3f4658',hair:'#6b3d22',face:'smile',s:1,ry:0,...o};
 const r=grp(p,o.x||0,o.y||0,o.z||0);r.rotation.y=o.ry;r.scale.setScalar(o.s);const q=grp(r);r.q=q;r.tor=grp(q,0,.92,0);const tb=grp(r.tor,0,-.92,0);r.f=o.face;const P=mat(o.pants,'denim',1.5),S=mat(o.shirt,'knit',1.6),K=mat(o.skin,'skin'),RB2=mat('#'+new THREE.Color(o.shirt).multiplyScalar(.6).getHexString(),'knit',3,.5),SO=mat('#e9e6df');
 r.legs=[-1,1].map(s=>{const g=grp(q,s*.25,.85,0);box(g,.46,.66,.48,P,0,-.33,0,.04);box(g,.48,.16,.56,mat('#2a2c34','knit',2),0,-.72,.03,.05);box(g,.5,.07,.6,SO,0,-.815,.035,.025);box(g,.48,.09,.5,P,0,-.6,0,.03);return g});
 r.body=box(tb,.98,.92,.5,S,0,1.31,0,.05);box(tb,1,.12,.53,RB2,0,.9,0,.03);box(tb,.52,.09,.47,RB2,0,1.76,.03,.03);box(tb,.5,.27,.05,S,0,1.08,.255,.03);for(const e of[-.07,.07])box(tb,.022,.24,.02,SO,e,1.6,.262,.008);if(o.logo)sign(tb,o.logo,.6,.5,0,'#fff',0,1.35,.262,.9);
 r.arms=[-1,1].map(s=>{const g=grp(tb,s*.72,1.68,0);box(g,.42,.56,.46,S,0,-.17,0,.09);const f=g.el=grp(g,0,-.42,0);box(f,.4,.34,.44,S,0,-.07,0,.09);box(f,.43,.1,.47,RB2,0,-.23,0,.03);const h=g.hd=grp(f,0,-.4,0);box(h,.36,.32,.4,K,0,0,0,.09);
  const F=(p,w,l,x,z,ro)=>{const b=box(p,w,l,w,K,x,-.16-l/2+.03,z,w*.45);b.rotation.z=ro||0;return b};g.pt=grp(h);F(g.pt,.13,.34,0,.06);g.op=grp(h);for(let i=0;i<4;i++)F(g.op,.095,.26,-.15+i*.1,0,(i-1.5)*.13);{const b=box(g.op,.1,.24,.1,K,-s*.24,-.02,.02,.045);b.rotation.z=-s*.9}g.pt.visible=g.op.visible=false;return g});
 const h=grp(tb,0,1.78,0);r.head=h;box(h,.86,.8,.8,K,0,.42,0,.14);
 const f=mk(new THREE.PlaneGeometry(.78,.78),r.fm=new THREE.MeshStandardMaterial({map:xface('smile'),transparent:true,polygonOffset:true,polygonOffsetFactor:-2}),0,.41,.405,h);f.castShadow=false;r.setFace=e=>{f.material.map=face(e)};
 const H=mat(o.hair,'hair',1.4,1);if(o.style=='long'){box(h,.96,.26,.92,H,0,.8,-.02,.06);box(h,.96,1.15,.24,H,0,.3,-.4,.06);for(const s of[-1,1])box(h,.16,1,.5,H,s*.46,.36,-.12,.05)}
 else if(o.style=='tails'){box(h,.94,.26,.9,H,0,.8,-.02,.06);box(h,.94,.6,.2,H,0,.5,-.36,.05);box(h,.9,.16,.14,H,0,.72,.4,.03);for(const s of[-1,1]){box(h,.14,.14,.14,'#ff5a7a',s*.52,.62,-.1,.04);box(h,.26,.5,.28,H,s*.66,.4,-.1,.08).rotation.z=s*.25}}
 else if(o.style=='spike'){box(h,.92,.2,.86,H,0,.8,-.02,.05);for(let i=0;i<9;i++)box(h,.26,.34,.26,H,(i%3-1)*.3,.95+(i%2)*.08,((i/3|0)-1)*.28,.03).rotation.z=(i%3-1)*-.35}
 else if(o.style=='cap'){box(h,.94,.34,.9,mat(o.cap||'#e0493e','denim',2),0,.78,0,.08);box(h,.8,.08,.42,mat(o.cap||'#e0493e','denim',2),0,.66,.56,.03)}
 else if(o.style!='bald'){box(h,.94,.26,.9,H,0,.8,-.02,.06);box(h,.94,.6,.2,H,0,.5,-.36,.05);for(const[x,w,d]of[[-.28,.34,.2],[.08,.32,.28],[.34,.24,.16]])box(h,w,d,.14,H,x,.74,.4,.03)}
 if(o.crown){const c=r.crown=grp(h,0,.98,0);cyl(c,.42,.4,.2,gold(),0,0,0,8);for(let i=0;i<8;i++){const a=i*.785;box(c,.13,.28,.1,gold(),Math.cos(a)*.38,.2,Math.sin(a)*.38,.02);sph(c,.05,glow('#ff4a6a',2),Math.cos(a)*.38,.36,Math.sin(a)*.38)}}
 if(o.wings){r.wings=[-1,1].map(s=>{const g=grp(tb,s*.2,1.55,-.32);for(let i=0;i<4;i++){const b=box(g,1.35-i*.22,.26,.1,pl(o.wings),s*(.72-i*.1),.42-i*.27,0,.05);b.rotation.z=s*(.42-i*.12)}g.s=s;return g})}
 if(o.cape)box(tb,1.05,1.6,.08,mat(o.cape,'knit',2,3),0,.98,-.32,.03).rotation.x=.08;
 if(o.sword){const g=grp(r.arms[1].hd,0,0,.2);sword(g)}
 if(o.bucket){r.bucket=grp(tb,0,0,0);pail(r.bucket)}
 if(o.name){const t=grp(r,0,3.34+(o.crown?.5:o.style=='spike'?.28:0),0);t.rotation.y=-o.ry;const T=(x,w,h,bg,fg,y)=>{const m=sign(t,x,w,h,bg,fg,0,y,0,.66);m.material=new THREE.MeshBasicMaterial({map:m.material.map,transparent:true,toneMapped:false,fog:false});return m};T(o.name,1.7,.36,'#1c2030','#ffffff',.31);T('LEVEL '+o.lv,1.05,.3,o.lv<10?'#e5484d':'#1fa35c','#ffffff',-.02);r.tag=t}
 r.pose=(L,Rr)=>{r.arms[0].rotation.set(L[0],0,-(L[1]??.05));r.arms[1].rotation.set(Rr[0],0,Rr[1]??.05);return r};
 r.walk=(t,k=1)=>{const a=Math.sin(t*10)*.8*k;r.legs[0].rotation.x=a;r.legs[1].rotation.x=-a;r.arms[0].rotation.x=-a;r.arms[1].rotation.x=a;q.position.y=Math.abs(Math.sin(t*10))*.06};
 r.idle=(t,i=0)=>{q.position.y=Math.sin(t*2.6+i)*.015;h.rotation.z=Math.sin(t*1.3+i*2)*.04;h.rotation.y=(r.hy||0)+Math.sin(t*.9+i)*.08;r.setFace((t+i*.7)%2.7<.1&&!['happy','evil'].includes(r.f)?'shut':r.f);r.wings?.forEach(g=>g.rotation.y=g.s*(.25+Math.sin(t*3)*.25))};
 r.talk=t=>r.setFace(Math.sin(t*22)+Math.sin(t*13)>0?'talk':r.f);return r}
export const pail=p=>{const g=grp(p);cyl(g,.3,.22,.42,M('#b9c3d0',{metalness:.55,roughness:.35}),0,-.2,0);cyl(g,.27,.27,.03,'#4a515e',0,.01,0);tor(g,.29,.025,'#7d8796',0,.02,0).rotation.y=HP;return g};
export const sword=p=>{const g=grp(p);g.rotation.x=HP*.75;box(g,.14,1.15,.06,M('#dff3ff',{metalness:.4,roughness:.2,emissive:'#5fb8ff',emissiveIntensity:.35}),0,.8,0,.02);box(g,.46,.1,.12,gold(),0,.2,0,.02);box(g,.1,.32,.1,'#6b3d22',0,0,0,.02);return g};
export const coin=(p,x,y,z,r=.2)=>{const g=grp(p,x,y,z);cyl(g,r,r,.07,gold(),0,0,0).rotation.x=HP;cyl(g,r*.68,r*.68,.09,M('#ffdf70',{metalness:.4,roughness:.3}),0,0,0).rotation.x=HP;return g};
export const btree=(p,x,z,k=1,c='#3d7a2a')=>{const g=grp(p,x,0,z);g.scale.setScalar(k);box(g,.5,1.8,.5,mat('#6b4a30','hair',1,1),0,.8,0,.05);box(g,1.8,1,1.8,mat('#24491a','ground'),0,2.1,0,.1);leaves(g,0,2.1,0,2.05,1.2,1500,c);box(g,1.1,.7,1.1,mat('#24491a','ground'),0,3,0,.1);leaves(g,0,3,0,1.35,.9,800,c)};
export const lit=m=>{m.material=new THREE.MeshBasicMaterial({map:m.material.map,transparent:true,toneMapped:false,fog:false});return m};
const v0=new THREE.Vector3();export const hang=(b,r,s,t,k=0)=>{r.updateWorldMatrix(true,true);r.arms[1].hd.getWorldPosition(v0);s.worldToLocal(v0);b.position.set(v0.x,v0.y-.27*(b.k||1),v0.z+.04);b.rotation.set(0,0,Math.sin(t*3.2)*.1+k)};
export const land=(s,c)=>c?floor(s,mat(c,'stone',26,26),90,90):(grass(s),floor(s,mat('#4a5a26','ground',40,40),90,90));
// lip sync and word timing from data.json {tl:[[start,end]], caps:[[time,word]], env:[loudness at 30 fps]}
export const sync=D=>({env:i=>t=>cl(((D.env[Math.round((t+(i?D.tl[i][0]-.08:0))*30)]||0)-.02)/.17),
 word:(i,w,n=0)=>{const s=D.tl[i][0],e=D.tl[i+1]?.[0]??1e9,c=D.caps.filter(c=>c[0]>=s-.01&&c[0]<e-.01&&c[1].toLowerCase().startsWith(w));if(!c[n])throw Error(`no word "${w}" in line ${i}`);return c[n][0]-s+(i?.08:0)}});
