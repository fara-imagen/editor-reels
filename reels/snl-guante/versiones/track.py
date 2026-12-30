import cv2,numpy as np,json
c=cv2.VideoCapture('/home/user/w/cortado.mp4');F={}
c.set(1,955)
for i in range(955,1056):
    ok,f=c.read();F[i]=cv2.cvtColor(f,cv2.COLOR_BGR2GRAY)
R=986; out={R:np.eye(3)}
def go(rng):
    M=np.eye(3);prev=R
    for i in rng:
        m=np.zeros_like(F[prev]);q=cv2.perspectiveTransform(np.float32([[[230,930],[850,900],[850,1330],[250,1360]]]),M)
        cv2.fillPoly(m,[q.astype(int).reshape(-1,1,2)],255)
        p=cv2.goodFeaturesToTrack(F[prev],200,.01,8,mask=m);n,s,_=cv2.calcOpticalFlowPyrLK(F[prev],F[i],p,None,winSize=(41,41),maxLevel=4)
        A,inl=cv2.estimateAffinePartial2D(p[s==1],n[s==1],ransacReprojThreshold=3)
        if A is None or inl.sum()<12: print('corta',i);break
        M=np.vstack([A,[0,0,1]])@M;out[i]=M.copy();prev=i
go(range(R+1,1056));go(range(R-1,955,-1))
P=np.array([[315,1000,1],[455,985,1],[605,975,1],[745,990,1]]).T
J={i:[[round(float(v),1) for v in (M@P)[:2,k]] for k in range(4)]+[round(float(np.hypot(M[0,0],M[1,0])),3)] for i,M in sorted(out.items())}
json.dump(J,open('/home/user/w/pista.json','w'))
c2=cv2.VideoCapture('/home/user/w/cortado.mp4');T=[]
for i in (962,970,986,1010,1035,1048):
    if i not in J: continue
    c2.set(1,i);f=c2.read()[1]
    for k in range(4): cv2.circle(f,tuple(int(v) for v in J[i][k]),int(78*J[i][4]),(255,255,255),7)
    T.append(cv2.resize(f,(300,533)))
cv2.imwrite('/home/user/w/pista.jpg',np.hstack(T));print(min(J),max(J))
