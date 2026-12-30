import subprocess,wave,numpy as np,json
S=[(954,1056),(0,849),(849,938),(1065,1776)]
f=[];n=len(S)
for i,(a,b) in enumerate(S): f.append(f"[0:v]trim=start_frame={a}:end_frame={b},setpts=PTS-STARTPTS[v{i}]")
f.append("".join(f"[v{i}]" for i in range(n))+f"concat=n={n}:v=1[v]")
w=wave.open('a.wav');sr=w.getframerate();c=w.getnchannels();a=np.frombuffer(w.readframes(-1),np.int16).reshape(-1,c).astype(float)
P=[]
for x,y in S:
    s=np.zeros(((y-x)*sr//30,c));t=a[x*sr//30:y*sr//30];s[:len(t)]=t
    k=int(.012*sr);r=np.linspace(0,1,k)[:,None];s[:k]*=r;s[-k:]*=r[::-1];P.append(s)
o=np.concatenate(P).astype(np.int16)
q=wave.open('a3.wav','wb');q.setnchannels(c);q.setsampwidth(2);q.setframerate(sr);q.writeframes(o.tobytes());q.close()
T=sum(b-a for a,b in S)
subprocess.run(['ffmpeg','-v','error','-y','-i','cortado.mp4','-i','a3.wav','-filter_complex',";".join(f),'-map','[v]','-map','1:a','-c:v','libx264','-preset','veryfast','-crf','14','-threads','2','-pix_fmt','yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-r','30','-c:a','aac','-b:a','256k','cortado3.mp4'],check=True)
W=json.load(open('words_fix.json'));O=[];acc=0
for a,b in S:
    for x in W:
        m=x['s'] if x['w']!='que' or not 31.2<x['s']<31.6 else 31.7   # "que" pegado a "tiene"
        if a/30-.12<=m<b/30-.05 and x['e']>a/30+.05: O.append(dict(w=x['w'],s=round(max(m-a/30,0)+acc,2),e=round(min(x['e'],b/30)-a/30+acc,2)))
    acc+=(b-a)/30
print(T/30);print(' '.join(f"{x['w']}[{x['s']}]" for x in O))
O[0]['w']=O[0]['w'].capitalize()
json.dump(O,open('words3.json','w'),ensure_ascii=False)
