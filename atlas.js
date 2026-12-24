// Mercator mosaics with a shared, continuous camera for clock comparisons.
function createTimeAtlas(c, config, images, countries, borders) {
 const [world,europe,gulf]=config.maps.map((n,i)=>{
  const im=images[n],buf=document.createElement('canvas');
  buf.width=im.width;buf.height=im.height;
  const g=buf.getContext('2d');g.drawImage(im,0,0);g.globalCompositeOperation='destination-in';
  for(const axis of [0,1]){
   let grad=g.createLinearGradient(0,0,axis?0:buf.width,axis?buf.height:0);
   grad.addColorStop(0,'transparent');grad.addColorStop(.069,'black');grad.addColorStop(.931,'black');grad.addColorStop(1,'transparent');
   g.fillStyle=grad;g.fillRect(0,0,buf.width,buf.height)
  }
  return buf
 });
 const tau=2*Math.PI, rad=tau/360, merc=d=>Math.asinh(Math.tan(d*rad));
 const orange='#ffad46',mint='#53f4be',blue='#66ccff',red='#ff7068',gold='#ffe065',white='#fffdf5',ink='#071924';
 const cities=[[24.938,60.17,'Helsinki'],[30.315,59.94,'St. Petersburg'],[37.617,55.75,'Moscow'],[131.88,43.12,'Vladivostok'],[-74.006,40.713,'New York']];
 const path=d3.geoPath(d3.geoMercator().translate([0,0]).scale(1000).precision(.55));
 const boundaries=new Path2D(path(borders)),fin=new Path2D(path(countries['246'])),ru=new Path2D(path(countries['643']));
 const clamp=x=>Math.min(1,Math.max(0,x)), ease=x=>clamp(x)**2*(3-2*clamp(x)),mix=(a,b,u)=>a+(b-a)*u;
 
 function stroke(points,col,w,dash=[]){
  c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.strokeStyle=col;c.lineWidth=w;c.setLineDash(dash);c.stroke();c.setLineDash([]);
 }
 function disk(x,y,r,col){c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,tau);c.fill()}
 function rect(x,y,w,h,r,col){c.beginPath();c.roundRect(x-w/2,y-h/2,w,h,r);c.fillStyle=col;c.fill()}
 function txt(str,x,y,size,col=white,max=980,heavy=900){
  c.textAlign='center';c.textBaseline='middle';c.font=heavy+' '+size+'px Arial, sans-serif';c.strokeStyle='#041421eb';c.lineWidth=size*.11;c.strokeText(str,x,y,max);c.fillStyle=col;c.fillText(str,x,y,max);
 }
 function pill(label,x,y,color=gold,w=350){
  rect(x,y,w,66,33,'#051620ed');txt(label,x,y+2,34,color,w-34)
 }
 function clock(x,y,r,h,col,stop=false){
  c.save();c.translate(x,y);
  if(stop){rect(0,-r*1.12,r*.4,r*.2,6,col);rect(r*.74,-r*.86,r*.19,r*.22,6,col)}
  disk(0,5,r+8,'#02111eaa');disk(0,0,r+4,col);disk(0,0,r,ink);
  for(let i=0;i<60;i++){
   if(i%5 && r<90){c.rotate(tau/60);continue;}
   stroke([[0,-r*.91],[0,-r*(i%5?.86:.75)]],i%5?'#87a3b9':white,i%5?2:4);c.rotate(tau/60)
  }
  function hand(a,l,w,k){c.save();c.rotate(a*tau);stroke([[0,r*.08],[0,-l*r]],k,w);c.restore()}
  if(!stop)hand(h/12,.52,r*.087,white);
  hand(stop?h/4:h,.76,r*.047,col);disk(0,0,r*.072,col);c.restore()
 }
 function plate(l,v,x,y,col,w=355){
  rect(x,y,w,142,23,'#031724ed');rect(x,y-68,w-42,6,3,col);
  txt(l,x,y-30,34,white,w-20,700);txt(v,x,y+26,54,col,w-22)
 }
 function vehicle(x,y,a){
  c.save();c.translate(x,y);c.rotate(a);
  disk(0,3,50,'#081c2bd9');disk(0,0,44,white);disk(0,0,39,'#097cb2');
  c.beginPath();c.moveTo(32,0);for(let p of [[14,-17],[-25,-17],[-15,0],[-25,17],[14,17]])c.lineTo(...p);c.closePath();c.fillStyle=white;c.fill();rect(0,0,22,17,4,ink);rect(0,0,10,11,2,blue);c.restore()
 }
 function route(A,B,q){
  let pts=[];
  for(let i=0;i<=100;i++){let u=i/100;pts.push([mix(A[0],B[0],u),mix(A[1],B[1],u)+130*Math.sin(Math.PI*u)])}
  stroke(pts,ink,16);stroke(pts,white,7,[12,15]);
  const j=Math.max(1,Math.floor(q*100));let [x,y]=pts[j];
  stroke(pts.slice(0,j+1),red,10);
  if(q>0&&q<1)vehicle(mix(A[0],B[0],q),mix(A[1],B[1],q)+130*Math.sin(Math.PI*q),Math.atan2(B[1]-A[1]+130*Math.PI*Math.cos(Math.PI*q),B[0]-A[0]))
 }
 const camera=[[0,27.65,60,6050],[2.86,27.65,60,6510],[5.76,27.65,60,5740],[7.85,83.5,50,417],[11.76,84.5,51,446],[15.45,-18,50,389],[21.25,-18,50,414],[25.6,-18,50,388],[28.18,-18,50,403],[30.6,27.65,60,5200],[33.5,27.65,60,5910],[36.4,27.65,60,5510],[40.4,27.65,60,6310],[44.6,27,60,5670],[47.3,27.35,60,6100],[51.5,28.25,60,5460],[54.1,27.65,60,5850],[55.75,27,60,1380],[57.8,27,60,1250],[59.35,-18,50,404],[61.95,-18,50,385],[63.76,27.65,60,5380],[66.5,27.65,60,6050]];
 function pose(t){
  let i=1;while(i<camera.length-1&&camera[i][0]<t)i++;
  let a=camera[i-1],b=camera[i],u=ease((t-a[0])/(b[0]-a[0]));
  const scale=Math.exp(mix(Math.log(a[3]),Math.log(b[3]),u));
  let pan=u;
  if(Math.abs(a[1]-b[1])>15 && Math.max(a[3],b[3])>900){
   const z=ease((scale-400)/535);
   pan=a[3]>b[3]?1-z:z;
  }
  return [mix(a[1],b[1],pan),mix(a[2],b[2],pan),scale]
 }
 return function(t){
  c.save();c.lineJoin='round';c.lineCap='round';
  const [lon,lat,s]=pose(t),ox=540-s*rad*lon,oy=842+s*merc(lat);
  function pos(i){let [x,y]=cities[i];return [ox+s*x*rad,oy-s*merc(y)]}
  const [H,P,M,V,N]=cities.map((_,i)=>pos(i));
  const u=(a,b)=>ease((t-a)/(b-a));
  
  const tiles=(im,z,x,y,alpha)=>{
   if(alpha<=0)return;
   let d=tau*s/(1<<z);c.globalAlpha=alpha;c.drawImage(im,ox-Math.PI*s+x*d,oy-Math.PI*s+y*d,im.width*d/256,im.height*d/256);c.globalAlpha=1
  };
  c.fillStyle=ink;c.fillRect(0,0,1080,1920);
  if(s<1450)tiles(world,4,0,0,1);
  if(s>750)tiles(europe,6,31,9,ease((s-750)/270));
  tiles(gulf,8,142,68,ease((s-2700)/1750));
  const winter=t<28?1:u(33.45,34.8);
  c.save();c.translate(ox,oy);c.scale(s/1000,s/1000);
  if(s>800){
   c.globalAlpha=.4*ease((s-800)/510);c.fillStyle='#f98928';c.fill(ru);
   c.fillStyle='rgb('+Math.round(249-230*winter)+','+Math.round(137+40*winter)+','+Math.round(40+215*winter)+')';c.fill(fin);
   
   c.globalAlpha=1;
  }
  c.lineWidth=(s>2000?3:1.3)*1000/s;c.strokeStyle=s>2000?'#fffde4cf':'#ffffff65';c.stroke(boundaries);c.restore();
  if(s<670){
   c.save();c.globalAlpha=.42*(1-ease((s-450)/220));
   for(let k=-180;k<180;k+=15){
    let x=ox+rad*k*s;
    if(x>0&&x<1080)stroke([[x,0],[x,1920]],'#c4eafa80',1.6,[11,13])
   }
   for(let i of (t<14?[2,3]:[2,4])){
    let [x,y]=pos(i),glow=c.createRadialGradient(x,y,5,x,y,196);
    glow.addColorStop(0,i===2?orange:i===3?red:blue);glow.addColorStop(1,'transparent');
    disk(x,y,196,glow)
   }
   c.restore()
  }
  const grad=c.createLinearGradient(0,0,0,1920);
  for(const [o,k] of [[0,'#02131dfe'],[.15,'#02131d99'],[.36,'#00122113'],[.5,'#00122105'],[.72,'#02131d91'],[.88,'#02131de8'],[1,'#02131dff']])grad.addColorStop(o,k);
  c.fillStyle=grad;c.fillRect(0,0,1080,1920);
  function pin(i,color,dy=-94){
   let [x,y]=pos(i),pulse=(t*.78+i*.19)%1;
   disk(x,y,19+pulse*42,'rgba(255,255,255,'+(.29*(1-pulse))+')');
   stroke([[x,y],[x,y+dy*.63]],white,3);disk(x,y,19,white);disk(x,y,13,color);
   let w=[201,300,190,255,205][i],tx=Math.max(w/2+28,Math.min(1052-w/2,x));
   rect(tx,y+dy,w,60,13,'#071620da');txt(cities[i][2],tx,y+dy+2,36,white,w-12)
  }
  function heading(tag,title,col=white){
   pill(tag,540,258,gold,Math.max(290,tag.length*23+48));
   txt(title,540,384,79,col,945)
  }
  function show(a,b,fn){
   let k=(a===0?1:u(a,a+.32))*(b>=66.5?1:1-u(b-.33,b));
   if(!k)return;c.save();c.globalAlpha=k;fn();c.restore()
  }
  function arc(A,B,prog){
   const pts=[];
   for(let j=0;j<=80;j++){
    let v=j/80;pts.push([mix(A[0],B[0],v),mix(A[1],B[1],v)-128*Math.sin(v*Math.PI)])
   }
   stroke(pts,ink,8);stroke(pts.slice(0,1+Math.floor(80*prog)),gold,5,[10,12]);
  }
  function pair(i,j,l,r,hl,hr,cl,cr){
   arc(pos(i),pos(j),1);pin(i,cl);pin(j,cr);
   clock(297,1100,86,hl,cl);clock(783,1100,86,hr,cr);
   plate(cities[i][2],l,297,1290,cl);plate(cities[j][2],r,783,1290,cr)
  }
  show(0,6.35,()=>{
   let ret=t>=1.42;
   heading('WINTER  /  LOCAL TIME',t<2.83?'Same trip?':'Same journey.');
   if(t<2.83)route(ret?H:P,ret?P:H,u(ret?1.44:0,ret?2.64:1.31));else route(P,H,1);
   pin(0,blue);pin(1,orange);
   if(t<2.83){txt('3 HOURS',mix(540,294,u(1.22,1.56)),1190,87,mint);if(ret)txt('5 HOURS',784,1190,87,red)}
   else {clock(540,1155,105,4*u(2.84,5.64),gold,true);txt(t<5.44?'ACTUAL TIME':'4 HOURS',540,1340,64,gold)}
  });
  show(7.36,12.96,()=>{
   heading('RUSSIA',t<10.4?'Across Russia':'Seven hours apart');
   pair(2,3,'12:00 PM','7:00 PM',12,19,orange,red);
   txt('UTC+3',297,571,36,orange);txt('UTC+10',783,571,36,red)
  });
  show(14.91,29.18,()=>{
   let roll=u(21.72,22.64),change=u(22.11,22.64),ny=t<22.38?'5:00 AM':t<25.78?'? AM':'4:00 AM';
   heading(change<.5?'OCT 31   /   2026':'NOV 01   /   2026',change<.5?'7 hours apart':t<25.78?'What changed?':'8 hours apart',change<.5?white:gold);
   pair(4,2,ny,'12:00 PM',5-change,12,change<.5?'#d2a9ff':blue,orange);
   if(t>21.32&&t<24.6){
    let z=u(21.32,21.67)*(1-u(24.18,24.6));c.save();c.translate(540,754);c.scale(z,z);
    clock(0,0,215,2-roll,gold);pill('NEW YORK',0,269,white,275);c.restore()
   }
  });
  show(30.02,36.38,()=>{
   heading(winter<.5?'SUMMER':'WINTER',winter<.5?'Same time':'One hour behind');
   pair(0,1,winter<.5?'12:00 PM':'11:00 AM','12:00 PM',12-winter,12,winter<.5?orange:blue,orange)
  });
  show(36.38,54.74,()=>{
   const back=t>=47.27,q=back?u(48.04,50.97):u(40.21,44.15),arrived=q>.98;
   heading(back?'NEXT MORNING':'WINTER  /  EXAMPLE',back?'Heading back':'Heading west');
   route(back?H:P,back?P:H,q);pin(0,blue);pin(1,orange);
   plate('DEPART','10:00 AM',302,1190,white);
   plate('ARRIVE',arrived?(back?'3:00 PM':'1:00 PM'):'— : —',778,1190,back?red:mint);
   txt('→',540,1190,71,white);
   if(arrived)txt(back?'5 HOURS ON THE CLOCK':'3 HOURS ON THE CLOCK',540,1352,51,back?red:mint);
   else txt('ELAPSED   '+Math.floor(q*240/60)+'h '+String(Math.floor(q*240)%60).padStart(2,'0')+'m',540,1352,48,gold);
   if(t>40.5&&t<44.08)pill(t<41.85?'4 HOURS LATER':'AT HOME   2:00 PM',540,554,gold,414);
   if(t>52.68)txt('Where did it go?',540,554,55,gold)
  });
  show(55.17,58.35,()=>{
   heading('OCT 25   /   2026','Finland');pin(0,blue);
   clock(540,1123,127,4-u(55.54,57.11),blue);txt('4 AM  →  3 AM',540,1341,64,blue)
  });
  show(59.02,62.71,()=>{
   heading('NOV 01   /   2026','A week later');
   arc(N,M,1);pin(4,blue);pin(2,orange);
   plate('NEW YORK','−1 HOUR',302,1180,blue);plate('RUSSIA','NO CHANGE',778,1180,orange,392);
   if(t>59.7){
    let x=778,y=1046;c.beginPath();c.arc(x,y-24,26,Math.PI,0);c.strokeStyle=white;c.lineWidth=10;c.stroke();
    rect(x,y+4,80,62,11,orange);disk(x,y,8,ink)
   }
  });
  show(63.23,66.5,()=>{
   heading('THE STOPWATCH','4 HOURS',gold);route(H,P,1);pin(0,blue);pin(1,orange);
   clock(540,1160,112,4*u(63.23,64.31),gold,true);txt('BOTH WAYS',540,1360,54,white)
  });
  txt('Imagery: Esri and contributors  /  Natural Earth',540,1680,19,'#dbe4ec',800,500);c.restore()
 }
}
