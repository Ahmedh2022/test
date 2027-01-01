import sys,json
sys.path.insert(0,'/home/user/test/.claude/skills/video-montage-reel/tools')
import kpath as K, uharfbuzz as hb
from fontTools.ttLib import TTFont
from fontTools.pens.basePen import BasePen
F={}
def font(w):
    if w not in F:
        p={'r':'fonts/a0.ttf','b':'fonts/a1.ttf'}[w]; t=TTFont(p); assert t['head'].unitsPerEm==1000
        F[w]=(t,hb.Font(hb.Face(hb.Blob.from_file_path(p))),t.getGlyphSet())
    return F[w]
class Pen(BasePen):   # TrueType quadratics -> cubic contours, same shape kpath.beziers returns
    def __init__(s,gs): super().__init__(gs); s.out=[]
    def _moveTo(s,p): s.v=[list(p)]; s.i=[[0,0]]; s.o=[[0,0]]
    def _lineTo(s,p): s.v.append(list(p)); s.i.append([0,0]); s.o.append([0,0])
    def _curveToOne(s,a,b,e):
        s.o[-1]=[a[0]-s.v[-1][0],a[1]-s.v[-1][1]]; s.v.append(list(e)); s.i.append([b[0]-e[0],b[1]-e[1]]); s.o.append([0,0])
    def _closePath(s):
        v,i,o=s.v,s.i,s.o
        if len(v)>1 and abs(v[0][0]-v[-1][0])<.5 and abs(v[0][1]-v[-1][1])<.5: i[0]=i[-1]; v.pop(); i.pop(); o.pop()
        s.out.append((v,i,o))
def beziers(gs,name):
    p=Pen(gs); gs[name].draw(p); return p.out
K.font=font; K.beziers=beziers
def warp(C2,a,b,f):   # only dots/marks travel rigidly: anything crossing the baseline stroke stretches
    m=lambda x: x if x<=a else (a+(x-a)*f if x<b else x-(b-a)*(1-f)); r=[]
    for v,i,o in C2:
        ys=[p[1] for p in v]; xs=[p[0] for p in v]
        if max(ys)-min(ys)<260 and not (min(ys)<40<max(ys) and max(xs)>a and min(xs)<b):
            d=m((min(xs)+max(xs))/2)-(min(xs)+max(xs))/2; r.append(([[p[0]+d,p[1]] for p in v],i,o)); continue
        r.append(([[m(p[0]),p[1]] for p in v],[[m(p[0]+t[0])-m(p[0]),t[1]] for p,t in zip(v,i)],[[m(p[0]+t[0])-m(p[0]),t[1]] for p,t in zip(v,o)]))
    return r
K.warp=warp
def path(C,dx):
    d=''
    for v,i,o in C:
        d+=f'M{v[0][0]+dx:.0f} {-v[0][1]:.0f}'
        for k in range(len(v)):
            p,q=v[k],v[(k+1)%len(v)]
            d+=f'C{p[0]+o[k][0]+dx:.0f} {-p[1]-o[k][1]:.0f} {q[0]+i[(k+1)%len(v)][0]+dx:.0f} {-q[1]-i[(k+1)%len(v)][1]:.0f} {q[0]+dx:.0f} {-q[1]:.0f}'
        d+='Z'
    return d
def word(txt,w):
    if '\u0640' in txt:
        C,a,b,adv=K.kash(txt,w); span=b-a
        plain=K.shape(txt.replace('\u0640',''),w)[2]
        f0=max(.25,1-(adv-plain)/span); f1=1+420/span; k=(f1-f0)*span
        return dict(a=path(K.warp(C,a,b,f0),k*.15),d=path(K.warp(C,a,b,f1),0),w=round(adv+(f1-1)*span))
    g,gs,adv=K.shape(txt,w)
    C=[([[p[0]+x,p[1]+y] for p in v],i,o) for n,x,y,c,ad in g for v,i,o in beziers(gs,n)]
    return dict(d=path(C,0),w=round(adv))
# [start, ground, object, [[weight, size, colour, [(word, spoken time)]]]]
def L(wt,sz,col,s): return [wt,sz,col,[(x.rsplit('@',1)[0],float(x.rsplit('@',1)[1])) for x in s.split('|')]]
S=[
[0,'paper','',[L('r',72,'ink','تعرف@0.05'),L('b',128,'ink','عباس@0.6|محمود@0.85'),L('b',200,'red','العقـاد؟@1.1')]],
[2.62,'black','pen',[L('r',76,'white','الكاتب@2.7|المصري@3.4'),L('b',230,'white','الكبيـر@3.8')]],
[4.34,'paper','stack',[L('r',76,'ink','له@4.34|أكثر@5.25|من@5.6'),L('b',250,'red','100@5.8'),L('b',180,'ink','مؤلـف@6.1')]],
[6.58,'black','',[L('r',100,'white','عظيم@6.62|عظيم@7.18'),L('b',230,'white','عظيـم@7.68'),L('r',76,'white','هذا@8.0|الرجل@8.22')]],
[8.62,'paper','cap',[L('r',84,'ink','وما@8.65|درس@9.4'),L('b',220,'ink','يـا@9.8|دوب@10.0')]],
[11.55,'black','',[L('r',60,'white','طيب..@11.6|هذا@12.4|البني@12.7|آدم@13.0|قالوا@13.4|له@14.0'),L('b',120,'white','كيف@14.1|أصبحت@14.3'),L('b',200,'white','كاتـبًا؟@14.6')]],
[15.04,'paper','book',[L('r',76,'ink','بكتاب@15.05|اسمه@15.5'),L('b',170,'red','«أنا»@15.7'),L('r',64,'ink','أو@15.9'),L('b',104,'ink','ساعات@16.4|بين@16.7|الكتـب@16.8')]],
[17.32,'black','',[L('r',72,'white','حكوا@17.35|له@18.0|كيف@18.15|صرت@18.35|كاتب@18.6'),L('b',128,'white','عباس@19.0|محمود@19.6'),L('b',200,'white','العقـاد@20.1')]],
[20.58,'paper','cap',[L('r',64,'ink','لما@20.6|سألوه@20.8|ليه@21.3|ما@21.65|عمل@21.75'),L('b',150,'ink','الدكتـوراه@21.85'),L('r',68,'red','قالهم:@22.3|مين@22.5|بده@22.65'),L('b',96,'red','يناقشني@22.85|فيها؟@23.1')]],
[24.3,'black','',[L('b',230,'white','طبـعًا@24.35'),L('r',90,'white','شوف@26.7')]],
[28.86,'paper','question',[L('r',72,'ink','سألوه..@28.9|فقالوا@29.9|له@30.4'),L('b',132,'ink','إنت@30.6|مين@30.8|صنع@31.0'),L('b',170,'red','منـك@31.3|كاتب؟@31.5')]],
[31.92,'black','',[L('r',62,'white','قال:@31.95|لما@32.2|كنت@32.5|في@32.7|المرحلة@32.75|الابتدائية@33.0'),L('b',104,'white','كنت@33.8|أكتب@34.5|موضوع@34.7'),L('b',220,'white','تعبيـر@35.1')]],
[35.52,'black','lantern',[L('r',84,'white','فمرَّ@35.55|علينا@36.3'),L('b',130,'white','الإمام@36.6'),L('b',170,'white','محمـد@36.9|عبده@37.3')]],
[38.8,'paper','note',[L('r',90,'ink','فمسك@38.85'),L('b',230,'red','الدفتـر@39.45')]],
[39.9,'black','',[L('r',90,'white','قال:@39.95'),L('b',170,'white','حريٌّ@40.15|بصاحب@40.55'),L('r',90,'white','هذا@41.2'),L('b',220,'white','القلـم@41.35')]],
[41.8,'paper','pen',[L('r',90,'ink','أن@41.85|يخرج@41.95'),L('b',180,'ink','كاتبًا@42.3'),L('b',220,'red','كبيـرًا@42.7')]],
[43.1,'black','',[L('r',84,'white','وأعطاه@43.15|الدفتر@43.5'),L('b',170,'white','وراح..@43.9'),L('b',130,'white','بس@44.25')]],
[45.45,'paper','question',[L('b',150,'ink','شو@45.5|تتوقع؟@46.6'),L('r',80,'ink','ولد@47.0|كان@47.2|يكتب@47.35'),L('b',140,'red','صف@47.6|ثالـث@47.8')]],
[48.1,'black','',[L('b',130,'white','نص@48.15'),L('b',240,'white','عـادي@49.0')]],
[49.5,'paper','',[L('r',80,'ink','بس@49.55|شو@50.7|عملت@50.85'),L('b',140,'ink','كلمة@51.2'),L('b',170,'red','محمـد@51.5|عبده؟@51.9')]],
[52.3,'red','',[L('r',110,'white','صنعت@52.35|لنا@53.6'),L('b',260,'white','العقـاد@53.9')]],
[54.4,'black','',[L('b',200,'white','فجّرت@54.45'),L('b',140,'white','مفاعل@55.7|نـووي@56.1')]],
[56.5,'paper','',[L('r',90,'ink','شكرًا@56.55'),L('b',140,'ink','مين؟@57.2'),L('b',230,'red','العقـاد@57.5')]],
[58.0,'black','book',[L('r',100,'white','صاحب@58.05'),L('b',190,'white','العبقـريات@59.6')]],
[61.85,'paper','stack',[L('b',120,'ink','عبقرية@61.9|عائشة@62.8'),L('b',120,'ink','عبقرية@63.1|محمد@63.6'),L('b',120,'ink','عبقرية@64.1|عمر@64.6'),L('b',150,'red','عبقـرية..@64.95')]],
[67.85,'black','',[L('b',170,'white','عبقرية..@67.9'),L('b',220,'white','واو!@68.7')]],
[68.9,'paper','book',[L('r',76,'ink','عشان@68.95|هيك@70.4|نقول@70.6|للناس@70.8'),L('b',170,'ink','المفـردات@71.4'),L('b',230,'red','رصيـد@72.1')]],
[72.6,'black','',[L('b',160,'white','جماعة،@72.65'),L('r',100,'white','في@73.7|شارع@73.8'),L('b',230,'white','كامـل@74.15')]],
[74.5,'paper','door',[L('r',72,'ink','في@74.55|مصر@74.65|في@75.0|مدينة@75.1|نصر@75.5'),L('r',80,'ink','اسمه@75.7'),L('b',160,'red','عباس@76.0|العقـاد@76.35')]],
[76.7,'black','',[L('r',90,'white','آه@76.75|طبعًا@77.05'),L('b',130,'white','العقاد@77.45'),L('b',130,'white','عباس@78.5|محمود@79.1'),L('b',220,'white','العقـاد@79.5')]],
[80.15,'paper','',[L('b',130,'ink','مش@80.2|أي@80.9|واحد@81.0'),L('r',90,'ink','عشان@81.4|هيك@81.6|نقول@81.8'),L('b',230,'red','للنـاس@82.05')]],
[82.4,'black','',[L('r',100,'white','مفرداتك@82.45'),L('b',190,'white','مهمـة@83.1'),L('b',190,'white','تبنيـك@83.55'),L('r',90,'white','أو@84.05'),L('b',190,'white','تهدمـك@84.7')]],
]
for s in S:
    for l in s[3]: l[3]=[dict(t=t,**word(x,l[0])) for x,t in l[3]]
open('data.js','w').write('window.S='+json.dumps(S,ensure_ascii=False))
print('ok',len(S))
