import json,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
k=Kokoro('kokoro-v1.0.onnx','voices-v1.0.bin')
L=["He always ordered two hot chocolates.","One was his, and nobody touched the other.","The waitress never asked him why.","Then a little girl walked in from the rain.","She barely had enough coins for a cookie.","He slid the second cup across the counter.","His wife always said someone would need it.","Now that girl orders two, every winter."]
gap=[.55,.6,.65,.45,.6,.8,.95,2.2]
out=[np.zeros(12000)];t=.5;T=[]
for l,g in zip(L,gap):
    a,sr=k.create(l,voice='af_heart',speed=.9,lang='en-us')
    i=np.where(abs(a)>.01)[0];a=a[max(0,i[0]-600):i[-1]+1500]
    T.append(dict(t=round(t,3),d=round(len(a)/sr,3),s=l));out+=[a,np.zeros(int(g*sr))];t+=len(a)/sr+int(g*sr)/sr
x=np.concatenate(out);sf.write('voice.wav',x,sr);json.dump(T,open('timing.json','w'))
print(sr,len(x)/sr);[print(q) for q in T]
