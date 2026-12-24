const fs=require('fs'),d='jobs/rabbit_zoom/',read=f=>fs.readFileSync(f,'utf8')
let scene=read('jobs/rabbit_full/scene.js'),render=read('jobs/rabbit_full/render.cjs')
scene=scene.replace('let m=world(lon,lat,z)',`if(last){
let zoomOut=S(65.18,67.24)
lon=mix(118.75,134,zoomOut);lat=mix(-27,-26,zoomOut)
z=mix(2.52+.065*sin(t*1.8),z,zoomOut)
}
let m=world(lon,lat,z)`).replace("let m=world(lon,-27,z)","if(all){let zoomOut=S(65.18,67.24);lon=mix(lon,134,zoomOut);z=mix(z,1.017+.014*(t-67),zoomOut)};let m=world(lon,-27,z)")
.replace("[65.71,()=>invasion(true)]","[65.55,()=>invasion(true)]")
.replace("let i=scenes.findLastIndex", "let i=scenes.findLastIndex")
.replace("function later(){",`function compass(){
if(t<58.65||t>70.88)return
at(107,313,1,0,()=>{
circle(0,0,69,'#081c2b92')
txt('N',0,-88,39,cream)
g.fillStyle='#faf6e2';g.fill(new Path2D('M0 -55L-17 0H17Z'));g.fillStyle='#ff5144';g.fill(new Path2D('M-17 0H17L0 53Z'))
txt('W',-47,0,24);txt('E',47,0,24)
},S(58.65,59.2)*(1-S(70.43,70.86)))
}
function later(){`)
.replace('if(t>=20.22)later()','if(t>=20.22){later();compass()}')
.replace("if(t>63.16){label('3,200+ km',250,63.16,119);label('TOTAL LENGTH',380,63.53,52,'white')}","if(t>63.16){label('3,200+ km',250,63.16,114,gold,563);label('TOTAL LENGTH',380,63.53,52,'white',565)};at(540,1437,1,0,()=>txt('WESTERN AUSTRALIA',0,0,55,cream),S(58.77,59.35)*(1-S(64.89,65.47)))")
.replace("label('LATE 1940s',284,66.39,92)","label('LATE 1940s',284,66.39,86,gold,566)")
.replace('lon=mix(lon,134,zoomOut);z=', 'lon=mix(lon,134,zoomOut);z=')
if(fs.existsSync(d+'lens.js')){
scene=scene.slice(0,scene.indexOf('function map(){'))+read(d+'lens.js')+'\n'+scene.slice(scene.indexOf('function rabbit('))
render=render.replace('for(let k in files)',"Object.assign(files,{real:'jobs/rabbit_zoom/hands.png',roo:'jobs/rabbit_zoom/ref2.png',land:'jobs/rabbit_zoom/land.jpg'});for(let k in files)")}
render=render.replace('jobs/rabbit_full/scene.js',d+'scene.js').replaceAll("'jobs/rabbit_full/'+process","'jobs/rabbit_zoom/'+process").replace(/for\(let t of \[.*?\]\)/,'for(let t of [2.93,3.52,4.01,5.98,6.44,6.91,7.58,8.18,8.52,8.86,9.38,9.86,10.12,10.31,10.6,10.88,11.12,11.44,11.81,12.44,59.83,62.77,64.52,65.19,65.47,65.68,66.13,66.57,67.23,69.84])').replace('jobs/rabbit_full/check.jpg',d+'check.jpg')
fs.writeFileSync(d+'render.cjs',render);fs.writeFileSync(d+'scene.js',scene)

