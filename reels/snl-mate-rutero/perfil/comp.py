import numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage as nd
b=Image.open('base.png');a=np.array(b).astype(float);A=a[...,3]
g=np.array(Image.open('gris.png').convert('L')).astype(float);g[A<128]=np.nan
m=A>128
def suav(v,s): 
    w=nd.gaussian_filter(m.astype(float),s);return nd.gaussian_filter(np.where(m,np.nan_to_num(v),0),s)/np.maximum(w,1e-3)
L=suav(g,16);
# plano: piel en 3 tonos, pelo en 2
u=np.zeros((1000,1000),bool)
from PIL import ImageDraw
im=Image.new('L',(2000,2000));d=ImageDraw.Draw(im)
def bez(p,n=40):
    o=[];
    for i in range(0,len(p)-1,3):
        for t in np.linspace(0,1,n): o.append(tuple(2*sum(c*np.array(q) for c,q in zip([(1-t)**3,3*t*(1-t)**2,3*t*t*(1-t),t**3],p[i:i+4]))))
    return o
d.polygon(bez([(330,0),(295,80),(290,130),(318,165),(345,190),(352,215),(356,250),(362,285),(368,310),(374,350),(384,350),(394,345),(400,325),(398,275),(430,252),(465,272),(500,305),(488,370),(472,400),(500,445),(540,470),(620,470),(700,470),(760,300),(760,0)]),fill=255)
H=np.array(im)>128
def pal(cs,T):
    o=np.zeros(a.shape[:2]+(3,));o[:]=cs[0]
    for t,c in zip(T,cs[1:]): o[L<t]=c
    return o
yy,xx=np.mgrid[:2000,:2000];L=np.where((xx<900-np.clip(yy-420,0,None)*1.0)&(yy<640),250,L);L=np.where((xx>=640)&(xx<960)&(yy<560),250,L);L=nd.gaussian_filter(L,14)
q=np.nanpercentile(L[m][:],[22,52]);print(q)
hx=lambda s:[int(s[i:i+2],16) for i in(0,2,4)]
P=pal([hx('EDB797'),hx('DDA07F'),hx('C4835F')],[q[1],q[0]]);K=pal([hx('A9A19B'),hx('958C87'),hx('7D7571')],[q[1],q[0]])
o=np.where(H[...,None],K,P);o=np.dstack([o,A]).astype('uint8');Image.fromarray(o).save('plano.png')
# tinta: sombra sobre un solo tono
t=np.zeros(a.shape,'uint8');t[...,:3]=hx('F3E9DC');t[L<q[1]]=[*hx('0E2F3E'),0];S=(L<np.nanpercentile(L[m],46));t[...,:3]=np.where(S[...,None],hx('0E2F3E'),hx('F2C9AE'));t[H]=[*hx('0E2F3E'),0];t[...,3]=A;t[:640,560:800]=np.where(H[:640,560:800,None],t[:640,560:800],t[:640,560:800]);Image.fromarray(t).save('tinta.png')
