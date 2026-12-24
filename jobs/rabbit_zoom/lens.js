const palm=document.createElement('canvas');palm.width=726;palm.height=1844;const ph=palm.getContext('2d');ph.drawImage(I.real,810,0,726,248,0,0,726,1068);ph.drawImage(I.real,810,248,726,776,0,1068,726,776);const roos=new Path2D('M0 499 Q46 502 78 490 L99 453 Q64 417 70 335 Q72 292 121 244 L155 207 L129 155 Q77 140 54 112 Q60 98 121 109 Q102 79 107 69 Q130 64 155 104 L211 114 L249 132 Q251 120 274 108 Q282 91 302 86 Q297 58 305 33 Q315 46 326 82 L338 91 Q361 33 393 40 Q395 69 356 114 L338 160 L337 207 Q369 253 382 322 L378 481 Q382 540 494 561 L495 584 Q379 578 354 520 L327 519 L319 540 L217 527 L275 512 Q292 504 263 415 Q240 344 271 318 L264 255 L237 246 Q232 324 184 390 L146 522 L139 544 L161 561 L228 574 L240 591 L106 575 Q87 569 103 521 L0 508 Z M217 172 L250 157 L267 159 L250 195 L226 188Z M305 435 L340 440 L343 485 L316 477Z')
function map(){
let rot=pi*(1-S(3,3.81))-.025*sin(pi*S(3.81,4.2)),z=.791+.028*t+.031*sin(pi*S(1.46,2.2))+.34*S(5.41,6.71)+.11*S(7.84,9.29)+.99*S(9.91,11.87)
let f=S(7.95,10.55),cx=X(134-13.2*f),cy=Y(-25-2*f)+9*(t-2)*(1-S(4,7))
at(540,890,z,rot,()=>{
g.translate(-cx,-cy);g.drawImage(I.map5,0,0)
if(t>5.3){g.save();g.globalAlpha=S(5.3,6.4);g.drawImage(I.map6,896,768,1664,1536);g.restore()}
if(t<6.25){g.save();g.globalAlpha=(.42+.24*S(.3,.91))*(1-S(5.2,6.22));g.strokeStyle='#ffedbc';g.lineWidth=2.8/z;g.stroke(outline);g.restore()}
if(t>10.82){
let prog=S(10.82,12.06)*(line.length-1),route=new Path2D;route.moveTo(...line[0]);let x,y
for(let i=1;i<line.length;i++){let p=cl(prog-i+1);x=mix(line[i-1][0],line[i][0],p);y=mix(line[i-1][1],line[i][1],p);route.lineTo(x,y);if(p<1)break}
g.lineJoin=g.lineCap='round';g.lineWidth=9;g.strokeStyle='#442322';g.stroke(route);g.strokeStyle='#ffda39';g.lineWidth=5.8;g.stroke(route);for(let [u,v] of [line[0],[x,y]]){circle(u,v,6,'#321e18');circle(u,v,4.5,'white')}
}})
if(t<5.7)at(540+sin(rot)*z*9*(t-2),890-cos(rot)*z*9*(t-2),z/.81,rot,()=>txt('AUSTRALIA',0,-4,57,'#fff5cf'),1-S(5,5.7))
if(t>2.23&&t<4.5){let b=S(2.25,2.94)*(1-S(3.78,4.43))
at(540,890,1,rot-pi,()=>at(-239-856*(1-b),106,.904,-1.23,()=>{shadow(23,13);g.drawImage(palm,-400,-1760)}))}
if(t>10.96){at(535,265,pop(10.96,11.48),-.035,()=>txt('1,800+ km',0,0,105,gold));at(540,1430,1,0,()=>txt('WESTERN AUSTRALIA',0,0,44,'#fff3cf'),S(11.14,11.56)*(1-S(12.25,12.7)))}
}
const mesh=document.createElement('canvas');mesh.width=244;mesh.height=140
let mg=mesh.getContext('2d')
mg.lineWidth=2;mg.strokeStyle='#e1e6de';mg.shadowColor='#34211d';mg.shadowBlur=2
for(let y=0;y<7;y++)for(let x=-1;x<12;x++){
let l=x*24.4+(y%2?12.2:0),h=49+y*13;mg.beginPath();mg.moveTo(l-12.2,h-7);mg.lineTo(l,h);mg.lineTo(l+12.2,h-7);mg.stroke()}
mg.fillStyle='#423128';mg.fillRect(0,28,13,112);mg.fillStyle='#987b5f';mg.fillRect(2,28,7,112)
mg.fillStyle='#d8d8c6';for(let y of [43,69,107,133])mg.fillRect(0,y,244,3)
function detail(slide,dive){
let dx=1150*(1-slide),dy=108*sin(pi*slide),leave=S(10.51,11.36),focus=S(9.54,10.33)
let z=1+.22*focus+.085*(t-6)-.91*leave
at(0,0,z,1.56*leave,()=>{
let side=2150+2830*leave
pic('land',dx*.58-344,-100+dy,side)
if(slide<.97){
at(dx-1150,-10+dy+Math.sin(t*4)*3,1.049+.028*S(6.48,7.4),0,()=>{
g.translate(-244,-311)
g.save();shadow(10,8,.76);g.fillStyle="#27140299";g.fill(roos,"evenodd");g.restore();g.save();g.clip(roos,'evenodd');g.drawImage(I.roo,0,0);g.restore()
if(t<7.48){at(242,63-16*sin(t*6),.94+.09*sin(t*9),0,()=>txt('♥',0,0,72,'#ff4651','Segoe UI'))}
else{
for(let [x,y] of [[188,133],[304,116]]){circle(x,y,14,'#341a0e');circle(x,y,12,'white');circle(x+(x<230?-4:4),y-2,6,'#29180f')}
at(233,51,pop(7.48,7.69),-.13,()=>txt('?!',0,0,79,gold))}
})}
if(slide>.02){
at(dx,dy,1,0,()=>{
let grow=S(9.56,10.17),start=-531-1640*S(.77,1,slide)
g.fillStyle='#68371f70';g.fillRect(start,-15,2300-start,33)
g.fillStyle='#d99662';g.fillRect(start,-11,2300-start,23)
g.fillStyle='#e7bc89';g.fillRect(start,-6,2300-start,3)
if(grow>0)at(0,0,1,0,()=>{g.scale(1,grow);for(let i=-15;i<14;i++)g.drawImage(mesh,122*i-82+20*(t-10),-67,122,70)},grow)
if(t>9.03)at(-26,-18,pop(9.03,9.33),-.33,()=>{
g.save();shadow(6,4);g.fillStyle='white';g.fill(new Path2D('M-6 -70 H6 V-23 H19 L0 0 L-19 -23 H-6 Z'));g.restore()
if(t>9.64)at(-1,-107,pop(9.64,9.97),.055,()=>txt('Fence',0,0,58,'white','Comic Sans MS'))
},1-S(10.62,11.02))
})}
})
}
function lens(){
if(t<5.4||t>=11.35)return
let enter=S(5.4,6.41),slide=S(8.01,9.16),dive=S(9.61,10.43),r=419+18*enter+20*slide+1060*dive
let x=503+773*(1-enter)+153*sin(slide*pi)+17*sin(2*t),y=830+1520*(1-enter)+35*sin(t*2.6)+90*dive
at(x,y,1,0,()=>{
g.save();g.beginPath();g.arc(0,0,r,0,pi*2);g.clip();detail(slide,dive);g.restore()
if(r<1390)at(0,0,r/193,-.135+.315*slide+.014*sin(3*t),()=>{
g.save();shadow(14,9);g.beginPath();g.arc(0,0,195,0,pi*2);g.strokeStyle='#161310';g.lineWidth=11;g.stroke();g.restore()
g.drawImage(I.real,0,0,790,1024,-271,-258,790,1024)
})},1-S(10.64,11.35))
}



