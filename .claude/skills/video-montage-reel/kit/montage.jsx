// MONTAGE: places the scene comps, slides them, crossfades the zooms, one static footer per scene
#include "data.jsx"
#include "kpaths.jsx"
#include "rk.jsx"
// ===================== SETTINGS (edit these for every reel; the values below belong to the example) ===
var M={
 order:[1,2,3,4,5,6,8,7,9,10,11,12,13,14,15,16,17,18,19],   // stacking, first = lowest. Here S07 sits over S08: its door opening is a hole
 paper:{1:1,2:1,6:1,14:1,15:1,19:1},                     // scenes with a light ground (dark footer)
 fades:[[3,139,142,100,0],[4,141,146,0,100],[8,311,318,0,100],[10,453,458,0,100],[11,508,512,0,100],[17,845,850,0,100],[18,904,907,0,100]],   // zoom cuts: [scene, from, to, opacity, opacity]
 out:{3:143,7:322,9:458,10:518,16:850,17:908},               // scene: last frame it stays visible (zoom cuts only)
 edges:{1:66,14:112},                                        // scenes whose cut-out presenter slides over the next paper: px he gets ahead of the paper (needs RK.edge in the scene file)
 smoke:true,                                                 // example only: one smoke layer shared by S04 and S05
 spill:[[284,100],[298,0],[319,0],[326,100],[446,100],[460,0],[506,0],[522,100]]   // red corner light: [frame, opacity], empty list = none
};
// =====================================================================================================
(function(){var c=RK.comp('MONTAGE',0,RKD.len,'01 Master'),k,i,L={},X=RK.W,Y=RK.H,G=[RK.GX,RK.GY];RK.solid(c,'Black',RK.C.black);
 for(i=0;i<M.order.length;i++){k=M.order[i];var s=RKD.scenes[k],l=c.layers.add(RK.find(RK.sc(k)));L[k]=l;l.name=RK.sc(k);l.startTime=s.ext[0]/30;l.motionBlur=true;l.label=M.paper[k]?5:8;
  var p=RK.P(l,'pos');p.dimensionsSeparated=true;var ex=[0,0,0,0],K={x:[],y:[]},j; // ex = L T R B overscan that stays visible
  for(j=0;j<RKD.trans.length;j++){var t=RKD.trans[j],dim=t.axis==='x'?X:Y,mid=dim/2,off=t.dir*t.D*dim,gap=(t.D-1)*dim/2;
   if(t.b===k){K[t.axis].push([t.t0,mid-off,t.bez],[t.t1,mid,RK.LIN]);ex[t.axis==='x'?(t.dir>0?2:0):(t.dir>0?3:1)]=gap;}
   if(t.a===k){K[t.axis].push([t.t0,mid,t.bez],[t.t1,mid+off,RK.LIN]);ex[t.axis==='x'?(t.dir>0?0:2):(t.dir>0?1:3)]=Math.min(gap+75,(t.axis==='x'?RK.GX:RK.GY)-2);}}
  if(K.x.length)RK.keys(l.property('ADBE Transform Group').property('ADBE Position_0'),K.x);if(K.y.length)RK.keys(l.property('ADBE Transform Group').property('ADBE Position_1'),K.y);
  RK.mask(l,RK.rectPts(G[0]-ex[0],G[1]-ex[1],G[0]+X+ex[2],G[1]+Y+ex[3]),0);}
 // presenter over the next paper during a sideways slide: the EDGE comp takes over from the presenter layer inside the scene and runs a little ahead
 for(i=0;i<RKD.trans.length;i++){var T=RKD.trans[i],E=M.edges[T.a];if(E===undefined||T.axis!=='x')continue;var n=RK.sc(T.a)+' EDGE',g=c.layers.add(RK.find(n)),a=RK.find(RK.sc(T.a)),f0=Math.floor(T.t0);g.name=n;g.startTime=RKD.scenes[T.a].ext[0]/30;g.audioEnabled=false;g.motionBlur=true;g.label=11;
  RK.org=0;RK.P(g,'pos').dimensionsSeparated=true;RK.keys(g.property('ADBE Transform Group').property('ADBE Position_0'),[[T.t0,X/2,T.bez],[T.t1,X/2+T.dir*(T.D*X+E),RK.LIN]]);g.moveBefore(L[T.b]);g.inPoint=f0/30;g.outPoint=Math.ceil(T.t1+1)/30;a.layer('PRESENTER').outPoint=(f0-a.displayStartFrame)/30;}
 for(i=0;i<M.fades.length;i++){var F=M.fades[i];RK.keys(RK.P(L[F[0]],'op'),[[F[1],F[3],RK.LIN],[F[2],F[4]]]);}
 for(k in M.out)if(M.out.hasOwnProperty(k))L[k].outPoint=M.out[k]/30;
 if(M.smoke){var sm=RK.kit(c,'KIT Smoke',70,BlendingMode.SCREEN);sm.name='SMOKE S04-S05';sm.inPoint=174/30;sm.outPoint=240/30;RK.ellMask(sm,860,420,420,420,460);RK.keys(RK.P(sm,'pos'),[[174,[540,1880],RK.LIN],[186,[540,1800],RK.IO],[204,[540,960],RK.LIN],[214,[540,950],[.567,0,.218,1]],[243,[1700,950]]]);RK.keys(RK.P(sm,'op'),[[174,0,RK.IO],[186,70,RK.LIN],[204,70,RK.LIN],[214,42]]);}
 var pl=RK.solid(c,'PAPER LIGHT',[255,255,255]);pl.blendingMode=BlendingMode.MULTIPLY;RK.fx(pl,'ADBE Ramp',{1:[470,760],2:[1,1,1],3:[1240,2140],4:[.925,.922,.912],5:2},'Falloff');
 if(M.spill.length){var rs=RK.solid(c,'RED SPILL',[24,0,3]),sk=[];RK.ellMask(rs,1170,230,330,520,520);rs.blendingMode=BlendingMode.SCREEN;for(i=0;i<M.spill.length;i++)sk.push([M.spill[i][0],M.spill[i][1],RK.LIN]);RK.keys(RK.P(rs,'op'),sk);}
 // footers
 for(i=0;i<M.order.length;i++){k=M.order[i];var f=RK.text(c,RKD.foot,'Medium',25,M.paper[k]?RK.C.ink:[214,209,200],'Footer '+RK.sc(k));RK.ink(f,540,1857);RK.P(f,'op').setValue(M.paper[k]?80:70);f.inPoint=L[k].inPoint;f.outPoint=L[k].outPoint;f.label=0;
  f.setTrackMatte(L[k],TrackMatteType.ALPHA);L[k].enabled=true;
  var d=RK.fx(f,'ADBE Motion Blur',{},'Slide Blur'),V='var L=thisComp.layer("'+RK.sc(k)+'").transform,x=Math.abs(L.xPosition.velocity),y=Math.abs(L.yPosition.velocity);';
  d.property(1).expression=V+'x>y?90:0';d.property(2).expression=V+'Math.max(x,y)/30*.22';}
 return c;})();
"MONTAGE ok"
