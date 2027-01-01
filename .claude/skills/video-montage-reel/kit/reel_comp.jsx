// REEL: the montage full frame 1080x1920 with sound
#include "data.jsx"
#include "rk.jsx"
// ===================== SETTINGS (edit these) =========================================================
var RED_LIFT=true;   // adjustment layer that lifts the reds (about 172,4,44 -> 186,23,43) and leaves the neutrals alone. false = exact RK.C values
// =====================================================================================================
(function(){var c=RK.comp('REEL',0,RKD.len,'01 Master',1080,1920),l=c.layers.add(RK.find('MONTAGE')),a,i,S=[['voice','VOICE (cut)'],['music_sfx','MUSIC + SFX']];l.name='MONTAGE';l.audioEnabled=false;
 if(RED_LIFT){var cm=RK.solid(c,'RED LIFT',[255,255,255]);cm.adjustmentLayer=true;cm.label=0;cm.motionBlur=false;RK.fx(cm,'ADBE CHANNEL MIXER',{1:108.64,2:-7.23,3:-1.41,5:9.65,6:84.51,7:5.84,9:-1.41,10:-2.77,11:104.18},'Red lift');}
 for(i=0;i<2;i++){a=RK.find(S[i][0]);if(!a)continue;a=c.layers.add(a);a.name=S[i][1];a.startTime=0;}
 return c;})();
"REEL ok"
