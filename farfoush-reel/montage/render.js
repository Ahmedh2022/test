// node render.js            -> farfoush-montage.mp4   |   node render.js 2,8 -> stills
const {chromium}=require('playwright'),{spawn}=require('child_process');
(async()=>{
 const b=await chromium.launch({args:['--allow-file-access-from-files']}),p=await b.newPage({viewport:{width:1080,height:1920}});
 p.on('pageerror',e=>{console.error(e.message);process.exit(1)});
 await p.goto('file://'+__dirname+'/scene.html');
 await p.evaluate(()=>window.ready);
 const stills=process.argv[2];
 if(stills){for(const t of stills.split(',')){await p.evaluate(t=>seek(+t),t);await p.screenshot({path:`st_${t}.png`})}}
 else{const ff=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-framerate','30','-i','-','-i',__dirname+'/../audio.wav','-c:v','libx264','-crf','20','-pix_fmt','yuv420p','-c:a','aac','-b:a','160k','-t','30','-movflags','+faststart',__dirname+'/farfoush-montage.mp4'],{stdio:['pipe','inherit','inherit']});
  for(let i=0;i<900;i++){await p.evaluate(t=>seek(t),i/30);const buf=await p.screenshot({type:'jpeg',quality:93});if(!ff.stdin.write(buf))await new Promise(r=>ff.stdin.once('drain',r))}
  ff.stdin.end();await new Promise(r=>ff.on('close',r))}
 await b.close();
})();
