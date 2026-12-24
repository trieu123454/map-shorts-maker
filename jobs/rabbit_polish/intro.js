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

