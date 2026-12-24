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
const line=[[120.58,-19.96],[120.25,-20.6],[120.23,-21.38],[120.08,-22.35],[120.08,-23.2],[120.12,-24.45],[120.1,-25.8],[119.94,-26.7],[119.76,-27.55],[119.3,-28.58],[119.04,-29.73],[118.9,-30.5],[118.68,-31.4],[118.66,-32.18],[119.2,-33.35],[119.78,-33.93]].map(([x,y])=>[X(x),Y(y)])
function map(){
let rot=pi*(1-S(2.97,3.99))-.038*sin(pi*S(3.95,4.45)),z=.794+.045*S(-.6,2.65)+.035*sin(pi*S(1.46,2.2))+.09*S(3.7,5.9)+.51*S(5.46,7.58)+.4*S(8.14,9.55)+.84*S(10.26,11.63)+.009*t-.003*sin(2*t)
let f=S(7.99,10.92),cx=X(134-14.4*f),cy=Y(-25-2*f)+12*(t-2)*(1-S(4,7))
at(540,890,z,rot,()=>{
g.translate(-cx,-cy);g.drawImage(I.map5,0,0)
if(t>5.3){g.save();g.globalAlpha=S(5.3,6.4);g.drawImage(I.map6,896,768,1664,1536);g.restore()}
if(t<6.25){g.save();g.globalAlpha=(.42+.24*S(.3,.91))*(1-S(5.2,6.22));g.strokeStyle='#ffedbc';g.lineWidth=2.8/z;g.stroke(outline);g.restore()}
if(t>10.1){
let prog=S(10.18,11.88)*15,route=new Path2D;route.moveTo(...line[0]);let x,y
for(let i=1;i<=15;i++){let p=cl(prog-i+1);x=mix(line[i-1][0],line[i][0],p);y=mix(line[i-1][1],line[i][1],p);route.lineTo(x,y);if(p<1)break}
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
let wink=S(15.41,15.51)-S(15.69,15.79),nod=.094*sin(t*5)+.14*S(16.41,17.2)-.2*S(18.74,19.17),laugh=t>15.42&&t<16.71||t>19.08
for(let p of rig.rabbit){
let k=p.name;if(t<13.98&&['eye','pupil','smile','laugh','brow'].includes(k))continue;if((k=='laugh'&&!laugh)||(k=='smile'&&laugh))continue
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
function caption(){
let a=caps.filter(c=>c[0]<=t).pop()[2],n=a.findLastIndex(p=>p[1]<=t)
g.font='900 63px "Segoe UI Black"';let lens=a.map(([w])=>g.measureText(w).width+16),w=lens.reduce((x,y)=>x+y)-16
at(518,1570,Math.min(1,910/w),0,()=>{let x=-w/2;for(let i=0;i<a.length;i++){txt(a[i][0],x,0,63,i===n?gold:'white','Segoe UI Black','left');x+=lens[i]}})
}
return time=>{t=time+.22*S(16.49,16.8,time);g.imageSmoothingQuality='high';g.fillStyle='#0c3c4b';g.fillRect(0,0,1080,1920)
if(t<13.28){map();lens()}if(t>=12.43)end()
let vign=g.createRadialGradient(540,840,445,540,860,1210);vign.addColorStop(0,'#06152200');vign.addColorStop(1,'#06152280');g.fillStyle=vign;g.fillRect(0,0,1080,1920);caption();return C}
}

