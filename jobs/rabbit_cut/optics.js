// Sample a convex radial profile. The edge meets the rim at 1:1, the centre magnifies.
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
let u=S(5.36,6.42),slide=S(8.07,9.11),dive=S(9.58,10.47),settle=S(6.11,6.58)
let x=493+590*(1-u)+54*S(6.29,7.93)-96*sin(pi*slide)-19*slide
let y=847+1532*(1-u)-39*S(6.3,7.78)+44*sin(pi*slide)+41*slide+52*dive
let r=393+54*u+14*S(6.64,7.94)+22*slide+1070*dive
let theta=-.156+.25*slide-.033*S(6.42,7.89)
let power=S(6.26,6.54)*(.302+.115*sin(pi*slide)+.06*sin(pi*settle))*(1-S(9.57,9.98))
const show=S(6.38,6.65)
if(power>0||t<9.55){
 let target=g;g=opt;g.save();g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,N,N)
 g.translate(N/2,N/2);g.scale(500/r,500/r)
 if(show<1){
 g.fillStyle='#0b374a';g.fillRect(-r,-r,2*r,2*r)
 let enlargement=1+.34*settle
 g.drawImage(C,-x*enlargement,-y*enlargement,1080*enlargement,1920*enlargement)}
 if(show>0){
 g.save();g.globalAlpha=show;g.translate(520-x,840-y);detail(slide,dive);g.restore()}
 g.restore();g=target;if(power>0)refract(power);else glass.drawImage(opt.canvas,0,0)
}
at(x,y,1,0,()=>{
g.save();g.beginPath();g.arc(0,0,r+3,0,pi*2);g.clip()
if(power>0||t<9.55)g.drawImage(glass.canvas,-r,-r,2*r,2*r)
else {g.translate((520-x)*(1-dive),(840-y)*(1-dive));detail(slide,dive)}
if(dive<.68){
const shine=g.createRadialGradient(0,0,.66*r,0,0,r)
shine.addColorStop(0,'#2caaff00');shine.addColorStop(.88,'#28688d1c');shine.addColorStop(.98,'#dcf6ff54');shine.addColorStop(1,'#d8faff99')
circle(0,0,r,shine)
g.save();g.lineCap='round';g.strokeStyle='#eeffff86';g.lineWidth=7;g.beginPath();g.arc(0,0,.939*r,3.48-theta,4.41-theta);g.stroke();g.restore()}
g.restore()
if(r<1390)at(0,0,r/193,theta,()=>{
g.save();shadow(15,12);g.beginPath();g.arc(0,0,195,0,pi*2);g.strokeStyle='#15181a';g.lineWidth=12;g.stroke();g.restore()
g.drawImage(I.real,0,0,790,1024,-271,-258,790,1024)
})},1-S(10.63,11.32))
}



