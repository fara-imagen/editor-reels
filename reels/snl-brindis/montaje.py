"""Fotos de CapCut (con franjas negras) a 1080x1920/30 con el fondo desenfocado de cada foto. uso: montaje.py entrada salida fin_s"""
import subprocess,sys,numpy as np,cv2
src,out,fin=sys.argv[1],sys.argv[2],float(sys.argv[3])
r=subprocess.Popen(["ffmpeg","-v","error","-t",str(fin),"-i",src,"-vf","fps=30","-f","rawvideo","-pix_fmt","bgr24","-"],stdout=subprocess.PIPE)
w=subprocess.Popen(["ffmpeg","-v","error","-y","-f","rawvideo","-pix_fmt","bgr24","-s","1080x1920","-r","30","-i","-","-vf","scale=out_color_matrix=bt709:out_range=tv","-c:v","libx264","-crf","14","-preset","veryfast","-pix_fmt","yuv420p","-colorspace","bt709","-color_primaries","bt709","-color_trc","bt709",out],stdin=subprocess.PIPE)
n=0;prev=None;res=None
while True:
    b=r.stdout.read(720*1280*3)
    if len(b)<720*1280*3: break
    f=np.frombuffer(b,np.uint8).reshape(1280,720,3)
    if prev is None or np.abs(f[::8,::8].astype(int)-prev[::8,::8]).mean()>1.5:
        g=f.max(2); ys=np.where((g>24).mean(1)>.03)[0]; xs=np.where((g>24).mean(0)>.03)[0]
        y0,y1,x0,x1=(ys[0],ys[-1]+1,xs[0],xs[-1]+1) if len(ys) and len(xs) else (0,1280,0,720)
        big=cv2.resize(f,(1080,1920),interpolation=cv2.INTER_CUBIC)
        if (y1-y0)<1240 or (x1-x0)<690:
            c=f[y0+3:y1-3,x0+3 if x0 else 0:x1-3 if x1<720 else 720]; s=max(108/c.shape[1],192/c.shape[0])*1.05
            t=cv2.resize(c,None,fx=s,fy=s,interpolation=cv2.INTER_AREA); oy,ox=(t.shape[0]-192)//2,(t.shape[1]-108)//2
            bg=cv2.GaussianBlur(cv2.resize(t[oy:oy+192,ox:ox+108],(1080,1920),interpolation=cv2.INTER_CUBIC),(0,0),30)*.55
            # la foto se agranda un poco para ocupar mas alto (recorta como mucho 8% por lado)
            k=min(1.16,1920/((y1-y0)*1.5)) if y1-y0>x1-x0 else 1.0; ph=big[int(y0*1.5)+3:int(y1*1.5)-3,int(x0*1.5):int(x1*1.5)]
            ph=cv2.resize(ph,None,fx=k,fy=k,interpolation=cv2.INTER_CUBIC); 
            if ph.shape[1]>1080: d=(ph.shape[1]-1080)//2; ph=ph[:,d:d+1080]
            ph=ph[:1920]; res=bg.astype(np.uint8); Y,X=(1920-ph.shape[0])//2,(1080-ph.shape[1])//2
            res[Y:Y+ph.shape[0],X:X+ph.shape[1]]=ph
        else: res=big
        prev=f
    w.stdin.write(res.tobytes()); n+=1
w.stdin.close();w.wait();print("cuadros",n)
