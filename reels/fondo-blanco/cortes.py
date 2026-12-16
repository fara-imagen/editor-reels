import sys
import json, subprocess, os
K=json.load(open("reels/fondo-blanco/tramos.json"))["final"]
D="trabajo/seg"; subprocess.run(["rm","-rf",D]); os.makedirs(D)
L=open(D+"/l.txt","w"); durs=[]
for i,(s,e) in enumerate(K):
    n=round((e-s)*30); d=n/30; durs.append(d)
    subprocess.run(["ffmpeg","-v","error","-y","-ss",f"{s:.3f}","-i","sys.argv[1]","-t",f"{d:.4f}",
      "-vf","fps=30","-frames:v",str(n),"-c:v","libx264","-crf","14","-preset","medium","-pix_fmt","yuv420p","-threads","2",
      "-af",f"afade=t=in:d=0.01,apad,atrim=0:{d:.5f},afade=t=out:st={d-0.012:.4f}:d=0.012","-ar","48000","-c:a","pcm_s16le",f"{D}/{i}.mov"],check=True)
    L.write(f"file '{D}/{i}.mov'\n")
L.close()
subprocess.run(["ffmpeg","-v","error","-y","-f","concat","-safe","0","-i",D+"/l.txt","-c:v","copy","-c:a","aac","-b:a","256k","-movflags","+faststart",sys.argv[2]],check=True)
json.dump(durs,open("trabajo/durs.json","w"))
print(round(sum(durs),3))
