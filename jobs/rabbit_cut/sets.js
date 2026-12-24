function grass(farm=false){
pic(farm?'farm':'pasture',540,960, farm?2660:Math.max(1090,1930*I.pasture.width/I.pasture.height))
let v=g.createLinearGradient(0,920,0,1920);v.addColorStop(0,'#0b212900');v.addColorStop(1,'#0b2133b8');g.fillStyle=v;g.fillRect(0,0,1080,1920)
}
function paper(){
g.fillStyle='#e9eced';g.fillRect(0,0,1080,1920)
at(540,960,1,0,()=>pic('shoot',0,0,3350),.129)
let a=g.createLinearGradient(0,0,0,1920);a.addColorStop(0,'#b8cfdf25');a.addColorStop(.62,'#8998aa16');a.addColorStop(1,'#0b2033de');g.fillStyle=a;g.fillRect(0,0,1080,1920)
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



