"""make_data.py - the scene table of the example reel -> data.jsx (for After Effects) + words.json (for kpath.py and wtime.py)
Usage:  python make_data.py [output folder]
The text is neutral placeholder text and the timings are sample timings: for a new reel replace both with your own script and your own voice."""
import json,math,os,sys
# ===================== SETTINGS (edit these) =====================
TOOLS=os.environ.get('REEL_TOOLS') or os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','tools')   # folder of kpath.py
OUT=sys.argv[1] if len(sys.argv)>1 else '.'
LEN=989                                          # reel length in frames (30 fps)
HEAD=['اسم المتحدث','موضوع الريل']               # small header on the paper scenes (right, middle)
FOOT='اسم البرنامج · اسم القناة'                  # static footer
# =================================================================
sys.path.insert(0,TOOLS); sys.dont_write_bytecode=True
from kpath import extent
sys.stdout.reconfigure(encoding='utf-8')
EXPO=[.16,1,.3,1]; ZI=[.35,0,.25,1]; CIN=[.32,0,.67,0]; DR=.00078
# ---- scenes: t = [first, last frame], zin = [start, end, start scale, bezier], zout = [start, end, end scale, bezier], dr = camera drift per frame
SC={1:dict(t=[0,86],zin=[0,60,1.25,EXPO]),2:dict(t=[36,116]),3:dict(t=[79,146],zout=[128.6,146,2.0,CIN]),4:dict(t=[134,227],zin=[134,167,.5,ZI]),5:dict(t=[171,239]),6:dict(t=[217,307]),
7:dict(t=[287,322]),8:dict(t=[304,390],zin=[304,334,.3,[.5,0,.25,1]]),9:dict(t=[354,459],zout=[444,458,2.25,CIN]),10:dict(t=[446,518],zin=[446,478,.5,ZI],zout=[498,517,3.6,CIN]),11:dict(t=[502,560],zin=[502,533,.5,ZI]),
12:dict(t=[535,619]),13:dict(t=[564,682]),14:dict(t=[657,796]),15:dict(t=[757,841]),16:dict(t=[808,851],zout=[837,850,2.7,CIN]),17:dict(t=[840,909],zin=[845,868,.28,[.25,.46,.45,.94]],zout=[895,907,2.7,CIN]),18:dict(t=[898,941],zin=[898,919,.3,[.45,0,.2,1]]),19:dict(t=[918,989],dr=.00048)}
PAPER=(1,2,6,7,14,15,19)   # scenes with dark text on a light ground
# ---- text: (scene, baseline y, x, [words right to left]); x = centre of the line, or ('R', x) = its right edge
# word = (text, weight, size, frame it is spoken on, options): w = final width of a stretched word (put a tatweel where it may stretch), red = accent colour, out = [frame, length] fades out
T=[
(1,381,535,[('كل','Light',90,1),('فكرة','Light',90,4),('جيدة','Medium',90,16)]),
(1,598,540,[('تبدأ','Black',170,28),('بكلمــة','Black',170,37,dict(w=520,red=1))]),
(2,644,523,[('البدايـــة','Black',204,53,dict(w=640))]),
(2,1597,540,[('صوت','Regular',101,72),('واضح','Medium',101,76),('أولًا','Bold',101,84)]),
(3,495,540,[('ثم','Regular',85,100),('الإيقاع','Medium',85,104)]),
(3,763,535,[('مع النص','Black',200,114)]),
(3,928,529,[('يتحــرك','Black',105,134,dict(w=300))]),
(4,362,('R',974),[('ولكن','Light',86,146),('سرعة','Light',86,152)]),
(4,564,('R',970),[('النص','Black',152,160)]),
(4,714,('R',980),[('مع','Light',86,167),('الصورة','Bold',86,171)]),
(4,1474,540,[('ليست','Light',86,180)]),
(4,1683,510,[('صدفـــة','Black',185,184,dict(w=640))]),
(5,548,553,[('هي','Regular',84,197)]),
(5,756,534,[('محسوبـــة','Black',175,197,dict(w=777))]),
(5,922,596,[('بالفريم','Bold',101,209)]),
(6,425,540,[('ولذلك','Regular',88,227),('نقيس','Regular',88,242),('كل','Bold',88,250)]),
(6,604,529,[('حركــة','Black',152,254,dict(w=430))]),
(6,1743,560,[('مــرة','Black',171,279,dict(w=346,red=1))]),
(7,618,705,[('من خلف','Bold',114.6,296)]),
(7,628,330,[('الباب','Black',130.7,302)]),
(8,455,530,[('يظهر','Light',89,316),('لنا','Light',89,320)]),
(8,657,525,[('المشهـــد','Black',215,322,dict(w=840))]),
(8,806,540,[('الثاني','Bold',94,332),('على','Light',94,341),('نفس','Light',94,348)]),
(8,943,540,[('نبض','Medium',93,354),('الصوت','Black',90,360)]),
(9,452,540,[('كل','Light',88,374),('كلمة','Regular',88,380),('لها','Bold',88,382),('وقت','Bold',88,390)]),
(9,573,540,[('تظهر فيه','Light',89,401)]),
(9,1510,540,[('في','Regular',88,411,dict(out=[432,4])),('هذه','Light',88,414,dict(out=[432,4]))]),
(9,1676,527,[('اللحظات','Black',167,419,dict(out=[432,6]))]),
(9,1462,540,[('ثم','Light',94,436)]),
(9,1683,523,[('تمتـــد','Black',189,438,dict(w=560))]),
(10,408,540,[('وهنا','Light',90,458,dict(out=[502,6])),('تكبر','Light',90,471,dict(out=[502,6])),('أهم','Bold',90,474,dict(out=[502,6]))]),
(10,1030,530,[('تفاصيـــل','Black',200,487,dict(w=780,out=[507,6]))]),
(11,395,('R',980),[('هنا','Light',95,514),('مشهد','Black',93,520)]),
(11,656,590,[('أحمـــر','Black',240,528,dict(w=700))]),
(11,826,('R',911),[('واحد','Black',108,534)]),
(12,412,540,[('هنا','Light',95,550),('وقت','Light',95,554)]),
(12,664,511,[('قهــوة','Black',230,570,dict(w=600))]),
(13,392,540,[('ما هو','Light',90,593)]),
(13,588,532,[('الختــم','Black',197,596,dict(w=640))]),
(13,740,540,[('الذي','Light',96,620),('يجمع','Medium',97,626),('هذه','Light',96,637)]),
(13,1745,532,[('«الجملة»؟','Black',140,648)]),
(14,431,540,[('طبعًا','Light',93,671,dict(out=[730,6])),('نحن','Light',93,685,dict(out=[730,6]))]),
(14,605,532,[('نكتب النصــوص','Black',128,692,dict(w=860,out=[730,6]))]),
(14,428,540,[('ثم','Light',93,735),('كل','Medium',93,739),('جملة','Medium',93,751)]),
(14,628,543,[('تقــول','Black',188,754,dict(w=520))]),
(15,619,290,[('النص','Light',149,775)]),
(15,766,275,[('الأبسط','Black',127,781)]),
(15,1131,531,[('أفضـــل','Black',231,790,dict(w=760,red=1))]),
(15,1342,815,[('من هذا','Regular',114,800)]),
(15,1464,815,[('النص','Bold',134,805)]),
(16,539,538,[('هكذا','Regular',93,827)]),
(16,748,525,[('ببســاطة','Black',215,828,dict(w=820))]),
(17,428,540,[('كل','Light',149,849),('مشهد','Black',148,854)]),
(17,806,539,[('بعدها','Medium',114,876)]),
(17,1082,505,[('أسهـــل','Black',250,890,dict(w=780))]),
(18,1479,530,[('مستحيـــل','Black',205,906,dict(w=860))]),
(19,370,539,[('والآن','Light',92,933)]),
(19,560,540,[('جـــرّب','Black',145,935,dict(w=420)),('بنفسك','Black',142,940,dict(red=1))]),
]
W=[]
for k,base,at,line in T:
    row=[]
    for q in line:
        t,f,z,o=q[:4]; e=q[4] if len(q)>4 else {}; l,r,cy=extent(t,f,z); row.append((t,f,z,o,e,e.get('w',r-l),cy))
    gap=.36*min(q[2] for q in row); total=sum(q[5] for q in row)+gap*(len(row)-1); x=at[1] if isinstance(at,tuple) else at+total/2
    for t,f,z,o,e,w,cy in row:
        d=dict(s=k,t=t.replace('\u0640',''),h=t,f=f,z=z,x=round(x-w/2,1),y=round(base-cy,1),w=round(w,1),o=o,c='dark' if k in PAPER else 'light'); x-=w+gap
        for n in ('red','out'):
            if n in e: d[n]=e[n]
        if d['x']-w/2<40 or d['x']+w/2>1040: print('WIDE',k,d['t'],round(d['x']-w/2),round(d['x']+w/2))
        W.append(d)
# ---- slides: scenes a and b travel together as one piece: axis, direction, start, end, bezier x1 x2, distance (1 = one frame)
tr=[dict(a=a,b=b,axis=x,dir=d,t0=t0,t1=t1,bez=[x1,0,x2,1],D=D) for a,b,x,d,t0,t1,x1,x2,D in [
 (1,2,'x',1,39.9,80.8,.613,.222,1.165),(2,3,'y',-1,73.6,120.3,.652,.238,1.057),(4,5,'y',-1,171.7,225.3,.71,.13,1.1),(5,6,'x',1,209.7,249.2,.66,.113,1.155),
 (6,7,'x',1,281.6,310.8,.609,.271,1.139),(8,9,'x',1,354,394,.606,.25,1.246),(11,12,'x',-1,529.8,568,.58,.221,1.155),(12,13,'y',-1,567,616.4,.61,.194,1.057),
 (13,14,'x',1,652.1,687.8,.587,.259,1.164),(14,15,'x',1,754.1,796.6,.605,.247,1.15),(15,16,'y',-1,804.9,843.2,.579,.262,1.057),(18,19,'y',-1,912.1,951.5,.509,.2,1.225)]]
for k,v in SC.items():   # ext = how long the scene comp has to live, slides included
    e=list(v['t'])
    for t in tr:
        if t['b']==k: e[0]=min(e[0],math.floor(t['t0']))
        if t['a']==k: e[1]=max(e[1],math.ceil(t['t1'])+1)
    v['ext']=[e[0],min(LEN,e[1])]
# slide parallax: share of the slide added to [text, header, object]
PX={1:{'out':[.19,.08,0]},2:{'in':[.188,.05,-.10],'out':[.143,.06,.04]},3:{'in':[.20,0,.078]},4:{'out':[.08,0,.03]},5:{'in':[.01,0,-.02],'out':[.28,0,.148]},
 6:{'in':[.15,.045,0],'out':[.11,.024,.04]},8:{'out':[-.02,0,-.01]},9:{'in':[.045,0,-.025]},11:{'out':[.12,0,-.07]},12:{'in':[.069,0,0],'out':[.126,0,.01]},13:{'in':[.119,0,0],'out':[.114,0,.02]},
 14:{'in':[.15,.03,-.12],'out':[.125,.029,0]},15:{'in':[.02,-.03,-.035],'out':[.02,-.03,-.05]},16:{'in':[.27,0,0]},19:{'in':[.125,.028,.03]}}
# presenter footage, cut like the voice: cuts_s = where each piece starts in the reel, src_offset_s = where it starts in the source file (silences removed). Sample values.
AUDIO=dict(cuts_s=[0,4.5,10,16.9,22,25.55,30.3],src_offset_s=[.3,5.1,11.2,18.9,24.6,28.9,34.2])
SEQ=[[456,0],[462,5],[466,8],[470,10.5],[478,16],[488,27],[495,35]]   # S10: [reel frame, frame of the image sequence]
os.makedirs(OUT,exist_ok=True)
S=lambda D:{str(k):v for k,v in D.items()}
open(os.path.join(OUT,'data.jsx'),'w',encoding='utf-8-sig',newline='\n').write('// generated by make_data.py - do not edit by hand\nvar RKD='+json.dumps(dict(len=LEN,head=HEAD,foot=FOOT,scenes=S(SC),drift=DR,words=W,trans=tr,px=S(PX),audio=AUDIO),ensure_ascii=False,indent=0)+';\nvar RKSEQ='+json.dumps(SEQ)+';\n')
json.dump(W,open(os.path.join(OUT,'words.json'),'w',encoding='utf-8'),ensure_ascii=False,indent=0)
print(len(SC),'scenes',len(W),'words ->',os.path.abspath(OUT))
