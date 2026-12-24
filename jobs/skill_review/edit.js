const keys=Object.keys(tl),r=$('reel'),g=r.getContext('2d',{alpha:false}),W=1920,H=1080
const green='#c7fc64',blue='#85e1fa',red='#ff977b',white='#fafbf5',muted='#b5c5cb',bg='#0b151a',pi=Math.PI
const so=x=>clip(x)**2*(3-2*clip(x)),out=x=>1-(1-clip(x))**4
let f=0,k='hook',d,sec,u,cache=new Map()
const since=id=>(f-tl[id].start)/30
const group=(a,b)=>clip((f-tl[a].start)/(tl[b].end-tl[a].start))
function txt(s,x,y,size,color=white,w=700,font='Segoe UI',align='left'){
 g.fillStyle=color;g.font=w+' '+size+'px "'+font+'", sans-serif';g.textAlign=align;g.textBaseline='alphabetic'
 g.letterSpacing=font==='Consolas'?'0px':(-size*.031)+'px';g.fillText(s,x,y)
}
function box(x,y,w,h,rad,col){g.beginPath();g.roundRect(x,y,w,h,rad);g.fillStyle=col;g.fill()}
function line(x1,y1,x2,y2,color,w=2){
 g.strokeStyle=color;g.lineWidth=w;g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.stroke()
}
function kicker(label,color=green){
 box(89,80,52,8,4,color);txt(label,163,93,27,color,700,'Consolas')
}
function base(){
 const a=g.createRadialGradient(1310,405,60,1310,405,1090)
 a.addColorStop(0,'#214339');a.addColorStop(.64,'#102328');a.addColorStop(1,bg)
 g.fillStyle=a;g.fillRect(0,0,W,H)
 g.save()
 for(let i=0;i<24;i++){
  g.strokeStyle='#91bd9a15';g.lineWidth=1.3;g.beginPath()
  for(let j=0;j<=180;j++){const t=j/180*pi*2,l=(350+i*35)*(1+.12*Math.sin(t*4+.2*f/30)+.10*Math.cos(7*t+.04*i));g.lineTo(1580+l*Math.cos(t),519+l*.79*Math.sin(t))}g.closePath();g.stroke()
 }
 g.restore()
}
async function img(name){
 if(!cache.has(name)){const x=new Image;x.src='media/'+name+'.jpg';cache.set(name,x)
 if(cache.size>24)cache.delete(cache.keys().next().value)}
 const x=cache.get(name);await x.decode();return x
}
const full=s=>'f'+Math.round(clip(s,0,73.41)*30),detail=(t,early)=>(early?'early':'fixed')+Math.round(clip((t-5.2)*30,0,74))
async function pic(name,x,y,w,h,cx=.5,cy=.45,sw=1,rad=26,angle=0){
 let a=await img(name);const wi=a.naturalWidth,hi=a.naturalHeight
 const cw=Math.min(wi,hi*w/h)*sw,ch=cw*h/w
 g.save();g.translate(x+w/2,y+h/2);g.rotate(angle);g.beginPath();g.roundRect(-w/2,-h/2,w,h,rad);g.clip()
 g.drawImage(a,clip(cx*wi-cw/2,0,wi-cw),clip(cy*hi-ch/2,0,hi-ch),cw,ch,-w/2,-h/2,w,h)
 g.restore()
}
function textLines(arr,y,step,size,em=-1,enter=sec){
 arr.forEach((s,i)=>{let p=out((enter+.06-.052*i)/.41);g.save();g.globalAlpha=p;txt(s,89,y+i*step+34*(1-p),size,i===em?green:white);g.restore()})
}
async function intro(){
 base();kicker('HẬU TRƯỜNG   /   RABBIT FENCE')
 if(k!=='half'){
  let t=5.22+Math.min(1.88,Math.max(0,since('hook')*.405))
  await pic(detail(t,true),923,62,912,848,.495,.455,1-.094*group('hook','oops'),30)
  textLines(['Có gì sai','ở đây?'],374,159,143,1,since('hook'))
  txt('Bản thử',93,722,38,muted,600);line(92,755,781,755,'#4c5b5c')
  txt(format(t),91,841,64,white,700,'Consolas')
  box(342,800,432,7,4,'#394b50');box(342,800,432*clip((t-5.2)/2),7,4,green)
 }else{
  await pic(detail(6.15,true),923,62,912,848,.495,.44,.903-.03*u,30)
  textLines(['Sớm đúng'],379,128,95,-1);textLines(['0,5 giây.'],545,119,143,0)
  txt('5,85 s',95,742,52,red,700,'Consolas');line(326,728,530,728,muted,4);line(505,709,530,728,muted,4);line(505,747,530,728,muted,4);txt('6,35 s',570,742,52,green,700,'Consolas')
 }
}
async function cover(last=false){
 base();kicker(last?'ANH EM CHỌN TẬP TIẾP THEO':'REVIEW SKILL   /   CODEX')
 if(!last){
  textLines(['Map Shorts','Maker'],400,161,143,1)
  txt('Từ lời đọc đến bản đồ chuyển động',97,726,42,white,600)
  for(const [i,x,y,a,v] of [[0,962,139,-.147,2.49],[1,1410,130,.14,44.64],[2,1182,65,.009,14.07]]){
   const p=out((sec+.11-.075*i)/.55)
   if(i===2)box(x-7,y+68*(1-p)-6,454,799,30,green)
   await pic(full(v+sec*.73),x,y+68*(1-p),440,786,.5,.5,1,25,a)
  }
 }else{
  textLines(['Anh em','muốn xem','phần nào?'],332,137,115,2)
  for(const [i,v,label] of [[0,45.08,'Tách tay'],[1,5.62,'Kính lúp']]){
   let x=780+i*542
   await pic(full(v+sec*.76),x,135+36*(1-out(sec/.42)),502,625,i?.5:.626,.46,.98,22)
   txt(i?'02':'01',x,845,43,green,700,'Consolas');txt(label,x+88,845,46,white)
  }
 }
}
async function voices(){
 base();kicker('GIỌNG ĐỌC   /   VIENEU-TTS')
 const src=k==='quote'||k==='ref',color=src?blue:green
 const compare=['ref','quote','new'].includes(k)
 if(k==='voice'){
  textLines(['Giọng này','là AI.'],370,167,152,1)
  await pic(full(17.3+.73*sec),939,70,898,828,.25,.487,.64,24)
 }else{
  if(compare){
   txt(src?'01   /   GIỌNG GỐC':'02   /   GIỌNG AI',91,245,42,color,700,'Consolas')
   txt(src?'Đoạn trích từ bản mẫu':'Câu mới từ giọng mẫu',88,383,111)
   let a=src?tl.quote:tl.new
   const progress=clip((f-a.start)/(a.stop-a.start))
   box(90,465,1740,349,33,'#091316')
   const bars=a.wave,space=1634/bars.length
   for(let i=0;i<bars.length;i++){
    const h=clip(bars[i]*565,5,203)
    box(143+i*space,629-h/2,7.5,h,3,i/bars.length<progress?color:'#36494f')
   }
   const pos=141+progress*1630;line(pos,512,pos,748,color,3)
   txt('00:00',141,782,24,muted,500,'Consolas');txt(format((a.stop-a.start)/30),1778,782,24,muted,500,'Consolas','right')
  }else{
   const p=group('clone','review')
   txt('Mẫu giọng',93,272,65,white);txt('7,32 s',87,485,186,green,700,'Consolas')
   const bars=tl.quote.wave;for(let i=0;i<bars.length;i++){
    let h=clip(bars[i]*388,4,140);box(97+i*5.2,665-h/2,3.4,h,1.7,i<bars.length*clip(p*3)?green:'#4f6668')
   }
   box(891,159,943,671,28,'#18292d')
   txt('VieNeu-TTS',955,273,60);txt('Xử lý trên máy',957,333,35,muted,500)
   const steps=['Tách nhạc khỏi lời nói','Đọc lời dẫn mới','Nghe lại số và tên riêng']
   const step=k==='review'?2:(u>.43?1:0)
   for(let i=0;i<3;i++){
    line(958,402+120*i,1750,402+120*i,'#385051')
    txt('0'+(i+1),961,478+120*i,35,i<=step?green:muted,700,'Consolas')
    txt(steps[i],1051,478+i*120,41,i===step?green:white,600)
   }
  }
 }
}
async function compareArm(){
 base();kicker('KIỂM TRA BẰNG MẮT   /   19,6 GIÂY')
 let n=Math.round(clip(sec/1.68)*17),y=196
 const im1='arm'+(n+1),im2=full(18.3+n/15)
 for(let i=0;i<2;i++){
  let x=88+898*i
  txt(i?'Sau khi sửa':'Trước khi sửa',x,167,44,i?green:red)
  await pic(i?im2:im1,x,y,846,687,.28,.525,.59,23)
  if(sec>1.15){
   let p=out((sec-1.15)/.6)
   g.beginPath();g.arc(x+542,y+484,87,-1.55,-1.55+2*pi*p);g.strokeStyle=i?green:'#ff593b';g.lineWidth=9;g.stroke()
  }
 }
}
async function panorama(){
 base();kicker('GIỮ NGUYÊN CHUYỂN ĐỘNG BẢN ĐỒ')
 let t=1.55+sec
 for(let i=0;i<3;i++){
  const a=[t-.52,t,t+.52][i]
  let x=89+i*593
  await pic(full(a),x,152,556,672,.5,.447,.993,24)
  txt(format(a),x,888,36,i===1?green:muted,700,'Consolas')
 }
}
async function tips(){
 base();kicker('KINH NGHIỆM DỰNG SHORTS')
 textLines(['Thử đoạn','khó nhất','trước.'],338,141,121,2)
 const shot=sec<2.06?full(44.9+sec):full(56.3+.72*(sec-2))
 await pic(shot,891,97,940,798,.5,.49,.92-.06*u,28)
}

