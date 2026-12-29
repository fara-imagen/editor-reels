import numpy as np, json
from collections import defaultdict
z=np.load('/home/user/mh/x/makehuman/data/targets.npz')
V=[];G=defaultdict(list);g=None
for l in open('/home/user/mh/base.obj'):
    p=l.split()
    if not p: continue
    if p[0]=='v': V.append([float(x) for x in p[1:4]])
    elif p[0]=='g': g=p[1]
    elif p[0]=='f': G[g].append([int(x.split('/')[0])-1 for x in p[1:]])
V=np.array(V)
T={'macrodetails/caucasian-male-old':.5,'macrodetails/caucasian-male-young':.5,'macrodetails/universal-male-old-averagemuscle-averageweight':.5,'macrodetails/universal-male-young-averagemuscle-averageweight':.5,
 'nose/nose-hump-incr':.35,'nose/nose-scale-depth-incr':.2,'chin/chin-prominent-incr':.3,'head/head-age-incr':.3}
for k,w in T.items():
    i=z[f'targets/{k}.index'];v=z[f'targets/{k}.vector'].reshape(-1,3); V[i]+=v*w*(1e-3 if v.dtype.kind=='i' else 1)
def sub(V,F):
    V=np.array(V);n=len(V);F=np.array([f if len(f)==4 else f+[f[-1]] for f in F])
    fp=V[F].mean(1);E={};ef=defaultdict(list)
    for a,f in enumerate(F):
        for j in range(4):
            e=tuple(sorted((f[j],f[(j+1)%4])))
            if e[0]!=e[1]: ef[e].append(a)
    P=np.zeros((len(ef),3));mid={};vF=defaultdict(set);vE=defaultdict(list);bd=defaultdict(list)
    for q,(e,fs) in enumerate(ef.items()):
        E[e]=n+len(F)+q;m=(V[e[0]]+V[e[1]])/2
        P[q]=m if len(fs)<2 else (V[e[0]]+V[e[1]]+fp[fs[0]]+fp[fs[1]])/4
        for v in e: vE[v].append(m); (bd[v].append(m) if len(fs)<2 else None)
    for a,f in enumerate(F):
        for v in f: vF[v].add(a)
    N=V.copy()
    for v in vE:
        k=len(vE[v])
        if bd[v]: N[v]=(V[v]*2+sum(bd[v]))/(2+len(bd[v]))
        else: N[v]=(fp[list(vF[v])].mean(0)+2*np.mean(vE[v],0)+(k-3)*V[v])/k
    Q=[[f[j],E[tuple(sorted((f[j],f[(j+1)%4])))],n+a,E[tuple(sorted((f[j-1],f[j])))]] for a,f in enumerate(F) for j in range(4) if f[j]!=f[(j+1)%4] and f[j-1]!=f[j]]
    return np.vstack([N,fp,P]),Q
top=V[[i for f in G['body'] for i in f]][:,1].max()
def parte(F,ymin,s):
    F=[f for f in F if V[f][:,1].mean()>ymin];u=sorted({i for f in F for i in f});m={a:b for b,a in enumerate(u)}
    P,Q=V[u],[[m[i] for i in f] for f in F]
    for _ in range(s): P,Q=sub(P,Q)
    return {'p':np.round(P,4).ravel().tolist(),'i':[x for q in Q for x in map(int,(q[0],q[1],q[2],q[0],q[2],q[3]))]}
E=V[[i for f in G['helper-l-eye'] for i in f]]
o={'cuerpo':parte(G['body'],top-4.6,2),'ojoI':parte(G['helper-l-eye'],-99,1),'ojoD':parte(G['helper-r-eye'],-99,1),'top':top,'ojo':E.mean(0).tolist(),'ojoMin':E.min(0).tolist(),'ojoMax':E.max(0).tolist()}
json.dump(o,open('cabeza.json','w'));print(top,E.mean(0),len(o['cuerpo']['p'])//3, V[[i for f in G['body'] for i in f]].max(0))
