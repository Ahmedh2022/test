// Example scenes with placeholder text. Settings (project folder, font) are at the top of rk.jsx. Run kit.jsx once before this file.
#include "data.jsx"
#include "kpaths.jsx"
#include "rk.jsx"
// S04 dark close-up, smoke dissolve, a red strike draws right -> left through the last word
(function(){var c=RK.scene(4),cam=(RK.dark(c,40),RK.cam(c,4)),w=RK.words(4),i;
 RK.ghost(c,'الصورة',620,520,760,[62,42,42],30,cam,134,227,60);
 var s=RK.presenter(c,cam,1.045,-442,710);RK.tone(s,.86,.95,0);RK.fadeBottom(c,1290,1680,RK.C.black,cam);
 RK.kit(c,'KIT Dust',22,BlendingMode.SCREEN);
 RK.strike(c,cam,170,850,1650,32,185,192).name='RED STRIKE';
 for(i=0;i<w.length;i++)RK.word(c,w[i],RK.C.white,cam);
 RK.bloom(c,30,32);RK.vignette(c,35,[0,0,0]);RK.done(c);})();
// S05 smoke, red horizon, dunes
(function(){var c=RK.scene(5);RK.dark(c,30);var cam=RK.cam(c,5),w=RK.words(5),i;
 var r=RK.solid(c,'Red Horizon',[96,8,26]);RK.mask(r,RK.rectPts(-200,1060,1280,2300),[0,620]);RK.P(r,'op').setValue(56);RK.par(r,cam);
 RK.kit(c,'KIT Dust',25,BlendingMode.SCREEN);
 var bd=RK.solid(c,'Behind Dunes',[24,15,17]);RK.mask(bd,RK.rectPts(-200,1270,1280,1700),[0,70]);RK.P(bd,'op').setValue(55);RK.par(bd,cam);
 var d=RK.place(c,RK.find('dunes'),'DUNES',540,1506,125,cam);d.motionBlur=true;RK.tone(d,.87,1,.03);
 for(i=0;i<w.length;i++)RK.word(c,w[i],RK.C.white,cam);RK.bloom(c,30,34);RK.vignette(c,30,[0,0,0]);RK.done(c);})();
// S06 paper: rings grow with the counter
(function(){var c=RK.scene(6),cam=(RK.paper(c),RK.cam(c,6)),w=RK.words(6),i;RK.header(c,cam,'2',256);
 var g=RK.nul(c,'RINGS Grow',546,1118);RK.par(g,cam);RK.keys(RK.P(g,'scale'),[[229,[7,7],[.25,.6,.4,1]],[256,[30,30],[.45,0,.35,1]],[277,[100,100]]]);
 var t=RK.place(c,RK.find('rings'),'RINGS',546,1118,63,g);RK.shadow(t,30,16,50);
 var dot=RK.disc(c,g,546,1118,26,RK.C.redbg,'Core Dot');RK.keys(RK.P(dot,'op'),[[257,100,RK.LIN],[262,0]]);
 var n=RK.text(c,'100','Black',318,[250,249,246],'COUNTER'),p=n.property('ADBE Text Properties').property('ADBE Text Document'),C=[[258,'23'],[261,'32'],[263,'49'],[266,'68'],[268,'82'],[270,'90'],[272,'96'],[274,'98'],[276,'100']];
 RK.ink(n,546,1118);for(i=0;i<C.length;i++){var d=p.value;d.text=C[i][1];p.setValueAtTime(RK.fr(C[i][0]-.5),d);}n.inPoint=RK.fr(258);RK.par(n,g);RK.keys(RK.P(n,'op'),[[258,0,RK.LIN],[262,100]]);RK.shadow(n,38,8,30);
 for(i=0;i<w.length;i++)RK.word(c,w[i],w[i].red?RK.C.redtx:RK.C.ink,cam);RK.pvig(c);RK.done(c);})();
// S07 wall: words pressed in the plaster, the door opens, the camera goes through it
(function(){var c=RK.scene(7),z=RK.nul(c,'CAM Push Door',540,1540),w=RK.words(7),i;
 var ZK=[[300,100],[303,100.4],[305,102.4],[307,106],[309,112.8],[311,124],[313,146],[315,185],[317,247],[319,345],[321,500]],zk=[];for(i=0;i<ZK.length;i++)zk.push([ZK[i][0],[ZK[i][1],ZK[i][1]],RK.LIN]);RK.keys(RK.P(z,'scale'),zk);RK.keys(RK.P(z,'pos'),[[296,[462,1540],RK.LIN],[300,[472,1540],RK.LIN],[304,[504,1538],RK.LIN],[307,[520,1526],RK.LIN],[309,[538,1526],RK.LIN],[311,[548,1524],RK.LIN],[313,[554,1538],RK.LIN],[315,[542,1540]]]);
 var d=RK.place(c,RK.find('door_seq'),'DOOR',540,950,100,z);d.startTime=RK.fr(302);d.timeRemapEnabled=true;d.inPoint=0;d.outPoint=c.duration;RK.tone(d,.86);RK.keys(RK.P(d,'op'),[[311,100,RK.LIN],[315,0]]);
 var wl=RK.place(c,RK.find('wall'),'WALL',540,950,100,z);RK.tone(wl,1.36,.95);var ws=RK.solid(c,'Wall Right Shade',[176,176,174]);ws.blendingMode=BlendingMode.MULTIPLY;ws.preserveTransparency=true;RK.mask(ws,RK.rectPts(760,-400,1600,2400),[620,0]);var wf=RK.solid(c,'Wall Floor Shade',[120,120,118]);wf.blendingMode=BlendingMode.MULTIPLY;wf.preserveTransparency=true;RK.mask(wf,RK.rectPts(-400,1660,1480,2400),[0,420]);var tw=RK.solid(c,'Wall Top Shade',[96,95,92]);tw.blendingMode=BlendingMode.MULTIPLY;RK.mask(tw,RK.rectPts(-400,-400,1480,430),[0,520]);RK.P(tw,'op').setValue(62);
 for(i=0;i<w.length;i++){var l=RK.text(c,w[i].h,w[i].f,w[i].z,[34,32,30]);RK.ink(l,w[i].x,w[i].y);RK.par(l,z);RK.fx(l,'ADBE Drop Shadow',{1:[.86,.85,.82],2:90,3:150,4:4,5:3},'Lit Lip');RK.reveal(l,w[i].o,w[i].z);RK.fx(l,'ADBE Gaussian Blur 2',{1:3,3:false},'Pressed Edge');RK.P(l,'op').expression='value*.94';l.label=9;}
 RK.vignette(c,45,[60,58,54]);RK.done(c);})();
// S08 / S16 share the table under the beam
(function(){var c=RK.scene(8),cam=(RK.dark(c,50),RK.cam(c,8)),w=RK.words(8),i;
 var t=RK.table(c,cam),b=RK.kit(c,'KIT Beam',80,BlendingMode.SCREEN,cam),du=RK.kit(c,'KIT Dust',25,BlendingMode.SCREEN);
 RK.keys(RK.P(b,'op'),[[330,80,RK.LIN],[338,62,RK.LIN],[343,40,RK.LIN],[352,32,RK.LIN],[362,8,RK.LIN],[368,0]]);
 RK.keys(RK.P(t,'op'),[[332,100,RK.LIN],[338,82,RK.LIN],[342,58,RK.LIN],[354,48,RK.LIN],[360,20,RK.LIN],[368,5]]);
 for(i=0;i<w.length;i++)RK.word(c,w[i],RK.C.white,cam);RK.bloom(c,30,36);RK.vignette(c,45,[0,0,0]);RK.done(c);})();
// S09 circular portrait, ring draws counter-clockwise, red ring overdraws it
(function(){var c=RK.scene(9),cam=(RK.dark(c,50),RK.cam(c,9)),w=RK.words(9),i,cx=540,cy=1005;
 var g1=RK.ghost(c,'اللحظات',560,560,560,[62,42,44],20,cam,354,440,-160),g2=RK.ghost(c,'تمتد',560,560,600,[62,42,44],20,cam,430,459,-60);RK.hide(g1,430,8);RK.keys(RK.P(g2,'op'),[[432,0,RK.LIN],[440,20]]);
 var pc=RK.comp('S09 Portrait',RKD.scenes[9].ext[0],RKD.scenes[9].ext[1],'02 Scenes',760,760),bg=RK.solid(pc,'Portrait BG',[98,98,94]);RK.fx(bg,'ADBE Ramp',{1:[430,330],2:[.36,.36,.345],3:[760,760],4:[.20,.20,.19],5:2},'BG Light');RK.tone(RK.presenter(pc,null,1.148,-266-160,632-625),.86);
 var m=RK.shape(pc,'Circle',380,380);RK.ell(m,'c',0,0,682,682,[255,255,255]);var pl=pc.layer('PRESENTER');pl.setTrackMatte(m,TrackMatteType.ALPHA);bg.setTrackMatte(m,TrackMatteType.ALPHA);
 var p=c.layers.add(pc);p.name='PORTRAIT';RK.P(p,'pos').setValue([cx,cy]);RK.par(p,cam);
 function ring(n,rgb,wd,f0,f1,bz){var l=RK.shape(c,n,cx,cy,cam),g=RK.ell(l,'ring',0,0,740,740);g.property('ADBE Vectors Group').addProperty('ADBE Vector Filter - Trim');RK.stroke(g,rgb,wd);var tr=l.property('ADBE Root Vectors Group').property(1).property('ADBE Vectors Group').property('ADBE Vector Filter - Trim');RK.keys(tr.property('ADBE Vector Trim Start'),[[f0,100,bz],[f1,0]]);l.inPoint=Math.max(0,RK.fr(f0));return l;}
 ring('RING White',[225,220,214],4,374,415,[.3,.2,.3,1]);ring('RING Red',[176,14,50],6,433,447,[.4,0,.4,1]);
 for(i=0;i<w.length;i++){var l=RK.word(c,w[i],RK.C.white,cam);if(w[i].out){var ob=RK.fx(l,'ADBE Gaussian Blur 2',{1:0,3:false},'Out Blur').property(1);ob.setValueAtTime(RK.fr(w[i].out[0]-.5),0);ob.setValueAtTime(RK.fr(w[i].out[0]+6),46);}}
 RK.bloom(c,24,20);RK.vignette(c,40,[0,0,0]);RK.done(c);})();
// S10 sphere network grows, red disc swallows the core and becomes the next background
(function(){var c=RK.scene(10),cam=(RK.dark(c,30),RK.cam(c,10)),w=RK.words(10),i,K=RKSEQ;
 var g=RK.nul(c,'NETWORK Spread',540,955);RK.par(g,cam);RK.keys(RK.P(g,'scale'),[[456,[70,70],RK.COUT],[470,[100,100]]]);
 var s=RK.place(c,RK.find('spheres_seq'),'SPHERES',540,960,100,g);s.startTime=0;s.timeRemapEnabled=true;var tr=s.property('ADBE Time Remapping');for(i=0;i<K.length;i++)tr.setValueAtTime(RK.fr(K[i][0]),K[i][1]/30);while(tr.numKeys>K.length){var q,rm=0;for(q=tr.numKeys;q>=1;q--){var hit=false,j;for(j=0;j<K.length;j++)if(Math.abs(tr.keyTime(q)-RK.fr(K[j][0]))<.001)hit=true;if(!hit){tr.removeKey(q);rm=1;break;}}if(!rm)break;}
 s.inPoint=RK.fr(456);s.outPoint=c.duration;
 var top=RK.solid(c,'Top Fade',RK.C.black);RK.mask(top,RK.rectPts(-300,-900,1380,430),[0,420]);RK.P(top,'op').setValue(86);RK.par(top,cam);
 for(i=0;i<3;i++)RK.word(c,w[i],RK.C.white,cam);
 var d=RK.disc(c,cam,540,956,357,[172,4,44],'RED DISC > next scene');RK.keys(RK.P(d,'scale'),[[484,[14,14],[.3,.35,.3,1]],[503,[100,100]]]);d.inPoint=RK.fr(484);
 RK.word(c,w[3],RK.C.white,cam);RK.bloom(c,26,26);RK.vignette(c,35,[0,0,0]);RK.done(c);})();
"S0410 ok"
