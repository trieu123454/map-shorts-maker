const fs=require('fs'),p=require('puppeteer-core'),dir=__dirname
const orig=fs.readFileSync('jobs/rabbit_restore/scene.js','utf8'),get=(a,b)=>{const s=orig.indexOf(a),e=orig.indexOf(b,s+1);if(s<0||e<0)throw Error(a);return orig.slice(s,e)}
const setup=get('async function setup','const host=surface')
  .replace('const show=S(6.35,6.91)','const show=S(cue,cue+.56)')
  .replace("document.body.append(C)","let cue=6.35")+
 get('const words=(await','const laterWords')+get('function introCaption(){','function caption(){')+
 `return (time,point=6.35)=>{t=time;cue=point;g.imageSmoothingQuality="high";g.fillStyle='#0c3c4b';g.fillRect(0,0,1080,1920);map();lens();let vign=g.createRadialGradient(540,840,445,540,860,1210);vign.addColorStop(0,'#06152200');vign.addColorStop(1,'#06152280');g.fillStyle=vign;g.fillRect(0,0,1080,1920);introCaption();return C}}`
const files={map5:'jobs/r20/map5.jpg',map6:'jobs/r20/map6.jpg',real:'jobs/rabbit_zoom/hands.png',roo:'jobs/rabbit_zoom/ref2.png',land:'jobs/rabbit_zoom/land.jpg',words:'jobs/rabbit_full/words.json'}
for(const k in files)files[k]='../../'+files[k]
fs.writeFileSync(dir+'/source.js',setup+"\nwindow.makeDemo=()=>setup("+JSON.stringify(files)+",null,"+fs.readFileSync('jobs/r20/aus.json','utf8')+")")
const words=JSON.parse(fs.readFileSync('jobs/rabbit_full/words.json','utf8')).captions.flatMap(c=>c.words)
const report=fs.readFileSync('jobs/rabbit_restore/verify.log','utf16le')
const metrics={frames:+report.match(/decoded (\d+)/)[1],black:report.includes('black []')?0:'?',duplicates:+report.match(/identical (\d+)/)[1]}
fs.writeFileSync(dir+'/data.js','var stamps='+JSON.stringify(words.slice(11,35))+';var tests='+JSON.stringify(metrics)+';')
console.log(metrics,words.filter(w=>w.s>=5.4&&w.s<7.5))
fs.writeFileSync(dir+'/preview.html','<!doctype html><meta charset="utf-8"><body style="background:#111"><script src="source.js"></script></body>')
;(async()=>{
 const browser=await p.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',args:['--disable-gpu','--allow-file-access-from-files']})
 try{
 const a=await browser.newPage();a.on('pageerror',console.error)
 await a.goto('file:///'+dir.replaceAll('\\','/')+'/preview.html')
 await a.evaluate(async()=>window.draw=await makeDemo())
 const frame=async(t,cue=6.35)=>Buffer.from(await a.evaluate((t,cue)=>draw(t,cue).toDataURL('image/jpeg',.96).split(',')[1],t,cue),'base64')
 const sharp=require('../rabbit_assets/node_modules/sharp')
 let out=[],i=0;for(let t of [5.85,6.12,6.26,6.55,6.98])for(let c of [5.85,6.35]){
 const buf=await frame(t,c);out.push({input:await sharp(buf).resize(224).png().toBuffer(),left:Math.floor(i/2)*224,top:(i%2)*399});i++}
 await sharp({create:{width:1120,height:798,channels:3,background:'#000'}}).composite(out).jpeg({quality:94}).toFile(dir+'/compare.jpg')
 if(process.argv.includes('--preview'))return
 for (const [k,cue] of [['early',5.85],['fixed',6.35]]){
  for(let n=0;n<=74;n++)fs.writeFileSync(dir+'/media/'+k+n+'.jpg',await frame(5.2+n/30,cue))
  console.log(k)
 }
 }finally{await browser.close()}
})()
