import numpy as np,wave,json
D=json.load(open("data.json")); tl=[x[0] for x in D["tl"]]; S=json.load(open("shots.json")); DUR=D["dur"]
sr=44100; N=int(DUR*sr); rng=np.random.default_rng(4)
w=wave.open("voice.wav"); v=np.frombuffer(w.readframes(w.getnframes()),"<i2")/32768; vr=w.getframerate()
v=np.interp(np.arange(int(len(v)/vr*sr))/sr,np.arange(len(v))/vr,v); v=np.pad(v,(0,max(0,N-len(v))))[:N]
mus=np.zeros(N); sfx=np.zeros(N); q_=lambda d:np.arange(int(d*sr))/sr
def put(b,t,x,g=1):
    i=int(max(0,t)*sr); x=x[:max(0,N-i)]; b[i:i+len(x)]+=x*g
def pl(m,d=.5,br=3):
    t=q_(d); f=440*2**((m-69)/12); return sum(np.sin(2*np.pi*f*h*t)/h**1.6*np.exp(-t*(6+br*h)) for h in range(1,6))*np.minimum(1,t/.004)
def noise(d,lo,hi):
    n=int(d*sr); x=np.fft.rfft(rng.standard_normal(n)); f=np.fft.rfftfreq(n,1/sr); x[(f<lo)|(f>hi)]=0; x=np.fft.irfft(x,n); return x/abs(x).max()
stop=next(c[0] for c in D["caps"] if c[1]=="stopped")
# music sits on the tick: 100 bpm, A minor. Silent whenever we are listening.
t=0;b=0;prog=[(45,[60,64,69]),(41,[60,65,69]),(38,[62,65,69]),(40,[59,64,68])]
quiet=lambda t: tl[10]-.1<t<tl[15] or t>tl[26]-.1 or stop<t<tl[1]-.2 or tl[18]+.1<t<tl[19]
while t<DUR:
    if not quiet(t):
        r,c=prog[(b//4)%4]
        if b%2==0: put(mus,t,pl(r+(7 if b%4==2 else 0),.7,1),.9)
        else: [put(mus,t,pl(n,.35),.28) for n in c]
        if b%8 in(3,6,7): put(mus,t+.3,pl(c[b%3]+12,.4,5),.3)
    t+=.6;b+=1
def tick(t,g,hi): q=q_(.06); put(sfx,t,(np.sin(2*np.pi*(2300 if hi else 1700)*q)*.6+noise(.06,1200,6000))*np.exp(-q*110),g)
t=0;k=0
while t<DUR:
    g=0
    if t<stop: g=.55
    elif tl[1]<t<tl[4]: g=.16
    elif tl[4]<=t<tl[5]: g=.3
    elif tl[5]<=t<tl[6]: g=.9
    elif tl[6]<=t<tl[8]: g=.35
    elif tl[8]<=t<tl[8]+1.5: g=.35*(1-(t-tl[8])/1.5)
    elif tl[20]<=t<tl[21]-.1: g=1
    elif tl[21]<=t<tl[24]: g=.16
    if g:
        tick(t,g,k%2)
        if g>.5:
            for z in(.09,.17,.24): tick(t+z,g*.4,(k+1)%2)
    t+=.6 if not tl[20]<=t<tl[21] else .15; k+=1
def whoosh(t): x=noise(.32,500,5000); put(sfx,t-.12,x*np.sin(np.linspace(0,np.pi,len(x)))**2,.22)
def thud(t,g=.8): q=q_(.25); put(sfx,t,np.sin(2*np.pi*(70*q+20*np.exp(-q*30)))*np.exp(-q*18)+noise(.25,200,2500)*np.exp(-q*45)*.5,g)
def scrape(t,g,lo=900,hi=5200): x=noise(.42,lo,hi); q=q_(.42)[:len(x)]; put(sfx,t,x*np.sin(np.pi*(q/.42)**.7)**1.5*(.6+.4*np.sin(2*np.pi*46*q)),g)
def ting(t): q=q_(1); put(sfx,t,(np.sin(2*np.pi*1760*q)+.5*np.sin(2*np.pi*2637*q))*np.exp(-q*5),.25)
def creak(t): q=q_(.5); f=260+160*q+30*np.sin(q*40); put(sfx,t,np.sign(np.sin(2*np.pi*np.cumsum(f)/sr))*np.sin(np.pi*q/.5)*.5,.16)
for i,s in enumerate(S[1:],1):
    if i not in(11,12): whoosh(s)
thud(stop,.9)
creak(tl[4]+1.5); creak(tl[6]+1.0); thud(tl[6]+1.35,.8); thud(tl[9],.9)
for i in range(5): thud(tl[7]+.15+i*.33,.25)
x=noise(.7,2500,9000); q=q_(.7)[:len(x)]; put(sfx,tl[10],x*np.minimum(1,q/.05)*np.exp(-np.maximum(0,q-.35)*9),.42)
for i in range(2): scrape(tl[14]+i*.65,.55,500,2600)
for i in range(5): scrape(tl[17]+i*.4,.18)
for i in range(3): scrape(tl[18]+.1+i*.45,.3); scrape(tl[19]+.1+i*.3,.6)
thud(tl[22],1); ting(tl[23]+.3); ting(tl[24]+1.5)
for i in range(15): thud(tl[24]+i*.1,.16)
for i in range(3): scrape(tl[27]+i*.8,.75)
rms=np.sqrt(np.mean(v[abs(v)>.02]**2)); mus*=rms*.24/np.sqrt(np.mean(mus**2)); sfx*=.6*abs(v).max()/abs(sfx).max()
mix=v+mus+sfx; mix[-int(.3*sr):]*=np.linspace(1,0,int(.3*sr)); mix/=abs(mix).max()*1.05
o=wave.open("mix.wav","wb");o.setnchannels(1);o.setsampwidth(2);o.setframerate(sr);o.writeframes((mix*32767).astype("<i2").tobytes())
