const fs=require('fs'),dir='jobs/rabbit_restore/',prev='jobs/rabbit_polish/'
const read=f=>fs.readFileSync(f,'utf8'),save=(f,v)=>fs.writeFileSync(dir+f,v)
const grade=read('jobs/rabbit_grade/scene.js'),polish=read(prev+'scene.js')
function span(s,a,b){const p=s.indexOf(a),q=s.indexOf(b,p+1);if(p<0||q<0)throw Error('missing '+a+' '+b);return s.slice(p,q)}
// Take the complete camera and hand paths from Grade. Keep the high resolution text plates.
let scene=polish.replace(span(polish,'const shutter=','const mesh='),span(grade,'function map(){','const mesh=')
 .replace("txt('AUSTRALIA'","plate('AUSTRALIA'")
 .replace(span(grade,'if(t>10.96){','const mesh='),span(polish,'if(t>10.96){','const mesh=')))
 .replace('if(t<13.28){opening()}','if(t<13.28){map();lens()}')
 .replace(span(polish,'function lens(){','let power='),span(grade,'function lens(){','let power=').replace('settle=S(6.11,6.58)','settle=S(6.25,6.81)'))
if(span(scene,'function map(){','if(t<5.7)')!==span(grade,'function map(){','if(t<5.7)'))throw Error('camera mismatch')
if(span(scene,'let x=493+','let power=')!==span(grade,'let x=493+','let power='))throw Error('lens path mismatch')
if(span(scene,'function face(','// Continuous contact')!==span(polish,'function face(','// Continuous contact'))throw Error('character mismatch')
save('scene.js',scene)
for (let f of ['render.cjs','encode.py','verify.py','review.cjs']){
 let v=read(prev+f).replaceAll('rabbit_polish','rabbit_restore').replaceAll('Rabbit_Fence_Polish','Rabbit_Fence_OriginalMap').replaceAll('Rabbit_Polish','Rabbit_OriginalMap')
 if(f==='encode.py')v=v.replace(",('b',1200,2640),('c',2640,4408)",'').replace("file 'b.mp4'","file '../rabbit_polish/b.mp4'").replace("file 'c.mp4'","file '../rabbit_polish/c.mp4'")
 save(f,v)
}
