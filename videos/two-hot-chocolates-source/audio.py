import numpy as np,json
from scipy.io import wavfile
from scipy.signal import butter,sosfilt,resample_poly
R=48000;D=25.315;N=int(D*R);rg=np.random.default_rng(3)
sr,v=wavfile.read('voice.wav');v=v/32768 if v.dtype==np.int16 else v
v=resample_poly(v,2,1)[:N];v=np.pad(v,(0,N-len(v)))
def put(b,t,x,a=1):
    i=int(t*R);x=x[:max(0,N-i)];b[i:i+len(x)]+=a*x
def f(m):return 440*2**((m-69)/12)
def note(m,d,k='p'):
    t=np.arange(int(d*R))/R;h=[(1,1),(2,.45),(3,.18),(4,.08)] if k=='p' else [(1,1),(4,.25),(9.2,.05)]
    x=sum(a*np.sin(2*np.pi*f(m)*n*t)*np.exp(-t*(1.6+n*.7)) for n,a in h)
    return x*np.minimum(1,t/.006)*np.minimum(1,(d-t)/.08)
def bp(x,a,b):return sosfilt(butter(2,[a,b],'band',fs=R,output='sos'),x)
mu=np.zeros(N);beat=D/42/1.0   # 14 bars of 3/4
ch=[(41,57,60,65),(38,57,62,65),(46,58,62,65),(48,58,60,64)]*3+[(46,58,62,65),(41,57,60,65)]
mel=[77,None,81, 84,None,81, 82,None,81, 79,None,None, 77,None,81, 86,None,84, 82,84,82, 79,None,None, 81,84,89, 86,None,84, 82,81,82, 84,None,88, 86,None,82, 81,84,89]
for i,c in enumerate(ch):
    T=i*3*beat;put(mu,T,note(c[0],2.6),.5)
    for j in(1,2):
        for m in c[1:]:put(mu,T+j*beat+.012*(m%3),note(m,1.3),.16)
for i,m in enumerate(mel):
    if m:put(mu,i*beat,note(m,2.2,'c'),.3)
fx=np.zeros(N);t=np.arange(N)/R
rain=bp(rg.normal(size=N),700,6000);env=np.interp(t,[0,.4,8.7,9,11,11.3,20.2,20.5],[0,.02,.02,.055,.055,.02,.02,0]);fx+=rain*env
fx+=bp(rg.normal(size=N),200,600)*np.interp(t,[20.3,21,24.6,25.2],[0,.035,.035,0])*(1+.4*np.sin(t*1.7))
def bell(T,a=.3):
    for k in range(3):
        u=np.arange(int(1.2*R))/R;put(fx,T+k*.13,sum(np.sin(2*np.pi*q*u)*np.exp(-u*d) for q,d in((2100,5),(3170,7),(5230,11)))*np.minimum(1,u/.002),a*.35/(k+1))
bell(8.9);bell(23.4)
def slide(a,b):
    n=int((b-a)*R);x=bp(rg.normal(size=n),350,1500)*np.sin(np.linspace(0,np.pi,n))**1.2;put(fx,a,x,.32);u=np.arange(int(.15*R))/R;put(fx,b-.05,np.sin(2*np.pi*900*u)*np.exp(-u*45)+.7*np.sin(2*np.pi*210*u)*np.exp(-u*30),.22)
slide(1.15,1.9);slide(14.2,15.2);slide(21.5,22.3)
for T in(11.77,12.17,12.62):
    for k,o in enumerate((0,.1,.17)):
        u=np.arange(int(.35*R))/R;put(fx,T+o,(np.sin(2*np.pi*4300*u)+.6*np.sin(2*np.pi*6900*u))*np.exp(-u*22),.14/(k+1))
for i,m in enumerate((89,93,96,101)):put(fx,15.6+i*.09,note(m,1,'c'),.14)
n=int(.9*R);put(fx,20.05,bp(rg.normal(size=n),500,3500)*np.sin(np.linspace(0,np.pi,n))**2,.18)
def rms(x):
    w=R//20;y=np.sqrt((x[:len(x)//w*w].reshape(-1,w)**2).mean(1));return np.sqrt((y[y>y.max()*.1]**2).mean())
mu*=.5*rms(v)/rms(mu);fx*=min(1,.5*abs(v).max()/abs(fx).max())
fade=np.interp(t,[0,.05,24.5,25.3],[0,1,1,0]);m=v+(mu+fx)*fade
print('music dB vs voice',20*np.log10(rms(mu)/rms(v)),'sfx peak ratio',abs(fx).max()/abs(v).max())
m*=.9/abs(m).max();wavfile.write('mix.wav',R,(m*32767).astype(np.int16))
