const fs=require('fs'),folder='jobs/rabbit_grade/',read=f=>fs.readFileSync(f,'utf8')
const zoom=read('jobs/rabbit_zoom/scene.js'),cut=read('jobs/rabbit_cut/scene.js')
let scene=cut
function span(file,a,b){
 let l=file.indexOf(a),r=file.indexOf(b,l+1)
 if(l<0||r<0)throw Error(a+' '+b)
 return file.slice(l,r)
}
function swap(a,b,v){scene=scene.replace(span(scene,a,b),v)}
function restore(a,b){swap(a,b,span(zoom,a,b))}
swap('// Neutral video color transform','let t,cl=', '')
restore('function map(){','const mesh=')
restore('function world(','function marker(')
swap('function victoria(){','function harvest(){',span(zoom,'function victoria(){','function hunt(){'))
swap('function paper(){','function history(){',span(zoom,'function paper(){','function label(').replace('1+.05*sin(t*.95)','1'))
swap('function grass(', 'function paper()', `function grass(farm=false){
let k=farm?'farm':'field',w=(t<20.65?2670:Math.max(1928*I[k].width/I[k].height,1300)*1.09)
pic(k,540,960,w)
let v=g.createLinearGradient(0,920,0,1920);v.addColorStop(0,'#2f230700');v.addColorStop(1,'#342000bd');g.fillStyle=v;g.fillRect(0,0,1080,1920)
}
`)
scene=scene.replace('let zoom=1.64-.64*wide','grass();let zoom=1.64-.64*wide').replace('g.translate(-774,-1347);grass()','g.translate(-774,-1347)')
restore('function invasion(last=false){','let m=world(lon,lat,z)')
swap('function westmap(all=false){','function breach(){',span(zoom,'function westmap(all=false){','function builder('))
restore('function breach(){','label(\'1902\'')


restore('function later(){','function caption(){')
scene=scene.replace('function face(',read(folder+'skin.js')+'\nfunction face(')
 .replace(/let skin=g.createLinearGradient.*\n/,'const skin=skinFill\n')
 .replace('#fafbfa','#fff4d9').replace("cream='#ffffff'","cream='#fff2cb'").replace("gold='#ffda4b'","gold='#ffda54'")
 .replace('let z=1+.52*focus+.035*(t-6)-.77*leave','let z=1+.22*focus+.085*(t-6)-.91*leave')
 .replace("const scale=1+.005*((t-start)+(start-prev)*(1-S(start,start+.26)))","const isMap=x=>[24.58,38.73,43.22,48.98,58.42,65.55].includes(x);const scale=1+.005*((isMap(start)?0:t-start)+(isMap(prev)?0:(start-prev)*(1-S(start,start+.34))))")
 .replace('#07142262','#06152280')
 .replace('function later(){','function later(){')
 .replace('g.imageSmoothingQuality=\'medium\'','g.imageSmoothingQuality=\'high\'')
fs.writeFileSync(folder+'scene.js',scene)
let renderer=read('jobs/rabbit_cut/render.cjs')
 .replace("map5:'jobs/r20/m5.png',map6:'jobs/r20/m6.png',pasture:'jobs/rabbit_cut/pasture.png',","map5:'jobs/r20/map5.jpg',map6:'jobs/r20/map6.jpg',")
 .replaceAll("jobs/rabbit_cut/scene.js",folder+"scene.js").replaceAll("jobs/rabbit_cut/still",folder+"still")
 .replaceAll("jobs/rabbit_cut/check.jpg",folder+"check.jpg").replaceAll("'jobs/rabbit_cut/'+process","'jobs/rabbit_grade/'+process")
fs.writeFileSync(folder+'render.cjs',renderer)
let encode=read('jobs/rabbit_cut/encode.py')
 .replaceAll('rabbit_cut','rabbit_grade').replaceAll('Rabbit_Fence_Cut','Rabbit_Fence_Grade').replaceAll('Rabbit_Cut_20s','Rabbit_Grade_20s')
 .replace(/'settb=[^']+cas=strength=0.36:planes=1'/, `"settb=1/60000,setpts=N*1000,lutyuv=u='val+0.105*max(128-val,0)':v='128+(val-128)*0.98',eq=contrast=1.013:brightness=0.003,cas=strength=0.36:planes=1"`)
fs.writeFileSync(folder+'encode.py',encode)
fs.writeFileSync(folder+'verify.py',read('jobs/rabbit_cut/verify.py').replaceAll('rabbit_cut','rabbit_grade').replaceAll('Rabbit_Fence_Cut','Rabbit_Fence_Grade'))


