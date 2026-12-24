const fs=require('fs'),p=__dirname
let s=fs.readFileSync(p+'/../skill_review/record.cjs','utf8').replace('timing.close','timing.endcard').replace("await a.evaluate(()=>window.paint())","").replace(/  if\(\[1638.*\n/,'').replace('tile=4x7','tile=4x6').replace('keys.map(k=>','[110,278,310,...keys.map(k=>').replace('timing[k].start))):','timing[k].start)))]:')
.replace("const cdp=",`const files=['.agents/skills/map-shorts-maker/SKILL.md','jobs/rabbit_restore/scene.js','jobs/rabbit_full/mix.wav'].map(f=>[f.split('/').pop(),fs.statSync(f).size])
 await a.evaluate(f=>setup(f),files)
 const cdp=`)
.replace("const shot=await cdp","const shot=act.ui?await cdp").replace("optimizeForSpeed:true})","optimizeForSpeed:true}):{data:await a.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.96).split(',')[1])}")
fs.writeFileSync(p+'/record.cjs',s)
