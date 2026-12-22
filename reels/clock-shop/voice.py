# story.json -> voice.wav + data.json (line times, captions, duration)
import json,re,sys,wave,difflib,numpy as np
from piper_tts import PiperVoice, SynthesisConfig
from faster_whisper import WhisperModel
st=json.load(open("story.json")); v=PiperVoice.load(sys.argv[1]); sr=v.config.sample_rate
out=[np.zeros(int(.05*sr),np.float32)]; t=.05; tl=[]
def trim(a): i=np.where(abs(a)>.01)[0]; return a[max(0,i[0]-200):i[-1]+600]
for s in st:
    a=trim(np.concatenate([c.audio_float_array for c in v.synthesize(s["say"],SynthesisConfig(length_scale=.94,noise_scale=.6,noise_w_scale=.6))])) if "say" in s else np.zeros(int(s["dur"]*sr),np.float32)
    g=s.get("gap",0 if "sfx" in s else .07 if s["say"][-1]=="," else .2)
    tl.append([round(t,3),round(t+len(a)/sr,3),s.get("sfx","")]); out+=[a,np.zeros(int(g*sr),np.float32)]; t+=len(a)/sr+g
a=np.concatenate(out); a=a/abs(a).max()*.9
w=wave.open("voice.wav","wb"); w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes((a*32767).astype("<i2").tobytes()); w.close()
x=np.interp(np.arange(0,len(a),sr/16000),np.arange(len(a)),a).astype(np.float32)
W=[w for q in WhisperModel("base.en",compute_type="int8").transcribe(x,word_timestamps=True)[0] for w in q.words]; print("".join(w.word for w in W))
n=lambda s:re.sub(r"[^a-z0-9]","",s.lower()); T=[]
for (a0,b0,k),s in zip(tl,st):
    tk=s["show"].split(); ws=[1 if k else {"3:07":15,"41":10}.get(q.strip("*.,"),len(q.strip("*"))+1) for q in tk]; c=0
    for q,z in zip(tk,ws): T.append([a0+(b0-a0)*c/sum(ws),q.strip("*"),q[0]=="*",b0,a0,k]); c+=z
for i,j,l in difflib.SequenceMatcher(None,[n(q[1]) for q in T],[n(w.word) for w in W],autojunk=False).get_matching_blocks():
    for q in range(l):
        z=float(W[j+q].start)
        if not T[i+q][5] and abs(z-T[i+q][0])<.4 and z<T[i+q][3]: T[i+q][0]=z
T[0][0]=0
for i in range(1,len(T)): T[i][0]=max(T[i][0],T[i-1][0]+.04,T[i][4])
C=[];i=0
while i<len(T):
    a=T[i];j=i+1
    if not a[5] and j<len(T) and T[j][3]==a[3] and T[j][2]==a[2] and not re.search(r"[.,?]$",a[1]) and len(a[1]+T[j][1])<=11: j+=1
    C.append([round(a[0],3)," ".join(q[1] for q in T[i:j]).strip(".,"),a[2]]); i=j
json.dump({"caps":C,"tl":tl,"dur":round(tl[-1][1]+.5,2)},open("data.json","w")); print("dur",tl[-1][1]+.5); print([(i,q[0]) for i,q in enumerate(tl)]); print(C)
