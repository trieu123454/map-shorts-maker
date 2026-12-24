const p=require('puppeteer-core'),fs=require('fs'),sharp=require('../rabbit_assets/node_modules/sharp')
;(async()=>{
let b=await p.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',args:['--allow-file-access-from-files','--disable-background-timer-throttling']})
try{
const a=await b.newPage();a.on('console',m=>console.log(m.text()))
const rig=JSON.parse(fs.readFileSync('output/Rabbit_Rig/rig.json')),files={map5:'jobs/r20/map5.jpg',map6:'jobs/r20/map6.jpg',words:'jobs/r20/words.json'}
for(let [k,v] of Object.entries({field:'photos/34._Stirling_Range_and_wheat.jpg',fence:'photos/Rabbit-proof-fence-000876d.jpg',kiss:'png/gags_kiss.png',caught:'png/gags_caught.png',hand:'png/gags_pinch.png',lens:'png/gags_magnifier.png',angry:'png/crew_furious.png'}))files[k]='assets/rabbit/'+v
for(let o of [...rig.farmer,...rig.rabbit])files[o.file]='output/Rabbit_Rig/'+o.file
for(let k in files)files[k]='file:///'+process.cwd().replaceAll('\\','/')+'/'+files[k]
await a.goto(files.words);await a.addScriptTag({path:'jobs/r20/scene.js'})
await a.evaluate(async(...args)=>{window.draw=await setup(...args)},files,rig,JSON.parse(fs.readFileSync('jobs/r20/aus.json')))
if(!process.argv[2]){
let imgs=[];for(let t of [.8,2.8,3.41,4.7,6.8,7.8,8.68,9.64,10.61,11.91,12.9,14.43,15.52,17.65,19.45]){
let buf=Buffer.from(await a.evaluate(t=>draw(t).toDataURL('image/jpeg',.95).split(',')[1],t),'base64')
let i=imgs.length;imgs.push({input:await sharp(buf).resize(216).png().toBuffer(),left:i%5*216,top:Math.floor(i/5)*384})}
await sharp({create:{width:1080,height:1152,channels:3,background:'black'}}).composite(imgs).jpeg({quality:95}).toFile('jobs/r20/check.jpg')
}else{
fs.writeFileSync('jobs/r20/v.h264','')
await a.exposeFunction('saveChunk',x=>fs.appendFileSync('jobs/r20/v.h264',Buffer.from(x,'base64')))
await a.evaluate(async()=>{
let pending=Promise.resolve(),error
let enc=new VideoEncoder({output:chunk=>{let u=new Uint8Array(chunk.byteLength);chunk.copyTo(u);let s='';for(let j=0;j<u.length;j+=16384)s+=String.fromCharCode(...u.subarray(j,j+16384));pending=pending.then(()=>saveChunk(btoa(s)))},error:e=>error=e})
enc.configure({codec:'avc1.64002a',width:1080,height:1920,bitrate:32000000,framerate:60,avc:{format:'annexb'},latencyMode:'realtime'})
for(let i=0;i<1200;i++){if(error)throw error;let f=new VideoFrame(draw(i/60),{timestamp:Math.round(i*1e6/60)});enc.encode(f,{keyFrame:i%120==0});f.close();while(enc.encodeQueueSize>8)await new Promise(r=>setTimeout(r,3));if(i%120==0)console.log(i)}
await enc.flush();await pending;enc.close()})}
}finally{await b.close()}})()
