const laterWords=words.filter(w=>w.s>=20.3&&w.w!==',000')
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


