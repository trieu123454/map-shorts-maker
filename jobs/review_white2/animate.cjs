const fs=require('fs'),p=__dirname+'/draw.js'
let s=fs.readFileSync(p,'utf8')
s=s.slice(0,s.indexOf('if(n%104'))+`
let blink=0
for(let at of [362,469,581,1205,1382,1433,1768,1889,2028,2529,2650,2789,2855]){
 let d=n-at;blink=Math.max(blink,d<0?ease(1+d/3):1-ease((d-1)/5))
}
if(blink>0){
 for(let [x0,y0,w,h] of [[888,697,192,87],[1205,658,205,109]]){
 c.save();c.translate(x0+w/2,y0+h/2)
 c.drawImage(avatar,x0,y0-18,w,7,-w/2,-h/2,w,h)
 c.translate(0,17*blink);c.scale(1,1-.89*blink)
 c.drawImage(avatar,x0,y0,w,h,-w/2,-h/2,w,h)
 c.restore()
 }}
let [m,r]=n>=315?lips[n]:[0,0]
if(m>.025){
 c.save();c.translate(1168,1021);c.rotate(-.074)
 c.beginPath();c.ellipse(0,7,144,76,0,0,Math.PI*2);c.clip()
 c.drawImage(avatar,1024,935,288,15,-145,-76,290,155)
 c.scale(1-.32*r-.11*m,1)
 const top=-8-19*m,bot=2+65*m
 function path(d,col,w=9){let P=new Path2D(d);c.fillStyle=col;c.fill(P);c.lineJoin='round';c.strokeStyle='#090708';c.lineWidth=w;c.stroke(P);return P}
 path('M-118 -6 Q-75 '+(top-47)+' -20 '+(top-24)+' Q-9 '+(top-18)+' 4 '+(top-25)+' Q45 '+(top-43)+' 116 -8 Q86 '+(bot+54)+' 0 '+(bot+47)+' Q-69 '+(bot+46)+' -118 -6Z','#f1a4a5',12)
 let cavity=path('M-116 -6 Q-47 '+(top-4)+' 0 '+top+' Q54 '+(top-9)+' 114 -8 Q75 '+bot+' 0 '+bot+' Q-64 '+bot+' -116 -6Z','#321721',10)
 c.clip(cavity)
 if(m>.22){c.fillStyle='#cd696e';c.beginPath();c.ellipse(0,bot+4,69,21*m,0,0,7);c.fill()}
 if(m>.32){c.fillStyle='#fffaf4';c.beginPath();c.ellipse(0,top-4,85,16*m+3,0,0,7);c.fill()}
 c.restore()
}c.restore()}
`+s.slice(s.indexOf('function frame('))
let a=s.indexOf("if(k=='intro')"),b=s.indexOf("}else if(k=='reveal'")
s=s.slice(0,a)+s.slice(a,b).replace(/\b(270|273|274|275|276|296|322)\b/g,x=>Number(x)+34)+s.slice(b)
s=s.replace('n>=281','n>=315')
s=s.slice(0,s.indexOf('person(1471,807)'))+`
person(1471,807)
if(k==='skill'){
 title('MAP SHORTS',567,164,132,Y,966)
 title('MAKER',567,318,144,L,863,.018)
 ;['Giọng đọc','Chuyển động bản đồ','Kiểm tra video'].forEach((s,i)=>{
 let z=pop((f-i*28)/12);if(z>0)tag(s,570,493+i*142+65*(1-z),730,[L,Y,G][i])})
}else if(k==='git'){
 title('Tự làm thử?',565,233,121,Y,965)
 title('GitHub',565,437,169,L,907,.025)
 tag('Link ở phần mô tả',560,688,770,G)
 cursor(875+9*a,706+12*a,.86)
}else{
 title('Cần mình',567,207,127,Y,924)
 title('làm video?',567,389,144,G,962,.021)
 tag('Số điện thoại ở tiêu đề',566,650,869,L)
 cursor(909+10*a,653+11*a,.87)
}
`+s.slice(s.indexOf('}\nif(n>=315'))
fs.writeFileSync(p,s)

