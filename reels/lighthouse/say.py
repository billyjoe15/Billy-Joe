import sys,wave,json,numpy as np
from piper_tts import PiperVoice, SynthesisConfig
L="""Four hundred and sixty-eight letters came for a man who never existed.
Mister Finch, The Lighthouse.
One every Tuesday, for nine years.
But only the keeper lived there.
He blamed a mix-up at the post office.
But the post office was three hours away by boat,
and the ink was still wet.
So he asks the postwoman, who shrugs and goes, Popular man.
The next Tuesday, he hides behind the door with a telescope.
Then at noon, the boat pulls in.
The postbag's empty.
She sits on his step, takes out a pen,
and writes to Mister Finch.
He opens the door and whispers, Who is he?
Nobody. But no letters, no boat.
You see, the town paid her fifty pounds a trip,
and in nine years, the keeper never got one letter.
So she invented a man who did.
Four hundred and sixty-eight trips.
Twenty-three thousand, four hundred pounds.
The next Tuesday, letter four hundred and sixty-nine came.
This one had the keeper's name on it.
It was his rent.
She'd bought the lighthouse.
And the ink was still wet.""".split("\n")
name=sys.argv[1]; v=PiperVoice.load(name+".onnx"); ls=float(sys.argv[2])
sr=v.config.sample_rate; out=[np.zeros(int(.05*sr),np.float32)]; t=.05; tl=[]
def trim(a):
    i=np.where(abs(a)>.01)[0]; return a[max(0,i[0]-200):i[-1]+600]
for k,x in enumerate(L):
    a=trim(np.concatenate([c.audio_float_array for c in v.synthesize(x,SynthesisConfig(length_scale=ls,noise_scale=.6,noise_w_scale=.7))]))
    gap=.07 if x.endswith(",") else .55 if k in(22,23) else .2
    tl.append([round(t,3),round(t+len(a)/sr,3),x]); out+=[a,np.zeros(int(gap*sr),np.float32)]; t+=len(a)/sr+gap
a=np.concatenate(out); a=a/abs(a).max()*.9
w=wave.open(name+".wav","wb"); w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes((a*32767).astype("<i2").tobytes()); w.close()
json.dump(tl,open(name+".tl.json","w"),indent=0); print(name,round(t,2)); [print(*r) for r in tl]
