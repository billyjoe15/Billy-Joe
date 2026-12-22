const W=1080,H=1920,cv=document.getElementById('c'),g=cv.getContext('2d');
const INK='#3b2238',TAU=Math.PI*2,DUR=25.315;
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),mix=(a,b,k)=>a+(b-a)*k;
const ss=(a,b,t)=>{t=cl((t-a)/(b-a));return t*t*t*(t*(t*6-15)+10)};
const back=(a,b,t)=>{t=cl((t-a)/(b-a))-1;return 1+2.2*t*t*t+1.2*t*t};
const rnd=n=>{const x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x)};
function sh(fill,fn,lw=7,st=INK){g.beginPath();fn();if(fill){g.fillStyle=fill;g.fill()}if(lw){g.lineWidth=lw;g.strokeStyle=st;g.lineJoin=g.lineCap='round';g.stroke()}}
const el=(x,y,a,b=a,r=0)=>{g.moveTo(x+a*Math.cos(r),y+a*Math.sin(r));g.ellipse(x,y,a,b,r,0,TAU)};
const rr=(x,y,w,h,r)=>g.roundRect(x,y,w,h,r);
const at=(x,y,s,fn,r=0)=>{g.save();g.translate(x,y);g.rotate(r);g.scale(s,s);fn();g.restore()};
const cam=(x,y,z,fn,r=0)=>{g.save();g.translate(W/2,H/2);g.rotate(r);g.scale(z,z);g.translate(-x,-y);fn();g.restore()};
const blink=(t,s)=>{const c=(t+s*1.37)%3.1;return c<.14?Math.abs(c-.07)/.07:1};

// ---------- cast ---------- origin = head centre
const C={
 walter:{skin:'#f3c3a0',coat:'#5f8f63',coat2:'#4a7550',shirt:'#fbeed2',hair:'#f7f3ea',eye:15},
 rosa:{skin:'#d9986c',coat:'#33616b',coat2:'#274d56',shirt:'#33616b',hair:'#3a2230',eye:17,lash:1},
 mia:{skin:'#eab48c',coat:'#dd4a3f',coat2:'#b8362f',shirt:'#fbeed2',hair:'#2f2030',eye:23,kid:1,lash:1},
 miaA:{skin:'#eab48c',coat:'#dd4a3f',coat2:'#b8362f',shirt:'#fbeed2',hair:'#2f2030',eye:18,lash:1},
 wife:{skin:'#f5cbb0',coat:'#a98bc4',coat2:'#8b6da8',shirt:'#fbeed2',hair:'#d9d4dc',eye:16,lash:1},
 kid:{skin:'#a86f4a',coat:'#3f78b5',coat2:'#2f5f94',shirt:'#fbeed2',hair:'#2a1c20',eye:23,kid:1}};
function body(k,p){const c=C[k];
 if(k=='mia'||k=='kid')sh(c.coat2,()=>el(0,170,170,70));
 sh(c.skin,()=>rr(-42,90,84,130,30));
 sh(c.coat,()=>{g.moveTo(-70,186);g.bezierCurveTo(-190,200,-215,300,-225,p.len||760);g.lineTo(225,p.len||760);g.bezierCurveTo(215,300,190,200,70,186);g.quadraticCurveTo(0,250,-70,186)});
 if(k=='walter'){sh(c.shirt,()=>{g.moveTo(-58,190);g.lineTo(0,430);g.lineTo(58,190);g.quadraticCurveTo(0,240,-58,190)},6);
  sh(null,()=>{g.moveTo(0,430);g.lineTo(0,760)},6);for(const y of[480,570,660])sh('#e6c36a',()=>el(18,y,11),4)}
 if(k=='rosa'){sh('#e9b23f',()=>{g.moveTo(-105,310);g.lineTo(105,310);g.lineTo(140,760);g.lineTo(-140,760);g.closePath()});
  sh(null,()=>{g.moveTo(-100,310);g.lineTo(-72,200);g.moveTo(100,310);g.lineTo(72,200)},16,'#e9b23f');sh('#f4cc6a',()=>rr(-70,470,140,110,16),5)}
 if(c.kid){sh(null,()=>{g.moveTo(0,225);g.lineTo(0,p.len||760)},6);for(const y of[280,370,460])sh('#ffd76a',()=>el(22,y,13),5)}
 if(k=='miaA'){sh(null,()=>{g.moveTo(0,260);g.lineTo(0,760)},6);sh('#fbeed2',()=>rr(-95,170,190,76,38));sh('#fbeed2',()=>rr(20,220,62,170,20))}
 if(k=='wife')sh('#fff',()=>{for(let i=-3;i<4;i++)el(i*22,212+18*(1-i*i/9),11)},4);
}
function hairBack(k,t){const c=C[k];
 if(k=='rosa')sh(c.hair,()=>el(20,-205,82,72));
 if(k=='mia'||k=='miaA')for(const s of[-1,1]){const L=k=='mia'?4:6;sh(c.hair,()=>el(s*120,10,60,90));for(let i=0;i<L;i++)sh(c.hair,()=>el(s*(158+Math.sin(t*2+i*.6)*i*2),70+i*48,34,33),6);sh('#ffd76a',()=>el(s*(158+Math.sin(t*2+L*.6)*L*2),64+L*48,22,16),5)}
 if(k=='wife')sh(c.hair,()=>{for(let i=0;i<11;i++){const a=Math.PI*(.85+i*.13);el(Math.cos(a)*140,Math.sin(a)*145-10,56)}});
}
function head(k,p,t){const c=C[k],lx=(p.lx||0),ly=(p.ly||0),fx=lx*46,fy=ly*30,b=p.eyes??blink(t,k.length+(p.seed||0));
 hairBack(k,t);
 for(const s of[-1,1])sh(c.skin,()=>el(s*142-lx*14,14,30,38));
 sh(c.skin,()=>{g.moveTo(-142,-20);g.bezierCurveTo(-145,-190,145,-190,142,-20);g.bezierCurveTo(142,110,80,150,0,150);g.bezierCurveTo(-80,150,-142,110,-142,-20)});
 g.fillStyle='rgba(235,90,80,.28)';for(const s of[-1,1]){g.beginPath();el(s*82+fx,58+fy,32,22);g.fill()}
 // eyes
 const joy=p.joy||0,ex=c.kid?60:56;
 for(const s of[-1,1]){const x=s*ex+fx*1.1,y=8+fy;
  if(joy>.6)sh(null,()=>g.arc(x,y+10,c.eye*1.15,Math.PI*1.1,Math.PI*1.9),9);
  else{g.fillStyle=INK;g.beginPath();el(x+lx*5,y+ly*4,c.eye,Math.max(3,c.eye*1.3*b));g.fill();if(b>.6){g.fillStyle='#fff';g.beginPath();el(x+lx*5-c.eye*.3,y+ly*4-c.eye*.5,c.eye*.36);g.fill()}
   if(c.lash)sh(null,()=>{g.moveTo(x+s*c.eye*.9,y-c.eye*.7*b);g.lineTo(x+s*(c.eye+12),y-c.eye*1.3*b)},6)}
  const sad=p.sad||0,by=-44+fy-(p.brow||0)*18;sh(null,()=>{g.moveTo(x-s*26,by-sad*20);g.quadraticCurveTo(x,by-12,x+s*28,by+sad*12)},k=='walter'?17:9,k=='walter'?'#fffdf6':c.hair=='#d9d4dc'?'#9b93a3':c.hair)}
 // nose, mouth
 sh(k=='walter'?'#eeb08c':null,()=>k=='walter'?el(fx*1.5,44+fy,27,23):g.arc(fx*1.4,38+fy,13,.2,Math.PI-.2),6);
 const m=p.smile??.6,my=96+fy,mw=(c.kid?36:42);
 if(p.open)sh('#8d2f3b',()=>{g.moveTo(fx-mw,my-8);g.quadraticCurveTo(fx,my-2,fx+mw,my-8);g.quadraticCurveTo(fx,my+22+44*p.open,fx-mw,my-8)},6);
 else sh(null,()=>{g.moveTo(fx-mw,my-m*8);g.quadraticCurveTo(fx,my+m*30,fx+mw,my-m*8)},8);
 if(k=='walter'){sh('#fffdf6',()=>{const y=72+fy;g.moveTo(fx,y);g.bezierCurveTo(fx+40,y-16,fx+90,y+8,fx+104,y+34);g.bezierCurveTo(fx+60,y+46,fx+22,y+36,fx,y+22);g.bezierCurveTo(fx-22,y+36,fx-60,y+46,fx-104,y+34);g.bezierCurveTo(fx-90,y+8,fx-40,y-16,fx,y)},6);
  if(!p.young)for(const s of[-1,1])sh(null,()=>{g.moveTo(s*112+fx*.6,0);g.lineTo(s*126+fx*.5,-8);g.moveTo(s*112+fx*.6,12);g.lineTo(s*127+fx*.5,16)},4,'#c98e6e')}
 // hair front / hats
 if(k=='walter'){for(const s of[-1,1])sh('#fffdf6',()=>el(s*140,-34,26,50));
  sh('#7a5a49',()=>{g.moveTo(-162,-62);g.bezierCurveTo(-170,-215,150,-240,168,-66);g.quadraticCurveTo(0,-118,-162,-62)});
  sh('#64483b',()=>{g.moveTo(-120+fx,-82);g.quadraticCurveTo(fx,-125,130+fx,-82);g.quadraticCurveTo(fx+10,-40,-120+fx,-82)});sh('#7a5a49',()=>el(0,-205,16,10),5)}
 if(k=='rosa')sh(c.hair,()=>{g.moveTo(-148,20);g.bezierCurveTo(-175,-200,175,-200,148,20);g.bezierCurveTo(130,-60,90,-100,20,-112);g.bezierCurveTo(-60,-100,-125,-60,-148,20)});
 if(k=='rosa')for(const s of[-1,1])sh('#ffd76a',()=>el(s*146-lx*14,64,11),5);
 if(k=='mia'||k=='miaA')sh(c.hair,()=>{g.moveTo(-150,30);g.bezierCurveTo(-178,-210,178,-210,150,30);g.bezierCurveTo(135,-40,110,-66,96,-74);g.quadraticCurveTo(0,-48,-96,-74);g.bezierCurveTo(-118,-56,-138,-30,-150,30)});
 if(k=='wife')sh(c.hair,()=>{for(let i=0;i<6;i++)el(-100+i*40,-104-18*Math.sin(i/5*Math.PI),40)},6);
 if(k=='kid'){sh('#3f78b5',()=>el(0,-206,38));sh('#5b9bd8',()=>{g.moveTo(-152,-56);g.bezierCurveTo(-165,-215,165,-215,152,-56);g.closePath()});sh('#fbeed2',()=>rr(-166,-90,332,56,28))}
}
function person(k,x,y,s,p,t){const bob=Math.sin(t*2.1+k.length)*4;at(x,y+bob*.4,s,()=>body(k,p));at(x+(p.lx||0)*10,y+bob,s,()=>head(k,p,t),(p.tilt||0)+Math.sin(t*1.3+k.length)*.012)}
function arm(k,x,y,s,side,hx,hy,opt={}){const c=C[k],sx=x+side*175*s,sy=y+310*s,L=opt.L||215*s,dx=hx-sx,dy=hy-sy,d=Math.max(1,Math.hypot(dx,dy)),h=Math.sqrt(Math.max(0,L*L-d*d/4)),ex=(sx+hx)/2-side*-1*Math.abs(dy)/d*h,ey=(sy+hy)/2+Math.abs(dx)/d*h;
 for(const[w,co]of[[92*s,INK],[92*s-14,c.coat]]){g.beginPath();g.moveTo(sx,sy);g.quadraticCurveTo(ex,ey,hx,hy);g.lineWidth=w;g.strokeStyle=co;g.lineCap=g.lineJoin='round';g.stroke()}
 sh(c.skin,()=>el(hx,hy,44*s+4,40*s+4))}
// ---------- props ----------
function mug(x,y,s,t,o={}){at(x,y,s,()=>{
 if(!o.noShadow){g.fillStyle='rgba(59,34,56,.22)';g.beginPath();el(8,4,92,16);g.fill()}
 sh(null,()=>g.arc(72,-74,34,-1.4,1.5),26);sh(null,()=>g.arc(72,-74,34,-1.4,1.5),13,'#fff6e4');
 sh('#fff6e4',()=>{g.moveTo(-70,-140);g.lineTo(-60,-14);g.quadraticCurveTo(0,14,60,-14);g.lineTo(70,-140)});
 g.fillStyle='#d9574a';g.beginPath();g.moveTo(-67,-100);g.lineTo(67,-100);g.lineTo(65,-74);g.lineTo(-65,-74);g.fill();
 sh('#6d3d2c',()=>el(0,-140,70,20));if(!o.sip){sh('#fff',()=>{rr(-34,-156,30,22,7);rr(2,-150,30,20,7)},4)}
 for(let i=0;i<(o.cold?0:3);i++){const u=(t*.38+i/3)%1;g.globalAlpha=.6*Math.sin(u*Math.PI);sh(null,()=>{for(let j=0;j<=8;j++){const yy=-165-u*110-j*11,xx=-30+i*30+Math.sin(j*.7+t*2+i*2)*11;j?g.lineTo(xx,yy):g.moveTo(xx,yy)}},11,'#fffaf0')}g.globalAlpha=1})}
function lamp(x,L,t){at(x,0,1,()=>{sh(null,()=>{g.moveTo(0,-300);g.lineTo(0,L)},8);sh('#e58a3a',()=>{g.moveTo(-34,L);g.lineTo(34,L);g.quadraticCurveTo(105,L+40,112,L+112);g.lineTo(-112,L+112);g.quadraticCurveTo(-105,L+40,-34,L)});sh('#fff1b8',()=>el(0,L+112,112,20));
 g.globalCompositeOperation='screen';const r=g.createRadialGradient(0,L+130,10,0,L+130,430);r.addColorStop(0,'rgba(255,200,110,.5)');r.addColorStop(1,'rgba(255,170,80,0)');g.fillStyle=r;g.fillRect(-440,L-300,880,880);g.globalCompositeOperation='source-over'},Math.sin(t*.9+x)*.012)}
function outside(x,y,w,h,t,snow){g.save();g.beginPath();g.rect(x,y,w,h);g.clip();
 const q=g.createLinearGradient(0,y,0,y+h);q.addColorStop(0,snow?'#6f8fc4':'#263a63');q.addColorStop(1,snow?'#d7e4f4':'#54719c');g.fillStyle=q;g.fillRect(x,y,w,h);
 for(let i=0;i<7;i++){const bw=w/5.5,bx=x+i*w/6-20,bh=h*(.38+.32*rnd(i+3));g.fillStyle=snow?'#8ea6cb':'#1f2c4d';g.fillRect(bx,y+h-bh,bw,bh);if(snow){g.fillStyle='#fff';g.fillRect(bx-4,y+h-bh-10,bw+8,16)}
  for(let a=0;a<3;a++)for(let b=0;b<6;b++)if(rnd(i*50+a*7+b)>.5){g.fillStyle='#ffd27a';g.fillRect(bx+14+a*bw/3.3,y+h-bh+28+b*54,bw/6,26)}}
 for(let i=0;i<(snow?70:60);i++){const px=x+rnd(i)*w,sp=snow?70+rnd(i+9)*70:900+rnd(i+9)*500,py=y+((rnd(i+40)*h+t*sp)%(h+80))-40;
  if(snow){g.fillStyle='#fff';g.beginPath();el(px+Math.sin(t+i)*16,py,4+rnd(i+70)*6);g.fill()}else{g.strokeStyle='rgba(200,222,255,.55)';g.lineWidth=4;g.beginPath();g.moveTo(px,py);g.lineTo(px-9,py+54);g.stroke()}}g.restore()}
function photo(x,y,w,which,t){const h=w*1.2;at(x,y,1,()=>{sh('#8a5a36',()=>rr(-w/2-w*.09,-h/2-w*.09,w*1.18,h+w*.18,w*.05),Math.max(5,w*.012));
 g.save();g.beginPath();g.rect(-w/2,-h/2,w,h);g.fillStyle='#f3d9a4';g.fill();g.clip();const s=w/640;
 g.fillStyle='#e6bd7c';g.beginPath();el(0,-h*.05,w*.42);g.fill();
 const P={smile:1,eyes:1,joy:0};
 if(which=='pair'){at(-w*.23,h*.02,s*.92,()=>{body('walter',P);head('walter',{...P,young:1,lx:.35,tilt:0},0)},.06);at(w*.22,h*.07,s*.92,()=>{body('wife',P);head('wife',{...P,joy:1,lx:-.3,open:.5},0)},-.08);mug(-w*.2,h*.5,s*1.1,0,{noShadow:1,cold:1});mug(w*.2,h*.5,s*1.1,.9,{noShadow:1,cold:1})}
 else at(0,h*.02,s*1.35,()=>{body('walter',P);head('walter',{...P,joy:1},0)});
 g.restore();sh(null,()=>g.rect(-w/2,-h/2,w,h),Math.max(4,w*.01))})}
function stoolBack(x){sh('#c9433c',()=>rr(x-150,1090,300,330,70));sh(null,()=>rr(x-118,1122,236,300,50),6,'#a3302e')}
function wall(){g.fillStyle='#f2d8ac';g.fillRect(-600,-400,2280,2900);g.fillStyle='#ecca97';for(let i=-6;i<20;i+=2)g.fillRect(i*90,-400,90,2900);
 g.fillStyle='#4fa79c';g.fillRect(-600,1060,2280,1600);g.strokeStyle='#3f8d85';g.lineWidth=5;for(let y=1060;y<2500;y+=80)for(let i=-7;i<18;i++)g.strokeRect(i*110+(y/80%2|0)*55,y,110,80);
 sh('#fff1d3',()=>g.rect(-600,1036,2280,34))}
function diner(t,o={}){wall();
 outside(420,390,590,600,t,o.snow);sh(null,()=>g.rect(420,390,590,600),34,INK);sh(null,()=>g.rect(420,390,590,600),20,'#fff1d3');sh(null,()=>{g.moveTo(715,390);g.lineTo(715,990)},22);sh(null,()=>{g.moveTo(715,390);g.lineTo(715,990)},10,'#fff1d3');
 sh('#fff1d3',()=>rr(390,985,650,34,8));if(o.snow){sh('#fff',()=>{g.moveTo(436,975);g.quadraticCurveTo(560,930,700,975)},0);sh('#fff',()=>{g.moveTo(730,975);g.quadraticCurveTo(880,925,995,975)},0)}
 if(o.snow){photo(120,520,150,'pair',t);photo(312,520,150,'solo',t)}else photo(215,515,190,'pair',t);
 stoolBack(310);stoolBack(770)}
function counter(){const q=g.createLinearGradient(0,1360,0,1500);q.addColorStop(0,'#f1dfc4');q.addColorStop(1,'#d9bd97');sh(q,()=>g.rect(-600,1360,2280,140));sh('#c9d3d6',()=>g.rect(-600,1500,2280,46));g.fillStyle='#fff';g.fillRect(-600,1510,2280,8);
 g.fillStyle='#3f978d';g.fillRect(-600,1549,2280,1200);g.strokeStyle='#2f7a73';g.lineWidth=6;for(let i=-6;i<16;i++)for(let j=0;j<4;j++)g.strokeRect(i*120+(j%2)*60,1549+j*190,120,190)}
function lamps(t){lamp(250,120,t);lamp(830,90,t)}
function grade(a=.42,tint='rgba(255,170,90,.10)'){g.fillStyle=tint;g.fillRect(0,0,W,H);const r=g.createRadialGradient(W/2,H*.47,520,W/2,H*.47,1250);r.addColorStop(0,'rgba(45,20,50,0)');r.addColorStop(1,`rgba(45,20,50,${a})`);g.fillStyle=r;g.fillRect(0,0,W,H)}
function cookie(x,y,r){sh('#d99a55',()=>el(x,y,r),5);g.fillStyle='#5f3424';for(let i=0;i<5;i++){g.beginPath();el(x+Math.cos(i*1.3)*r*.52,y+Math.sin(i*1.3)*r*.52,r*.13);g.fill()}}
function coin(x,y,s=1){at(x,y,s,()=>{sh('#c98a35',()=>el(0,6,38,18),6);sh('#f0b957',()=>el(0,0,38,18),6);sh(null,()=>el(0,0,22,9),3,'#b87a28')})}
function walterBack(x,y,s,t,up=0){at(x,y+Math.sin(t*1.8)*4,s,()=>{sh('#4a7550',()=>{g.moveTo(-90,130);g.bezierCurveTo(-240,170,-260,320,-265,760);g.lineTo(265,760);g.bezierCurveTo(260,320,240,170,90,130);g.closePath()});sh('#f3c3a0',()=>rr(-50,70,100,110,30));g.save();g.translate(0,up*16);g.rotate(Math.sin(t*1.1)*.015);for(const s of[-1,1])sh('#f3c3a0',()=>el(s*140,14,28,38));sh('#fffdf6',()=>{g.moveTo(-142,-30);g.bezierCurveTo(-142,130,-60,125,0,125);g.bezierCurveTo(60,125,142,130,142,-30)});sh('#7a5a49',()=>{g.moveTo(-162,-30);g.bezierCurveTo(-180,-225,180,-225,162,-30);g.quadraticCurveTo(0,20,-162,-30)});g.restore()})}
// ---------- shots ----------
const walterRest=(t,lx=0,p={})=>person('walter',310,880,1,{lx,smile:.4,...p},t);
function s1(t){cam(mix(540,555,ss(0,3,t)),mix(1010,985,ss(0,3,t)),mix(1.16,1.04,ss(0,2.8,t)),()=>{diner(t);const k=ss(.9,1.9,t);walterRest(t,mix(-.1,.8,k),{ly:.25*k,sad:.5*k});counter();
  mug(240,1440,.95,t);const u=back(1.1,2.0,t);mug(mix(500,770,u),1440,.95,t+1);arm('walter',310,880,1,-1,150,1425);arm('walter',310,880,1,1,mix(425,mix(690,520,ss(2.0,2.8,t)),u),1420);lamps(t)})}
function s2(t){const k=ss(4.0,5.0,t),up=ss(3.0,3.6,t)*(1-ss(4.5,5.1,t));cam(mix(330,745,k),mix(1000,1290,k),mix(1.45,1.95,k)+(t-3)*.02,()=>{diner(t);walterRest(t,.1*(1-up)+k*.5,{eyes:up>.8?.12:undefined,ly:.2});counter();
  mug(770,1440,.95,t+1);const mx=mix(240,300,up),my=mix(1440,1090,up);mug(mx,my,.95,t,{noShadow:up>.1,sip:1});arm('walter',310,880,1,-1,mx-70,my-60);arm('walter',310,880,1,1,mix(470,mx+82,up),mix(1425,my-50,up));lamps(t)})}
function s3(t){cam(540,mix(990,960,ss(6,8.6,t)),mix(1.03,1.12,ss(5.8,8.6,t)),()=>{g.fillStyle='#e9cfa6';g.fillRect(-300,-300,1700,2600);g.strokeStyle='#dcb987';g.lineWidth=5;for(let y=-300;y<1500;y+=95)for(let i=-3;i<14;i++)g.strokeRect(i*130+((y/95&1)*65),y,130,95);
  for(const[y,n]of[[520,0],[880,9]]){for(let i=0;i<7;i++){const x=70+i*160,r=rnd(i+n);if(r<.4)for(let j=0;j<4;j++)sh(j%2?'#fff6e4':'#d9574a',()=>el(x,y-14-j*18,62,13),5);else if(r<.7){sh('#4fa79c',()=>rr(x-42,y-120,84,118,18));sh('#f0b957',()=>rr(x-46,y-142,92,30,8),6)}else mug(x,y-4,.75,t,{noShadow:1,sip:1,cold:1})}sh('#a86c43',()=>rr(-60,y,1200,34,8))}
  const lk=ss(6.4,7.1,t)-.25*ss(8,8.5,t);person('rosa',600,840,1.12,{lx:-.95*lk+.25*(1-lk),ly:.25,sad:.75*lk,smile:.5,tilt:-.07*lk},t);
  const w=Math.sin(t*7)*(1-ss(6.6,7.2,t)*.75);
  at(545,1215,1.1,()=>{sh('rgba(214,240,245,.85)',()=>{g.moveTo(-52,-100);g.lineTo(-42,80);g.lineTo(42,80);g.lineTo(52,-100);g.closePath()});sh(null,()=>{g.moveTo(-26,-70);g.lineTo(-20,40)},9,'#fff')});
  arm('rosa',600,840,1.12,-1,480,1260);at(610+w*16,1200+w*22,1,()=>sh('#fff6e4',()=>{g.moveTo(-60,-70);g.quadraticCurveTo(20,-110,70,-40);g.lineTo(80,110);g.quadraticCurveTo(20,80,-20,130);g.closePath()}));arm('rosa',600,840,1.12,1,640+w*16,1200+w*22);
  counter();
  // Walter from behind
  walterBack(205,1310,1.25,t);
  mug(800,1450,.95,t)})}
function s4(t){const o=back(8.75,9.35,t),wk=cl((t-9.2)/1.5),z=mix(1,1.13,ss(8.6,11.2,t));cam(540,mix(960,1010,ss(8.6,11.2,t)),z,()=>{wall();g.fillStyle='#4fa79c';g.fillRect(-300,1100,1700,260);
  g.fillStyle='#e8d3b0';g.fillRect(-300,1400,1700,900);g.save();g.beginPath();g.rect(-300,1400,1700,900);g.clip();g.fillStyle='#c85a4e';const N=8;for(let j=0;j<N;j++)for(let i=-9;i<10;i++)if((i+j)&1){const y0=1400+j*j*9+j*16,y1=1400+(j+1)*(j+1)*9+(j+1)*16,a=y=>150+(y-1400)*.22;g.beginPath();g.moveTo(540+i*a(y0),y0);g.lineTo(540+(i+1)*a(y0),y0);g.lineTo(540+(i+1)*a(y1),y1);g.lineTo(540+i*a(y1),y1);g.fill()}g.restore();sh('#fff1d3',()=>g.rect(-300,1366,1700,36));
  outside(270,440,540,960,t,0);
  g.globalCompositeOperation='screen';let q=g.createLinearGradient(0,1400,0,1750);q.addColorStop(0,`rgba(120,160,230,${.4*o})`);q.addColorStop(1,'rgba(120,160,230,0)');g.fillStyle=q;g.beginPath();g.moveTo(270,1400);g.lineTo(810,1400);g.lineTo(960,1760);g.lineTo(120,1760);g.fill();g.globalCompositeOperation='source-over';
  sh(null,()=>{g.moveTo(270,1402);g.lineTo(270,440);g.lineTo(810,440);g.lineTo(810,1402)},52);sh(null,()=>{g.moveTo(270,1402);g.lineTo(270,440);g.lineTo(810,440);g.lineTo(810,1402)},36,'#a86c43');
  // door hinged left
  g.save();g.translate(290,0);g.transform(mix(1,.16,o),-.16*o,0,1,0,0);const door=()=>{g.rect(0,460,500,940);g.rect(70,540,360,430)};g.beginPath();door();g.fillStyle='#c9433c';g.fill('evenodd');g.lineWidth=8;g.strokeStyle=INK;g.stroke();sh('#a3302e',()=>rr(70,1050,360,270,14));sh('#f0b957',()=>rr(440,1010,30,110,14));g.fillStyle='rgba(200,225,255,.18)';g.fillRect(70,540,360,430);g.restore();
  at(690,400,1,()=>{sh(null,()=>{g.moveTo(0,-60);g.lineTo(0,0)},7);sh('#f0b957',()=>{g.moveTo(-40,46);g.quadraticCurveTo(-30,-10,0,-10);g.quadraticCurveTo(30,-10,40,46);g.closePath()});sh('#c98a35',()=>el(0,54,11),5)},Math.sin(t*22)*.5*Math.exp(-Math.max(0,t-8.95)*2.4)*(t>8.9));
  // Mia, full body
  if(t>8.8){const st=Math.sin(wk*Math.PI*4)*(wk<1),y=mix(1080,1190,wk)-Math.abs(st)*14,s=mix(.6,.86,ss(0,1,wk)),x=mix(570,545,wk);
   g.fillStyle='rgba(70,100,150,.4)';g.beginPath();el(x,y+668*s,240*s*ss(9.6,11,t),36*s);g.fill();
   at(x,y,s,()=>{for(const a of[-1,1]){const lf=Math.max(0,a*st)*34;sh('#4b4a78',()=>rr(a*70-34,500-lf,68,120,10));sh('#f0b957',()=>{g.moveTo(a*70-44,585-lf);g.lineTo(a*70+44,585-lf);g.lineTo(a*70+44+(a>0?26:0),668-lf);g.lineTo(a*70-44-(a<0?26:0),668-lf);g.closePath()})}});
   const lk=Math.sin(ss(10,11.2,t)*Math.PI*1.5);person('mia',x,y,s,{len:540,lx:lk*.8,sad:.9,smile:-.1,brow:.4},t);
   const shv=Math.sin(t*38)*4*ss(10,10.4,t);arm('mia',x,y,s,-1,x-60*s+shv,y+385*s,{L:150*s});arm('mia',x,y,s,1,x+60*s+shv,y+400*s,{L:150*s});
   for(let i=0;i<9;i++){const u=(t*1.5+rnd(i))%1,dx=x+(rnd(i+5)-.5)*430*s,dy=y+(150+u*500)*s;g.fillStyle='rgba(150,195,240,.9)';g.beginPath();el(dx,dy,5,10);g.fill()}}
 })}
function s5(t){const k=ss(11.2,14,t);cam(mix(560,590,k),1130,mix(1.22,1.32,k),()=>{diner(t);const c2=ss(12.9,13.4,t);person('mia',430,1065,.9,{lx:mix(.1,.95,c2),ly:mix(.9,.15,c2),sad:.9,brow:.3,smile:mix(-.1,-.25,c2)},t);counter();
  // cookie jar
  for(const[x,y]of[[770,1380],[850,1385],[810,1330],[745,1325],[872,1325],[810,1275],[755,1265],[862,1262]])cookie(x,y,44);sh('rgba(214,240,245,.35)',()=>rr(680,1200,260,250,46));sh('#c9433c',()=>rr(690,1160,240,52,18));sh('#c9433c',()=>el(810,1146,26,20));sh(null,()=>{g.moveTo(712,1250);g.lineTo(712,1370)},12,'rgba(255,255,255,.85)');
  at(890,1440,1,()=>{sh('#fff6e4',()=>rr(-62,-44,124,88,10));g.fillStyle=INK;g.font='bold 60px "DejaVu Sans"';g.textAlign='center';g.fillText('$3',0,22)},-.08);
  [[330,11.55],[425,11.95],[515,12.4]].forEach(([x,t0],i)=>{if(t<t0)return;const u=cl((t-t0)/.22),b=t-t0-.22,yy=mix(1330,1440,u*u)-(b>0?Math.abs(Math.sin(b*16))*26*Math.exp(-b*9):0);coin(x,yy,1.15)});
  const hp=[[330,11.55],[425,11.95],[515,12.4]];let hx=mix(330,mix(425,515,ss(12.05,12.35,t)),ss(11.65,11.9,t));const dn=ss(12.6,13.1,t);arm('mia',430,1065,.9,-1,235,1425);arm('mia',430,1065,.9,1,mix(hx+20,610,dn),mix(1300,1430,dn));lamps(t)})}
function s6(t){const u=ss(14.15,15.35,t),jy=ss(15.5,15.9,t);cam(mix(520,570,u),mix(1060,1030,u),mix(1.1,1.2,ss(14,17.1,t)),()=>{diner(t);person('mia',780,985,.88,{lx:mix(-.7,-.55,jy),ly:mix(.7,0,ss(15.3,15.7,t)),sad:.8*(1-jy),brow:.5,smile:.9,open:jy>.3?.8*jy:0},t);walterRest(t,.85,{ly:.25,smile:.8,joy:t>16.1?1:0,tilt:.05*u});counter();
  mug(200,1440,.9,t);const x=mix(480,775,u);mug(x,1445,.95,t+1);arm('walter',310,880,1,-1,120,1425);const r=ss(15.45,16.1,t);arm('walter',310,880,1,1,mix(x-88,480,r),mix(1400,1430,r));
  const h=ss(15.35,15.75,t);arm('mia',780,985,.88,-1,mix(640,700,h),mix(1430,1385,h),{L:150});arm('mia',780,985,.88,1,mix(920,862,h),mix(1430,1385,h),{L:150});lamps(t);
  if(jy>0)for(let i=0;i<5;i++){const v=cl((t-15.6-i*.12)/1.2);if(v>0&&v<1){g.globalAlpha=1-v;at(700+i*48+Math.sin(i*3+t*3)*14,770-v*170-(i%2)*30,.8+.3*(i%3),()=>sh('#ff8a7a',()=>{g.moveTo(0,16);g.bezierCurveTo(-34,-8,-16,-32,0,-14);g.bezierCurveTo(16,-32,34,-8,0,16)},4));g.globalAlpha=1}}})}
function s7(t){const k=ss(17.7,19.2,t);cam(540,mix(1130,690,k),mix(1.0,1.12,k)+ss(19,20.6,t)*.16,()=>{wall();photo(540,640,560,'pair',t);
  g.globalCompositeOperation='screen';const r=g.createRadialGradient(540,600,20,540,600,720);r.addColorStop(0,'rgba(255,205,120,.38)');r.addColorStop(1,'rgba(255,190,100,0)');g.fillStyle=r;g.fillRect(-300,-300,1700,1900);g.globalCompositeOperation='source-over';
  // glint
  const gl=cl((t-19.2)/.8);if(gl>0&&gl<1){g.save();g.beginPath();g.rect(260,304,560,672);g.clip();g.fillStyle='rgba(255,255,255,.35)';g.translate(mix(100,1100,gl),640);g.rotate(.35);g.fillRect(-40,-600,80,1200);g.restore()}
  walterBack(540,1330,1.15,t,ss(17.3,17.9,t));
  for(let i=0;i<16;i++){g.globalAlpha=.35+.3*Math.sin(t*2+i);g.fillStyle='#fff0bd';g.beginPath();el(100+rnd(i)*900+Math.sin(t+i)*20,1300-((rnd(i+8)*1200+t*40)%1200),5+rnd(i)*5);g.fill()}g.globalAlpha=1})}
function s8(t){const pop=back(23.35,23.95,t);cam(mix(420,555,ss(20.6,22.6,t)),mix(960,1000,ss(20.6,22.6,t)),mix(1.4,1.07,ss(20.6,22.8,t))+ss(23,25.3,t)*.06,()=>{diner(t,{snow:1});
  if(t>23.3)person('kid',780,mix(1560,985,pop),.86,{lx:-.6,ly:mix(.6,.1,ss(24,24.4,t)),brow:.7,smile:.9,open:ss(24,24.4,t)*.8},t);
  const l=ss(21.9,22.4,t);person('miaA',310,900,.98,{lx:mix(-.15,.85,l),ly:.12,smile:.9,tilt:.05*l,joy:t>24.1?1:0},t);counter();
  mug(200,1440,.9,t);const u=ss(21.5,22.4,t),x=mix(500,775,u);mug(x,1445,.95,t+1);arm('miaA',310,900,.98,-1,120,1425);const r=ss(22.6,23.2,t);arm('miaA',310,900,.98,1,mix(x-88,480,r),mix(1400,1430,r));
  if(t>23.7){const h=ss(23.8,24.3,t);arm('kid',780,985,.86,-1,mix(640,700,h),mix(1440,1385,h),{L:150});arm('kid',780,985,.86,1,mix(920,862,h),mix(1440,1385,h),{L:150})}lamps(t)})}
const SH=[[0,s1],[2.95,s2],[5.85,s3],[8.5,s4],[11.15,s5],[13.95,s6],[17.05,s7],[20.45,s8]];
const CAP=[[0.5, 1.44, "He always ordered"], [1.44, 2.84, "two hot chocolates."], [3.04, 3.76, "One was his,"], [3.76, 4.83, "and nobody touched"], [4.83, 5.78, "the other."], [6.03, 7.15, "The waitress never"], [7.15, 8.38, "asked him why."], [8.68, 9.6, "Then a little girl"], [9.6, 11.18, "walked in from the rain."], [11.28, 12.43, "She barely had enough"], [12.43, 13.82, "coins for a cookie."], [14.07, 15.33, "He slid the second cup"], [15.33, 16.76, "across the counter."], [17.21, 18.4, "His wife always said"], [18.4, 20.06, "someone would need it."], [20.66, 22.27, "Now that girl orders two,"], [22.27, 23.47, "every winter."]];
function caption(t){const c=CAP.find(c=>t>=c[0]&&t<c[1]);if(!c)return;at(W/2,1575,mix(.86,1,ss(0,.14,t-c[0])),()=>{g.font='600 82px Fredoka';g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.lineWidth=22;g.strokeStyle=INK;g.strokeText(c[2],0,0);g.fillStyle='#fff6e4';g.fillText(c[2],0,0);if(g.measureText(c[2]).width>W-90)throw Error('caption too wide: '+c[2])})}
window.draw=t=>{g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';g.fillStyle='#f2d8ac';g.fillRect(0,0,W,H);let i=SH.length-1;while(SH[i][0]>t)i--;SH[i][1](t);
 grade(i==7?.3:.45,i==3?'rgba(60,90,170,.13)':i==7?'rgba(190,215,255,.08)':'rgba(255,160,80,.10)');
 const f=t>=20.45?1-ss(20.45,21.0,t):ss(20.25,20.45,t);if(f>0){g.fillStyle=`rgba(255,250,240,${f})`;g.fillRect(0,0,W,H)}
 caption(t);
 const e=ss(24.75,25.25,t);if(e>0){g.fillStyle=`rgba(45,20,40,${e})`;g.fillRect(0,0,W,H)}};
