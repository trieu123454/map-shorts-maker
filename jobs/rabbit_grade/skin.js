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

