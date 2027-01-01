// Example scenes with placeholder text. Settings (project folder, font) are at the top of rk.jsx. Run kit.jsx once before this file.
#include "data.jsx"
#include "kpaths.jsx"
#include "rk.jsx"
// S01 paper: header, red disc, presenter
(function(){var c=RK.scene(1),cam=(RK.paper(c),RK.cam(c,1)),w=RK.words(1),i;
 var dk=RK.disc(c,null,540,1132,486),D=[[0,111.9,1192],[1,109.05,1183],[2,107.8,1177],[3,107,1172],[4,106.4,1168],[6,105.55,1163],[9,105.3,1158],[12,105.05,1154],[16,104.75,1150],[20,104.5,1147],[26,104.3,1145],[32,104.1,1143],[60,104.7,1141],[86,106.7,1143.5]],ks=[],kp=[];for(i=0;i<D.length;i++){ks.push([D[i][0],[D[i][1],D[i][1]],RK.LIN]);kp.push([D[i][0],[538,D[i][2]],RK.LIN]);}RK.keys(RK.P(dk,'scale'),ks);RK.keys(RK.P(dk,'pos'),kp); // the disc settles faster than the camera
 RK.presenter(c,cam,1.20,-458,644);RK.header(c,cam,'1',249,null,0);
 for(i=0;i<w.length;i++)RK.word(c,w[i],w[i].red?RK.C.redtx:RK.C.ink,cam);RK.pvig(c);RK.done(c);})();
RK.edge(1,function(c,cam){RK.presenter(c,cam,1.20,-458,644);});
// S02 paper: picture card, a red card slides out from behind it
(function(){var c=RK.scene(2),cam=(RK.paper(c),RK.cam(c,2)),w=RK.words(2),i;
 RK.ghost(c,'صوت',640,640,430,RK.C.ink,8,cam,36,116,-70);RK.header(c,cam,'1',253);
 var r=RK.shape(c,'RED CARD',561,1077,cam);RK.rect(r,'red',0,0,617,735,0,RK.C.card);RK.keys(RK.P(r,'pos'),[[53,[561,1077],RK.EXPO],[80,[427,1024]]]);r.label=1;
 var kc=RK.comp('S02 Chain Card',RKD.scenes[2].ext[0],RKD.scenes[2].ext[1],'02 Scenes',960,992);RK.place(kc,RK.find('chain'),'chain',490,498,110,null);var k=RK.place(c,kc,'CHAIN CARD',561,1077,70.3,cam);RK.tone(k,1.08);RK.shadow(k,34,14,46);
 for(i=0;i<w.length;i++)RK.word(c,w[i],RK.C.ink,cam);RK.pvig(c);RK.done(c);})();
// S03 dark: a light beam falls on one object
(function(){var c=RK.scene(3),cam=(RK.dark(c,50),RK.cam(c,3)),w=RK.words(3),i;
 var fl=RK.solid(c,'Floor Light',[78,76,74]);RK.ellMask(fl,540,1400,520,330,420);RK.par(fl,cam);
 var rug=RK.place(c,RK.find('rug'),'RUG',540,960,96.6,cam);RK.mask(rug,[[190,960],[890,960],[1070,1840],[10,1840]],[110,130]);RK.tone(rug,.80,.82,.01);
 RK.keys(RK.P(RK.kit(c,'KIT Beam',80,BlendingMode.SCREEN,cam),'op'),[[86,8,RK.IO],[110,72]]);RK.kit(c,'KIT Dust',30,BlendingMode.SCREEN);
 for(i=0;i<w.length;i++)RK.word(c,w[i],RK.C.white,cam);
 RK.bloom(c,30,34);RK.vignette(c,45,[0,0,0]);RK.done(c);})();
"S0103 ok"
