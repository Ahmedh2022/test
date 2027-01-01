// renders comp REEL. The caller may set RK_OUT first to choose another file
#include "data.jsx"
#include "rk.jsx"
// ===================== SETTINGS (edit these) =========================================================
var OUT_FILE='renders/reel_draft.mp4';                          // relative to RK.root
var OUT_TEMPLATE='H.264 - Match Render Settings - 15 Mbps';     // output module template name exactly as it appears in your After Effects
// =====================================================================================================
var RK_RES;
(function(){var out=(typeof RK_OUT!=='undefined')?RK_OUT:RK.root+OUT_FILE,f=new File(out),q=app.project.renderQueue,i;f.parent.create();if(f.exists)f.remove();
 for(i=1;i<=q.numItems;i++)if(q.item(i).status===RQItemStatus.QUEUED)q.item(i).render=false;
 var it=q.items.add(RK.find('REEL')),om=it.outputModule(1);it.applyTemplate('Best Settings');om.applyTemplate(OUT_TEMPLATE);om.file=f;var t=(new Date()).getTime();q.render();var s=it.status===RQItemStatus.DONE;it.remove();RK_RES='RENDER '+(s?'done':'status bad')+' '+Math.round(((new Date()).getTime()-t)/1000)+'s '+f.fsName;})();
RK_RES
