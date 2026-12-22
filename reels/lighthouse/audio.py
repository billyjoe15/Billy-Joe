import numpy as np,wave,json
sr=44100; DUR=51.8; N=int(DUR*sr); rng=np.random.default_rng(4)
w=wave.open("northern_english_male.wav"); v=np.frombuffer(w.readframes(w.getnframes()),"<i2")/32768; vr=w.getframerate()
v=np.interp(np.arange(int(len(v)/vr*sr))/sr,np.arange(len(v))/vr,v); v=np.pad(v,(0,max(0,N-len(v))))[:N]
mus=np.zeros(N); sfx=np.zeros(N)
def put(b,t,x,g=1):
    i=int(t*sr); x=x[:max(0,N-i)]; b[i:i+len(x)]+=x*g
def pl(m,d=.5,br=3):
    t=np.arange(int(d*sr))/sr; f=440*2**((m-69)/12)
    return sum(np.sin(2*np.pi*f*h*t)/h**1.6*np.exp(-t*(6+br*h)) for h in range(1,6))*np.minimum(1,t/.004)
def noise(d,lo,hi):
    x=np.fft.rfft(rng.standard_normal(int(d*sr))); f=np.fft.rfftfreq(int(d*sr),1/sr); x[(f<lo)|(f>hi)]=0
    x=np.fft.irfft(x,int(d*sr)); return x/abs(x).max()
# tiptoe pizzicato in D minor, music stops dead for the rent twist
beat=60/104; prog=[(38,[62,65,69]),(43,[62,67,70]),(45,[61,64,69]),(38,[62,65,69])]
t=0;b=0
while t<51:
    if not 44.4<t<49.1:
        r,c=prog[(b//4)%4]
        if b%2==0: put(mus,t,pl(r+(7 if b%4==2 else 0),.7,1),.9)
        else: [put(mus,t,pl(n,.35),.28) for n in c]
        if b%8 in(5,6,7): put(mus,t+beat/2,pl(c[b%3]+12,.4),.3)
    t+=beat;b+=1
tt=np.arange(int(5*sr))/sr
put(mus,44.4,(np.sin(2*np.pi*73.4*tt)+.5*np.sin(2*np.pi*110*tt))*np.minimum(1,tt/.8)*np.minimum(1,(5-tt)/.6),.22)
def whoosh(t): d=.32; x=noise(d,500,5000)*np.sin(np.linspace(0,np.pi,int(d*sr)))**2; put(sfx,t-.12,x,.25)
def thud(t,g=.8): q=np.arange(int(.25*sr))/sr; put(sfx,t,np.sin(2*np.pi*(70*q+20*np.exp(-q*30)))*np.exp(-q*18)+noise(.25,200,2500)*np.exp(-q*45)*.5,g)
def tick(t,g=.3): q=np.arange(int(.05*sr))/sr; put(sfx,t,noise(.05,1500,7000)*np.exp(-q*90),g)
def ting(t): q=np.arange(int(1*sr))/sr; put(sfx,t,(np.sin(2*np.pi*1760*q)+.5*np.sin(2*np.pi*2637*q))*np.exp(-q*5),.22)
def sea(a,b): d=b-a; q=np.arange(int(d*sr))/sr; x=noise(d,150,1400)[:len(q)]*(.6+.4*np.sin(2*np.pi*q/2.6))*np.clip(np.minimum(q,d-q)/.3,0,1); put(sfx,a,x,.22)
S=json.load(open("shots.json"))
for s in S[1:]: whoosh(s)
for x in(.15,.6,1.1,1.6): thud(x,.4)
for i in range(9): tick(5+i*.2)
sea(6.85,8.4);sea(10.3,12.6);sea(19.7,21.1);sea(47.4,49)
for i in range(22): tick(24.65+i*.06,.16)
thud(26.15)
for i in range(26): tick(36.8+i*.16,.22)
ting(41.0); thud(42.0,.9); thud(46.15,1); ting(47.6); ting(49.9)
rms=lambda x:np.sqrt(np.mean(x[abs(x)>.02]**2))
mus*=rms(v)*.24/np.sqrt(np.mean(mus**2)); sfx*=.55*abs(v).max()/abs(sfx).max()
mix=v+mus+sfx; mix[-int(.5*sr):]*=np.linspace(1,0,int(.5*sr)); mix/=abs(mix).max()*1.05
o=wave.open("mix.wav","wb");o.setnchannels(1);o.setsampwidth(2);o.setframerate(sr);o.writeframes((mix*32767).astype("<i2").tobytes())
