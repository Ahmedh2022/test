"""kpath.py - stretched Arabic words (kashida) as ONE vector outline, no masks and no joint.
Usage:  python kpath.py words.json kpaths.jsx
words.json = list of {s: scene, t: name, h: text with tatweel, f: weight, z: size, w: final ink width in px, K: optional px gained while stretching}
Needs: fonttools, uharfbuzz, opencv-python, numpy, and an .otf (CFF) Arabic font."""
import json,cv2,numpy as np,uharfbuzz as hb,os,sys,glob
from fontTools.ttLib import TTFont
from fontTools.pens.recordingPen import DecomposingRecordingPen
# ===================== SETTINGS (edit these) =====================
FONT_DIR=os.environ.get('REEL_FONT_DIR','')   # folder that holds the font files; empty = search the system font folders
FONT_FILE='thmanyahsans-{weight}.otf'         # file name pattern; weight = Black, Bold, Medium, Regular, Light
# =================================================================
def font_path(weight):
    name=FONT_FILE.format(weight=weight); L=os.environ.get
    dirs=[FONT_DIR] if FONT_DIR else [os.path.join(L('LOCALAPPDATA',''),'Microsoft','Windows','Fonts'),os.path.join(L('WINDIR','C:/Windows'),'Fonts'),os.path.expanduser('~/Library/Fonts'),'/Library/Fonts',os.path.expanduser('~/.local/share/fonts'),'/usr/share/fonts']
    for d in dirs:
        hit=[q for q in glob.glob(os.path.join(d,'**','*'),recursive=True) if os.path.basename(q).lower()==name.lower()]
        if hit: return hit[0]
    sys.exit(f'Font file {name} not found. Install the font or set FONT_DIR / FONT_FILE at the top of kpath.py')
C={}
def font(st):
    if st in C: return C[st]
    p=font_path(st); t=TTFont(p)
    if 'CFF ' not in t or t['head'].unitsPerEm!=1000: sys.exit(f'{os.path.basename(p)}: this tool reads .otf fonts with CFF outlines and 1000 units per em')
    f=hb.Font(hb.Face(hb.Blob.from_file_path(p))); C[st]=(t,f,t.getGlyphSet()); return C[st]
def shape(txt,st):
    t,f,gs=font(st); b=hb.Buffer(); b.add_str(txt); b.guess_segment_properties(); hb.shape(f,b,{}); x=0; g=[]; o=t.getGlyphOrder()
    for i,p in zip(b.glyph_infos,b.glyph_positions): g.append((o[i.codepoint],x+p.x_offset,p.y_offset,txt[i.cluster],p.x_advance)); x+=p.x_advance
    return g,gs,x
# one-outline kashida: the word stays a single vector path, only the points inside the kashida move. No masks, no joint.
def beziers(gs,name):  # contours as AE shapes: vertices + relative in/out tangents (font units, y up)
    pen=DecomposingRecordingPen(gs); gs[name].draw(pen); out=[]; v=i=o=None
    for op,a in pen.value:
        if op=='moveTo': v=[list(a[0])]; i=[[0,0]]; o=[[0,0]]
        elif op=='lineTo': v.append(list(a[0])); i.append([0,0]); o.append([0,0])
        elif op=='curveTo':
            c1,c2,e=a; o[-1]=[c1[0]-v[-1][0],c1[1]-v[-1][1]]; v.append(list(e)); i.append([c2[0]-e[0],c2[1]-e[1]]); o.append([0,0])
        elif op in('closePath','endPath'):
            if len(v)>1 and abs(v[0][0]-v[-1][0])<.5 and abs(v[0][1]-v[-1][1])<.5: i[0]=i[-1]; v.pop(); i.pop(); o.pop()
            out.append((v,i,o))
    return out
def kash(txt,st,lo=.28):
    """returns contours in font units, the kashida span [a,b] and the width it can lose at the start"""
    g,gs,adv=shape(txt,st); s=.25; W=int(adv*s)+80; H=420; base=[q[0] for q in shape(txt.replace('\u0640',''),st)[0]]
    n=[]
    for q in g:
        if q[3]=='\u0640' or 'ashida' in q[0] or q[0] not in base: n.append(q)
        else: base.remove(q[0])
    x0,x1=min(q[1] for q in n)*s+40,max(q[1]+q[4] for q in n)*s+40
    body=[(v,i,o) for nm,x,y,c,ad in g for v,i,o in [([[p[0]+x,p[1]+y] for p in v],i,o) for v,i,o in beziers(gs,nm)] if max(p[1] for p in v)-min(p[1] for p in v)>260]  # no dots
    im=draw(body,s,W,H,40,290)>127; th=[]
    for x in range(W):
        y=np.where(im[:,x])[0]; th.append(y[-1]-y[0]+1 if len(y) and y[-1]-y[0]+1==len(y) else 999)
    thin=np.percentile([q for q in th[int(x0):int(x1)] if q>12] or [40],12); best=(0,0); st0=None
    for x in range(int(x0),int(x1)+1):
        ok=x<int(x1) and th[x]<=thin*1.4
        if ok and st0 is None: st0=x
        if not ok and st0 is not None:
            if x-st0>best[1]-best[0]: best=(st0,x)
            st0=None
    if best[1]-best[0]<2: raise ValueError(f'{txt}: no clean kashida span found, move the tatweel or add one more')
    a,b=(best[0]-40)/s,(best[1]-40)/s; C2=[]
    for name,x,y,c,ad in g:
        for v,i,o in beziers(gs,name): C2.append(([[p[0]+x,p[1]+y] for p in v],i,o))
    return C2,a,b,adv
def warp(C2,a,b,f):  # f = kashida length factor; everything right of it slides
    m=lambda x: x if x<=a else (a+(x-a)*f if x<b else x-(b-a)*(1-f)); r=[]
    for v,i,o in C2:
        ys=[p[1] for p in v]
        if max(ys)-min(ys)<260:  # dots and diacritics keep their shape and only travel
            xs=[p[0] for p in v]; c=(min(xs)+max(xs))/2; d=m(c)-c; r.append(([[p[0]+d,p[1]] for p in v],i,o)); continue
        V=[[m(p[0]),p[1]] for p in v]; r.append((V,[[m(p[0]+t[0])-m(p[0]),t[1]] for p,t in zip(v,i)],[[m(p[0]+t[0])-m(p[0]),t[1]] for p,t in zip(v,o)]))
    return r
def draw(C2,s,W,H,ox,oy,ss=3):
    im=np.zeros((H*ss,W*ss),np.uint8); P=[]
    for v,i,o in C2:
        pts=[]
        for k in range(len(v)):
            p,q=np.array(v[k]),np.array(v[(k+1)%len(v)]); c1,c2=p+o[k],q+i[(k+1)%len(v)]
            for u in np.linspace(0,1,14)[:-1]: pts.append((1-u)**3*p+3*(1-u)**2*u*c1+3*(1-u)*u*u*c2+u**3*q)
        P.append(np.array(pts))
    acc=np.zeros((H*ss,W*ss),np.int32)
    for p in P:
        m=np.zeros((H*ss,W*ss),np.uint8); cv2.fillPoly(m,[np.round((p*[s,-s]+[ox,oy])*ss).astype(np.int32)],1); ar=np.sum(p[:,0]*np.roll(p[:,1],-1)-np.roll(p[:,0],-1)*p[:,1]); acc+=m.astype(np.int32)*(1 if ar>0 else -1)
    return cv2.resize(((acc!=0)*255).astype(np.uint8),(W,H),interpolation=cv2.INTER_AREA)

def word(h,st,size,width=None,K=None,lo=.25,left=.15):
    """both ends of the stretch in px, y down, x=0 on the ink centre of the FINAL word.
    width = wanted final ink width, K = px gained while stretching (default: starts from the word's normal form without kashida), lo = shortest allowed kashida, left = share of the move given to the left part"""
    C2,a,b,adv=kash(h,st); s=size/1000.; bx=lambda C:(min(p[0] for v,i,o in C for p in v),max(p[0] for v,i,o in C for p in v),min(p[1] for v,i,o in C for p in v),max(p[1] for v,i,o in C for p in v))
    x0,x1,y0,y1=bx(C2); f1=1. if width is None else max(lo,1+(width/s-(x1-x0))/(b-a)); K=K if K else (adv-shape(h.replace('\u0640',''),st)[2])*s+(f1-1)*(b-a)*s; f0=min(f1,max(lo,f1-K/s/(b-a))); A,B=warp(C2,a,b,f0),warp(C2,a,b,f1); x0,x1,y0,y1=bx(B); cx,cy=(x0+x1)/2,(y0+y1)/2; k=(f1-f0)*(b-a)
    R=lambda C,d:[[[[round((p[0]-cx+d)*s,2),round((cy-p[1])*s,2)] for p in v],[[round(q[0]*s,2),round(-q[1]*s,2)] for q in i],[[round(q[0]*s,2),round(-q[1]*s,2)] for q in o]] for v,i,o in C]
    return dict(a=R(A,k*left),b=R(B,0),w=round((x1-x0)*s,1),k=round(k*s,1))
def extent(txt,st,size):
    """ink box of a normal word in px: left, right (from the text origin) and the height of the ink centre above the baseline"""
    g,gs,adv=shape(txt,st); P=[(p[0]+x,p[1]+y) for n,x,y,c,a in g for v,i,o in beziers(gs,n) for p in v]; s=size/1000.
    X=[p[0] for p in P]; Y=[p[1] for p in P]; return min(X)*s,max(X)*s,(min(Y)+max(Y))/2*s
if __name__=='__main__':
    if len(sys.argv)<3: sys.exit(__doc__)
    sys.stdout.reconfigure(encoding='utf-8')
    D=json.load(open(sys.argv[1],encoding='utf-8')); O={f"{w['s']}|{w['t']}":word(w['h'],w['f'],w['z'],w.get('w'),w.get('K')) for w in D if '\u0640' in w['h']}
    open(sys.argv[2],'w',encoding='utf-8-sig').write('// generated by kpath.py: stretched words as single outlines\nvar RKK='+json.dumps(O,ensure_ascii=True)+';\n'); print(len(O),'words',{k:(v['w'],v['k']) for k,v in O.items()})
