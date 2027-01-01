// RK = Reel Kit: reusable After Effects builders for the "voice-led kinetic montage" style.
// All times are REEL FRAMES (0-based, 30 fps). Every scene comp has RK.org = its first reel frame.
var RK={};
// ===================== SETTINGS (edit these) =========================================================
RK.root='C:/my-reel/';        // project folder with assets/ footage/ audio/ renders/ - forward slashes, ends with a slash
RK.font='thmanyahsans-';      // PostScript name of the font without the weight: thmanyahsans-Black, -Bold, -Medium, -Regular, -Light
// =====================================================================================================
RK.fps=30; RK.W=1080; RK.H=1920;
RK.C={paper:[229,223,210],red:[166,14,46],card:[184,20,56],redtx:[186,20,54],redbg:[167,0,40],ink:[58,54,51],black:[20,16,16],blackR:[34,12,15],white:[246,243,238]};
RK.rgb=function(c){return [c[0]/255,c[1]/255,c[2]/255];};
RK.EXPO=[.16,1,.3,1]; RK.ZIN=[.35,0,.25,1]; RK.CIN=[.32,0,.67,0]; RK.COUT=[.33,1,.68,1]; RK.IO=[.65,0,.35,1]; RK.LIN=[.333,.333,.667,.667];
RK.fr=function(f,c){var o=(c&&c.rkOrg!==undefined)?c.rkOrg:RK.org;return (f-o)/RK.fps;};
RK.org=0;
RK.folder=function(n,par){var p=app.project,i;for(i=1;i<=p.numItems;i++){var it=p.item(i);if(it instanceof FolderItem&&it.name===n)return it;}var f=p.items.addFolder(n);if(par)f.parentFolder=par;return f;};
RK.find=function(n){var p=app.project;for(var i=1;i<=p.numItems;i++)if(p.item(i).name===n&&!(p.item(i) instanceof FolderItem))return p.item(i);return null;};
RK.kill=function(n){var it=RK.find(n);if(it)it.remove();};
RK.comp=function(n,t0,t1,folder,w,h){RK.kill(n);var c=app.project.items.addComp(n,w||RK.W,h||RK.H,1,(t1-t0)/RK.fps,RK.fps);c.displayStartFrame=t0;c.bgColor=[0,0,0];c.motionBlur=true;c.shutterAngle=180;c.shutterPhase=-90;if(folder)c.parentFolder=RK.folder(folder);RK.org=t0;return c;};
// scene comp: canvas is wider than the frame (GX/GY each side) so slides can travel further than one frame. Inside, everything keeps panel coordinates (0..1080, 0..1920); RK.done moves it all to the middle.
RK.GX=200;RK.GY=280;
RK.sc=function(k){return 'S'+(k<10?'0':'')+k;};
RK.scene=function(k){var e=RKD.scenes[k].ext;return RK.comp(RK.sc(k),e[0],e[1],'02 Scenes',RK.W+2*RK.GX,RK.H+2*RK.GY);};
RK.done=function(c){var i,z=c.layers.addNull(c.duration);z.name='ROOT';z.source.name='NULL';z.enabled=false;z.label=0;RK.P(z,'anc').setValue([0,0]);RK.P(z,'pos').setValue([0,0]);z.moveToEnd();for(i=1;i<=c.numLayers;i++){var l=c.layer(i);if(l.index!==z.index&&!l.parent)l.setParentWithJump(z);}RK.P(z,'pos').setValue([RK.GX,RK.GY]);return c;};
// presenter alone on a wider canvas: laid over the next scene during a slide so the shoulder is not cut by the scene edge
RK.edge=function(k,fn){var g=RK.GX,e=RKD.scenes[k].ext;RK.GX=620;var c=RK.comp(RK.sc(k)+' EDGE',e[0],e[1],'02 Scenes',RK.W+2*RK.GX,RK.H+2*RK.GY),cam=RK.cam(c,k);fn(c,cam);RK.done(c);RK.GX=g;return c;};
RK.wide=function(c){return c.width===RK.W+2*RK.GX;};
RK.missing=[]; // files that were not found: a colour-bars placeholder of the same name and size stands in for them (stub = [w,h,seconds], 0 seconds = still)
RK.imp=function(path,name,folder,seqFps,stub){var it=RK.find(name);if(it)return it;var f=new File(RK.root+path);
  if(!f.exists){RK.missing.push(path);if(!stub)return null;it=app.project.importPlaceholder(name,stub[0],stub[1],RK.fps,stub[2]||0);if(folder)it.parentFolder=RK.folder(folder);return it;}
  var o=new ImportOptions(f);if(seqFps){o.sequence=true;o.forceAlphabetical=false;}it=app.project.importFile(o);it.name=name;if(seqFps)it.mainSource.conformFrameRate=seqFps;if(it.hasVideo&&it.mainSource.hasAlpha){it.mainSource.alphaMode=AlphaMode.STRAIGHT;}if(folder)it.parentFolder=RK.folder(folder);return it;};
// ---- easing: one cubic-bezier between two keys -------------------------------------------------
RK.keys=function(prop,ks,c){ // ks=[[frame,value,bez-to-next],...]
  var i,d,n=ks.length,sp=(prop.propertyValueType===PropertyValueType.TwoD_SPATIAL||prop.propertyValueType===PropertyValueType.ThreeD_SPATIAL);
  for(i=0;i<n;i++)prop.setValueAtTime(RK.fr(ks[i][0],c),ks[i][1]);
  var dim=1; if(!sp&&(prop.value instanceof Array))dim=prop.value.length;
  function sub(a,b,k){var r=(typeof a==="number")?b-a:b[k]-a[k];return isNaN(r)?0:r;}
  function speed(a,b,dt,k){ if(sp){var s=0;for(var q=0;q<a.length;q++)s+=(b[q]-a[q])*(b[q]-a[q]);return Math.sqrt(s)/dt;} return sub(a,b,k)/dt; }
  if(sp)for(i=0;i<n;i++){var z=ks[i][1].length===3?[0,0,0]:[0,0];try{prop.setSpatialAutoBezierAtKey(i+1,false);prop.setSpatialContinuousAtKey(i+1,false);prop.setSpatialTangentsAtKey(i+1,z,z);}catch(e){}}
  for(i=0;i<n;i++){var ke=[],ks_=[];for(d=0;d<dim;d++){var inE=new KeyframeEase(0,33),outE=new KeyframeEase(0,33);
      if(i>0){var b=ks[i-1][2]||RK.LIN,dt=(ks[i][0]-ks[i-1][0])/RK.fps,v=speed(ks[i-1][1],ks[i][1],dt,d);var inf=Math.max(.1,Math.min(100,(1-b[2])*100));inE=new KeyframeEase((b[2]<1?(1-b[3])/(1-b[2]):0)*v,inf);}
      if(i<n-1){var b2=ks[i][2]||RK.LIN,dt2=(ks[i+1][0]-ks[i][0])/RK.fps,v2=speed(ks[i][1],ks[i+1][1],dt2,d);var inf2=Math.max(.1,Math.min(100,b2[0]*100));outE=new KeyframeEase((b2[0]>0?b2[1]/b2[0]:0)*v2,inf2);}
      ke.push(inE);ks_.push(outE);}
    prop.setInterpolationTypeAtKey(i+1,KeyframeInterpolationType.BEZIER,KeyframeInterpolationType.BEZIER);
    prop.setTemporalEaseAtKey(i+1,ke,ks_);}
  return prop;};
RK.P=function(l,n){return l.property('ADBE Transform Group').property({pos:'ADBE Position',scale:'ADBE Scale',op:'ADBE Opacity',rot:'ADBE Rotate Z',anc:'ADBE Anchor Point'}[n]);};
RK.fx=function(l,match,vals,name){var e=l.property('ADBE Effect Parade').addProperty(match);if(name)e.name=name;for(var k in vals){if(vals.hasOwnProperty(k))e.property(isNaN(k)?k:Number(k)).setValue(vals[k]);}return e;};
RK.span=function(l,a,b,c){l.inPoint=RK.fr(a,c);l.outPoint=RK.fr(b,c);};
RK.OS=1.42; // full-frame solids overscan
RK.solid=function(c,n,rgb,w,h){var b=RK.wide(c)&&!w,l=c.layers.addSolid(RK.rgb(rgb),n,w||(b?RK.W:c.width),h||(b?RK.H:c.height),1,c.duration);if(b){RK.P(l,'pos').setValue([RK.W/2,RK.H/2]);RK.P(l,'scale').setValue([RK.OS*100,RK.OS*100]);}return l;};
RK.isOS=function(l){return l.source&&l.source.mainSource instanceof SolidSource&&Math.abs(RK.P(l,'scale').value[0]-RK.OS*100)<.01;};
RK.os=function(p){return [540+(p[0]-540)/RK.OS,960+(p[1]-960)/RK.OS];};
RK.nul=function(c,n,x,y){var l=c.layers.addNull(c.duration);l.source.name='NULL';l.name=n;RK.P(l,'anc').setValue([x,y]);RK.P(l,'pos').setValue([x,y]);l.label=0;l.enabled=false;return l;};
RK.par=function(l,p){if(p)l.setParentWithJump(p);return l;};
RK.place=function(c,item,n,x,y,s,par){var l=c.layers.add(item);l.name=n;RK.P(l,'pos').setValue([x,y]);RK.P(l,'scale').setValue([s,s]);RK.par(l,par);l.motionBlur=true;return l;};
RK.mask=function(l,pts,feather,it,ot,exp){if(RK.isOS(l)){var q=[],qi=[],qo=[],n;for(n=0;n<pts.length;n++){q.push(RK.os(pts[n]));if(it){qi.push([it[n][0]/RK.OS,it[n][1]/RK.OS]);qo.push([ot[n][0]/RK.OS,ot[n][1]/RK.OS]);}}pts=q;if(it){it=qi;ot=qo;}feather=feather?[].concat(feather):0;if(feather)for(n=0;n<feather.length;n++)feather[n]/=RK.OS;if(feather&&feather.length===1)feather=feather[0];}var m=l.property('ADBE Mask Parade').addProperty('ADBE Mask Atom'),s=new Shape();s.vertices=pts;if(it){s.inTangents=it;s.outTangents=ot;}s.closed=true;m.property('ADBE Mask Shape').setValue(s);if(feather)m.property('ADBE Mask Feather').setValue([].concat(feather).length===2?feather:[feather,feather]);if(exp)m.property('ADBE Mask Offset').setValue(exp);return m;};
RK.rectPts=function(x0,y0,x1,y1){return [[x0,y0],[x1,y0],[x1,y1],[x0,y1]];};
RK.ellMask=function(l,cx,cy,rx,ry,feather){var k=.5523;return RK.mask(l,[[cx,cy-ry],[cx+rx,cy],[cx,cy+ry],[cx-rx,cy]],feather,[[-k*rx,0],[0,-k*ry],[k*rx,0],[0,k*ry]],[[k*rx,0],[0,k*ry],[-k*rx,0],[0,-k*ry]]);};
// ---- shapes ---------------------------------------------------------------------------------------
RK.shape=function(c,n,x,y,par){var l=c.layers.addShape();l.name=n;RK.P(l,'anc').setValue([0,0]);RK.P(l,'pos').setValue([x,y]);RK.par(l,par);l.motionBlur=true;return l;};
RK.grp=function(l,n){var g=l.property('ADBE Root Vectors Group').addProperty('ADBE Vector Group');if(n)g.name=n;return g;};
RK.fill=function(g,rgb,op){var f=g.property('ADBE Vectors Group').addProperty('ADBE Vector Graphic - Fill');f.property('ADBE Vector Fill Color').setValue(RK.rgb(rgb));if(op!==undefined)f.property('ADBE Vector Fill Opacity').setValue(op);return f;};
RK.stroke=function(g,rgb,w,op){var f=g.property('ADBE Vectors Group').addProperty('ADBE Vector Graphic - Stroke');f.property('ADBE Vector Stroke Color').setValue(RK.rgb(rgb));f.property('ADBE Vector Stroke Width').setValue(w);if(op!==undefined)f.property('ADBE Vector Stroke Opacity').setValue(op);return f;};
RK.rect=function(l,n,x,y,w,h,r,rgb,op){var g=RK.grp(l,n),s=g.property('ADBE Vectors Group').addProperty('ADBE Vector Shape - Rect');s.property('ADBE Vector Rect Size').setValue([w,h]);s.property('ADBE Vector Rect Position').setValue([x,y]);s.property('ADBE Vector Rect Roundness').setValue(r||0);if(rgb)RK.fill(g,rgb,op);return g;};
RK.ell=function(l,n,x,y,w,h,rgb,op){var g=RK.grp(l,n),s=g.property('ADBE Vectors Group').addProperty('ADBE Vector Shape - Ellipse');s.property('ADBE Vector Ellipse Size').setValue([w,h]);s.property('ADBE Vector Ellipse Position').setValue([x,y]);if(rgb)RK.fill(g,rgb,op);return g;};
// ---- text -----------------------------------------------------------------------------------------
RK.text=function(c,str,style,size,rgb,n,just){var l=c.layers.addText(str),p=l.property('ADBE Text Properties').property('ADBE Text Document'),d=p.value;d.resetCharStyle();d.resetParagraphStyle();d.font=style.indexOf('-')>0?style:RK.font+style;d.fontSize=size;d.applyFill=true;d.fillColor=RK.rgb(rgb);d.applyStroke=false;d.tracking=0;d.justification=just||ParagraphJustification.CENTER_JUSTIFY;try{d.direction=ParagraphDirection.DIRECTION_RIGHT_TO_LEFT;}catch(e){}p.setValue(d);l.name=n||str;l.motionBlur=true;return l;};
// put the INK box centre of a text layer at x,y
RK.ink=function(l,x,y){var r=l.sourceRectAtTime(l.inPoint,false);RK.P(l,'anc').setValue([r.left+r.width/2,r.top+r.height/2]);RK.P(l,'pos').setValue([x,y]);return r;};
// ---- word reveal: blur -> 0, opacity 0 -> 100, small rise, expo-out (9 frames) ----------------------
RK.reveal=function(l,on,size,c){var P=RK.P(l,'pos'),v=P.value,b=size*.10;RK.keys(P,[[on-1,[v[0],v[1]+b],RK.EXPO],[on+13,[v[0],v[1]]]],c);RK.keys(RK.P(l,'op'),size>=140?[[on-1,0,[.3,.35,.6,1]],[on+4,100]]:[[on-2,0,[.3,.35,.6,1]],[on+6,100]],c);var e=RK.fx(l,'ADBE Gaussian Blur 2',{3:false},'Reveal Blur'),n=9+Math.round(6*Math.max(0,Math.min(1,(size-90)/140)));RK.keys(e.property(1),[[on-1,size*.17+8,[.45,.25,.55,1]],[on+n,0]],c);l.inPoint=Math.max(0,RK.fr(on-2,c));return l;};
RK.hide=function(l,f,n,c){var p=RK.P(l,'op');var t0=RK.fr(f,c),t1=RK.fr(f+(n||6),c);p.setValueAtTime(t0,p.valueAtTime(t0,false));p.setValueAtTime(t1,0);l.outPoint=t1;};
// corrections per word after measuring a draft with tools/wtime.py: {"scene|text":{o:frames,x:px}}, for example RK.WF={"4|\u0645\u062b\u0627\u0644":{o:-1,x:6}};
RK.WF={};
// stretched word = ONE outline per letter group, only the points inside the kashida travel (data: RKK from tools/kpath.py). No masks, so there is no joint to see.
// the whole stretch sits on one slider "Stretch" 0-100, keyed expo-out over 40 frames
RK.kexp=function(p0,p1){var j=function(a){var s=[],i;for(i=0;i<a.length;i++)s.push('['+a[i][0]+','+a[i][1]+']');return '['+s.join(',')+']';};
  return 'var s=effect("Stretch")(1)/100;function m(a,b){var r=[],i;for(i=0;i<a.length;i++)r.push([a[i][0]+(b[i][0]-a[i][0])*s,a[i][1]+(b[i][1]-a[i][1])*s]);return r;}\ncreatePath(m('+j(p0[0])+','+j(p1[0])+'),m('+j(p0[1])+','+j(p1[1])+'),m('+j(p0[2])+','+j(p1[2])+'),true);';};
RK.kshape=function(c,w,q,rgb){var l=RK.shape(c,w.t,w.x,w.y),g=RK.grp(l,'word'),i,v=g.property('ADBE Vectors Group'),e=l.property('ADBE Effect Parade').addProperty('ADBE Slider Control');e.name='Stretch';
  for(i=0;i<q.b.length;i++){var s=new Shape();s.vertices=q.b[i][0];s.inTangents=q.b[i][1];s.outTangents=q.b[i][2];s.closed=true;v.addProperty('ADBE Vector Shape - Group').property('ADBE Vector Shape').setValue(s);}
  for(i=0;i<q.b.length;i++)v.property(i+1).property('ADBE Vector Shape').expression=RK.kexp(q.a[i],q.b[i]);
  RK.fill(g,rgb);RK.keys(l.property('ADBE Effect Parade').property('Stretch').property(1),[[w.o,0,RK.EXPO],[w.o+40,100]],c);return l;};
RK.word=function(c,w,rgb,par,opt){opt=opt||{};var l,col=rgb,q=RK.WF[w.s+'|'+w.t]||{},v={},z;for(z in w)v[z]=w[z];v.o+=q.o||0;v.x+=q.x||0;w=v;
  var KP=(typeof RKK!=='undefined')?RKK[w.s+'|'+w.t]:null;
  if(KP&&!opt.flat){l=RK.kshape(c,w,KP,col);}
  else if(w.h.indexOf('\u0640')>=0&&!opt.flat){throw new Error('No outline for the stretched word '+w.s+'|'+w.t+': run tools/kpath.py first');
  }else{l=RK.text(c,w.h,w.f,w.z,col);RK.ink(l,w.x,w.y);}l.label=9;
  RK.par(l,RK.px(c,par,'Text'));RK.reveal(l,w.o,w.z);if(w.out)RK.hide(l,w.out[0],w.out[1]);return l;}; // w.out = [frame, length] fades the word out
RK.words=function(k){var a=[],i;for(i=0;i<RKD.words.length;i++)if(RKD.words[i].s===k)a.push(RKD.words[i]);return a;};
// ---- UI text: baseline text aligned by its ink edge. side: 'R','L','C'; wd = wanted ink width (fits the size) ----
RK.tx=function(c,str,style,size,rgb,x,y,side,wd,par){var l=RK.text(c,str,style,size,rgb),r=l.sourceRectAtTime(0,false);if(wd){size*=wd/r.width;var p=l.property('ADBE Text Properties').property('ADBE Text Document'),d=p.value;d.fontSize=size;p.setValue(d);r=l.sourceRectAtTime(0,false);}RK.lastSize=size;RK.P(l,'anc').setValue([side==='R'?r.left+r.width:(side==='L'?r.left:r.left+r.width/2),0]);RK.P(l,'pos').setValue([x,y+size*.27]);RK.par(l,par);l.motionBlur=false;return l;};
// typing: soft wipe from the right between two frames
RK.type=function(l,f0,f1){var r=l.sourceRectAtTime(0,false),m=RK.mask(l,RK.rectPts(r.left+r.width-1,r.top-30,r.left+r.width+20,r.top+r.height+30),[14,0]),p=m.property('ADBE Mask Shape'),s0=p.value,s1=new Shape();s1.vertices=RK.rectPts(r.left-16,r.top-30,r.left+r.width+20,r.top+r.height+30);s1.closed=true;p.setValueAtTime(RK.fr(f0),s0);p.setValueAtTime(RK.fr(f1),s1);l.inPoint=RK.fr(f0);return l;};
// rounded-rectangle Shape for masks
RK.rr=function(x0,y0,x1,y1,r){var s=new Shape(),k=r*.5523;s.vertices=[[x0+r,y0],[x1-r,y0],[x1,y0+r],[x1,y1-r],[x1-r,y1],[x0+r,y1],[x0,y1-r],[x0,y0+r]];s.inTangents=[[-k,0],[0,0],[0,-k],[0,0],[k,0],[0,0],[0,k],[0,0]];s.outTangents=[[0,0],[k,0],[0,0],[0,k],[0,0],[-k,0],[0,0],[0,-k]];s.closed=true;return s;};
// rounded box
RK.box=function(c,n,x0,y0,x1,y1,r,rgb,op,par){var l=RK.shape(c,n,(x0+x1)/2,(y0+y1)/2,par);RK.rect(l,'box',0,0,x1-x0,y1-y0,r,rgb,op);l.motionBlur=false;return l;};
RK.frame=function(c,n,x0,y0,x1,y1,r,rgb,w,op,par){var l=RK.shape(c,n,(x0+x1)/2,(y0+y1)/2,par),g=RK.rect(l,'box',0,0,x1-x0,y1-y0,r);RK.stroke(g,rgb,w,op);l.motionBlur=false;return l;};
RK.path=function(l,n,pts,closed){var g=RK.grp(l,n),p=g.property('ADBE Vectors Group').addProperty('ADBE Vector Shape - Group'),s=new Shape();s.vertices=pts;s.closed=!!closed;p.property('ADBE Vector Shape').setValue(s);return g;};
// ---- scene camera: slow push (drift) + optional zoom-in / zoom-out ------------------------------------
RK.cam=function(c,k){var s=RKD.scenes[k],z=RK.nul(c,'CAM Zoom',540,960),d=RK.nul(c,'CAM Drift',540,960),t0=s.t[0],t1=s.t[1];
  RK.keys(RK.P(d,'scale'),[[t0,[100,100],RK.LIN],[t1,[100+(s.dr||RKD.drift)*100*(t1-t0),100+(s.dr||RKD.drift)*100*(t1-t0)]]]);
  var ks=[];if(s.zin)ks.push([s.zin[0],[s.zin[2]*100,s.zin[2]*100],s.zin[3]],[s.zin[1],[100,100],RK.LIN]);if(s.zout)ks.push([s.zout[0],[100,100],s.zout[3]],[s.zout[1],[s.zout[2]*100,s.zout[2]*100]]);
  if(ks.length)RK.keys(RK.P(z,'scale'),ks);RK.par(d,z);
  // slide parallax: text travels faster than the picture, headers a little faster. px = {in:[text,header,object],out:[...]} as a share of the slide
  var px=RKD.px&&RKD.px[k];if(px){var I=px['in']||[0,0,0],O=px.out||[0,0,0],T=RK.nul(c,'PARALLAX Text',540,960),H=RK.nul(c,'PARALLAX Header',540,960);RK.par(T,d);RK.par(H,d);RK.plx(d,k,I[2],O[2]);RK.plx(T,k,I[0]-I[2],O[0]-O[2]);RK.plx(H,k,I[1]-I[2],O[1]-O[2]);}
  return d;};
RK.plx=function(l,k,ai,ao){if(!ai&&!ao)return;var p=RK.P(l,'pos'),K={x:[],y:[]},j;p.dimensionsSeparated=true;
  for(j=0;j<RKD.trans.length;j++){var t=RKD.trans[j],dim=t.axis==='x'?1080:1920,mid=dim/2,off=t.dir*t.D*dim;if(t.b===k&&ai)K[t.axis].push([t.t0,mid-off*ai,t.bez],[t.t1,mid,RK.LIN]);if(t.a===k&&ao)K[t.axis].push([t.t0,mid,t.bez],[t.t1,mid+off*ao,RK.LIN]);}
  var g=l.property('ADBE Transform Group');if(K.x.length)RK.keys(g.property('ADBE Position_0'),K.x);if(K.y.length)RK.keys(g.property('ADBE Position_1'),K.y);};
RK.px=function(c,par,kind){if(!par||par.name!=='CAM Drift')return par;var q=null;try{q=c.layers.byName('PARALLAX '+kind);}catch(e){}return q||par;};
// ---- backgrounds -------------------------------------------------------------------------------------
RK.grain=function(c,amt,op,mode){var l=RK.solid(c,'Grain',[128,128,128]);RK.fx(l,'ADBE Fractal Noise',{},'Grain');var e=l.property('ADBE Effect Parade').property(1);e.property('ADBE Fractal Noise-0001').setValue(6);e.property('ADBE Fractal Noise-0004').setValue(amt);l.blendingMode=mode||BlendingMode.OVERLAY;RK.P(l,'op').setValue(op);return l;};
RK.vignette=function(c,op,rgb,rx,ry,f){var l=RK.solid(c,'Vignette',rgb||[0,0,0]);var m=RK.ellMask(l,540,960,rx||760,ry||1180,f||620);m.inverted=true;RK.P(l,'op').setValue(op);l.blendingMode=BlendingMode.MULTIPLY;return l;};
RK.paper=function(c){return RK.solid(c,'Paper',RK.C.paper);}; // flat on purpose: two paper scenes must join without a seam, the light falloff sits in MONTAGE
RK.dark=function(c){return RK.solid(c,'Dark',RK.C.black);}; // the red spill is one static layer in MONTAGE
RK.header=function(c,cam,num,ly,fd,draw){cam=RK.px(c,cam,'Header');ly=ly||253;var y=ly-27,col=RK.C.ink,a=[[RKD.head[0],'Bold',29,0],[RKD.head[1],'Medium',29,540],[num,'Bold',29,1]],i;
  for(i=0;i<3;i++){var t=RK.text(c,a[i][0],a[i][1],a[i][2],col,'Header '+(i+1)),r=t.sourceRectAtTime(0,false);RK.ink(t,i===0?994-r.width/2:(i===2?86+r.width/2:540),y);RK.par(t,cam);RK.P(t,'op').setValue(88);if(fd)RK.keys(RK.P(t,'op'),[[fd[0],0,RK.IO],[fd[1],88]]);if(draw!==undefined)RK.keys(RK.P(t,'op'),i===2?[[draw+4,0,RK.LIN],[draw+6,88]]:[[draw,0,RK.LIN],[draw+3,88]]);}
  var s=RK.shape(c,'Header Line',540,ly,cam);RK.rect(s,'line',0,0,912,3,0,col,80);if(fd)RK.keys(RK.P(s,'op'),[[fd[0],0,RK.IO],[fd[1],100]]);
  if(draw!==undefined){RK.P(s,'anc').setValue([456,0]);RK.P(s,'pos').setValue([996,ly]);var D=[[1,0],[2,10],[3,19],[4,34],[5,55],[6,74],[8,91],[10,98],[12,100]],q=[];for(i=0;i<D.length;i++)q.push([draw+D[i][0],[D[i][1],100],RK.LIN]);RK.keys(RK.P(s,'scale'),q);}return s;};
// ---- shared scene parts -------------------------------------------------------------------------------
RK.presenter=function(c,cam,s,tx,ty,name){var k=RK.find('KIT Presenter'),l=c.layers.add(k);l.name=name||'PRESENTER';l.audioEnabled=false;l.startTime=-RK.org/30;l.inPoint=0;l.outPoint=c.duration;RK.P(l,'anc').setValue([0,0]);RK.P(l,'pos').setValue([tx,ty]);RK.P(l,'scale').setValue([s*100,s*100]);RK.par(l,cam);l.label=11;l.motionBlur=true;return l;};
RK.kit=function(c,nm,op,mode,par){var l=c.layers.add(RK.find(nm));RK.P(l,'pos').setValue([RK.W/2,RK.H/2]);l.startTime=-RK.org/30;l.inPoint=0;l.outPoint=c.duration;if(nm==='KIT Beam'){RK.P(l,'scale').setValue([106,118]);RK.P(l,'pos').setValue([RK.W/2,RK.H/2-130]);}if(op!==undefined)RK.P(l,'op').setValue(op);if(mode)l.blendingMode=mode;RK.par(l,par);return l;};
RK.shadow=function(l,op,dist,soft){return RK.fx(l,'ADBE Drop Shadow',{1:[0,0,0],2:op*2.55,3:180,4:dist,5:soft},'Shadow');};
RK.disc=function(c,cam,cx,cy,r,rgb,n){var l=RK.shape(c,n||'RED DISC',cx,cy,cam);RK.ell(l,'disc',0,0,2*r,2*r,rgb||RK.C.red);l.label=1;return l;};
RK.tone=function(l,gain,gamma,outB,outW){return RK.fx(l,'ADBE Easy Levels2',{4:1/(gain===undefined?1:gain),5:gamma||1,6:outB||0,7:outW===undefined?1:outW},'Match Tone');};
RK.pvig=function(c){};
RK.ghost=function(c,str,size,x,y,rgb,op,par,t0,t1,dx,wd){var l=RK.text(c,str,'Black',size,rgb,'Ghost '+str);if(wd){var td=l.property('ADBE Text Properties').property('ADBE Text Document'),dv=td.value;dv.fontSize=size*wd/l.sourceRectAtTime(0,false).width;td.setValue(dv);}RK.ink(l,x,y);RK.P(l,'op').setValue(op);RK.par(l,par);RK.fx(l,'ADBE Gaussian Blur 2',{1:14,3:false},'Soft');if(dx){var p=RK.P(l,'pos').value;RK.keys(RK.P(l,'pos'),[[t0,[p[0]-dx/2,p[1]],RK.LIN],[t1,[p[0]+dx/2,p[1]]]]);}l.label=2;return l;};
RK.fadeBottom=function(c,y0,y1,rgb,cam){var l=RK.solid(c,'Fade To Dark',rgb||RK.C.black);RK.mask(l,RK.rectPts(-300,(y0+y1)/2,1380,2600),[0,y1-y0]);RK.par(l,cam);return l;};
RK.strike=function(c,cam,x0,x1,y,h,f0,f1){var l=RK.shape(c,'RED STRIKE',x1,y,cam);RK.rect(l,'bar',-(x1-x0)/2,0,x1-x0,h,0,RK.C.redbg);l.label=1;RK.keys(RK.P(l,'scale'),[[f0,[0,100],[.5,0,.3,1]],[f1,[100,100]]]);l.inPoint=RK.fr(f0);return l;};
RK.table=function(c,cam){var t=RK.place(c,RK.find('table'),'TABLE',540,960,97.5,cam);RK.mask(t,RK.rectPts(-40,820,1120,1770),[60,170]);RK.tone(t,.60,1.05,.02);t.blendingMode=BlendingMode.LIGHTEN;return t;};
// soft light bloom over everything below (dark scenes)
RK.bloom=function(c,r,op){var l=RK.solid(c,'Bloom',[255,255,255]);l.adjustmentLayer=true;RK.fx(l,'ADBE Gaussian Blur 2',{1:r||38,3:true},'Bloom Blur');l.blendingMode=BlendingMode.SCREEN;RK.P(l,'op').setValue(op||45);l.label=0;return l;};
RK.snap=function(comp,f,out){var t=(f-(comp.displayStartFrame||0))/RK.fps;comp.saveFrameToPng(t,new File(out));};
RK;
