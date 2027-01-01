"""wtime.py - checks in a rendered draft that every word lands on its spoken frame and that every stretched word really stretches
Usage:  python wtime.py draft.mp4 words.json
words.json = the file written by make_data.py (o = planned frame, x y = ink centre, w = ink width, z = size, c = dark or light text)
Prints per word: planned frame, frames after it at which the word is 30 / 50 / 80 % visible, and for stretched words the width at +5 +10 +20 +40 frames in % of the final width.
Words covered by a slide, a zoom or another word measure wrong: check those by eye. Needs opencv-python and numpy."""
import cv2,numpy as np,json,sys
# ===================== SETTINGS (edit these) =====================
EARLY,LATE=-1,4      # a word is reported when it is half visible more than this many frames before / after its planned frame
# =================================================================
if len(sys.argv)<3: sys.exit(__doc__)
sys.stdout.reconfigure(encoding='utf-8')
W,H=540,960; D=json.load(open(sys.argv[2],encoding='utf-8')); cap=cv2.VideoCapture(sys.argv[1]); I=[]
while True:
    ok,f=cap.read()
    if not ok: break
    I.append(cv2.cvtColor(cv2.resize(f,(W,H),interpolation=cv2.INTER_AREA),cv2.COLOR_BGR2GRAY).astype(np.float32))
if not I: sys.exit('cannot read the video '+sys.argv[1])
print('frames',len(I)); frame=lambda n:I[min(max(n,0),len(I)-1)]
def ink(im,b,dark):   # how much every pixel of the box differs from its ground
    c=im[b[1]:b[3],b[0]:b[2]]; m=np.percentile(c,90 if dark else 10); return np.clip((m-c) if dark else (c-m),6,None)-6
def cross(v,l):
    for i in range(1,len(v)):
        if v[i-1]<l<=v[i]: return i-1+(l-v[i-1])/(v[i]-v[i-1])
    return None
bad=0
for w in D:
    o=int(round(w['o'])); x,y,ww,z=w['x']/2,w['y']/2,w['w']/2,w['z']/2; dark=w['c']=='dark'
    b=[int(max(4,x-ww*.55-6)),int(max(0,y-z*.62)),int(min(W-4,x+ww*.55+6)),int(min(H,y+z*.62))]
    N=list(range(o-6,o+13)); v=np.array([ink(frame(n),b,dark).mean() for n in N]); base=v[:3].min(); top=np.median(v[13:17])
    if top-base<1: t=[None]*3
    else: t=[cross((v-base)/(top-base),l) for l in (.3,.5,.8)]
    t=[None if q is None else round(float(q)-6,1) for q in t]; flag='' if t[1] is not None and EARLY<=t[1]<=LATE else '  <-- CHECK'; bad+=bool(flag)
    line=f"S{w['s']:02d} {w['t']} | planned {o} | 30/50/80%: {t}"
    if '\u0640' in w['h']:
        r=[]
        for d in (5,10,20,40):
            q=ink(frame(o+d),[b[0],int(max(0,y-z*.45)),b[2],int(min(H,y+z*.45))],dark).max(axis=0); c=np.where(q>.5*q.max())[0] if q.max()>20 else []
            r.append(f'+{d}:{round(100*(c[-1]-c[0]+1)/ww)}%' if len(c) else f'+{d}:-')
        line+=' | width '+' '.join(r)
    print(line+flag)
print(len(D),'words,',bad,'to check')
