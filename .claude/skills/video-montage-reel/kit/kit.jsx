// KIT: imports the files and builds the shared pieces (presenter, light beam, smoke, dust). Run it once per project, before the scenes.
#include "data.jsx"
#include "rk.jsx"
// ===================== SETTINGS (edit these) =========================================================
// paths are relative to RK.root (top of rk.jsx). A picture or video that is missing is replaced by a colour-bars placeholder of the size given here.
var FILES={
 presenter:'footage/presenter.mp4', matte:'footage/presenter_matte.mp4',   // 1920x1080; the matte is white on the person, black around
 voice:'audio/voice.wav', music:'audio/music_sfx.wav',                     // voice already cut (silences removed), music and effects in one file
 stills:[['chain',960,992],['rug',1080,1920],['table',1080,1920],['pot',1080,1920],['dunes',1080,640],['card_pot',726,820],['card_phone',726,900],['seal',1200,1200],['rings',1400,1400],['wall',1700,2100]], // assets/NAME.png
 seqs:[['door_seq','assets/door/d_0000.png',1700,2100,1],['spheres_seq','assets/spheres/s_0000.png',1080,1920,2],['coins_seq','assets/coins/c_0000.png',1080,1920,3]]   // image sequences at 30 fps
};
// =====================================================================================================
(function(){
 var F='05 Footage',a=FILES.stills,q=FILES.seqs,i;
 RK.imp(FILES.presenter,'presenter',F,0,[1920,1080,120]);RK.imp(FILES.matte,'presenter_matte',F,0,[1920,1080,120]);
 for(i=0;i<a.length;i++)RK.imp('assets/'+a[i][0]+'.png',a[i][0],F,0,[a[i][1],a[i][2],0]);
 for(i=0;i<q.length;i++)RK.imp(q[i][1],q[i][0],F,30,[q[i][2],q[i][3],q[i][4]]);
 RK.imp(FILES.voice,'voice','06 Audio');RK.imp(FILES.music,'music_sfx','06 Audio');
})();
// ---- PRESENTER: whole reel, cut exactly like the voice; drop it anywhere at reel time 0 --------------------
(function(){
 var c=RK.comp('KIT Presenter',0,RKD.len,'03 Kit',1920,1080),A=RKD.audio,n=A.src_offset_s.length,i;
 for(i=n-1;i>=0;i--){var t0=A.cuts_s[i],t1=(i<n-1)?A.cuts_s[i+1]:RKD.len/30,st=t0-A.src_offset_s[i],q;
  var m=c.layers.add(RK.find('presenter_matte')),f=c.layers.add(RK.find('presenter'));f.moveAfter(m);f.audioEnabled=false;
  m.name='matte '+(i+1);f.name='cut '+(i+1);var L=[m,f];for(q=0;q<2;q++){L[q].startTime=st;L[q].inPoint=t0;L[q].outPoint=t1;}
  f.setTrackMatte(m,TrackMatteType.LUMA);
 }
 var g=RK.solid(c,'B&W Grade',[255,255,255]);g.adjustmentLayer=true;RK.fx(g,'ADBE Tint',{1:[0,0,0],2:[1,1,1]},'B&W');RK.fx(g,'ADBE Easy Levels2',{3:0,4:.804,5:.835,6:.133,7:1},'Tone'); // adjust Tone to your footage
})();
// ---- BEAM: fan of light shafts ---------------------------------------------------------------------------
(function(){
 var c=RK.comp('KIT Beam',0,RKD.len,'03 Kit'),i,W=[[210,9900,3,.85],[90,9900,11,.5]];RK.solid(c,'Base',[0,0,0]);
 for(i=0;i<2;i++){var s=RK.solid(c,'Shafts '+(i+1),[0,0,0]);RK.mask(s,RK.rectPts(200,-200,880,2100),[260,0]);
  RK.fx(s,'ADBE Fractal Noise',{4:165,5:-26,9:false,11:W[i][0],12:W[i][1],16:2,28:W[i][2]},'Streaks').property(24).expression='time*22';
  RK.fx(s,'ADBE Tint',{1:[0,0,0],2:[.80,.77,.74]},'Warm');RK.fx(s,'ADBE Corner Pin',{1:[400,-60],2:[606,-60],3:[90,1500],4:[960,1500]},'Fan');RK.fx(s,'ADBE Gaussian Blur 2',{1:9},'Soft');s.blendingMode=BlendingMode.SCREEN;RK.P(s,'op').setValue(W[i][3]*100);}
 var core=RK.solid(c,'Core Glow',[150,144,138]);RK.mask(core,[[430,-80],[590,-80],[740,1150],[300,1150]],[120,240]);core.blendingMode=BlendingMode.SCREEN;RK.P(core,'op').setValue(30);
 var v=RK.solid(c,'Fade Down',[0,0,0]);RK.fx(v,'ADBE Ramp',{1:[540,60],2:[1,1,1],3:[540,1330],4:[0,0,0],5:1},'Falloff');v.blendingMode=BlendingMode.MULTIPLY;
})();
// ---- SMOKE and DUST ------------------------------------------------------------------------------------------
(function(){
 var c=RK.comp('KIT Smoke',0,RKD.len,'03 Kit');var s=RK.solid(c,'Smoke',[0,0,0]);var e=RK.fx(s,'ADBE Fractal Noise',{1:4,2:4,4:190,5:-22,10:300,16:7,28:4},'Smoke');e.property(24).expression='time*38';e.property(13).expression='[540+time*30,960-time*120]';
 RK.fx(s,'ADBE Tint',{1:[0,0,0],2:[.50,.485,.47]},'Tone');RK.fx(s,'ADBE Gaussian Blur 2',{1:4},'Soft');
 var d=RK.comp('KIT Dust',0,RKD.len,'03 Kit'),i,sd=7;function rnd(){sd=(sd*16807)%2147483647;return sd/2147483647;}
 var l=RK.shape(d,'Dust',0,0);l.motionBlur=false;for(i=0;i<46;i++){var r=1.6+rnd()*3.2,g=RK.ell(l,'p'+i,0,0,r*2,r*2,[235,228,220],25+rnd()*65);var x=rnd()*1080,y=rnd()*2100,vx=(rnd()-.5)*26,vy=-(14+rnd()*42),ph=rnd()*6;g.property('ADBE Vector Transform Group').property('ADBE Vector Position').expression='x='+x.toFixed(1)+'+time*('+vx.toFixed(1)+')+Math.sin(time*1.3+'+ph.toFixed(2)+')*14;y='+y.toFixed(1)+'+time*('+vy.toFixed(1)+');[x,((y%2100)+2100)%2100-60]';}
 RK.fx(l,'ADBE Gaussian Blur 2',{1:1.6},'Soft');
})();
"KIT ok "+app.project.numItems+(RK.missing.length?" | missing files: "+RK.missing.join(", "):"")
