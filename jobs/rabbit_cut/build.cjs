const fs=require('fs'),d='jobs/rabbit_cut/',read=p=>fs.readFileSync(p,'utf8')
let src=read('jobs/rabbit_zoom/scene.js'),renderer=read('jobs/rabbit_zoom/render.cjs')
function section(start,end,repl){let l=src.indexOf(start),r=src.indexOf(end,l+1);if(l<0||r<0)throw Error(start);src=src.slice(0,l)+repl+'\n'+src.slice(r)}
section('const thigh=', 'let t,cl=',`// Neutral video color transform, performed once per static plate.
for(let k of ['map5','map6','farm','land','shoot','portrait','roo','hare','real']){
let orig=I[k],layer=surface(orig.width,orig.height,{willReadFrequently:true}),isFarm=k=='farm',map=k.startsWith('map')
layer.drawImage(orig,0,0)
let pixels=layer.getImageData(0,0,orig.width,orig.height),data=pixels.data
for(let j=0;j<data.length;j+=4){
let r=data[j],v=data[j+1],b=data[j+2],y=.25*r+.63*v+.12*b,amount=Math.min(1,Math.max(0,(Math.min(r,v)-b)/60))
let sat=isFarm?1-.36*amount:map?1.0-.10*amount:.99-.07*amount
let f=map?1.059:1.027
let l=(y-112)*f+112
data[j]=l+(r-y)*sat*f-(isFarm?5:2)*amount
data[j+1]=l+(v-y)*sat*f
data[j+2]=l+(b-y)*sat*f+(isFarm?12:6)*amount
}
layer.putImageData(pixels,0,0);I[k]=layer.canvas
}`)
section('function lens(){','const words=',read(d+'optics.js')+'\n'+read(d+'actors.js'))
section('function grass(', 'function label(',read(d+'sets.js'))
for(let [a,b] of [['history','victoria'],['hunt','harvest'],['builder','breach'],['compass','later']]){
let l=src.lastIndexOf('function '+a+'('),r=src.lastIndexOf('function '+b+'(');if(l>r)throw Error(a);src=src.slice(0,l)+src.slice(r)}
section('function eat(){\ngrass();let q=', 'const newLines=', '')
section('function joke(){\ngrass()\nlet p=', 'const scenes=', '')
src=src.replace('later();compass()','later()').replace('let rot=pi*(1-S(3,3.81))-.025*sin(pi*S(3.81,4.2)),z=.791+.028*t+.031*sin(pi*S(1.46,2.2))+.34*S(5.41,6.71)+.11*S(7.84,9.29)+.99*S(9.91,11.87)','let rot=pi*(1-S(2.97,3.91)),z=.789+.022*t+.55*S(5.48,6.85)+.24*S(7.85,9.36)+.82*S(9.91,11.87)')
.replace('7.95,10.55','7.96,9.39').replace('1.049+.028*S(6.48,7.4)','1.005').replace('1+.22*focus+.085*(t-6)-.91*leave','1+.52*focus+.035*(t-6)-.77*leave')
.replace('dx=1150*(1-slide),dy=108*sin(pi*slide)','dx=1150*(slide-1),dy=49*sin(pi*slide)').replace('dx-1150,-10+dy+Math.sin(t*4)*3','dx+1150,-5+dy').replace('dx*.58-344','dx+529').replace('side=2150+2830','side=2470+2500')
.replace('start=-531-1640*S(.77,1,slide)','start=-2500,end=510+2110*S(.71,1,slide)').replaceAll('2300-start','end-start')
.replace('122*i-82+20*(t-10)','122*i-82').replace("g.fillStyle='#fff4d9'","g.fillStyle='#fafbfa'").replace("cream='#fff2cb'","cream='#ffffff'").replace("gold='#ffda54'","gold='#ffda4b'")
.replace('892+30*sin(t*1.7),-.032+.025*cos(t*1.65)','881+28*S(31.6,36.99),-.03').replace('2.52+.065*sin(t*1.8)','2.52-.019*(t-63)').replace('2.96-.44*p+.065*sin(t*1.8)','2.96-.44*p-.019*(t-63)').replace('3.12+.11*sin(t*1.7)','2.92+.061*(t-49)')
.replace('let a=m(144-24*q,-36+9*q+7*sin(pi*q)),jump=92*Math.abs(sin(pi*q*5))','let h=hops(39,42.64,5),a=m(144-24*h.x,-36+9*h.x+7*sin(pi*h.x))').replace('bunny(a[0],a[1],.3+.076*q,jump)','grounded(a[0],a[1],.31+.055*q,h,69)')
.replace('let b=cl(k*1.26-.13*i),','let h=hops(51.67,53.69,3,i*.165),b=h.x,').replace('bunny(x,y,.34+(.092*b),Math.abs(97*sin(pi*b*3)),1,-.07*sin(pi*b*6))','grounded(x,y,.31+.065*b,h,77)')
.replace('22*Math.abs(sin(7*t+i))','44*sin(pi*S(a,a+.45))')
.replace('1+.055*(1-p)','1').replace('S(a,a+.34)\nif(p>=1)','S(a,a+.259)\nif(p>=1)')
.replace('g.imageSmoothingQuality=t<20.22?"high":"medium"','g.imageSmoothingQuality="high"').replace('g.imageSmoothingQuality=\'medium\'','g.imageSmoothingQuality=\'high\'')
.replace("let vign=g.createRadialGradient",`let vign=g.createRadialGradient`).replace("#06152280","#07142262")
renderer=renderer.replace('map5:\'jobs/r20/map5.jpg\',map6:\'jobs/r20/map6.jpg\'', "map5:'jobs/r20/m5.png',map6:'jobs/r20/m6.png',pasture:'jobs/rabbit_cut/pasture.png',host:'jobs/rabbit_cut/host.jpg',hare:'jobs/rabbit_cut/hare.png'").replace('jobs/rabbit_zoom/scene.js',d+'scene.js').replaceAll("'jobs/rabbit_zoom/'+process","'jobs/rabbit_cut/'+process").replace('32000000','40000000')
.replace('if(!process.argv[2])','if(!process.argv[2]||process.argv[2]==="--preview")').replace(/for\(let t of \[.*?\]\)/,'for(let t of JSON.parse(process.argv[3]||"[1.17,3.26,5.96,6.23,6.83,7.63,8.39,9.3,10.42,11.93,14.48,15.45,17.6,19.39,21.26,24.32,25.8,27.55,30.49,34.7,37.84,42.2,45.19,46.1,52.64,56.13,57.56,64.36,69.62,72.8]"))')
.replace('height:2304','height:Math.ceil(imgs.length/5)*384').replace('jobs/rabbit_zoom/check.jpg',d+'check.jpg')
fs.writeFileSync(d+'scene.js',src);fs.writeFileSync(d+'render.cjs',renderer)

