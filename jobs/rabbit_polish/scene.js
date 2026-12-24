async function setup(files,rig,coast){
const I={},C=document.createElement('canvas'); C.width=1080;C.height=1920;document.body.append(C)
let g=C.getContext('2d',{alpha:false}),pi=Math.PI,sin=Math.sin,cos=Math.cos
await Promise.all(Object.entries(files).filter(([k])=>k!=="words").map(async([k,v])=>{let a=new Image;a.src=v;await a.decode();I[k]=a}))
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
﻿const palm=document.createElement('canvas');palm.width=726;palm.height=1844;const ph=palm.getContext('2d');ph.drawImage(I.real,810,0,726,248,0,0,726,1068);ph.drawImage(I.real,810,248,726,776,0,1068,726,776);const roos=new Path2D('M0 499 Q46 502 78 490 L99 453 Q64 417 70 335 Q72 292 121 244 L155 207 L129 155 Q77 140 54 112 Q60 98 121 109 Q102 79 107 69 Q130 64 155 104 L211 114 L249 132 Q251 120 274 108 Q282 91 302 86 Q297 58 305 33 Q315 46 326 82 L338 91 Q361 33 393 40 Q395 69 356 114 L338 160 L337 207 Q369 253 382 322 L378 481 Q382 540 494 561 L495 584 Q379 578 354 520 L327 519 L319 540 L217 527 L275 512 Q292 504 263 415 Q240 344 271 318 L264 255 L237 246 Q232 324 184 390 L146 522 L139 544 L161 561 L228 574 L240 591 L106 575 Q87 569 103 521 L0 508 Z M217 172 L250 157 L267 159 L250 195 L226 188Z M305 435 L340 440 L343 485 L316 477Z')
// Ease in and out without stopping halfway or springing back.
function travel(a,b,ramp=.30,u=t) {
 let q=cl((u-a)/(b-a)),m=Math.min(q,1-q)
 const k=m/ramp,dist=(m<ramp?ramp*k*k*k*(1-.5*k):m-ramp/2)/(1-ramp)
 return q<.5?dist:1-dist
}
// Cache the lettering at 3x, so the same glyphs follow subpixel camera changes.
const plates=new Map()
function plate(str,x,y,size,col='white',font='Segoe UI Black'){
 const key=[str,size,col,font].join('/')
 if(!plates.has(key)){
  const ctx=surface(2,2),style='900 '+size+'px "'+font+'"'
  ctx.font=style
  const w=Math.ceil(ctx.measureText(str).width+size*.58+12),h=Math.ceil(size*1.65+22)
  ctx.canvas.width=3*w;ctx.canvas.height=3*h;ctx.scale(3,3)
  ctx.font=style;ctx.textAlign='center';ctx.lineJoin='round';ctx.textBaseline='middle'
  ctx.lineWidth=size*.115;ctx.strokeStyle='#241d19';ctx.shadowColor='#120c0760';ctx.shadowBlur=15;ctx.shadowOffsetY=12
  ctx.strokeText(str,w/2,h/2);ctx.shadowColor='transparent';ctx.fillStyle=col;ctx.fillText(str,w/2,h/2)
  plates.set(key,{canvas:ctx.canvas,w,h})
 }
 const p=plates.get(key)
 g.drawImage(p.canvas,x-p.w/2,y-p.h/2,p.w,p.h)
}
const shutter=surface(1080,1920,{alpha:false})
function opening(){
 const now=t
 const flip=travel(2.76,3.11)*(1-travel(3.68,4.01)),lift=travel(5.33,5.75)*(1-travel(6.02,6.46))
 const pan=travel(7.91,8.38)*(1-travel(8.86,9.27)),dive=travel(9.53,9.89)*(1-travel(10.24,10.61))
 const width=Math.max(.40*flip,.37*lift,.32*pan,.32*dive)
 if(width<.025){map();lens();return}
 // Integrate a short exposure on moving layers only, leaving captions sharp.
 const n=flip>.04||lift>.04?5:3
 for(let i=0;i<n;i++){
  t=now+width*((i+.5)/n-.5)/60
  g.fillStyle='#0c3c4b';g.fillRect(0,0,1080,1920)
  map();lens()
  shutter.globalAlpha=1/(1+i);shutter.drawImage(C,0,0)
 }
 t=now;g.drawImage(shutter.canvas,0,0)
}


function map(){
const rot=pi*(1-travel(2.87,3.96,.31))
const z=.791*Math.exp(.0305*t+.316*travel(5.14,6.98,.38)+.052*travel(7.41,9.75)+.445*travel(9.56,12.06,.34))
const f=travel(7.84,10.55,.34),cx=X(134-13.2*f),cy=Y(-25-2*f)+9*(t-2)*(1-S(4,7))

at(540,890,z,rot,()=>{
g.translate(-cx,-cy);g.drawImage(I.map5,0,0)
if(t>5.3){g.save();g.globalAlpha=S(5.3,6.4);g.drawImage(I.map6,896,768,1664,1536);g.restore()}
if(t<6.25){g.save();g.globalAlpha=(.42+.24*S(.3,.91))*(1-S(5.2,6.22));g.strokeStyle='#ffedbc';g.lineWidth=2.8/z;g.stroke(outline);g.restore()}
if(t>10.82){
let prog=S(10.82,12.06)*(line.length-1),route=new Path2D;route.moveTo(...line[0]);let x,y
for(let i=1;i<line.length;i++){let p=cl(prog-i+1);x=mix(line[i-1][0],line[i][0],p);y=mix(line[i-1][1],line[i][1],p);route.lineTo(x,y);if(p<1)break}
g.lineJoin=g.lineCap='round';g.lineWidth=9;g.strokeStyle='#442322';g.stroke(route);g.strokeStyle='#ffda39';g.lineWidth=5.8;g.stroke(route);for(let [u,v] of [line[0],[x,y]]){circle(u,v,6,'#321e18');circle(u,v,4.5,'white')}
}})

if(t<5.88)at(540,890,z,rot,()=>{
 g.translate(X(134)-cx,Y(-25)-cy)
 plate('AUSTRALIA',0,-4,70,'#fff5cf')
},1-S(4.97,5.83))
if(t>2.23&&t<4.62){let b=travel(2.25,2.92,.36)*(1-travel(3.91,4.58,.37))
at(540,890,1,rot-pi,()=>at(-239-856*(1-b),106,.904,-1.23,()=>{shadow(23,13);g.drawImage(palm,-400,-1760)}))}
if(t>10.96){at(535,265+18*(1-S(10.96,11.42)),.86+.14*S(10.96,11.46),-.035,()=>plate('1,800+ km',0,0,105,gold),S(10.96,11.32));at(540,1430,1,0,()=>txt('WESTERN AUSTRALIA',0,0,44,'#fff3cf'),S(11.14,11.56)*(1-S(12.25,12.7)))}
}
const mesh=document.createElement('canvas');mesh.width=244;mesh.height=140
let mg=mesh.getContext('2d')
mg.lineWidth=2;mg.strokeStyle='#e1e6de';mg.shadowColor='#34211d';mg.shadowBlur=2
for(let y=0;y<7;y++)for(let x=-1;x<12;x++){
let l=x*24.4+(y%2?12.2:0),h=49+y*13;mg.beginPath();mg.moveTo(l-12.2,h-7);mg.lineTo(l,h);mg.lineTo(l+12.2,h-7);mg.stroke()}
mg.fillStyle='#423128';mg.fillRect(0,28,13,112);mg.fillStyle='#987b5f';mg.fillRect(2,28,7,112)
mg.fillStyle='#d8d8c6';for(let y of [43,69,107,133])mg.fillRect(0,y,244,3)
function detail(slide,dive){
let dx=1150*(slide-1),dy=31*sin(pi*slide),leave=travel(10.52,11.44,.38),focus=travel(9.43,10.58,.36)
let z=(1+.076*(t-6))*(1+.19*focus)*(1+.267/.733*S(9.58,10.11))*Math.exp(-.84*leave)
at(0,0,z,1.56*leave,()=>{
let side=2470+2600*leave
pic('land',dx+529,-100+dy,side)
if(slide<.97){
at(dx+1150,-5+dy,1.005,0,()=>{
g.translate(-244,-311)
g.save();shadow(10,8,.76);g.fillStyle="#27140299";g.fill(roos,"evenodd");g.restore();g.save();g.clip(roos,'evenodd');g.drawImage(I.roo,0,0);g.restore()
if(t<7.48){at(242,63-16*sin(t*6),.94+.09*sin(t*9),0,()=>txt('♥',0,0,72,'#ff4651','Segoe UI'))}
else{
for(let [x,y] of [[188,133],[304,116]]){circle(x,y,14,'#341a0e');circle(x,y,12,'white');circle(x+(x<230?-4:4),y-2,6,'#29180f')}
at(233,51,pop(7.48,7.69),-.13,()=>txt('?!',0,0,79,gold))}
})}
if(slide>.02){
at(dx,dy,1,0,()=>{
let grow=S(9.56,10.17),start=-2500,end=510+2110*S(.71,1,slide)
g.fillStyle='#68371f70';g.fillRect(start,-15,end-start,33)
g.fillStyle='#d99662';g.fillRect(start,-11,end-start,23)
g.fillStyle='#e7bc89';g.fillRect(start,-6,end-start,3)
if(grow>0)at(0,0,1,0,()=>{g.scale(1,grow);for(let i=-15;i<14;i++)g.drawImage(mesh,122*i-82,-67,122,70)},grow)
if(t>9.03)at(-26,-18,pop(9.03,9.33),-.33,()=>{
g.save();shadow(6,4);g.fillStyle='white';g.fill(new Path2D('M-6 -70 H6 V-23 H19 L0 0 L-19 -23 H-6 Z'));g.restore()
if(t>9.64)at(-1,-107,.83+.17*S(9.64,9.97),.055,()=>plate('Fence',0,0,58,'white','Comic Sans MS'),S(9.64,9.9))
},1-S(10.62,11.02))
})}
})
}
﻿// Sample a convex radial profile. The edge meets the rim at 1:1, the centre magnifies.
const N=1000,opt=surface(N,N,{willReadFrequently:true}),glass=surface(N,N),lensPixels=glass.createImageData(N,N)
function refract(strength){
const src=opt.getImageData(0,0,N,N).data,dst=lensPixels.data
for(let y=0;y<N;y++){
 let dy=y-499.5,y2=dy*dy,dx0=Math.sqrt(250000-y2)
 for(let x=Math.max(0,Math.floor(499-dx0));x<=Math.min(N-1,Math.ceil(500+dx0));x++){
 let dx=x-499.5,rr=(dx*dx+y2)/250000
 let mag=1-strength*(1-rr)*(.76+.24*rr)
 let xx=Math.max(0,Math.min(998.99,499.5+dx*mag)),yy=Math.max(0,Math.min(998.99,499.5+dy*mag))
 let ix=xx|0,iy=yy|0,wx=xx-ix,wy=yy-iy,j=(iy*N+ix)*4,i=(y*N+x)*4
 for(let k=0;k<3;k++){
 let p=j+k,hi=src[p]+wx*(src[p+4]-src[p]),lo=src[p+4000]+wx*(src[p+4004]-src[p+4000])
 dst[i+k]=hi+(lo-hi)*wy}
 dst[i+3]=255
 }}
glass.putImageData(lensPixels,0,0)
}
function lens(){
if(t<5.36||t>=11.32)return
let u=travel(5.36,6.45,.38),slide=travel(7.99,9.18,.34),dive=travel(9.48,10.60,.39),settle=S(6.25,6.81)
let x=493+590*(1-u)+54*S(6.29,7.93)-53*sin(pi*slide)-19*slide
let y=847+1532*(1-u)-39*S(6.3,7.78)+44*sin(pi*slide)+41*slide+52*dive
let r=(393+54*u+14*S(6.64,7.94)+22*slide)*Math.exp(1.19*dive)
let theta=-.156+.25*slide-.033*S(6.42,7.89)
let power=S(6.27,6.80)*(.267+.046*sin(pi*slide))*(1-S(9.58,10.11))
const show=S(6.35,6.91)
if(t<10.32){
 let target=g;g=opt;g.save();g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,N,N)
 g.translate(N/2,N/2);g.scale(500/r,500/r)
 if(show<1){
 g.fillStyle='#0b374a';g.fillRect(-r,-r,2*r,2*r)
 let enlargement=1+.34*settle
 g.drawImage(C,-x*enlargement,-y*enlargement,1080*enlargement,1920*enlargement)}
 if(show>0){
 g.save();g.globalAlpha=show;g.translate((520-x)*(1-dive),(840-y)*(1-dive));detail(slide,dive);g.restore()}
 g.restore();g=target;if(power>0)refract(power);else glass.drawImage(opt.canvas,0,0)
}
at(x,y,1,0,()=>{
g.save();g.beginPath();g.arc(0,0,r+3,0,pi*2);g.clip()

if(t<10.32)g.drawImage(glass.canvas,-r,-r,2*r,2*r)
if(t>10.11){
 g.save()
 g.globalAlpha*=S(10.11,10.32)
 g.translate((520-x)*(1-dive),(840-y)*(1-dive));detail(slide,dive);g.restore()
}

if(dive<.95){g.save();g.globalAlpha*=1-S(.48,.94,dive)
const shine=g.createRadialGradient(0,0,.66*r,0,0,r)
shine.addColorStop(0,'#2caaff00');shine.addColorStop(.88,'#28688d1c');shine.addColorStop(.98,'#dcf6ff54');shine.addColorStop(1,'#d8faff99')
circle(0,0,r,shine)
g.save();g.lineCap='round';g.strokeStyle='#eeffff86';g.lineWidth=7;g.beginPath();g.arc(0,0,.939*r,3.48-theta,4.41-theta);g.stroke();g.restore();g.restore()}
g.restore()
if(r<1510)at(0,0,r/193,theta,()=>{
g.save();shadow(15,12);g.beginPath();g.arc(0,0,195,0,pi*2);g.strokeStyle='#15181a';g.lineWidth=12;g.stroke();g.restore()
g.drawImage(I.real,0,0,790,1024,-271,-258,790,1024)
})},1-S(10.63,11.32))
}




﻿function surface(w,h,opts={}){let c=document.createElement('canvas');c.width=w;c.height=h;return c.getContext('2d',opts)}
const host=surface(1050,1280),silhouette=new Path2D('M685 420 Q725 410 768 295 Q855 84 1063 130 Q994 83 894 119 Q967 62 1068 124 Q1083 41 1153 19 Q1099 57 1080 111 Q1232 -47 1491 129 Q1571 165 1640 179 L1581 204 Q1667 249 1697 387 L1668 377 Q1695 431 1686 485 L1676 473 Q1679 559 1651 613 Q1707 664 1672 763 Q1642 828 1572 862 Q1579 1012 1467 1142 Q1403 1216 1291 1254 Q1123 1300 1005 1211 Q915 1132 865 913 Q777 850 801 728 L810 714 L777 646 Q744 628 750 524 L722 563 Q709 485 749 401 Q719 418 685 420 Z')
host.translate(-668,0);host.clip(silhouette);host.drawImage(I.host,0,0)
// Bring the illustrated skin in both source palettes to the same daylight base.
const complexion=[243,184,140], skinFill='rgb('+complexion.join(',')+')'
function matchSkin(c,face,key){
 const px=c.getImageData(0,0,c.canvas.width,c.canvas.height),data=px.data
 for(let i=0;i<data.length;i+=4){
  if(!data[i+3]) continue
  const r=data[i],g=data[i+1],b=data[i+2],x=(i/4)%px.width,y=Math.floor(i/4/px.width)
  let a,v
  if(face){
   // Exclude hair, sclera, lips and ink. Preserve existing ear and hairline shading.
   if(r<109||g-b<3||r-b<16) continue
   a=cl((r-118)/75)*cl((g-b-3)/15)*cl((r-b-15)/19)
   v=.26*(r-255)+.48*(g-237)+.19*(b-203)
  }else{
   if(key.endsWith('body.png')&&y>64)continue
   if(key==='farmer/arm_L.png'&&y<93)continue
   if(key==='worker/arm_L.png'&&x<40&&y>139)continue
   if(r<121||r-g<37||g-b<20)continue
   a=cl((r-128)/55)*cl((r-g-38)/22)*cl((g-b-22)/15)
   v=.12*(r-223)+.24*(g-151)+.1*(b-99)
  }
  for(let k=0;k<3;k++)data[i+k]=mix(data[i+k],complexion[k]+v,a)
 }
 c.putImageData(px,0,0)
}
matchSkin(host,true,'face')
for(let role of ['farmer','worker'])for(let part of ['arm_L','arm_R','body']){
 const key=role+'/'+part+'.png',src=I[key],ctx=surface(src.width,src.height)
 if(key==='worker/body.png'){
  // Rejoin collar and neckline below the new jaw. The old cutout includes two overlapping collars.
  ctx.beginPath();ctx.moveTo(0,19);ctx.lineTo(47,19);ctx.lineTo(57,34);ctx.lineTo(149,32);ctx.lineTo(170,61);ctx.lineTo(src.width,src.height);ctx.lineTo(0,src.height);ctx.closePath()
  ctx.save();ctx.clip();ctx.drawImage(src,0,0);ctx.restore()
  ctx.lineJoin='round';ctx.lineWidth=3;ctx.strokeStyle='#211611';ctx.fillStyle='#df9763'
  ctx.beginPath();ctx.moveTo(58,35);ctx.lineTo(66,9);ctx.lineTo(130,12);ctx.lineTo(138,34);ctx.closePath();ctx.fill();ctx.stroke()
  ctx.fillStyle='#edcca0';ctx.beginPath();ctx.moveTo(142,34);ctx.lineTo(148,34);ctx.lineTo(146,51);ctx.lineTo(127,49);ctx.lineTo(116,35);ctx.closePath();ctx.fill();ctx.stroke()
 }else ctx.drawImage(src,0,0)
 matchSkin(ctx,false,key);I[key]=ctx.canvas
}


// Keep the actual facial features. Lift the source brows and blink the existing eyelids.
function face(x,y,w,angle,anger=0,shock=0,right=false){
 at(x,y,w/1000,angle,()=>{
  if(right)g.scale(-1,1)
  g.translate(-1189,-1249)
  g.drawImage(host.canvas,668,0)
  const blink=a=>S(a,a+.079)-S(a+.088,a+.195)
  const shut=blink(17.78)+blink(45.78)+blink(47.82)+blink(57.65)
  const brow=(x,y,W,H,angle,dy,sy)=>{
   g.fillStyle=skinFill
   g.fillRect(x-W/2,y-H/2,W,H)
   at(x,y+dy,1,angle,()=>{
    g.scale(1,sy)
    g.drawImage(host.canvas,x-W/2-668,y-H/2,W,H,-W/2,-H/2,W,H)
   })
  }
  if(anger+shock>.001){
   brow(969,635,216,69,.102*anger-.025*shock,6*anger-15*shock,1)
   brow(1299,607,242,78,-.096*anger+.019*shock,5*anger-20*shock,1)
  }
  if(shut>.001){
   brow(984,743,188,88,0,4*shut,1-.88*shut)
   brow(1304,714,208,106,0,5*shut,1-.88*shut)
  }
 })
}
// Anchor clean sleeves at the shoulder, including the portions that used to be hidden behind the overalls.
function ink(path,fill,width=4){
 const p=new Path2D(path)
 if(fill){g.fillStyle=fill;g.fill(p)}
 g.strokeStyle='#1c120d';g.lineJoin=g.lineCap='round';g.lineWidth=width;g.stroke(p)
}
function freeArm(x,y,theta,farmer,left=false){
 at(x,y,1,theta,()=>{
  if(left)g.scale(-1,1)
  const cloth=farmer?'#b99c6a':'#e5c69f'
  ink('M 11 51 Q 8 35 27 30 Q 41 28 49 40 C 61 68 69 97 69 118 Q 69 143 49 144 Q 31 145 27 129 Q 25 123 28 115 Z',skinFill,4.5)
  g.fillStyle='#e3a477'
  g.fill(new Path2D('M 26 72 Q 37 64 56 62 L 58 70 Q 40 73 28 82 Z'))
  ink('M -18 12 C -24 -20 -10 -35 6 -30 C 27 -22 42 2 52 34 L 12 59 C -2 50 -13 32 -18 12 Z',cloth,4.5)
  ink('M 5 36 Q 1 26 3 17',null,2.4)
  ink('M 5 44 Q 9 38 28 32 Q 46 26 53 28 Q 58 29 61 40 L 65 54 Q 67 62 61 64 Q 35 69 19 78 Q 13 80 10 74 L 2 55 Q -1 48 5 44 Z',farmer?'#c4a775':'#ecd1aa',4.3)
 })
}
function trunk(farmer,parts){
 g.save()
 const outline=farmer?
 'M 100 212 L 229 212 Q 219 238 212 275 C 227 305 241 315 252 345 Q 265 376 270 411 L 277 486 H 34 V 389 L 48 370 Q 53 345 65 319 L 93 271 Z':
 'M 143 195 L 244 194 L 254 218 L 258 257 L 282 307 Q 301 366 302 429 L 302 482 H 76 V 346 L 108 293 L 123 246 Z'
 if(farmer){
  g.fillStyle='#775443'
  g.fill(new Path2D('M 74 312 H 245 L 272 408 H 45 Z'))
 }
 g.clip(new Path2D(outline))
 for(const p of parts)if(p.name==='body'||p.name.startsWith('leg_'))g.drawImage(I[p.file],p.left,p.top)
 if(farmer){
  // Continue clean apron fabric into the region previously occupied by a baked-in hand.
  g.drawImage(I['farmer/leg_R.png'],37,49,26,44,251,356,22,50)
  g.drawImage(I['farmer/leg_R.png'],37,49,26,44,46,340,10,32)
 }
 g.restore()
 if(farmer){
  ink('M 228 214 Q 219 238 212 275 C 227 305 241 315 252 345 Q 268 383 270 417 Q 272 450 264 467',null,4.4)
  ink('M 94 269 L 65 319 Q 49 350 46 390',null,4.3)
 }else{
  ink('M 280 309 Q 301 366 301 421',null,4)
  ink('M 255 235 Q 257 268 277 299',null,3.8)
 }
}
function human(role,x,y,scale,react=0){
 const farmer=role==='farmer',surprised=role==='shock',parts=farmer?rig.farmer:rig.worker
 const phase=(t-45.07)/.79,cycle=phase-Math.floor(phase)
 const strike=S(.12,.54,cycle)-S(.54,.97,cycle),recoil=sin(pi*S(.54,.71,cycle))
 const hit=farmer||surprised?0:strike
 at(x,y,scale,0,()=>{
  g.translate(farmer?-154:-190,farmer?-487:-475)
  if(farmer)freeArm(213,243,-.142*react,true)
  else freeArm(254,244,surprised?-.49*react:0,false)
  if(surprised)freeArm(137,244,.58*react,false,true)
  else{
   const p=parts.find(p=>p.name==='arm_L')
   const a=farmer?.025+react*.092-.075*sin(pi*S(17.59,18.75)):-.015-.93*hit+.11*recoil
   if(farmer)ink('M 106 220 Q 72 218 47 268 L 60 316 L 84 304 L 109 249 Z','#bb9e6d')
   else ink('M 158 214 Q 139 204 123 212 L 107 237 L 122 266 L 154 247 Z','#e7cba3')
   at(p.x,p.y,1,a,()=>{
    g.translate(p.left-p.x,p.top-p.y)
    if(!farmer)g.clip(new Path2D('M0 0 H86 L103 39 L105 68 L90 100 L145 146 V229 H0Z'))
    else g.clip(new Path2D('M0 0 H105 V160 L82 200 Q56 248 12 222 L0 198Z'))
    g.drawImage(I[p.file],0,0)
    if(farmer)ink('M 22 218 Q 32 231 53 226 Q 70 219 78 202',null,4)
   })
  }
  if(!farmer&&!surprised){
   g.fillStyle='#e6c8a4'
   g.fill(new Path2D('M 123 200 Q 136 191 158 211 L 146 232 L 130 223 Z'))
   ink('M 118 201 Q 137 188 156 211',null,3.8)
  }
  trunk(farmer,parts)
  if(farmer)face(159,239,192,.075-.113*react+.031*sin(pi*S(17.28,18.01)),react,0,true)
  else if(surprised)face(196,215,188,-.057+react*.088,0,react)
  else face(196,211,177,-.06-.105*hit+.026*recoil)
 })
}


// Continuous contact intervals on both sides of each ballistic arc.
function hops(a,b,count,offset=0){
let f=cl((t-a-offset)/(b-a))*count,i=Math.floor(f),phase=f-i
let u=cl((phase-.16)/.68),air=4*u*(1-u)
let squat=.091*sin(pi*S(.01,.19,phase))+.123*sin(pi*S(.81,.998,phase))
return {x:(i+u)/count,air,angle:.115*air*(u*2-1),squat}
}
const paws=[
['M363 960 L461 803 L488 697 Q535 665 588 735 L529 928 L491 998 L367 999Z',540,723,-.23],
['M461 1015 L509 939 L563 907 L582 700 Q617 620 715 695 L698 751 L639 920 L641 1024 Z',628,711,-.27],
['M688 1000 L697 888 L907 859 Q942 844 1032 864 L1114 865 L1116 925 L1096 1007Z',1035,893,-.24]]
let coat=surface(1536,1024);coat.drawImage(I.hare,0,0)
for(let p of paws){
p[0]=new Path2D(p[0]);coat.save();coat.clip(p[0]);let edge=p[1]===1035?878:749;coat.clearRect(0,edge,1536,1024);coat.restore()
}
function rabbit(x,y,z,air=0,squat=0,feed=0){
if(z<.002)return
at(x,y,z*.511,0,()=>{
let breath=.003*sin(4.2*t+x*.003)
g.scale(1+.058*air+.27*squat,1+breath-.084*air-squat)
g.translate(-775,-992)
if(air>.003){
for(let [path,ax,ay,ang] of paws){
at(ax,ay,1,ang*air,()=>{
g.translate(-ax,-ay);g.clip(path);g.drawImage(I.hare,0,0)})}
g.drawImage(coat.canvas,0,0)
}else g.drawImage(I.hare,0,0)
let funny= S(13.94,14.08)*(1-S(20.33,20.56))+S(28.48,28.72)
if(funny<.005)return
let eye=S(15.38,15.47)-S(15.57,15.69)
let laugh=(t>15.41&&t<16.58)||(t>18.84&&t<20.56)||(t>53.09&&t<58.69)||t>71.7
at(428,338,funny,-.23,()=>{
let pup=12-26*S(16.79,17.53)
circle(0,0,74,'#211c1b');circle(0,0,65,'white')
if(eye>.48){g.strokeStyle='#201619';g.lineWidth=13;g.lineCap='round';g.stroke(new Path2D('M-43 11 Q-2 -26 44 11'))}
else{circle(pup,4,30,'#211919');circle(pup-6,-5,8,'white')}
g.strokeStyle='#271d1c';g.lineWidth=14;g.lineCap='round';g.stroke(new Path2D(laugh?'M-54 -72 Q-2 -107 53 -128':'M-54 -86 Q-2 -121 52 -92'))
})
at(374,439,funny,-.14,()=>{
g.lineJoin='round';g.strokeStyle='#251819';g.lineWidth=10;g.lineCap='round'
if(laugh){
g.scale(1,.9+.09*sin(22*t));let m=new Path2D('M-68 -5 Q-13 9 67 -29 Q32 88 -68 -5Z');g.fillStyle='#47171a';g.fill(m);g.stroke(m);g.clip(m);circle(5,63,47,'#ed7e81');g.fillStyle='white';g.fillRect(-43,2,32,12)}
else g.stroke(new Path2D('M-53 0 Q-7 22 44 -9'))
})
})
}
function grounded(x,y,z,hop,alt,flip=1,lean=0){
if(z<.005)return
shade(x,y,(245-60*hop.air)*z)
at(x,y-alt*hop.air,1,0,()=>{
g.scale(flip,1);g.rotate(hop.angle+lean)
rabbit(0,0,z,hop.air,hop.squat)
})
}
function end(){
let reveal=S(12.43,13.03),wide=S(16.56,17.43)
at(0,0,1,0,()=>{
g.globalAlpha=reveal

grass();let zoom=1.64-.64*wide
at(533+241*wide,1347,zoom,0,()=>{
g.translate(-774,-1347)
let h=hops(13.03,13.94,1)
let x=1258-484*h.x
shade(240,1303,234)
human('farmer',240,1303,1.44,S(18.49,18.94))
grounded(x,1347,1,h,147)
},1)
if(t>15.18&&t<16.56)at(281,448-80*S(15.22,16.53),pop(15.24,15.53),-.16,()=>txt('♥',0,0,118,'#ff5054','Segoe UI'),1-S(16.04,16.53))
if(t>18.57)at(240,444,pop(18.57,18.96),-.12,()=>txt('!!!',0,0,121,'#ffcd33'))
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
﻿function grass(farm=false){
let k=farm?'farm':'field',w=(t<20.65?2670:Math.max(1928*I[k].width/I[k].height,1300)*1.09)
pic(k,540,960,w)
let v=g.createLinearGradient(0,920,0,1920);v.addColorStop(0,'#2f230700');v.addColorStop(1,'#342000bd');g.fillStyle=v;g.fillRect(0,0,1080,1920)
}
function paper(){
g.fillStyle='#ead6aa';g.fillRect(0,0,1080,1920)
at(540,980,1,0,()=>pic('shoot',0,0,3350),.18)
let a=g.createLinearGradient(0,0,0,1920);a.addColorStop(0,'#9c6d3526');a.addColorStop(.68,'#57361f20');a.addColorStop(1,'#20150ed6');g.fillStyle=a;g.fillRect(0,0,1080,1920)
}
function history(){
paper()
label('1859',266,20.32,137)
let move=S(21.54,22.34),out=S(22.95,23.43)
if(out<1)at(540,880,1+.05*out,0,()=>{
g.translate(-540,-880)
sheet('portrait',539-243*move,845,650-161*move,-.046,'Thomas Austin')
at(756,1306,.94+.06*move,0,()=>sprite('austin_portrait',0,0,398,.025-.066*move),move)},1-out)
if(t>22.94)at(0,0,1,0,()=>{
sprite('austin_release',755,1180,636,.016-.045*S(23.23,23.56))
for(let i=0;i<13;i++){
let a=23.23+i*.064,hop=hops(a,a+.82,2),k=i%5
let x=563-(451-137*k)*hop.x
grounded(x,1130+(Math.floor(i/5)*117+19*cos(i))*hop.x,.25*S(a,a+.17),hop,81,k<4?1:-1)}
label('13+ wild rabbits',555,23.46,81,'white')},out)
}
function hunt(){
grass(true)
let fast=S(29.53,29.96),panic=S(29.79,29.98)
shade(338,1300,283)
sprite(t<29.83?'austin_proud':'austin_panic',338,1297,534+19*sin(pi*panic),.018-.057*fast+.032*sin(pi*panic))
grounded(765,1343,.78,hops(27.15,27.81,1),64)
for(let i=0;i<27;i++){let k=i%6,row=Math.floor(i/6),a=28.57+.076*i,p=S(a,a+.19)
if(p>.01)grounded(98+k*177+28*sin(row*7+k),1092+row*84+39*sin(i*9),(.224+.083*(1+sin(21*i)))*p,hops(a,a+.48,1),75,i%3?1:-1)}
if(t>29.64){label('FAST!',310,30.86,144);for(let i=0;i<3;i++){let a=29.67+i*.23;if(t>a)at(280+56*i,503,pop(a,a+.27),-.08,()=>txt('!',0,0,96,gold))}}
}
function eat(){
grass();let h=hops(36.86,39.02,3),x=805-502*h.x
for(let i=0;i<7;i++){let u=107+i*109,b=37.03+(5-i)*.29,bit=S(b,b+.18)
sprite('props_stubble',u,1320,149)
if(bit<1)at(u,1320,1,.034*sin(i),()=>{g.scale(1,1-bit);sprite('props_wheat',0,0,178)},1-bit)}
grounded(x,1346,.96,h,64,1,-.061*(1-h.air))
for(let i=0;i<14;i++){let p=(t*3.2+i*.397)%1;circle(x-201-94*p*sin(i*3),1083-104*sin(pi*p)+p*103,6*(1-p),gold)}
}
function works(){
grass(true)
let x=760
shade(x,1304,247)
sprite('props_fence',192,1303,600,0)
human('worker',x,1300,1.58)
label('1901',293,45.01,119)
if(t>47.19)label('FARMLAND',528,47.24,62,'white',274)
for(let j=0;j<5;j++){
let a=45.49+j*.79,p=cl((t-a)/.20)
if(p>0&&p<1)at(422,785,1,0,()=>{g.strokeStyle=gold;g.lineWidth=9;for(let k=0;k<5;k++){let o=k*1.16;g.beginPath();g.moveTo(cos(o)*32,sin(o)*32);g.lineTo(cos(o)*(39+p*59),sin(o)*(39+p*59));g.stroke()}},1-p)}
}
function joke(){
grass()
let reaction=S(55.54,55.91)
let x=758
shade(x,1235,243)
human('shock',x,1244,1.44,reaction)
sprite('props_fence',820,1372,571,.006)
for(let i=0;i<3;i++){let h=hops(54.05,54.98,2,i*.24)
grounded(49+158*h.x+144*i,1216+101*i,[.79,.53,.415][i],h,78,-1)}
if(t<55.59)label('WEST SIDE',318,54.06,83)
else{label('?!',366,55.64,146,gold,722)
let fall=cl((t-55.69)/.68)
if(fall<1)at(902+56*fall,869+1200*fall*fall,1,5*fall,()=>pic('props_hammer',0,0,151))}
}
function finale(){
paper()
let b=S(71.14,73.65)
at(540,920,1+.044*b,0,()=>{
g.translate(-540,-920)
shade(540,1366,406)
sprite('austin_deadpan',554,1376,750,-.015)
grounded(893,1401,.46,hops(71.39,72.05,1),84)
grounded(194,1422,.59,hops(71.82,72.39,1),93,-1)
label('...',299,72.41,139,cream)})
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
function victoria(){
let q=S(24.6,26.36),m=world(136+7*q,-28-8*q,1.19+1.79*q)
marker(m(143.98,-38.25),'Barwon Park',pop(24.75,25.22));label('VICTORIA',345,25.2,92)
}
function harvest(){
paper();let q=S(32.8,34.02)
label('1866',218,31.82,116)
sheet('shoot',533,872-166*q,821+28*S(31.6,36.99),-.03,'Barwon Park  •  Victoria')
if(t>33.42)at(540,1306,pop(33.42,33.86),-.03,()=>{
let value=Math.round(14000*S(33.43,34.93));txt(value.toLocaleString('en-US'),0,-25,149,gold);txt('RABBITS HUNTED',0,95,56,cream)})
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
if(last){
let zoomOut=S(65.18,67.24)
lon=mix(118.75,134,zoomOut);lat=mix(-27,-26,zoomOut)
z=mix(2.52+.065*sin(t*1.8),z,zoomOut)
}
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
let h=hops(39,42.64,5),a=m(144-24*h.x,-36+9*h.x+7*sin(pi*h.x))
grounded(a[0],a[1],.31+.055*q,h,69)
label('1890s',283,41.84,124);if(t>41.14)label('WESTERN AUSTRALIA',1400,41.14,59,cream)
}else{
label('LATE 1940s',284,66.39,86,gold,566)
if(t>68.46)at(540,520,pop(68.46,68.96),-.028,()=>{txt('~600 MILLION',0,0,107,gold);txt('RABBITS',0,104,73)})
for(let i=0;i<18;i++){let a=67.62+i*.138,q=pop(a,a+.37);if(q>0)bunny((i%6)*181+70+37*sin(i*4),1227+Math.floor(i/6)*128+32*sin(i*8),(.35+.063*cos(i))*q,44*sin(pi*S(a,a+.45)),i%3?1:-1)}
}
}
function westmap(all=false){
let p=all?S(58.49,62.95):S(43.27,45.25),z=all?2.96-.44*p+.065*sin(t*1.8):2.51+.32*p,lon=all?120.32-1.57*p:120
if(all){let zoomOut=S(65.18,67.24);lon=mix(lon,134,zoomOut);z=mix(z,1.017+.014*(t-67),zoomOut)};let m=world(lon,-27,z)
route(0,all?1:p,lon,z)
if(!all){label('1901',247,43.83);label('PLANNED ROUTE',1436,44.38,56,cream);return}
let second=S(59.24,60.92),third=S(61.56,62.92)
route(1,second,lon,z);route(2,third,lon,z)
for(let [i,x,y,c] of [[0,122.95,-23,gold],[1,116.13,-30,teal],[2,114.75,-26.6,'#ff815e']]){
let a=[58.65,59.87,61.98][i]
if(t>a)at(...m(x,y),pop(a,a+.35),0,()=>{circle(0,0,52,'#27221d');circle(0,0,45,c);txt(String(i+1),0,-1,57,'white')})}
if(t>63.16){label('3,200+ km',250,63.16,114,gold,563);label('TOTAL LENGTH',380,63.53,52,'white',565)};at(540,1437,1,0,()=>txt('WESTERN AUSTRALIA',0,0,55,cream),S(58.77,59.35)*(1-S(64.89,65.47)))
}
function breach(){
let lon=119.42,z=3.12+.11*sin(t*1.7),m=world(lon,-27,z)
label('1902',253,49.18)
route(0,.375,lon,z)
let p=S(50.43,51.12),u=m(121,-24.7),v=m(120,-28.4)
g.save();g.setLineDash([17,18]);g.strokeStyle='#fff3cfba';g.lineWidth=7;g.beginPath();g.moveTo(...u);g.lineTo(...v);g.lineTo(...m(119.8,-31));g.lineTo(...m(121.8,-33.8));g.stroke();g.restore()
at(520,1405,p,0,()=>txt('UNFINISHED',0,0,69,cream))
let k=S(51.69,54.09)
for(let i=0;i<3;i++){let h=hops(51.67,53.69,3,i*.165),b=h.x,[x,y]=m(124.16-6.9*b,-28.9+i*1.65)
grounded(x,y,.31+.065*b,h,77)}
if(t>53.35)label('WEST',488,53.41,86,gold,270)
}

const scenes=[[20.22,history],[24.58,victoria],[26.27,hunt],[31.54,harvest],[36.66,eat],[38.73,()=>invasion()],[43.22,()=>westmap()],[45.01,works],[48.98,breach],[54.06,joke],[58.42,()=>westmap(true)],[65.55,()=>invasion(true)],[70.86,finale]]
function later(){
let i=scenes.findLastIndex(([a])=>a<=t),[a,fn]=scenes[i],p=S(a,a+.34)
if(p>=1){fn();return}
if(i>0)scenes[i-1][1]()
let old=g;g=overlay.getContext('2d',{alpha:false});g.imageSmoothingQuality='high';fn();g=old
at(540,960,1+.055*(1-p),0,()=>g.drawImage(overlay,-540,-960),p)
}



function introCaption(){
 const i=caps.findLastIndex(c=>c[0]<=t),[start,,a]=caps[i],end=caps[i+1]?.[0]??20.3
 g.font='900 63px "Segoe UI Black"'
 const widths=a.map(([w])=>g.measureText(w).width+16),total=widths.reduce((a,b)=>a+b)-16
 let entering=S(start,start+.112),leaving=S(end-.091,end)
 let alpha=i===0?1:.73+.27*entering
 at(518,1570+(i===0?0:2*(1-entering))-1.5*leaving,Math.min(1,910/total),0,()=>{
  let x=-total/2
  for(const [j,[w,s]] of a.entries()){
   const e=a[j+1]?.[1]??end,hot=(j?S(s-.034,s+.041):1)*(j===a.length-1?1:1-S(e-.034,e+.041))
   const mid=x+(widths[j]-16)/2
   if(hot<1)plate(w,mid,0,63,'white')
   if(hot>0){g.save();g.globalAlpha*=hot;plate(w,mid,0,63,gold);g.restore()}
   x+=widths[j]
  }
 },alpha*(1-.28*leaving))
}

function caption(){
if(t<20.22){introCaption();return}
let a=caps.filter(c=>c[0]<=t).pop()[2],n=a.findLastIndex(p=>p[1]<=t)
g.font='900 63px "Segoe UI Black"';let lens=a.map(([w])=>g.measureText(w).width+16),w=lens.reduce((x,y)=>x+y)-16
at(518,1570,Math.min(1,910/w),0,()=>{let x=-w/2;for(let i=0;i<a.length;i++){txt(a[i][0],x,0,63,i===n?gold:'white','Segoe UI Black','left');x+=lens[i]}})
}
return time=>{t=time+.22*S(16.49,16.8,time);g.imageSmoothingQuality="high";g.fillStyle='#0c3c4b';g.fillRect(0,0,1080,1920)
g.save();if(t>12.43){let start=12.43;for(let cut of scenes){if(t<cut[0])break;start=cut[0]};const prev=scenes.filter(c=>c[0]<start).at(-1)?.[0]??12.43;const isMap=x=>[24.58,38.73,43.22,48.98,58.42,65.55].includes(x);const scale=1+.005*((isMap(start)?0:t-start)+(isMap(prev)?0:(start-prev)*(1-S(start,start+.34))));g.translate(540,970);g.scale(scale,scale);g.translate(-540,-970)}if(t<13.28){opening()}if(t>=12.43&&t<20.62)end();if(t>=20.22){later()}
g.restore();let vign=g.createRadialGradient(540,840,445,540,860,1210);vign.addColorStop(0,'#06152200');vign.addColorStop(1,'#06152280');g.fillStyle=vign;g.fillRect(0,0,1080,1920);caption();return C}
}

