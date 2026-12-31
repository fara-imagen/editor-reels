"""Calza la musica de Matias (89 bpm, frase de 4 compases): entra con el corcho, el tramo fuerte (24,81 s) cae en las fotos (48 s)
y en la placa pasa al tramo tranquilo del final. uso: calzar_musica.py original.mp3 salida.wav"""
import subprocess,sys,numpy as np
SR=48000;FIN=69.0
a=np.frombuffer(subprocess.run(["ffmpeg","-v","error","-i",sys.argv[1],"-ac","2","-ar",str(SR),"-f","f32le","-"],capture_output=True,check=True).stdout,np.float32).reshape(-1,2).copy()
m=a.mean(1); C=60/88.97*4; G=24.81; k=lambda n:G+n*C
def ajusta(desde,hasta): # corre 'hasta' hasta 60 ms para que la onda coincida con la de 'desde'
    L=int(1.0*SR);r=int(.06*SR);x=m[int(desde*SR)-L//2:int(desde*SR)+L//2]
    b=[np.dot(x,y)/(np.linalg.norm(y)+1e-9)/np.linalg.norm(x) for d in range(-r,r,6) for y in [m[int(hasta*SR)-L//2+d:int(hasta*SR)-L//2+d+L]]]
    i=int(np.argmax(b));print(f"empalme {desde:.2f} -> {hasta:.2f}: corrimiento {(-r+i*6)/SR*1000:.0f} ms, parecido {b[i]:.2f}");return hasta+(-r+i*6)/SR
j=ajusta(k(-1),k(-5))
# el final tranquilo repite el comienzo: el corrimiento real de la grilla se mide entre esos dos tramos iguales
q=k(38)+max((ajusta(k(n),k(n+40))-k(n+40) for n in(-6,)),key=abs)
tr=[(0,k(-1)),(j,k(-1)),(j,k(6)),(q,q+12)]
out=np.zeros((int((FIN+20)*SR),2),np.float32); X=int(.05*SR)
antes=sum(e-s for s,e in tr[:2])+(G-j); t=48.0-antes; print("arranca en",round(t,2))
for i,(s,e) in enumerate(tr):
    y=a[int(s*SR)-(X if i else 0):int(e*SR)+X].copy()
    if i: y[:2*X]*=np.sin(np.linspace(0,np.pi/2,2*X))[:,None]
    y[-2*X:]*=np.cos(np.linspace(0,np.pi/2,2*X))[:,None]
    p=int(t*SR)-(X if i else 0); out[p:p+len(y)]+=y; print("tramo",round(t,2),"<-",round(s,2),round(e,2)); t+=e-s
subprocess.run(["ffmpeg","-v","error","-y","-f","f32le","-ar",str(SR),"-ac","2","-i","-","-af",f"atrim=0:{FIN},volume=-3dB,afade=t=out:st={FIN-2.6}:d=2.6",sys.argv[2]],input=out.tobytes(),check=True)
