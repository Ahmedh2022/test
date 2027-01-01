const {chromium}=require('playwright'),{spawn}=require('child_process');
(async()=>{
 const b=await chromium.launch({args:['--allow-file-access-from-files','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']}),p=await b.newPage({viewport:{width:1080,height:1920}});
 p.on('pageerror',e=>{console.error(e.message);process.exit(1)});
 await p.goto('file://'+process.cwd()+'/scene.html');await p.evaluate(()=>Promise.all([document.fonts.load('900 50px A','ا1'),document.fonts.load('400 50px A','ا1')]));
 await p.waitForFunction(()=>window.draw3d,null,{timeout:30000});
 const stills=process.argv[2];
 if(stills){for(const t of stills.split(',')){await p.evaluate(t=>seek(+t),t);await p.screenshot({path:`st_${t}.png`})}}
 else{const ff=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-framerate','30','-i','-','-i',process.env.SRC,'-map','0:v','-map','1:a','-c:v','libx264','-crf','20','-pix_fmt','yuv420p','-c:a','aac','-b:a','160k','-t','40','-movflags','+faststart','aqqad.mp4'],{stdio:['pipe','inherit','inherit']});
  for(let i=0;i<Math.round(40*30);i++){await p.evaluate(t=>seek(t),i/30);const buf=await p.screenshot({type:'jpeg',quality:92});if(!ff.stdin.write(buf))await new Promise(r=>ff.stdin.once('drain',r))}
  ff.stdin.end();await new Promise(r=>ff.on('close',r))}
 await b.close();
})();
