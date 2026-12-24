const fs=require('fs'),p='jobs/r20/scene.js'
let s=fs.readFileSync(p,'utf8')
s=s.replace("let t,cl=",`const thigh=I['rabbit/haunch.png'],blend=document.createElement('canvas');blend.width=thigh.width;blend.height=thigh.height
let ctx=blend.getContext('2d');ctx.drawImage(thigh,0,0);ctx.globalCompositeOperation='destination-in'
let fade=ctx.createLinearGradient(0,0,90,124);fade.addColorStop(0,'#0000');fade.addColorStop(.42,'#0000');fade.addColorStop(.98,'#000');ctx.fillStyle=fade;ctx.fillRect(0,0,blend.width,blend.height);I['rabbit/haunch.png']=blend
let t,cl=`).replace('+.055*sin(2*t)','+.014*sin(2*t)').replace('-360-550*(1-b),145','-288-670*(1-b),140').replace('pic(\'hand\',-130,48,480)','pic(\'hand\',-200,36,640)').replace('S(10.44,11.07)','S(10.17,10.87)').replace('S(10.42,11.88)','S(10.18,11.88)').replace("let k=p.name;if(","let k=p.name;if(t<13.98&&['eye','pupil','smile','laugh','brow'].includes(k))continue;if(").replace('g.scale(1,1-.92*wink)','g.scale(1,1-.30*wink)').replace("if(k=='pupil')g.translate","if(k=='pupil'&&wink>.55){g.beginPath();g.moveTo(258,370);g.quadraticCurveTo(287,344,316,365);g.strokeStyle='#261a14';g.lineWidth=7;g.stroke();g.restore();continue}if(k=='pupil')g.translate")
.replace("at(0,1920*(1-enter),1,0,()=>{","at(0,380*(1-enter),1,0,()=>{g.globalAlpha=enter;")
.replace("let angry=S","if(wide>0)at(-380+710*wide,1247,1,0,()=>{g.scale(1,.125);shadow(28,0);circle(0,0,210,'#361b074f')});let angry=S")
.replace("535+220*wide","525+238*wide").replace("1.67+.06*sin(t*3)-.61*wide","1.67+.055*sin(t*3)-.70*wide").replace("if(t>13.08){","if(t>13.08){").replace("pic('field',555+100*sin(t*.5),935,w,w*.75)","pic('field',555+100*sin(t*.5),952,w,w*.75)")
.replace("g.globalAlpha=enter;","g.globalAlpha=enter;").replace('g.translate(1160*slide,0)','g.translate(1160*slide,0)').replace("pic('fence',-1160,0,1300+120*S(8.8,10.2))","at(0,0,1,0,()=>pic('fence',-1160,0,1300+120*S(8.8,10.2)),S(8.32,8.94))").replace("pic('field',0,-15,1410)","pic('field',0,-15,2450)")
fs.writeFileSync(p,s)
