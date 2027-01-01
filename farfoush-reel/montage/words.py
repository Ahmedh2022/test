# scene table -> data.js (Arabic words as single outlines, stretched kashida). Run ../audio.py first.
import json, re
R = '/home/user/test'
exec(open(R+'/video-kit/montage/words.py', encoding='utf-8').read().split('# [start, ground')[0]
     .replace("'fonts/a0.ttf'", f"'{R}/video-kit/fonts/a0.ttf'").replace("'fonts/a1.ttf'", f"'{R}/video-kit/fonts/a1.ttf'"))
WORDS = json.loads(open('../timing.js', encoding='utf-8').read().split('const WORDS=')[1].split(';\n')[0])

def L(wt, sz, col, line, items):   # items: word index in the spoken line, or (index, text with kashida)
    out = []
    for it in items:
        i, txt = it if isinstance(it, tuple) else (it, WORDS[line][it][0])
        out.append(dict(t=WORDS[line][i][1], **word(txt, wt)))
    return [wt, sz, col, out]

S = [  # [start, ground, object, lines]
 [0,    'paper', 'phone',  [L('r',88,'ink',0,[0,1]),            L('b',220,'red',0,[(2,'الموبـايل؟')])]],
 [2.75, 'black', 'bulb',   [L('r',80,'white',0,[3,4,5]),        L('b',170,'white',0,[(6,'حاجـة'),7])]],
 [5.95, 'paper', 'hero',   [L('b',210,'ink',1,[0]),             L('b',210,'ink',1,[(1,'بيـكم')])]],
 [6.95, 'red',   'hero',   [L('r',100,'white',1,[2,3]),         L('b',270,'white',1,[(4,'فرفـوش')])]],
 [10.3, 'black', 'book',   [L('b',190,'white',2,[(0,'حكـايات')]), L('b',150,'white',2,[1])]],
 [12.0, 'paper', 'book',   [L('r',84,'ink',2,[2,3,4]),          L('b',170,'red',2,[5,(6,'صغـير')])]],
 [16.35,'black', 'heart',  [L('b',270,'white',3,[(0,'الصـدق')])]],
 [17.35,'paper', 'puzzle', [L('b',230,'ink',3,[(1,'والتعـاون')])]],
 [18.5, 'black', 'bubbles',[L('b',230,'white',3,[(2,'والنضـافة')])]],
 [19.6, 'paper', 'hero',   [L('r',100,'ink',3,[3]),             L('b',260,'red',3,[(4,'يحبـها')])]],
 [23.5, 'black', 'button', [L('b',220,'white',4,[(0,'اشتـرك')]), L('r',100,'white',4,[1,2])]],
 [25.15,'paper', 'hero',   [L('r',84,'ink',4,[3,4,5,6]),        L('b',270,'red',4,[(7,'حكـاية!')])]],
]
hero = open('../scene.html', encoding='utf-8').read()
hero = hero[hero.index('function hero('):hero.index('const bg=')]
open('data.js','w',encoding='utf-8').write('window.S='+json.dumps(S,ensure_ascii=False)+";\nconst INK='#2b2350';\n"+hero)
print('ok', len(S))
