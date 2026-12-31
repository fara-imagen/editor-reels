"""Tres musicas hechas a medida (MIDI + FluidR3 GM, licencia MIT). El corcho (2,53 s) es el primer compas y las fotos (48 s) entran en el estribillo.
A y B: Auld Lang Syne / Vals de las velas (dominio publico). C: original. uso: musica.py carpeta"""
import sys,subprocess,random,mido
POP,TM,FIN=2.53,48.0,69.0
OUT=sys.argv[1]
N={'C':0,'D':2,'E':4,'F':5,'G':7,'A':9,'B':10}  # B = si bemol
V=[('C4',1,-1)]
def mel(s,b0):
    r=[];b=b0
    for x in s.split():
        n,d=x.split(':');d=float(d); r.append((n,b,d)); b+=d
    return r
def p(n): return 12*(int(n[-1])+1)+N[n[0]]
VERSO="C4:1 F4:1.5 F4:.5 F4:1 A4:1 G4:1.5 F4:.5 G4:1 A4:1 F4:1.5 F4:.5 A4:1 C5:1 D5:3 D5:1 C5:1.5 A4:.5 A4:1 F4:1 G4:1.5 F4:.5 G4:1 A4:1 F4:1.5 D4:.5 D4:1 C4:1 F4:3"
ESTR=VERSO.replace("C4:1 F4:1.5 F4:.5 F4:1 A4:1 G4:1.5 F4:.5 G4:1 A4:1 F4:1.5 F4:.5 A4:1 C5:1","D5:1 C5:1.5 A4:.5 A4:1 F4:1 G4:1.5 F4:.5 G4:1 D5:1 C5:1.5 A4:.5 A4:1 C5:1",1)
AC=[['F'],['C7'],['F'],['Bb'],['F'],['C7'],['Bb','C7'],['F']]
CH={'F':(41,[53,57,60]),'C7':(36,[52,55,58,60]),'Bb':(46,[53,58,62]),'Dm':(38,[53,57,62]),'Gm':(43,[55,58,62])}
class S:
    def __init__(s,bpm): s.bpm=bpm; s.ev=[]
    def prog(s,ch,pr,vol,pan=64,rev=60): s.ev+=[(0,0,mido.Message('program_change',channel=ch,program=pr))]+[(0,0,mido.Message('control_change',channel=ch,control=c,value=v)) for c,v in((7,vol),(10,pan),(91,rev))]
    def n(s,ch,k,b,d,v):
        if b<0 and POP+b*60/s.bpm<0: return
        t=POP+b*60/s.bpm+random.uniform(0,.008)
        s.ev+=[(t,1,mido.Message('note_on',channel=ch,note=k,velocity=max(1,min(127,int(v+random.uniform(-5,5)))))),(t+d*60/s.bpm,0,mido.Message('note_off',channel=ch,note=k))]
    def save(s,name):
        m=mido.MidiFile(ticks_per_beat=1000);tr=mido.MidiTrack();m.tracks.append(tr);tr.append(mido.MetaMessage('set_tempo',tempo=1000000))
        last=0
        for t,_,e in sorted(s.ev,key=lambda x:(x[0],x[1])):
            k=round(t*1000); tr.append(e.copy(time=max(0,k-last))); last=max(last,k)
        m.save(f"{OUT}/{name}.mid")
        subprocess.run(["fluidsynth","-ni","-q","-g","0.6","-r","48000","-F",f"{OUT}/{name}.wav","/usr/share/sounds/sf2/FluidR3_GM.sf2",f"{OUT}/{name}.mid"],check=True,stdout=subprocess.DEVNULL)
        subprocess.run(["ffmpeg","-v","error","-y","-i",f"{OUT}/{name}.wav","-af",f"highpass=f=35,acompressor=threshold=-20dB:ratio=2:attack=20:release=200,apad,atrim=0:{FIN},afade=t=out:st={FIN-1.6}:d=1.6,loudnorm=I=-16:TP=-1.5:LRA=14","-ar","48000","-b:a","192k",f"{OUT}/{name}.mp3"],check=True)
def acorde(i,b): # acorde en compas i del ciclo de 8, pulso b
    a=AC[i%8]; return CH[a[0] if len(a)==1 or b<2 else a[1]]
def vals_suave():
    nb=18; s=S(nb*4*60/(TM-POP))
    s.prog(0,0,105,58,75); s.prog(1,48,62,70,90); s.prog(2,42,80,50,80); s.prog(3,9,70,80,90); s.prog(4,32,85); 
    # 0-1 intro, 2-9 verso piano, 10-17 estrofa con cuerdas, 18-25 estribillo (resuelve en compas 25)
    for c in range(26):
        i=(c-2)%8; full=c>=18; 
        if c==25:
            for k in (29,41,53,57,60,65): s.n(0,k,c*4,8,78)
            for k in (53,60,65,69): s.n(1,k,c*4,7,75)
            s.n(3,89,c*4,3,60); break
        for b in range(8):
            ba,no=acorde(i,b/2); arp=[ba,no[0],no[1],no[2],no[1],no[2],no[0]+12,no[2]]
            s.n(0,arp[b] if b not in(4,) else ba+7 if ba+7<60 else ba,c*4+b/2,.9,46+(12 if full else 0)+(8 if b==0 else 0))
        if c>=10:
            for h in (0,2):
                ba,no=acorde(i,h)
                for k in no: s.n(1,k,c*4+h,2.02,46+(18 if full else 0))
                s.n(4,ba,c*4+h,1.9,60+(18 if full else 0))
    def canta(txt,c0,v,octs,ch=0):
        for n,b,d in mel(txt,c0*4-1):
            for o in octs: s.n(ch,p(n)+o,b,d*.98,v)
    canta(VERSO,2,74,[12]); canta(VERSO,10,78,[12]); canta(VERSO,10,58,[0],2)
    canta(ESTR,18,92,[12,24]); canta(ESTR,18,78,[0],2); canta(ESTR,18,66,[12],1)
    s.save("A-vals-de-las-velas-piano")
def vals_fiesta():
    nb=28; s=S(nb*4*60/(TM-POP))
    s.prog(0,0,88,50,45); s.prog(1,61,92,74,55); s.prog(2,56,88,84,55); s.prog(3,32,108,60,25); s.prog(5,66,78,44,50); s.prog(9,0,92,64,40)
    # 0-3 intro ritmica, 4-11 verso saxo, 12-19 estribillo saxo, 20-27 verso con trompeta, 28-38 estribillo entero + cierre
    fin=39
    for c in range(fin+1):
        i=(c-4)%8 if c<36 else (c-36)+4; full=c>=28; b0=c*4
        if c==fin:
            for k in (53,57,60,65,69,74): s.n(1,k,b0,3.5,112)
            for k in (41,53,57,60,62): s.n(0,k,b0,3.5,100)
            s.n(3,29+12,b0,3,110); s.n(9,49,b0,4,115); s.n(9,36,b0,1,115); break
        for b in range(4):
            ba,no=acorde(i,b); w=[ba,no[1]-12,no[2]-12,no[0]-12+(2 if b==3 else 0)][b]
            s.n(3,w,b0+b,.92,88+(10 if full else 0))
            s.n(9,51,b0+b,.3,58+(10 if full else 0))
            if b in(1,3): s.n(9,51,b0+b+.66,.2,44); s.n(9,44,b0+b,.2,60); s.n(9,38,b0+b,.2,(72 if full else 38))
            if full: s.n(9,36,b0+b,.2,62)
        for b in ((0.66,2.66) if c%2 else (1,2.66)):
            for k in acorde(i,b)[1]: s.n(0,k,b0+b,.35,62)
        if full:
            for b in (1.66,3):
                for k in acorde(i,b)[1]: s.n(1,k+12 if k<55 else k,b0+b,.28,84)
        if c in (3,11,19,27,35):
            for j,b in enumerate((2,2.33,2.66,3,3.33,3.66)): s.n(9,38 if j<3 else 45,b0+b,.2,70+j*7)
        if c in (4,12,20,28,36): s.n(9,49,b0,3,92)
    def canta(txt,c0,ch,v,octs):
        for n,b,d in mel(txt,c0*4-1):
            if b%1==.5: b+=.16;d=.32
            elif d==1.5: d=1.6
            for o in octs: s.n(ch,p(n)+o,b,d*.92,v)
    canta(VERSO,4,5,84,[0]); canta(ESTR,12,5,88,[0]); canta(VERSO,20,2,82,[0]); canta(VERSO,20,5,66,[-0])
    canta(ESTR,28,2,104,[12]); canta(ESTR,28,1,92,[0]); canta(ESTR,28,5,88,[0])
    cola=" ".join(VERSO.split()[15:]); canta("D5:1 "+cola,36,2,108,[12]); canta("D5:1 "+cola,36,1,96,[0])
    s.save("B-vals-de-las-velas-fiesta")
def alegre():
    nb=24; s=S(nb*4*60/(TM-POP))
    s.prog(0,24,95,48,45); s.prog(1,11,74,84,60); s.prog(2,9,70,90,70); s.prog(3,33,100,64,20); s.prog(4,48,58,64,80); s.prog(5,25,80,86,40); s.prog(9,0,95,64,45)
    pr=['F','C7','Dm','Bb']; fin=34
    A1=[(69,0,.5),(72,.5,.5),(77,1,1),(76,2.5,.5),(77,3,1),(76,4,1.5),(72,5.5,.5),(67,6,1.5),(69,8,.5),(72,8.5,.5),(77,9,1),(79,10.5,.5),(81,11,1),(77,12,1.5),(74,13.5,.5),(70,14,1.5)]
    for c in range(fin+1):
        ba,no=CH[pr[c%4]]; b0=c*4; full=c>=24
        if c==fin:
            for k in (53,57,60,65,69): s.n(0,k,b0,4,95); s.n(4,k,b0,4,80)
            s.n(3,41,b0,4,100); s.n(9,49,b0,4,95); s.n(9,36,b0,1,105); s.n(2,89,b0,3,80); s.n(1,77,b0,3,90); break
        no12=[k+12 for k in no]
        for b,v in ((0,82),(1,66),(1.5,60),(2.5,64),(3,74),(3.5,58)):
            for j,k in enumerate(no12): s.n(0,k,b0+b+j*.02,.45,v)
            if full:
                for j,k in enumerate(no): s.n(5,k,b0+b+j*.02,.5,v)
        if c>=4:
            for b in (0,1.5,2,3.5): s.n(3,ba if b!=3.5 else ba+7,b0+b,.5 if b%1 else 1.2,88)
        if c>=4:
            s.n(9,36,b0,.3,90); s.n(9,36,b0+2,.3,84)
            for b in(1,3): s.n(9,39,b0+b,.2,78); 
        if c>=8:
            for b in range(8): s.n(9,54 if b%2 else 70,b0+b/2,.2,46)
        if full:
            for b in(0,1,2,3): s.n(9,36,b0+b,.3,92)
            for b in(1,3): s.n(9,38,b0+b,.2,84)
            for k in no12: s.n(4,k,b0,4,62)
        if c in(23,): 
            for j in range(8): s.n(9,38,b0+2+j/4,.2,56+j*7)
        if c in(4,8,16,24,32): s.n(9,49,b0,3,72)
    for c0 in range(8,36,4):
        if c0 in (12,): continue
        for k,b,d in (A1 if c0<32 else A1[:7]):
            s.n(1,k,c0*4+b,d,78 if c0<24 else 98)
            if c0>=24: s.n(2,k+12,c0*4+b,d,66)
    s.save("C-alegre-ukelele")
random.seed(27); vals_suave(); vals_fiesta(); alegre()
