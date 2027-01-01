// Example scenes with placeholder text. Settings (project folder, font) are at the top of rk.jsx. Run kit.jsx once before this file.
#include "data.jsx"
#include "kpaths.jsx"
#include "rk.jsx"
// S11 red: presenter, pattern ghost
(function(){var c=RK.scene(11);var bg=RK.solid(c,'Red',RK.C.redbg);bg.inPoint=RK.fr(517);var cam=RK.cam(c,11),w=RK.words(11),i;
 var g=RK.ghost(c,'أحمر',700,555,900,[224,46,92],50,cam,512,560,-90,1150);RK.keys(RK.P(g,'op'),[[512,0,RK.LIN],[522,50]]);
 var s=RK.presenter(c,cam,1.4646,-628,631);RK.keys(RK.P(s,'pos'),[[516,[-586,631],RK.LIN],[526,[-628,631],RK.LIN],[535,[-673,630],RK.LIN],[560,[-690,630]]]);RK.keys(RK.P(s,'op'),[[509,0,RK.LIN],[515,100]]);
 for(i=0;i<w.length;i++)RK.word(c,w[i],RK.C.white,cam);RK.bloom(c,30,16);RK.vignette(c,22,[70,0,16]);RK.done(c);})();
// S12 dark: coffee pot and cup, steam
(function(){var c=RK.scene(12),cam=(RK.dark(c,40),RK.cam(c,12)),w=RK.words(12),i;
 var fr=RK.shape(c,'Table Front',0,0,cam);RK.fill(RK.path(fr,'front',[[-300,1525],[1400,1682],[1400,2300],[-300,2300]],true),[44,39,35]);
 var d=RK.place(c,RK.find('pot'),'POT ON TABLE',516,932,93.6,cam);RK.fx(d,'ADBE Tile',{4:150,5:140,6:true},'Extend Table');d.blendingMode=BlendingMode.LIGHTEN;RK.tone(d,.64,.92,.01);RK.fadeBottom(c,1640,2020,RK.C.black,cam);
 var k=RK.kit(c,'KIT Smoke',34,BlendingMode.SCREEN,cam);RK.ellMask(k,785,920,45,170,90);RK.P(k,'op').setValue(30);
 for(i=0;i<w.length;i++)RK.word(c,w[i],RK.C.white,cam);RK.bloom(c,30,32);RK.vignette(c,35,[0,0,0]);RK.done(c);})();
// S13 dark: pool of light, wax seal falls on it, impact ring
(function(){var c=RK.scene(13),cam=(RK.dark(c,50),RK.cam(c,13)),w=RK.words(13),i;
 RK.ghost(c,'الختم',620,510,560,[62,50,50],20,cam,594,682,110);
 var p=RK.solid(c,'POOL',[80,77,73]);RK.ellMask(p,535,1236,335,285,130);RK.par(p,cam);
 var b=RK.kit(c,'KIT Beam',62,BlendingMode.SCREEN,cam);
 var g=RK.nul(c,'SEAL Fall',540,1364);RK.par(g,cam);RK.keys(RK.P(g,'scale'),[[637,[262,262],[.5,0,.8,.8]],[648,[99,99],RK.COUT],[652,[100,100]]]);
 var sh=RK.shape(c,'Seal Shadow',545,1240,g);RK.ell(sh,'s',0,0,520,480,[0,0,0]);RK.fx(sh,'ADBE Gaussian Blur 2',{1:60,3:false},'Soft');RK.keys(RK.P(sh,'op'),[[640,0,RK.LIN],[648,60]]);
 var s=RK.place(c,RK.find('seal'),'WAX SEAL',540,1224,50,g);RK.P(s,'scale').setValue([53.3,47.9]);RK.tone(s,1.34);RK.keys(RK.P(s,'op'),[[636,0,RK.LIN],[638,100]]);s.inPoint=RK.fr(636);
 var r=RK.shape(c,'IMPACT RING',537,1224,cam),e=RK.ell(r,'ring',0,0,1000,1000);RK.stroke(e,[225,220,214],6);r.inPoint=RK.fr(647);RK.keys(RK.P(r,'scale'),[[647,[44,44],RK.EXPO],[664,[89,89]]]);RK.keys(RK.P(r,'op'),[[647,80,RK.LIN],[651,42,RK.LIN],[658,0]]);
 for(i=0;i<w.length;i++)RK.word(c,w[i],RK.C.white,cam);RK.bloom(c,30,32);RK.vignette(c,40,[0,0,0]);RK.done(c);})();
// the picture cut comes 4 frames after the voice cut (frame 766 -> 771): hold the picture, then jump back to real time
RK.pres14=function(c,cam){var s=RK.presenter(c,cam,1.418,-474,667);RK.keys(RK.P(s,'pos'),[[672,[-541,660],RK.IO],[696,[-470,667]]]);s.timeRemapEnabled=true;var tr=s.property('ADBE Time Remapping'),a=RK.fr(766),b=RK.fr(771),va=tr.valueAtTime(a,false),vb=tr.valueAtTime(b,false);tr.setValueAtTime(a,va);tr.setValueAtTime(b,vb);tr.setValueAtTime(RK.fr(770),va);return s;};
// S14 paper: presenter, first text block swaps for the second
(function(){var c=RK.scene(14),cam=(RK.paper(c),RK.cam(c,14)),w=RK.words(14),i;
 RK.disc(c,cam,540,1136,470);RK.pres14(c,cam);RK.header(c,cam,'3',262);
 for(i=0;i<w.length;i++)RK.word(c,w[i],RK.C.ink,cam);RK.pvig(c);RK.done(c);})();
RK.edge(14,function(c,cam){RK.pres14(c,cam);});
// S15 paper: two cards, "better" stamps over them, phone fades back
(function(){var c=RK.scene(15),cam=(RK.paper(c),RK.cam(c,15)),w=RK.words(15),i;RK.header(c,cam,'3',253);
 var r=RK.shape(c,'RED CARD',761,654,cam);RK.rect(r,'red',0,0,468,523,0,RK.C.card);r.label=1;RK.keys(RK.P(r,'pos'),[[789,[761,688],RK.EXPO],[809,[822,620]]]);r.inPoint=RK.fr(788);
 var a=RK.place(c,RK.find('card_pot'),'CARD POT',761,654,64.2,cam);RK.shadow(a,32,14,44);
 var b=RK.place(c,RK.find('card_phone'),'CARD PHONE',314,1336,64.1,cam);RK.shadow(b,32,14,44);RK.keys(RK.P(b,'op'),[[789,100,RK.IO],[799,72]]);
 // cards land: late settle from below, then the pot card lifts as the red one slides out
 RK.keys(RK.P(a,'pos'),[[766,[761,808],RK.COUT],[787,[761,688],RK.EXPO],[807,[761,654]]]);RK.keys(RK.P(a,'rot'),[[766,4,RK.COUT],[788,0]]);RK.keys(RK.P(b,'pos'),[[768,[314,1486],RK.COUT],[790,[314,1336]]]);RK.keys(RK.P(b,'rot'),[[768,-4,RK.COUT],[790,0]]);
 for(i=0;i<w.length;i++)RK.word(c,w[i],w[i].red?RK.C.redtx:RK.C.ink,cam);RK.pvig(c);RK.done(c);})();
// S16 dark: the table again
(function(){var c=RK.scene(16),cam=(RK.dark(c,40),RK.cam(c,16)),w=RK.words(16),i;RK.table(c,cam);RK.keys(RK.P(RK.kit(c,'KIT Beam',70,BlendingMode.SCREEN,cam),'op'),[[816,8,RK.IO],[838,62]]);RK.kit(c,'KIT Dust',22,BlendingMode.SCREEN);
 for(i=0;i<w.length;i++)RK.word(c,w[i],RK.C.white,cam);RK.bloom(c,30,36);RK.vignette(c,40,[0,0,0]);RK.done(c);})();
// S17 dark: red disc under a rain of coins
(function(){var c=RK.scene(17),cam=(RK.dark(c,50),RK.cam(c,17)),w=RK.words(17),i;
 var dk=RK.disc(c,cam,540,966,433,[158,4,40]);RK.keys(RK.P(dk,'scale'),[[846,[84,84],RK.COUT],[868,[100,100]]]);
 var k=RK.place(c,RK.find('coins_seq'),'COINS',540,960,118,cam);k.startTime=RK.fr(846);k.timeRemapEnabled=true;var tr=k.property('ADBE Time Remapping'),KT=[[846,0],[870,24],[895,49],[909,63]],q;for(q=0;q<4;q++)tr.setValueAtTime(RK.fr(KT[q][0]),KT[q][1]/30);tr.removeKey(tr.numKeys);k.inPoint=0;k.outPoint=c.duration;RK.tone(k,.84);RK.keys(RK.P(k,'scale'),[[846,[238,238],RK.COUT],[872,[118,118]]]);RK.keys(RK.P(k,'op'),[[846,0,RK.LIN],[849,100]]);
 for(i=0;i<w.length;i++)RK.word(c,w[i],RK.C.white,cam);RK.bloom(c,28,24);RK.vignette(c,35,[0,0,0]);RK.done(c);})();
// S18 dark portrait, strike through the word
(function(){var c=RK.scene(18),cam=(RK.dark(c,60),RK.cam(c,18)),w=RK.words(18),i;
 var s=RK.presenter(c,cam,1.2157,-474,301);RK.tone(s,.62,.92,0);RK.fadeBottom(c,1120,1420,RK.C.black,cam);
 for(i=0;i<w.length;i++)RK.word(c,w[i],RK.C.white,cam);RK.strike(c,cam,-160,1260,1425,13,912,917);
 RK.bloom(c,30,32);RK.vignette(c,35,[0,0,0]);RK.done(c);})();
// S19 paper: closing portrait
(function(){var c=RK.scene(19),cam=(RK.paper(c),RK.cam(c,19)),w=RK.words(19),i;
 RK.disc(c,cam,540,1133,486);RK.presenter(c,cam,1.194,-456,654);RK.header(c,cam,'4',249);
 for(i=0;i<w.length;i++)RK.word(c,w[i],w[i].red?RK.C.redtx:RK.C.ink,cam);RK.pvig(c);RK.done(c);})();
"S1119 ok"
