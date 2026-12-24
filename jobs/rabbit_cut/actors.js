function surface(w,h,opts={}){let c=document.createElement('canvas');c.width=w;c.height=h;return c.getContext('2d',opts)}
const host=surface(1050,1280),silhouette=new Path2D('M685 420 Q725 410 768 295 Q855 84 1063 130 Q994 83 894 119 Q967 62 1068 124 Q1083 41 1153 19 Q1099 57 1080 111 Q1232 -47 1491 129 Q1571 165 1640 179 L1581 204 Q1667 249 1697 387 L1668 377 Q1695 431 1686 485 L1676 473 Q1679 559 1651 613 Q1707 664 1672 763 Q1642 828 1572 862 Q1579 1012 1467 1142 Q1403 1216 1291 1254 Q1123 1300 1005 1211 Q915 1132 865 913 Q777 850 801 728 L810 714 L777 646 Q744 628 750 524 L722 563 Q709 485 749 401 Q719 418 685 420 Z')
host.translate(-668,0);host.clip(silhouette);host.drawImage(I.host,0,0)
function face(x,y,w,angle,anger=0,shock=0,right=false){
at(x,y,w/1000,angle,()=>{
if(right)g.scale(-1,1)
g.translate(-1189,-1249)
g.drawImage(host.canvas,668,0)
let blink=(a)=>S(a,a+.064)-S(a+.072,a+.162)
let eyes=blink(17.78)+blink(45.78)+blink(47.82)+blink(57.65)
let e=Math.max(anger,shock,eyes)
if(e<.002)return
at(0,0,1,0,()=>{
let skin=g.createLinearGradient(933,600,1280,940);skin.addColorStop(0,'#ffedcb');skin.addColorStop(1,'#ffeccc')
g.fillStyle=skin
for(let [x,y] of [[971,694],[1309,665]]){
g.beginPath();g.ellipse(x,y,125,111,-.1,0,2*pi);g.fill()}
g.lineCap='round';g.lineJoin='round'
for(let [u,v,sign] of [[983,730,1],[1305,707,-1]]){
let k=1-.94*eyes
at(u,v,1,0,()=>{
g.rotate(-.075)
g.strokeStyle='#150f10';g.lineWidth=26
g.beginPath();g.moveTo(-89,-104-anger*sign*47-30*shock);g.quadraticCurveTo(0,-138-45*shock,80,-106+anger*sign*47-30*shock);g.stroke()
g.scale(1,k);let h=41+49*shock
g.beginPath();g.ellipse(0,0,74,h,anger*.22*sign,0,pi*2)
g.fillStyle='white';g.fill();g.lineWidth=17;g.stroke();circle(-16,8+15*shock,30-7*shock,'#191517');circle(-24,1+15*shock,6,'#fff')
})}
if(anger+shock>.01){
g.fillStyle=skin;g.beginPath();g.ellipse(1167,1026,154,84,-.07,0,pi*2);g.fill()
g.save();g.translate(1161,1019);g.rotate(-.08)
g.beginPath();g.ellipse(0,0,102-38*shock,38+43*shock,0,0,pi*2)
g.fillStyle='#55202b';g.strokeStyle='#141314';g.lineWidth=15;g.fill();g.stroke();g.clip()
circle(0,82,61,'#db7977');if(anger>.5){g.fillStyle='white';g.fillRect(-125,-57,250,42)}g.restore()}
},e)})
}
function human(role,x,y,scale,react=0){
let farmer=role=='farmer',surprised=role=='shock',parts=farmer?rig.farmer:rig.worker
let phase=(t-45.07)/.79,cycle=phase-Math.floor(phase)
let strike=(S(.12,.54,cycle)-S(.54,.97,cycle)),recoil=sin(pi*S(.54,.71,cycle))
let hit=farmer||surprised?0:strike
at(x,y,scale,0,()=>{
g.translate(farmer?-154:-190,farmer?-487:-475)
for(let p of parts){
if(p.name==='head'||(surprised&&p.name==='arm_L'))continue
let arm=p.name==='arm_L',a=0
if(arm)a=farmer?.041+react*.23-.105*sin(pi*S(17.59,18.75)):-.015-.93*hit+.11*recoil
if(p.name==='arm_R')a=farmer?-.34*react:surprised?-.66*react:0
at(p.x,p.y,1,a,()=>g.drawImage(I[p.file],p.left-p.x,p.top-p.y))
}
if(surprised){
let p=parts.find(o=>o.name=='arm_R')
at(128,245,1,.85*react,()=>{g.scale(-1,1);g.drawImage(I[p.file],p.left-p.x,p.top-p.y)})}
if(farmer)face(159,239,192,.087-.16*react+.05*sin(pi*S(17.28,18.01)),react,0,true)
else if(surprised)face(196,215,188,-.095+react*.13,0,react)
else face(196,211,177,-.06-.132*hit+.026*recoil)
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

let zoom=1.64-.64*wide
at(533+241*wide,1347,zoom,0,()=>{
g.translate(-774,-1347);grass()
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





