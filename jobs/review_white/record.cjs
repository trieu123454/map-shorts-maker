const puppeteer=require('puppeteer-core'),fs=require('fs'),cp=require('child_process'),dir=__dirname,once=require('events').once
const ff='D:/aieditvideo/.venv/Lib/site-packages/imageio_ffmpeg/binaries/ffmpeg-win-x86_64-v9.0.2.exe'
const timing=require('./timing.json'),keys=Object.keys(timing),preview=process.argv[2]==='--preview',L=Number(process.argv[2]||0),R=Number(process.argv[3]||timing.endcard.end)
const root=dir.replaceAll('\\','/')
if(!preview){
 const flag=root+'/capture/part'+L+'.active'
 if(fs.existsSync(flag)){console.log('Capture managed by a separate process');process.exit(0)}
 if(fs.existsSync(root+'/capture/part'+L+'.finished')&&fs.existsSync(root+'/capture/part'+L+'.mp4')){console.log('already captured');process.exit(0)}
 fs.writeFileSync(flag,String(process.pid),{flag:'wx'})
 process.on('exit',()=>{if(fs.existsSync(flag))fs.unlinkSync(flag)})
}
;(async()=>{
const browser=await puppeteer.launch({protocolTimeout:360000,executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',args:['--disable-gpu','--hide-scrollbars','--allow-file-access-from-files','--disable-background-timer-throttling','--disable-renderer-backgrounding','--disable-backgrounding-occluded-windows']})
let proc
try{
 const a=await browser.newPage();a.on('pageerror',e=>console.log('page error',e.message));a.on('requestfailed',r=>console.log('bad',r.url().split('/').pop()))
 await a.setViewport({width:1920,height:1080,deviceScaleFactor:1})
 await a.goto('file:///'+root+'/index.html?record');await a.waitForFunction(()=>window.ready,{timeout:5000})
 const files=['.agents/skills/map-shorts-maker/SKILL.md','jobs/rabbit_restore/scene.js','jobs/rabbit_full/mix.wav'].map(f=>[f.split('/').pop(),fs.statSync(f).size])
 await a.evaluate(f=>setup(f),files)
 const cdp=await a.createCDPSession()
 if(!preview){
  proc=cp.spawn(ff,['-v','error','-y','-f','image2pipe','-framerate','30','-vcodec','mjpeg','-i','pipe:0','-an','-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-c:v','libx264','-crf','15','-g','60','-preset','veryfast','-threads','6','-colorspace','bt709','-color_trc','bt709','-color_primaries','bt709','-video_track_timescale','30000',root+'/capture/part'+L+'.mp4'],{windowsHide:true,stdio:['pipe','ignore','inherit']})
 }
 const arr=preview?[110,278,310,...keys.map(k=>Math.floor(timing[k].start+.66*(timing[k].end-timing[k].start)))]:Array.from({length:R-L},(_,i)=>i+L)
 let indx=0
 for(const frame of arr){
  const act=await a.evaluate((n,preview)=>window.step(n,preview),frame,preview)
  if(act.target){
   const [x,y]=act.target
   await a.mouse.move(x,y)
   if(act.down)await a.mouse.down()
   if(act.up)await a.mouse.up()
   if(act.click)await a.mouse.click(x,y)
  }
  
  const shot=act.ui?await cdp.send('Page.captureScreenshot',{format:'jpeg',quality:96,fromSurface:true,optimizeForSpeed:true}):{data:await a.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.96).split(',')[1])}
  const buf=Buffer.from(shot.data,'base64')
  if(preview)fs.writeFileSync(root+'/capture/key'+(indx++)+'.jpg',buf)
  else if(!proc.stdin.write(buf))await once(proc.stdin,'drain')
  if(frame%120===0)console.log(frame,new Date().toISOString())
 }
 if(proc){proc.stdin.end();const [code]=await once(proc,'exit');if(code!==0)throw Error('encoding '+code)}
 if(preview)cp.execFileSync(ff,['-loglevel','error','-y','-i',root+'/capture/key%d.jpg','-vf','scale=448:252,tile=4x6','-frames:v','1','-q:v','2',root+'/story.jpg'])
 if(!preview)fs.writeFileSync(root+'/capture/part'+L+'.finished',String(arr.length))
 console.log('complete',arr.length)
}finally{if(proc?.stdin.writable)proc.stdin.end();await browser.close()}
})()
