import * as THREE from 'three';
// procedural detail maps (greyscale, tinted by material colour, reused as bump)
let sd=1;const rnd=()=>{sd=(sd*16807)%2147483647;return sd/2147483647};
const N=256,G=(()=>{sd=99;return Float32Array.from({length:N*N},rnd)})();
const vn=(x,y,p)=>{const X=Math.floor(x),Y=Math.floor(y),f=x-X,g=y-Y,u=f*f*(3-2*f),v=g*g*(3-2*g),m=(a,b)=>G[((b%N+N)%N)*N+(((a%p)+p)%p)];return (m(X,Y)*(1-u)+m(X+1,Y)*u)*(1-v)+(m(X,Y+1)*(1-u)+m(X+1,Y+1)*u)*v};
export const fbm=(x,y,p=N,o=5)=>{let s=0,a=.5;for(let i=0;i<o;i++){s+=a*vn(x,y,Math.min(N,p));x*=2;y*=2;p*=2;a*=.5}return s};
const px=(w,h,f,srgb)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d'),d=x.createImageData(w,h);for(let j=0;j<h;j++)for(let i=0;i<w;i++){const v=f(i,j),k=(j*w+i)*4;for(let q=0;q<3;q++)d.data[k+q]=255*(v.length?v[q]:v);d.data[k+3]=255}x.putImageData(d,0,0);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=8;if(srgb)t.colorSpace=THREE.SRGBColorSpace;return t};
const K={
 knit:(i,j)=>{const u=(i%16)/16,v=((j+Math.abs(u-.5)*14)%12)/12;return .62+.38*Math.sin(v*3.14)*(1-Math.pow(Math.abs(u-.5)*2,6))-.1*fbm(i/9,j/9)},
 denim:(i,j)=>.7+.22*(((i+j*2)%6)/6)+.25*(fbm(i/40,j/40)-.5)+.12*(rnd()-.5),
 hair:(i,j)=>.42+.62*fbm(i/3.2,j/90,N,4),
 skin:(i,j)=>.93+.07*fbm(i/3,j/3),
 plastic:(i,j)=>.86+.14*fbm(i/14,j/14),
 stone:(i,j)=>{const r=j/64|0,x=(i+(r%2)*42)%256,a=x%85.4,b=j%64,e=Math.min(a,85.4-a,b,64-b);return (e<3?.28:.62+.12*G[(r*7+(x/85.4|0))*31])+.36*(fbm(i/16,j/16,16)-.5)},
 ground:(i,j)=>.35+.9*fbm(i/20,j/20,13)*(.7+.6*rnd())};
const T={};const tx=k=>T[k]??=(sd=5,px(256,256,K[k],0));
const C={};
export function mat(c,k='plastic',rx=1,ry=rx,o={}){return C[c+k+rx+','+ry+JSON.stringify(o)]??=(()=>{const cl=t=>{const q=t.clone();q.repeat.set(rx,ry);return q},m=cl(tx(k));const P={knit:[.92,3],denim:[.85,2],hair:[.5,4],skin:[.48,.6],plastic:[.38,.5],stone:[.88,5],ground:[.95,4]}[k];return new THREE.MeshStandardMaterial({color:c,map:m,bumpMap:m,bumpScale:P[1],roughness:P[0],...o})})()}
const SK={};
export function sky(s,o){const key=JSON.stringify(o.sky)+o.p;const t=SK[key]??=(()=>{const st=o.sky.map(h=>new THREE.Color(h).convertLinearToSRGB()),W=2048,H=1024,L=new THREE.Vector3(...o.p).normalize(),dark=o.night?.16:1;
 return px(W,H,(i,j)=>{const el=(.5-j/H)*Math.PI,az=(i/W-.5)*2*Math.PI,y=Math.sin(el),h=Math.max(0,y);const q=Math.min(1,(1-Math.pow(h,.55)))*(st.length-1),a=Math.min(st.length-2,q|0),f=q-a;let c=[0,1,2].map(k=>{const p=['r','g','b'][k];return st[a][p]*(1-f)+st[a+1][p]*f});
  if(y<0&&o.air){const n=fbm(i/W*48,j/H*34,48,6),d=Math.max(0,Math.min(1,(n-.36)*4)),g=Math.min(1,-y*2);c=c.map((v,k)=>(v*(1-g)+[.42,.62,.86][k]*g)*(1-d*.75)+(.78+.22*n)*d*.75)}
  else if(y<0){const g=Math.min(1,-y*6);c=c.map((v,k)=>v*(1-g)+[.3,.3,.27][k]*dark*g)}
  else{const n=fbm(i/W*48,j/H*30+h*4,48,6),d=Math.max(0,Math.min(1,(n-.47)*5))*Math.min(1,y*7+.15),sh=.72+.5*Math.max(0,fbm(i/W*48+.35,j/H*30-.5+h*4,48,4)<n?.55:.1);c=c.map((v,k)=>v*(1-d*.85)+Math.min(1,(o.cloud?.[k]??1)*sh*dark)*d*.85)}
  const x=Math.cos(el)*Math.cos(az),z=Math.cos(el)*Math.sin(az),dt=Math.max(0,x*L.x+y*L.y+z*L.z),g=o.night?0:Math.pow(dt,60)*.5+Math.pow(dt,900);return c.map(v=>Math.max(0,Math.min(1,v+g)))},1)})();
 t.mapping=THREE.EquirectangularReflectionMapping;s.background=t;s.environment=t;s.environmentIntensity=o.env??.75}
export function grass(s,n=30000,c='#4c8a2c',y=0){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute([-.022,0,0,.022,0,0,-.014,.55,.03,.014,.55,.03,0,1,.12],3));g.setAttribute('normal',new THREE.Float32BufferAttribute([0,1,.3,0,1,.3,0,1,.3,0,1,.3,0,1,.3],3));g.setIndex([0,1,2,2,1,3,2,3,4]);
 const m=new THREE.InstancedMesh(g,new THREE.MeshStandardMaterial({color:'#fff',roughness:.8,side:2}),n),d=new THREE.Object3D(),k=new THREE.Color(),b=new THREE.Color(c);sd=31;for(let i=0;i<n;i++){const z=7-Math.pow(rnd(),1.4)*19;d.position.set((rnd()-.5)*(9+(7-z)*.75),y,z);d.rotation.set((rnd()-.5)*.6,rnd()*6.3,(rnd()-.5)*.6);d.scale.set(1.3,.1+.17*rnd()*(.5+fbm(d.position.x*.8+20,z*.8+40)),1);d.updateMatrix();m.setMatrixAt(i,d.matrix);m.setColorAt(i,k.copy(b).multiplyScalar(.55+rnd()*.9).lerp(new THREE.Color('#a8a03c'),rnd()*.25))}m.receiveShadow=true;m.frustumCulled=false;s.add(m)}
export function leaves(p,x,y,z,w,h,n=1500,c='#3d7a2a'){const m=new THREE.InstancedMesh(new THREE.CircleGeometry(.11,5),new THREE.MeshStandardMaterial({color:'#fff',roughness:.7,side:2}),n),d=new THREE.Object3D(),k=new THREE.Color(),b=new THREE.Color(c);sd=77;for(let i=0;i<n;i++){const q=[rnd()-.5,rnd()-.5,rnd()-.5],a=rnd()*3|0;q[a]=Math.sign(q[a])*(.46+rnd()*.08);d.position.set(x+q[0]*w,y+q[1]*h,z+q[2]*w);d.rotation.set(rnd()*6,rnd()*6,rnd()*6);d.scale.set(.7+rnd(),1+rnd()*.9,1);d.updateMatrix();m.setMatrixAt(i,d.matrix);m.setColorAt(i,k.copy(b).multiplyScalar(.5+rnd()*.95))}m.castShadow=m.receiveShadow=true;p.add(m)}
let puff;export function clouds(p,x,y,z,k=1){puff??=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const q=c.getContext('2d'),d=q.createImageData(128,128);for(let j=0;j<128;j++)for(let i=0;i<128;i++){const r=Math.hypot(i-64,j-64)/64,a=Math.max(0,Math.min(1,(1-r)*1.7-.9*fbm(i/18,j/18)+.12)),e=(j*128+i)*4,v=255-45*(j/128);d.data[e]=v;d.data[e+1]=v;d.data[e+2]=Math.min(255,v+8);d.data[e+3]=a*235}q.putImageData(d,0,0);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t})();
 sd=Math.abs((x*31+y*17+z*7)|0)+3;for(let i=0;i<12;i++){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:puff,transparent:true,depthWrite:false,opacity:.9,rotation:rnd()*.8-.4}));const a=(rnd()-.5)*2;s.position.set(x+a*1.9*k,y+rnd()*.75*k*(1-Math.abs(a)),z+rnd()*k);s.scale.setScalar((1.2+rnd()*1.2)*k*(1.15-Math.abs(a)*.5));p.add(s)}}
export function lavaMat(){sd=5;const t=px(512,512,(i,j)=>{const n=Math.abs(fbm(i/64,j/64,8)-.48)*9,h=Math.max(0,1-n),r=.10+.1*fbm(i/10,j/10);return[Math.min(1,r+h*1.3),Math.min(1,r*.8+h*h*.75),Math.min(1,r*.8+h*h*h*.3)]},1);t.repeat.set(9,9);return new THREE.MeshStandardMaterial({map:t,emissiveMap:t,emissive:'#ff9a5a',emissiveIntensity:2.6,roughness:.9})}
// post: half-res SSAO, depth of field, filmic tone
const VS='varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',DP='uniform sampler2D dep;uniform float n,f;float Z(vec2 p){float d=texture2D(dep,p).x;return n*f/(f-d*(f-n));}';
export function post(r,w,h){const dt=new THREE.DepthTexture(w,h);dt.type=THREE.UnsignedIntType;const rt=new THREE.WebGLRenderTarget(w,h,{type:THREE.HalfFloatType,samples:+(new URLSearchParams(location.search).get('s')||4),depthTexture:dt}),ao=new THREE.WebGLRenderTarget(w>>1,h>>1);
 const U={col:{value:rt.texture},dep:{value:dt},aot:{value:ao.texture},n:{value:.1},f:{value:120},foc:{value:5},tn:{value:new THREE.Vector2()},px:{value:new THREE.Vector2(1/w,1/h)}};
 const A=new THREE.ShaderMaterial({uniforms:U,vertexShader:VS,fragmentShader:DP+`uniform vec2 tn,px;varying vec2 u;vec3 P(vec2 p){float z=Z(p);return vec3((p*2.-1.)*tn*z,-z);}
 void main(){vec3 p=P(u);if(-p.z>70.){gl_FragColor=vec4(1.);return;}vec3 a=P(u+vec2(px.x*2.,0.))-p,a2=p-P(u-vec2(px.x*2.,0.)),b=P(u+vec2(0.,px.y*2.))-p,b2=p-P(u-vec2(0.,px.y*2.));a=abs(a.z)<abs(a2.z)?a:a2;b=abs(b.z)<abs(b2.z)?b:b2;vec3 N=normalize(cross(a,b));vec2 c=mod(floor(gl_FragCoord.xy),4.);float j=mod(c.x*7.+c.y*5.+floor(c.x*c.y),16.)/16.,o=0.;float R=.55;vec2 s=R/(tn*-p.z)*.5;
 for(int i=0;i<12;i++){float k=(float(i)+j)/12.,t=(float(i)+j)*2.4;vec2 q=u+vec2(cos(t),sin(t))*k*s;vec3 v=P(q)-p;float d=length(v)+1e-4;o+=max(0.,dot(N,v)/d-.12)*smoothstep(R*1.6,0.,d);}gl_FragColor=vec4(vec3(clamp(1.-o/12.*2.6,0.,1.)),1.);}`});
 const B=new THREE.ShaderMaterial({uniforms:U,vertexShader:VS,fragmentShader:DP+`uniform sampler2D col,aot;uniform float foc;uniform vec2 px;varying vec2 u;float AO(vec2 p){vec2 q=px*2.;return .25*(texture2D(aot,p+q*vec2(1.,1.)).x+texture2D(aot,p+q*vec2(-1.,1.)).x+texture2D(aot,p+q*vec2(1.,-1.)).x+texture2D(aot,p-q).x);}
 float C(float z){return clamp((z-foc*1.25)/(foc*1.8),0.,1.)+clamp((foc*.42-z)/(foc*.25),0.,1.);}
 void main(){float z=Z(u),c=C(z);vec3 s=texture2D(col,u).rgb*AO(u);float w=1.;vec2 k=px*vec2(8.*(1./px.x)/1080.);for(int i=1;i<14;i++){float r=sqrt(float(i)/13.),a=float(i)*2.4;vec2 q=u+vec2(cos(a),sin(a))*r*k;float e=C(Z(q));float m=min(1.,max(0.,min(e,Z(q)<z?1.:max(c,.0))-r*.35+.2)*3.)*step(.03,max(e,c));m*=Z(q)>z+.4&&c<.05?0.:1.;s+=min(texture2D(col,q).rgb,vec3(4.))*m;w+=m;}
 gl_FragColor=vec4(s/w,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`});
 const q=new THREE.Mesh(new THREE.PlaneGeometry(2,2),A),S=new THREE.Scene(),cm=new THREE.Camera();q.frustumCulled=false;S.add(q);
 return(s,cam,foc)=>{U.foc.value=foc;U.tn.value.set(Math.tan(cam.fov*Math.PI/360)*cam.aspect,Math.tan(cam.fov*Math.PI/360));r.setRenderTarget(rt);r.render(s,cam);q.material=A;r.setRenderTarget(ao);r.render(S,cm);q.material=B;r.setRenderTarget(null);r.render(S,cm)}}
