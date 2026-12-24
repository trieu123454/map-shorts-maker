const fs=require('fs'),d='jobs/rabbit_full/',read=f=>fs.readFileSync(f,'utf8')
let scene=read('jobs/r20/scene.js'),js=read('jobs/r20/render.cjs')
let route='[[120.58,-19.96],[120.85,-20.38],[121.37,-20.57],[121.7,-21.14],[121.96,-21.32],[122.09,-22.24],[121.91,-22.56],[121.55,-23.64],[121,-24.45],[121.02,-25.89],[120.39,-26.82],[120.2,-27.51],[119.76,-28.12],[119.67,-28.91],[119.8,-29.98],[119.85,-30.85],[120.11,-31.43],[120.92,-32.4],[121.21,-32.96],[121.76,-33.85]]'
scene=scene.replace(/const line=.*?\.map/, 'const line='+route+'.map').replace('11.88)*15','11.88)*(line.length-1)').replace('i<=15;i++','i<line.length;i++').replace('134-14.4*f','134-13.2*f')
.replace('||t>19.08','||t>19.08&&t<20.6||t>52.8&&t<58.8||t>71.85').replace('let k=p.name;if(t<13.98','let k=p.name;if((t<13.98||t>20.6&&t<28.4)')
.replace('function caption(){',read(d+'tail.js')+'\nfunction caption(){')
.replace('if(t>=12.43)end()','if(t>=12.43&&t<20.62)end();if(t>=20.22)later()')
.replace('g.imageSmoothingQuality=\'high\'','g.imageSmoothingQuality=t<20.22?"high":"medium"')
fs.writeFileSync(d+'scene.js',scene)
let more={portrait:'photos/Thomas_Austin.jpg',shoot:'photos/Rabbit_shooting_at_Barwon_Park,_Victoria,_1860s.jpg',farm:'photos/Wheatbelt_view_near_Dowerin.jpg',bush:'photos/Oryctolagus_cuniculus_00001.png'}
for(let f of fs.readdirSync('assets/rabbit/png'))more[f.split('.')[0]]='png/'+f
js=js.replace('...rig.farmer,...rig.rabbit','...rig.farmer,...rig.rabbit,...rig.worker,...rig.austin').replace("for(let k in files)",'for(let [k,f] of Object.entries('+JSON.stringify(more)+'))files[k]="assets/rabbit/"+f;for(let k in files)').replace('jobs/r20/scene.js',d+'scene.js').replace('jobs/r20/words.json',d+'words.json')
.replace(/for\(let t of \[.*?\]\)/,'for(let t of [11.7,20.95,22.41,24.2,25.68,27.3,29.6,30.95,32.78,34.88,36.1,37.83,39.9,41.31,42.99,44.22,45.71,47.4,49.86,51.85,53.2,54.32,56.57,57.98,59.92,62.39,64.38,66.9,69.52,72.36])')
.replace('height:1152','height:2304').replace('jobs/r20/check.jpg',d+'check.jpg').replaceAll("'jobs/r20/v.h264'","'jobs/rabbit_full/'+process.argv[2]+'.h264'").replace('await a.evaluate(async()=>{','await a.evaluate(async(start,stop)=>{').replace('let i=0;i<1200','let i=start;i<stop').replace('enc.close()})','enc.close()},Number(process.argv[2]),Number(process.argv[3]))')
fs.writeFileSync(d+'render.cjs',js)
