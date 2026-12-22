import subprocess,numpy as np,json,re,difflib
from faster_whisper import WhisperModel
D="""468 letters came for a man who *never *existed.
*Mr *Finch, The Lighthouse.
One every Tuesday, for *nine *years.
But only the *keeper lived there.
He blamed a *mix-up at the post office.
But the post office was *three *hours away by boat,
and the ink was *still *wet.
So he asks the postwoman, who shrugs and goes, *Popular *man.
The next Tuesday, he hides behind the door with a *telescope.
Then at noon, the *boat pulls in.
The postbag's *empty.
She sits on his step, takes out a *pen,
and writes to *Mr *Finch.
He opens the door and whispers, *Who *is *he?
*Nobody. But no letters, *no *boat.
You see, the town paid her *fifty *pounds a trip,
and in nine years, the keeper *never got *one *letter.
So she *invented a man who did.
*468 trips.
*£23,400
The next Tuesday, letter *469 came.
This one had the *keeper's *name on it.
It was his *rent.
She'd *bought the *lighthouse.
And the ink was *still *wet.""".split("\n")
tl=json.load(open("northern_english_male.tl.json"))
m=WhisperModel("base.en",compute_type="int8"); s,_=m.transcribe(np.frombuffer(subprocess.run("ffmpeg -v error -i northern_english_male.wav -ac 1 -ar 16000 -f f32le -".split(),capture_output=True).stdout,np.float32),word_timestamps=True)
W=[w for x in s for w in x.words]; print("".join(w.word for w in W))
n=lambda s:re.sub(r"[^a-z0-9]","",s.lower().replace("mister","mr"))
wt={"468":26,"469":26,"£23,400":36,"Mr":6}
T=[]
for (a,b,_),d in zip(tl,D):
    tk=d.split(); ws=[wt.get(x.strip("*."),len(x.strip("*"))+1) for x in tk]; c=0
    for x,w in zip(tk,ws): T.append([a+(b-a)*c/sum(ws),x.strip("*"),x[0]=="*",b,a]); c+=w
sm=difflib.SequenceMatcher(None,[n(x[1]) for x in T],[n(w.word) for w in W],autojunk=False); k=0;mx=0
for i,j,l in sm.get_matching_blocks():
    for q in range(l):
        s=float(W[j+q].start); d=abs(s-T[i+q][0]); mx=max(mx,d)
        if d<.45: T[i+q][0]=s; k+=1
T[0][0]=0
for i in range(1,len(T)): T[i][0]=max(T[i][0],T[i-1][0]+.04,T[i][4])  # never before its own line starts
# chunks of 1-2 short words, never across a line end or punctuation
C=[];i=0
while i<len(T):
    a=T[i]; j=i+1
    if j<len(T) and T[j][3]==a[3] and T[j][2]==a[2] and not re.search(r"[.,?]$",a[1]) and len(a[1]+T[j][1])<=11: j+=1
    C.append([round(a[0],3)," ".join(x[1] for x in T[i:j]).strip(".,"),a[2]]); i=j
C[0][0]=0
json.dump({"caps":C,"tl":tl},open("data.json","w")); print(k,"of",len(T),"words matched; max drift",round(mx,2)); print(C)
