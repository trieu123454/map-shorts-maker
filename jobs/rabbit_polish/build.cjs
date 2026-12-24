const fs=require('fs'),out='jobs/rabbit_polish/',old='jobs/rabbit_grade/',read=p=>fs.readFileSync(p,'utf8'),write=(f,s)=>fs.writeFileSync(out+f,s)
let scene=read(old+'scene.js')
function replace(a,b){if(!scene.includes(a))throw new Error(a);scene=scene.replace(a,b)}
function swap(a,b,s){const l=scene.indexOf(a),r=scene.indexOf(b,l+1);if(l<0||r<0)throw new Error(a+' '+b);scene=scene.slice(0,l)+s+'\n'+scene.slice(r)}
swap('function face(', '// Continuous contact',read(out+'actor.js'))
if(fs.existsSync(out+'motion.cjs'))require('./motion.cjs')({replace,swap,read:f=>read(out+f)})
write('scene.js',scene)
for(let file of ['encode.py','verify.py','render.cjs']){
 let code=read(old+file).replaceAll('rabbit_grade','rabbit_polish').replaceAll('Rabbit_Grade','Rabbit_Polish').replaceAll('Rabbit_Fence_Grade','Rabbit_Fence_Polish')
 if(file==='encode.py')code=code.replace("if target.exists() and src.exists() and target.stat().st_mtime>src.stat().st_mtime:", "if target.exists() and (not src.exists() or target.stat().st_mtime>src.stat().st_mtime):").replace("for attempt in range(240):","for attempt in range(540):")
 write(file,code)
}
