async function setup(files,rig,coast){
const I={},C=document.createElement('canvas'); C.width=1080;C.height=1920;document.body.append(C)
let g=C.getContext('2d',{alpha:false}),pi=Math.PI,sin=Math.sin,cos=Math.cos
await Promise.all(Object.entries(files).filter(([k])=>k!=="words").map(async([k,v])=>{let a=new Image;a.src=v;await a.decode();I[k]=a}))
const thigh=I['rabbit/haunch.png'],blend=document.createElement('canvas');blend.width=thigh.width;blend.height=thigh.height
let ctx=blend.getContext('2d');ctx.drawImage(thigh,0,0);ctx.globalCompositeOperation='destination-in'
let fade=ctx.createLinearGradient(0,0,90,124);fade.addColorStop(0,'#0000');fade.addColorStop(.42,'#0000');fade.addColorStop(.98,'#000');ctx.fillStyle=fade;ctx.fillRect(0,0,blend.width,blend.height);I['rabbit/haunch.png']=blend
let t,cl=x=>Math.min(1,Math.max(0,x)),mix=(a,b,v)=>a+(b-a)*v,S=(a,b,u=t)=>{let v=cl((u-a)/(b-a));return v*v*v*(10+v*(-15+6*v))},pop=(a,b)=>S(a,b)+.085*sin(pi*S(a,b))*S(a,b)*5
function at(x,y,z,r,fn,alpha=1){g.save();g.translate(x,y);g.rotate(r);g.scale(z,z);g.globalAlpha*=cl(alpha);fn();g.restore()}
function shadow(b,y=6,a=.5){g.shadowColor='rgba(18,12,7,'+a+')';g.shadowBlur=b;g.shadowOffsetY=y}
function pic(k,x,y,w,h=w*I[k].height/I[k].width){g.drawImage(I[k],x-w/2,y-h/2,w,h)}
function circle(x,y,r,color){g.fillStyle=color;g.beginPath();g.arc(x,y,r,0,2*pi);g.fill()}
function txt(str,x,y,size,col='white',font='Segoe UI Black',align='center'){g.save();g.font='900 '+size+'px "'+font+'"';g.lineJoin='round';g.textAlign=align;g.textBaseline='middle';g.strokeStyle='#241d19';g.lineWidth=size*.115;shadow(7,5,.43);g.strokeText(str,x,y);g.shadowColor='transparent';g.fillStyle=col;g.fillText(str,x,y);g.restore()}
const gold='#ffda54'
const X=x=>(x+180)/360*8192-5376,Y=y=>(1-Math.asinh(Math.tan(y*pi/180))/pi)*4096-2816
let outline=new Path2D;for(const p of coast){p[0].forEach(([x,y],j)=>outline[j?'lineTo':'moveTo'](X(x),Y(y)));outline.closePath()}
const line=[[120.58,-19.96],[120.85,-20.38],[121.37,-20.57],[121.7,-21.14],[121.96,-21.32],[122.09,-22.24],[121.91,-22.56],[121.55,-23.64],[121,-24.45],[121.02,-25.89],[120.39,-26.82],[120.2,-27.51],[119.76,-28.12],[119.67,-28.91],[119.8,-29.98],[119.85,-30.85],[120.11,-31.43],[120.92,-32.4],[121.21,-32.96],[121.76,-33.85]].map(([x,y])=>[X(x),Y(y)])
function map(){
let rot=pi*(1-S(2.97,3.99))-.038*sin(pi*S(3.95,4.45)),z=.794+.045*S(-.6,2.65)+.035*sin(pi*S(1.46,2.2))+.09*S(3.7,5.9)+.51*S(5.46,7.58)+.4*S(8.14,9.55)+.84*S(10.26,11.63)+.009*t-.003*sin(2*t)
let f=S(7.99,10.92),cx=X(134-13.2*f),cy=Y(-25-2*f)+12*(t-2)*(1-S(4,7))
at(540,890,z,rot,()=>{
g.translate(-cx,-cy);g.drawImage(I.map5,0,0)
if(t>5.3){g.save();g.globalAlpha=S(5.3,6.4);g.drawImage(I.map6,896,768,1664,1536);g.restore()}
if(t<6.25){g.save();g.globalAlpha=(.42+.24*S(.3,.91))*(1-S(5.2,6.22));g.strokeStyle='#ffedbc';g.lineWidth=2.8/z;g.stroke(outline);g.restore()}
if(t>10.1){
let prog=S(10.18,11.88)*(line.length-1),route=new Path2D;route.moveTo(...line[0]);let x,y
for(let i=1;i<line.length;i++){let p=cl(prog-i+1);x=mix(line[i-1][0],line[i][0],p);y=mix(line[i-1][1],line[i][1],p);route.lineTo(x,y);if(p<1)break}
g.lineJoin=g.lineCap='round';g.lineWidth=9;g.strokeStyle='#442322';g.stroke(route);g.strokeStyle='#ffda39';g.lineWidth=5.8;g.stroke(route);for(let [u,v] of [line[0],[x,y]]){circle(u,v,6,'#321e18');circle(u,v,4.5,'white')}
}
})
function unused(){}
if(t<5.7)at(540+sin(rot)*z*12*(t-2),890-cos(rot)*z*12*(t-2),z/.81,rot,()=>{txt('AUSTRALIA',0,-4,57,'#fff5cf')},1-S(5,5.7))
if(t>2.23&&t<4.49){let b=S(2.25,2.91)*(1-S(3.86,4.47));at(540,890,1,rot-pi,()=>{at(-288-670*(1-b),140,1,-.32,()=>{shadow(18,12);pic('hand',-200,36,640)})})}
if(t>10.43){at(535,265,pop(10.44,11.07),-.035,()=>txt('1,800+ km',0,0,105,gold));at(540,1430,1,0,()=>txt('WESTERN AUSTRALIA',0,0,41,'#fff3cf'),S(11.14,11.56)*(1-S(12.25,12.7)))}
}
function lens(){
let e=S(5.57,6.53),slide=S(8.08,9.17),out=S(9.85,10.88),r=390+20*e+38*slide+90*S(9.26,10.21),x=510+970*(1-e)-80*slide+30*sin(t*2)-1220*out,y=847+740*(1-e)+20*cos(t*2)-100*slide+900*out
if(t<5.56||t>10.89)return
at(x,y,r/410,-.16+.38*slide+.03*sin(t*3),()=>{
g.save();shadow(22,15);circle(0,0,395,'#d9c290');g.restore()
g.save();g.beginPath();g.arc(0,0,393,0,pi*2);g.clip();g.rotate(.16-.38*slide-.03*sin(t*3))
g.translate(600*slide,0)
pic('field',0,-15,2450)
at(0,18+8*sin(t*9),.97+.055*sin(t*5),.04*sin(t*4),()=>{shadow(12,11);pic(t<7.49?'kiss':'caught',0,0,595)})
if(t>7.48)at(0,-250,pop(7.48,7.68),-.12,()=>txt('?!',0,0,124,gold))
at(0,0,1,0,()=>pic('fence',-500-100*slide,0,1870-480*slide+120*S(8.8,10.2)),S(8.38,8.92))
if(t>9.12){at(-590,-180,pop(9.14,9.54),-.15,()=>{txt('Fence',0,-20,85,gold,'Comic Sans MS');txt('↓',0,72,110)})}
g.restore()
let w=410*180/53;pic('lens',w*(.5-65/180),w*(I.lens.height/I.lens.width/2-66/180),w)
})
}
function rabbit(x,y,z){
at(x,y,z,0,()=>{
g.translate(-480,-550);const head=rig.rabbit.find(p=>p.name=='head')
function pivot(p,a){g.translate(p.x,p.y);g.rotate(a);g.translate(-p.x,-p.y)}
let wink=S(15.41,15.51)-S(15.69,15.79),nod=.094*sin(t*5)+.14*S(16.41,17.2)-.2*S(18.74,19.17),laugh=t>15.42&&t<16.71||t>19.08&&t<20.6||t>52.8&&t<58.8||t>71.85
for(let p of rig.rabbit){
let k=p.name;if((t<13.98||t>20.6&&t<28.4)&&['eye','pupil','smile','laugh','brow'].includes(k))continue;if((k=='laugh'&&!laugh)||(k=='smile'&&laugh))continue
g.save();if(p.parent||k=='head')pivot(head,nod)
if(k.startsWith('ear'))pivot(p,(k=='ear'?.13:-.07)*sin(t*6)+.21*sin(19*t)*(1-S(14,14.8)))
if(k=='eye'||k=='pupil'){g.translate(0,363);g.scale(1,1-.30*wink);g.translate(0,-363)}
if(k=='pupil'&&wink>.55){g.beginPath();g.moveTo(258,370);g.quadraticCurveTo(287,344,316,365);g.strokeStyle='#261a14';g.lineWidth=7;g.stroke();g.restore();continue}if(k=='pupil')g.translate(4*sin(5*t)-4*S(17,17.6),-5*S(17,17.6))
if(k=='brow')pivot(p,.21+.3*sin(t*4))
if(k=='laugh')pivot(p,.09*sin(t*25))
g.drawImage(I[p.file],p.left,p.top);g.restore()
}
})
}
function end(){
let enter=S(12.43,13.27),wide=S(16.48,17.43)
at(0,5*(1-enter),1,0,()=>{g.globalAlpha=enter;
let w=2730-125*wide+40*sin(t);pic('field',555+100*sin(t*.5),952,w,w*.75)
let v=g.createLinearGradient(0,1010,0,1920);v.addColorStop(0,'#3b210400');v.addColorStop(1,'#4b2609bc');g.fillStyle=v;g.fillRect(0,1010,1080,910)
if(wide>0)at(-380+710*wide,1247,1,0,()=>{g.scale(1,.125);shadow(28,0);circle(0,0,210,'#361b074f')});let angry=S(18.6,19.04)
if(t>16.49)at(-380+710*wide,1242+3*sin(7*t),1.47+.09*angry,-.06+.02*sin(t*5)+.03*sin(t*50)*angry,()=>{
g.translate(-160,-480)
if(t<18.88){for(let p of rig.farmer){g.save();g.translate(p.x,p.y);g.rotate((p.name=='arm_L'?.135:p.name=='head'?.065:.0)*sin(6*t));g.translate(-p.x,-p.y);g.drawImage(I[p.file],p.left,p.top);g.restore()}}
else{at(160,480,1+.035*sin(t*23),0,()=>pic('angry',0,-185*I.angry.height/I.angry.width,370))}
})
let xx=525+238*wide,yy=1270+70*wide
if(t>13.08){
let b=pop(13.08,13.88)
at(xx,yy,b,0,()=>{g.save();g.scale(1,.106);shadow(34,5);circle(0,0,340-120*wide,'#3d220946');g.restore();rabbit(0,-8,(1.67+.055*sin(t*3)-.70*wide)*(1+.08*S(15.1,15.9)))})
}
if(t>15.24&&t<16.7)at(237,506-115*S(15.3,16.6),pop(15.3,15.65),-.25,()=>txt('♥',0,0,126,'#ff5054','Segoe UI'),1-S(16,16.63))
if(t>18.84)at(318,391,pop(18.84,19.13),-.12,()=>txt('!!!',0,0,125,'#ffcd33'))
})
}
const words=(await (await fetch(files.words)).json()).captions.flatMap(c=>c.words)
let caps=[[0,'Take a look at Australia.'],[1.42,'Oh, damn!'],[2.51,"It's upside down!"],[3.9,"Okay, that's better."],[5.37,"Now, let's zoom in"],[6.62,'a little more.'],[7.44,'Nope, not there!'],[9.01,'There it is!'],[9.9,"That's a fence"],[10.8,'over 1,800 kilometers long,'],[12.72,'built just to keep'],[13.9,'this cute little guy out.'],[15.21,"He's cute, right?"],[16.92,'But Australian farmers?'],[18.28,'They absolutely hate'],[19.47,'these guys!']]
let index=0;for(let [i,c] of caps.entries()){let arr=c[1].split(' ');c[2]=arr.map((w,j)=>{let s=words[index++].s;return [w,j?Math.min(caps[i+1]?.[0]||20.3,Math.max(c[0]+.07*j,s)):c[0]]})}
﻿const laterWords=words.filter(w=>w.s>=20.3&&w.w!==',000')
let ix=0
for(let phrase of ["Back in 1859,","a guy named","Thomas Austin","released 13 wild rabbits","on his property","in Victoria,","just so he could","hunt them for fun.","But these guys breed","crazy freaking fast!","Just seven years later,","hunters had already","killed 14,000 rabbits","on that property alone!","They devoured crops","and native plants","as they spread","across the continent,","reaching Western Australia","by the 1890s.","So, in 1901,","workers started building","this massive fence","to protect farmland","in the west.","But by 1902,","before the fence","was even finished,","rabbits were already","hopping around","on the western side.","Wait...","that's the side","we were supposed","to protect!","So they built","another fence","farther west.","And then","a third one!","Over 3,200 kilometers","of fencing in total.","By the late 1940s,","Australia had","an estimated","600 million rabbits.","And Thomas just","wanted to go hunting."]){
let arr=phrase.split(' ').map(k=>{let o=laterWords[ix++];if(!o)throw Error(k);let a=o.s
if(k==='And'&&a>71)a=71.13;if(k==='By'&&a>66)a=65.95;if(k==='Just'&&a>31)a=31.79;if(k==='They'&&a>37)a=36.92;if(k==='But'&&a<30)a=28.54;if(k==='So'&&a>58)a=58.69;if(k==='Over')a=63.3;if(k==='1902,')a=50
return [k,a]});caps.push([arr[0][1],phrase,arr])
}
if(ix!==laterWords.length)throw Error('word mismatch '+ix+' / '+laterWords.length)
const teal='#63fff2',cream='#fff2cb',red='#ff6750',abyss='#09273a'
const overlay=document.createElement('canvas');overlay.width=1080;overlay.height=1920
function sheet(k,x,y,w,deg,caption){
at(x,y,1,deg,()=>{let h=w*I[k].height/I[k].width
g.save();shadow(28,18,.55);g.fillStyle='#fff4d9';g.fillRect(-w/2-19,-h/2-19,w+38,h+107);g.restore()
pic(k,0,0,w);g.font='bold 41px "Segoe UI"';g.textAlign='center';g.fillStyle='#342116';g.fillText(caption,0,h/2+57)})
}
function grass(farm=false){
let k=farm?'farm':'field',w=Math.max(1928*I[k].width/I[k].height,1300)*(1.09+.038*cos(t*.94))
pic(k,540+115*sin(t*.83),963,w)
let v=g.createLinearGradient(0,920,0,1920);v.addColorStop(0,'#2f230700');v.addColorStop(1,'#342000bd');g.fillStyle=v;g.fillRect(0,0,1080,1920)
}
function paper(){
g.fillStyle='#ead6aa';g.fillRect(0,0,1080,1920)
at(540,980,1+.05*sin(t*.95),0,()=>pic('shoot',0,0,3350),.18)
let a=g.createLinearGradient(0,0,0,1920);a.addColorStop(0,'#9c6d3526');a.addColorStop(.68,'#57361f20');a.addColorStop(1,'#20150ed6');g.fillStyle=a;g.fillRect(0,0,1080,1920)
}
function label(v,y,a,size=116,col=gold,x=536){if(t>a)at(x,y,pop(a,a+.36),-.031,()=>txt(v,0,0,size,col))}
function shade(x,y,w){at(x,y,1,0,()=>{g.scale(1,.112);let c=g.createRadialGradient(0,0,2,0,0,w);c.addColorStop(0,'#261607af');c.addColorStop(1,'#28160a00');circle(0,0,w,c)})}
function sprite(k,x,y,w,angle=0){at(x,y,1,angle,()=>{let h=w*I[k].height/I[k].width;pic(k,0,-h/2,w,h)})}
function bunny(x,y,z,jump=0,flip=1,angle=0){
if(z<.003)return
shade(x,y,294*z);at(x,y-jump,1,angle,()=>{g.scale(flip,1);rabbit(0,0,z)})
}
function world(lon,lat,z){
g.save();g.translate(540,909);g.scale(z,z);g.translate(-X(lon),-Y(lat));g.drawImage(I.map5,0,0);g.drawImage(I.map6,896,768,1664,1536)
g.strokeStyle='#fff9dbb5';g.lineWidth=2/z;g.stroke(outline);g.restore()
return (x,y)=>[540+(X(x)-X(lon))*z,909+(Y(y)-Y(lat))*z]
}
function marker(p,name,alpha){
at(...p,alpha,0,()=>{circle(0,0,18+15*(1+sin(t*6)),'#ffca515c');circle(0,0,17,'white');circle(0,0,11,'#ef4935');txt(name,0,-74,57,cream)})
}
function history(){
paper();let out=S(22.96,23.62)
label('1859',266,20.32,137)
let move=S(21.48,22.56)
at(0,-1300*out,1,0,()=>{
sheet('portrait',542-230*move,845+30*sin(3*t),660-164*move,-.055+.017*sin(t*2),'Thomas Austin')
sprite('austin_portrait',1380-633*move,1306,405,-.045+.025*sin(t*4))})
if(t>23){at(0,1030*(1-out),1,0,()=>{
sprite('austin_release',755,1190,625,.04*sin(t*4))
for(let i=0;i<13;i++){let q=S(23.28+i*.066,24.27+i*.061),k=i%5
bunny(570-(475-139*k)*q,1158+Math.floor(i/5)*109+20*sin(i),.265*q,132*Math.abs(sin(q*pi*2)),k<3?1:-1)}
label('13+ wild rabbits',555,23.46,81,cream)})}
}
function victoria(){
let q=S(24.6,26.36),m=world(136+7*q,-28-8*q,1.19+1.79*q)
marker(m(143.98,-38.25),'Barwon Park',pop(24.75,25.22));label('VICTORIA',345,25.2,92)
}
function hunt(){
grass(true)
let s=S(28.25,28.99),fast=S(29.29,31.43)
let xx=403-112*s
shade(xx,1298,283)
sprite(t<29.83?'austin_proud':'austin_panic',xx,1292,575-80*s,.03*cos(4*t)+fast*.042*sin(t*37))
bunny(765,1343,.78-.17*s,60*sin(pi*S(27.18,27.84)))
for(let i=0;i<27;i++){let k=i%6,row=Math.floor(i/6),a=28.57+.076*i,p=pop(a,a+.34)
if(p>.01)bunny(93+k*181+45*sin(row*7+k),1092+row*84+42*sin(i*9),(.236+.093*(1+sin(21*i)))*p,75*sin(S(a,a+.36)*pi)+23*Math.abs(sin(9*t+i)),i%3?1:-1)}
if(t>29.64){label('FAST!',328,30.86,146);for(let i=0;i<3;i++)if(t>29.74+i*.22)txt('!',280+56*i,530+25*sin(t*8+i),96,gold)}
}
function harvest(){
paper();let q=S(32.8,34.02)
label('1866',260,31.82,127)
sheet('shoot',533,872-211*q,892+30*sin(t*1.7),-.032+.025*cos(t*1.65),'Barwon Park  •  Victoria')
if(t>33.42)at(540,1287,pop(33.42,33.86),-.03,()=>{
let value=Math.round(14000*S(33.43,34.93));txt(value.toLocaleString('en-US'),0,-25,149,gold);txt('RABBITS HUNTED',0,95,56,cream)})
}
function eat(){
grass();let q=S(36.62,39.4);let x=848-586*q
for(let i=0;i<9;i++){let u=90+i*119,h=1210+45*sin(i*4),bit=S(36.84+(8-i)*.217,37.04+(8-i)*.217)
sprite('props_stubble',u,h,159);if(bit<1)at(u,h,1,.07*sin(t*3+i),()=>{g.scale(1,1-bit);sprite('props_wheat',0,0,196)},1-bit)}
bunny(x+98,1350,1.11+sin(t*16)*.026,Math.abs(48*sin(t*7)),1,-.23-.08*sin(t*16))
for(let i=0;i<22;i++){let p=(t*2.8+i*.397)%1;circle(x-159-128*p*sin(i*3),1102-136*sin(pi*p)+p*90,8*(1-p),gold)}
}
const newLines=[line,[[121.02,-25.89],[119.48,-25.96],[119,-26.21],[118.55,-26.97],[117.78,-27.62],[117.16,-28.53],[117.28,-29.6],[117.86,-31.13],[118,-31.83],[118.63,-32.86],[118.94,-33.85],[119.51,-34.31]].map(([x,y])=>[X(x),Y(y)]),[[117.78,-27.62],[116.73,-27.57],[115.9,-27.7],[114.17,-27.71]].map(([x,y])=>[X(x),Y(y)])]
function route(j,progress,lon,z){
if(progress<=0)return
let pts=newLines[j],n=(pts.length-1)*progress,path=new Path2D,x,y
for(let i=1;i<pts.length;i++){
let v=cl(n-i+1),[u,h]=pts[i-1],p=pts[i]
if(i==1)path.moveTo(540+(u-X(lon))*z,909+(h-Y(-27))*z)
x=540+(mix(u,p[0],v)-X(lon))*z;y=909+(mix(h,p[1],v)-Y(-27))*z
path.lineTo(x,y);if(v<1)break}
g.lineCap=g.lineJoin='round';g.strokeStyle='#32221e';g.lineWidth=22;g.stroke(path);g.strokeStyle=[gold,teal,'#ff815e'][j];g.lineWidth=12;g.stroke(path);circle(x,y,16,'#321d19');circle(x,y,10,'white')
}
function invasion(last=false){
let q=last?S(66.42,69.89):S(39.09,42.48),west=last?0:S(41.1,44.79),z=1.017+.09*q+1.4*west+(last?.014*(t-67):0),lon=134-14*west,lat=-26-west
let m=world(lon,lat,z)
g.save();g.translate(540,909);g.scale(z,z);g.translate(-X(lon),-Y(lat));g.clip(outline)
let cx=X(144),cy=Y(-38)
if(!last){
let r=25+803*q;let grad=g.createRadialGradient(cx,cy,0,cx,cy,r);grad.addColorStop(0,'#fb4714b3');grad.addColorStop(.85,'#ff6b299d');grad.addColorStop(1,'#ffcb2a10');circle(cx,cy,r,grad)
}
for(let i=0;i<420;i++){
let a=X(112)+970*((i*.61803399)%1)+12*sin(i*53),b=Y(-10)+815*((i*.75487766)%1)+14*cos(i*3)
let k=last?(i/420):Math.hypot(a-cx,b-cy)/835
if(k<q){let p=cl((q-k)*19);circle(a,b,6*p,'#522617');circle(a,b,4.1*p,cream)}}
g.restore()
if(!last){
if(t<41.72)at(0,0,1,0,()=>marker(m(143.98,-38.25),'Victoria',1),1-S(40.5,41.71))
let a=m(144-24*q,-36+9*q+7*sin(pi*q)),jump=92*Math.abs(sin(pi*q*5))
bunny(a[0],a[1],.3+.076*q,jump)
label('1890s',283,41.84,124);if(t>41.14)label('WESTERN AUSTRALIA',1400,41.14,59,cream)
}else{
label('LATE 1940s',284,66.39,92)
if(t>68.46)at(540,520,pop(68.46,68.96),-.028,()=>{txt('~600 MILLION',0,0,107,gold);txt('RABBITS',0,104,73)})
for(let i=0;i<18;i++){let a=67.62+i*.138,q=pop(a,a+.37);if(q>0)bunny((i%6)*181+70+37*sin(i*4),1227+Math.floor(i/6)*128+32*sin(i*8),(.35+.063*cos(i))*q,22*Math.abs(sin(7*t+i)),i%3?1:-1)}
}
}
function westmap(all=false){
let p=all?S(58.49,62.95):S(43.27,45.25),z=all?2.96-.44*p+.065*sin(t*1.8):2.51+.32*p,lon=all?120.32-1.57*p:120
let m=world(lon,-27,z)
route(0,all?1:p,lon,z)
if(!all){label('1901',247,43.83);label('PLANNED ROUTE',1436,44.38,56,cream);return}
let second=S(59.24,60.92),third=S(61.56,62.92)
route(1,second,lon,z);route(2,third,lon,z)
for(let [i,x,y,c] of [[0,122.95,-23,gold],[1,116.13,-30,teal],[2,114.75,-26.6,'#ff815e']]){
let a=[58.65,59.87,61.98][i]
if(t>a)at(...m(x,y),pop(a,a+.35),0,()=>{circle(0,0,52,'#27221d');circle(0,0,45,c);txt(String(i+1),0,-1,57,'white')})}
if(t>63.16){label('3,200+ km',250,63.16,119);label('TOTAL LENGTH',380,63.53,52,'white')}
}
function builder(x,y,scale){
at(x,y,scale,0,()=>{
g.translate(-186,-472)
for(let p of rig.worker){
let phi=7.95*(t-45.09)
let rot=p.name=='arm_L'?-.09+.265*cos(phi):p.name=='head'?.052*cos(phi-.4):0
at(p.x,p.y,1,rot,()=>g.drawImage(I[p.file],p.left-p.x,p.top-p.y))}})
}
function works(){
grass(true)
let q=S(45.28,48.77),enter=S(45.08,45.86)
let x=752+215*(1-enter)+42*q
shade(x,1295,256)
for(let i=0;i<3;i++){let start=45.09+.65*i,p=S(start,start+.48)
if(p>0){let u=286-(i*478)+q*150;at(u,1273,1,0,()=>{g.scale(1,p);sprite('props_fence',0,0,535)})}}
builder(x,1298,1.56)
label('1901',293,45.01,119)
if(t>47.19)label('FARMLAND',520,47.24,69,cream,317)
for(let j=0;j<4;j++){let a=45.485+j*.79,p=cl((t-a)/.24)
if(p>0&&p<1)at(x-236,730,1,0,()=>{g.strokeStyle=gold;g.lineWidth=11;for(let k=0;k<5;k++){let o=k*.9;g.beginPath();g.moveTo(cos(o)*32,sin(o)*32);g.lineTo(cos(o)*(40+p*77),sin(o)*(40+p*77));g.stroke()}},1-p)}
}
function breach(){
let lon=119.42,z=3.12+.11*sin(t*1.7),m=world(lon,-27,z)
label('1902',253,49.18)
route(0,.375,lon,z)
let p=S(50.43,51.12),u=m(121,-24.7),v=m(120,-28.4)
g.save();g.setLineDash([17,18]);g.strokeStyle='#fff3cfba';g.lineWidth=7;g.beginPath();g.moveTo(...u);g.lineTo(...v);g.lineTo(...m(119.8,-31));g.lineTo(...m(121.8,-33.8));g.stroke();g.restore()
at(520,1405,p,0,()=>txt('UNFINISHED',0,0,69,cream))
let k=S(51.69,54.09)
for(let i=0;i<3;i++){let b=cl(k*1.26-.13*i),[x,y]=m(124.16-6.9*b,-28.9+i*1.65)
bunny(x,y,.34+(.092*b),Math.abs(97*sin(pi*b*3)),1,-.07*sin(pi*b*6))}
if(t>53.35)label('WEST',488,53.41,86,gold,270)
}
function joke(){
grass()
let p=S(54.04,55.25),reaction=S(55.51,56.02),x=779+47*sin(t*2)
shade(x,1200,239)
sprite('crew_stunned',x,1215,454+44*reaction,.04*sin(t*4)+.033*sin(t*52)*sin(reaction*pi))
sprite('props_fence',807,1394,610,.02)
for(let i=0;i<3;i++){let q=S(54.04+i*.26,54.76+i*.26)
bunny(470-227*q+156*i,1210+106*i,[.83,.54,.48][i],99*sin(q*pi)+Math.abs(24*sin(t*14+i)), -1,.06*sin(t*14+i))}
if(t<55.69)label('WEST SIDE',318,54.06,83)
else{label('?!',364,55.67,146,gold,721);let fall=S(55.69,56.43)
if(fall<1)at(824+72*fall,896+1170*fall,1,5*fall,()=>pic('props_hammer',0,0,174))}
}
function finale(){
paper()
let b=S(71.49,72.62)
shade(540,1366,406)
sprite('austin_deadpan',554,1376,756+64*b,.019*sin(4*t))
bunny(887,1401,.46,85*sin(pi*S(71.56,72.08)))
bunny(198,1422,.59,94*sin(pi*S(71.96,72.48)),-1)
label('...',299,72.41,139,cream)
}
const scenes=[[20.22,history],[24.58,victoria],[26.27,hunt],[31.54,harvest],[36.66,eat],[38.73,()=>invasion()],[43.22,()=>westmap()],[45.01,works],[48.98,breach],[54.06,joke],[58.42,()=>westmap(true)],[65.71,()=>invasion(true)],[70.86,finale]]
function later(){
let i=scenes.findLastIndex(([a])=>a<=t),[a,fn]=scenes[i],p=S(a,a+.34)
if(p>=1){fn();return}
if(i>0)scenes[i-1][1]()
let old=g;g=overlay.getContext('2d',{alpha:false});g.imageSmoothingQuality='medium';fn();g=old
at(540,960,1+.055*(1-p),0,()=>g.drawImage(overlay,-540,-960),p)
}



function caption(){
let a=caps.filter(c=>c[0]<=t).pop()[2],n=a.findLastIndex(p=>p[1]<=t)
g.font='900 63px "Segoe UI Black"';let lens=a.map(([w])=>g.measureText(w).width+16),w=lens.reduce((x,y)=>x+y)-16
at(518,1570,Math.min(1,910/w),0,()=>{let x=-w/2;for(let i=0;i<a.length;i++){txt(a[i][0],x,0,63,i===n?gold:'white','Segoe UI Black','left');x+=lens[i]}})
}
return time=>{t=time+.22*S(16.49,16.8,time);g.imageSmoothingQuality=t<20.22?"high":"medium";g.fillStyle='#0c3c4b';g.fillRect(0,0,1080,1920)
if(t<13.28){map();lens()}if(t>=12.43&&t<20.62)end();if(t>=20.22)later()
let vign=g.createRadialGradient(540,840,445,540,860,1210);vign.addColorStop(0,'#06152200');vign.addColorStop(1,'#06152280');g.fillStyle=vign;g.fillRect(0,0,1080,1920);caption();return C}
}

