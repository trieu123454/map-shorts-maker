const p=require('puppeteer-core'),fs=require('fs'),sharp=require('../rabbit_assets/node_modules/sharp')
;(async()=>{
let b=await p.launch({protocolTimeout:1200000,executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',args:['--allow-file-access-from-files','--disable-background-timer-throttling']})
try{
const a=await b.newPage();a.on('console',m=>console.log(m.text()))
const rig=JSON.parse(fs.readFileSync('output/Rabbit_Rig/rig.json')),files={map5:'jobs/r20/m5.png',map6:'jobs/r20/m6.png',pasture:'jobs/rabbit_cut/pasture.png',host:'jobs/rabbit_cut/host.jpg',hare:'jobs/rabbit_cut/hare.png',words:'jobs/rabbit_full/words.json'}
for(let [k,v] of Object.entries({field:'photos/34._Stirling_Range_and_wheat.jpg',fence:'photos/Rabbit-proof-fence-000876d.jpg',kiss:'png/gags_kiss.png',caught:'png/gags_caught.png',hand:'png/gags_pinch.png',lens:'png/gags_magnifier.png',angry:'png/crew_furious.png'}))files[k]='assets/rabbit/'+v
for(let o of [...rig.farmer,...rig.rabbit,...rig.worker,...rig.austin])files[o.file]='output/Rabbit_Rig/'+o.file
for(let [k,f] of Object.entries({"portrait":"photos/Thomas_Austin.jpg","shoot":"photos/Rabbit_shooting_at_Barwon_Park,_Victoria,_1860s.jpg","farm":"photos/Wheatbelt_view_near_Dowerin.jpg","bush":"photos/Oryctolagus_cuniculus_00001.png","austin_deadpan":"png/austin_deadpan.png","austin_panic":"png/austin_panic.png","austin_portrait":"png/austin_portrait.png","austin_proud":"png/austin_proud.png","austin_release":"png/austin_release.png","austin_shock":"png/austin_shock.png","bunny_eat":"png/bunny_eat.png","bunny_innocent":"png/bunny_innocent.png","bunny_laugh":"png/bunny_laugh.png","bunny_plotting":"png/bunny_plotting.png","bunny_shock":"png/bunny_shock.png","bunny_wink":"png/bunny_wink.png","crew_fixing":"png/crew_fixing.png","crew_furious":"png/crew_furious.png","crew_hammering":"png/crew_hammering.png","crew_pointing":"png/crew_pointing.png","crew_stunned":"png/crew_stunned.png","crew_wheat":"png/crew_wheat.png","gags_caught":"png/gags_caught.png","gags_closed":"png/gags_closed.png","gags_kiss":"png/gags_kiss.png","gags_magnifier":"png/gags_magnifier.png","gags_open":"png/gags_open.png","gags_pinch":"png/gags_pinch.png","props_carrot":"png/props_carrot.png","props_fence":"png/props_fence.png","props_hammer":"png/props_hammer.png","props_mesh":"png/props_mesh.png","props_stubble":"png/props_stubble.png","props_wheat":"png/props_wheat.png","run_crouch":"png/run_crouch.png","run_descend":"png/run_descend.png","run_land":"png/run_land.png","run_leap":"png/run_leap.png","run_push":"png/run_push.png","run_rise":"png/run_rise.png"}))files[k]="assets/rabbit/"+f;Object.assign(files,{real:'jobs/rabbit_zoom/hands.png',roo:'jobs/rabbit_zoom/ref2.png',land:'jobs/rabbit_zoom/land.jpg'});for(let k in files)files[k]='file:///'+process.cwd().replaceAll('\\','/')+'/'+files[k]
await a.goto(files.words);await a.addScriptTag({path:'jobs/rabbit_cut/scene.js'})
await a.evaluate(async(...args)=>{window.draw=await setup(...args)},files,rig,JSON.parse(fs.readFileSync('jobs/r20/aus.json')))
if(!process.argv[2]||process.argv[2]==="--preview"){
let imgs=[];for(let t of JSON.parse(process.argv[3]||"[1.17,3.26,5.96,6.23,6.83,7.63,8.39,9.3,10.42,11.93,14.48,15.45,17.6,19.39,21.26,24.32,25.8,27.55,30.49,34.7,37.84,42.2,45.19,46.1,52.64,56.13,57.56,64.36,69.62,72.8]")){
let buf=Buffer.from(await a.evaluate(t=>draw(t).toDataURL('image/jpeg',.95).split(',')[1],t),'base64')
if(process.env.CROPS)fs.writeFileSync("jobs/rabbit_cut/still"+t+".jpg",buf);let i=imgs.length;imgs.push({input:await sharp(buf).resize(216).png().toBuffer(),left:i%5*216,top:Math.floor(i/5)*384})}
await sharp({create:{width:1080,height:Math.ceil(imgs.length/5)*384,channels:3,background:'black'}}).composite(imgs).jpeg({quality:95}).toFile('jobs/rabbit_cut/check.jpg')
}else{
fs.writeFileSync('jobs/rabbit_cut/'+process.argv[2]+'.h264','')
await a.exposeFunction('saveChunk',x=>fs.appendFileSync('jobs/rabbit_cut/'+process.argv[2]+'.h264',Buffer.from(x,'base64')))
await a.evaluate(async(start,stop)=>{
let pending=Promise.resolve(),error
let enc=new VideoEncoder({output:chunk=>{let u=new Uint8Array(chunk.byteLength);chunk.copyTo(u);let s='';for(let j=0;j<u.length;j+=16384)s+=String.fromCharCode(...u.subarray(j,j+16384));pending=pending.then(()=>saveChunk(btoa(s)))},error:e=>error=e})
enc.configure({codec:'avc1.64002a',width:1080,height:1920,bitrate:40000000,framerate:60,avc:{format:'annexb'},latencyMode:'realtime'})
for(let i=start;i<stop;i++){if(error)throw error;let f=new VideoFrame(draw(i/60),{timestamp:Math.round(i*1e6/60)});enc.encode(f,{keyFrame:i%120==0});f.close();while(enc.encodeQueueSize>8)await new Promise(r=>setTimeout(r,3));if(i%120==0)console.log(i)}
await enc.flush();await pending;enc.close()},Number(process.argv[2]),Number(process.argv[3]))}
}finally{await b.close()}})()
