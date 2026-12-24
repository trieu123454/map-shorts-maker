function drawZoneEnding({colorType,revised,c,t,pt,city,s,a,R,T,light,gold,lerp,ease,clamp,u,pop,alpha,env,tag,txt,box,dot,line,local,mark}){
 const H=pt(...city.Helsinki),P=pt(...city['St. Petersburg']);
 function radial(x,y,r,inner,outer){
  let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,inner);g.addColorStop(1,outer);dot(x,y,r,g)
 }
 function pin(x,y,k,tilt){
  local(x,y,k,()=>{
   c.save();c.shadowBlur=14;c.shadowOffsetY=7;c.shadowColor='#0008';
   c.fillStyle='white';c.beginPath();c.moveTo(-36,-33);c.lineTo(0,1);c.lineTo(36,-33);c.fill();dot(0,-71,60,'white');c.restore();
   let g=c.createLinearGradient(0,-129,0,-17);g.addColorStop(0,'#19b2e5');g.addColorStop(1,'#006db4');dot(0,-71,56,g);
   for(const j of [-1,1])line([[j*12,-53],[j*26,-33]],light,5);
   box(0,-77,61,66,11,light);box(0,-84,50,26,5,'#057cb1');
   box(0,-102,25,5,2,'#0897ce');box(0,-84,3,26,0,light);
   for(const j of [-1,1])dot(j*19,-56,5.2,'#037aae')
  },tilt)
 }
 function board(x,y,begin,num,reverse){
  const k=pop(begin,.42)*(revised?1.105:1);
  local(x,y,k,()=>{
   c.save();c.shadowBlur=21;c.shadowColor='#000b';c.shadowOffsetY=11;
   box(0,0,396,183,17,'#f4efda');c.restore();box(0,0,390,177,15,colorType?'#fffdf5':'#171717');
   c.textAlign='left';c.textBaseline='middle';c.fillStyle=colorType?'#165379':'#f7f7f7';c.font='bold 22px Arial';
   c.fillText('EXAMPLE SCHEDULE',-137,-66);
   c.strokeStyle=colorType?'#0d769d':'#ffbd22';c.lineWidth=3;c.strokeRect(-172,-74,21,15);
   for(const [i,str] of (reverse?['HEL13:00','SPB18:00']:['SPB10:00','HEL13:00']).entries()){
    const yy=i*63-21;
    for(let j=0;j<8;j++){
     let xx=-157+j*44+(j>=3?9:0);
     let g=c.createLinearGradient(0,yy-28,0,yy+28);g.addColorStop(0,'#474748');g.addColorStop(.51,'#212124');g.addColorStop(1,'#38373b');
     if(colorType){
      g=c.createLinearGradient(0,yy-28,0,yy+28);
      g.addColorStop(0,j<3?'#1586a1':'#e5f2f7');g.addColorStop(1,j<3?'#08678c':'#cce3f0')
     }
     box(xx,yy,41,58,5,g);
     local(xx,yy+2,1,()=>{
      let progress=u(begin+.04+j*.019,begin+.27+j*.019);
      c.scale(1,.05+.95*progress);c.fillStyle=j<3?'white':colorType?'#114875':'#ffbd22';c.textAlign='center';c.font='900 48px Arial';
      c.fillText(str[j],0,0,37)
     });
     line([[xx-19,yy],[xx+19,yy]],colorType?'#096b8d35':'#0e0f1099',1.75)
    }
   }
   local(0,-123,pop(num,.31),()=>{
    if(colorType){
     box(0,0,219,58,12,reverse?'#a94a20':'#047c8b');c.strokeStyle='#fffdf5';c.lineWidth=2.7;c.stroke();
     c.font='bold 37px Arial';c.textAlign='center';c.textBaseline='middle';c.fillStyle='white';
     c.fillText(reverse?'5 HOURS':'3 HOURS',0,2);return
    }
    box(0,0,211,57,10,'#121415e8');txt(reverse?'5 HOURS':'3 HOURS',0,2,38,light)
   })
  },a+(reverse?.045:-.045))
 }
 if(t<55.9){
  let pull=u(43.26,44.18);
  mark('Helsinki',35.47,55.18,-65+137*pull);mark('St. Petersburg',35.12,55.18,69);
  alpha(env(41.06,44.08,.43),()=>{
   tag('9 AM',H[0]-10,H[1]-158,62,pop(41.18));
   tag('10 AM',P[0]+12,P[1]-95,62,pop(41.48));
  });
  if(t>=43.88){
   // Schematic railway via Vyborg, Vainikkala, Kouvola, Lahti and Tikkurila.
   const stops=[city['St. Petersburg'],[30.32,60.09],[30.18,60.2],[29.83,60.37],[29.46,60.51],[28.92,60.74],[28.75,60.71],[28.44,60.78],[28.31,60.86],[27.91,60.93],[27.52,60.87],[27.05,60.86],[26.7,60.87],[26.24,60.91],[25.66,60.98],[25.37,60.8],[25.15,60.62],[25.1,60.4],[25.04,60.29],city.Helsinki].map(q=>pt(...q));
   let track=[stops[0]],dist=[0];
   const add=q=>{let p=track.at(-1);dist.push(dist.at(-1)+Math.hypot(q[0]-p[0],q[1]-p[1]));track.push(q)};
   for(let i=1;i<stops.length-1;i++){
    let p=stops[i-1],q=stops[i],r=stops[i+1];
    for(let j=0;j<8;j++){
     let f=j/8;add(q.map((v,b)=>v+.5*((1-f)**2*(p[b]-v)+f*f*(r[b]-v))))
    }
   }
   add(stops.at(-1));
   const sub=f=>{let d=clamp(f)*dist.at(-1),i=1;while(i<dist.length-1&&dist[i]<d)i++;
    let k=(d-dist[i-1])/(dist[i]-dist[i-1]);return [...track.slice(0,i),track[i-1].map((x,b)=>lerp(x,track[i][b],k))]};
   let go=u(44.87,47.52),back=u(49.71,51.77),again=u(52.48,54.75);
   let [x,y]=sub(go-back+again*.74).at(-1);
   alpha(env(43.9,55.24,.49),()=>{
    let route=sub(u(44,46.2));
    c.save();c.shadowBlur=8;c.shadowColor='#000a';line(route,'#680e19',12);c.restore();line(route,'#f02128',7);
    for(let p of [P,H]){dot(...p,10,'white');dot(...p,6,'#ef2530')}
    pin(x,y,pop(44.27,.47),a-.095*Math.sin(go*Math.PI)+.095*Math.sin(back*Math.PI));
    alpha(1-u(52.09,52.61),()=>{
     board(293,1211,46.72,47.88,false);board(787,1211,49.86,51.31,true)
    });
    local(x,y-202,pop(53.1,.51),()=>{
     radial(0,0,163,'#ffdb19f7','#ffdb1900');txt('4H',0,0,82,'white')
    })
   })
  }
 }
 function dial(x,y,k,h,spin,locked=false){
  local(x,y,k,()=>{
   c.save();c.shadowColor='#000a';c.shadowBlur=16;c.shadowOffsetY=8;dot(0,0,76,'#f9fbfd');c.restore();
   let g=c.createLinearGradient(-45,-71,42,73);g.addColorStop(0,'#b9b9bc');g.addColorStop(.52,'#f9fafa');g.addColorStop(1,'#dedee1');dot(0,0,72,g);
   for(let i=0;i<60;i++)local(0,0,1,()=>line([[0,-66],[0,i%5?-63:-56]],i%5?'#777':'#181818',i%5?.85:2.6),T*i/60);
   for(let [ang,len,w] of [[(h+spin)*T/12,39,5],[spin*T,54,3.2]])local(0,0,1,()=>line([[0,7],[0,-len]],'#1a1a1b',w),ang);
   dot(0,0,4,'#161618');
   if(locked){
    let drop=u(locked,locked+.36);
    c.save();c.shadowColor='#0006';c.shadowBlur=6;c.shadowOffsetY=4;
    c.beginPath();c.arc(0,-14-12*(1-drop),18,Math.PI,T);c.lineTo(18,1);c.strokeStyle='#ba0919';c.lineWidth=8;c.stroke();
    box(0,9,53,45,6,'#dd1023');c.restore();dot(0,6,5,'#750611');box(0,13,5,12,1,'#750611')
   }
  },a)
 }
 if(t>=55&&t<67.65){
  let spots=[[36,56],[56,60],[71,54],[94,64],[113,56],[133,65],[138.3,50.2]];
  alpha(env(55.82,60.4,.45),()=>{
   for(let [i,q] of spots.entries()){
    let [x,y]=pt(...q),delay=55.83+i*.178;
    let k=u(delay,delay+1.21);
    alpha((1-k)*ease(6*k),()=>{
     c.strokeStyle='white';c.lineWidth=9;c.beginPath();c.arc(x,y,14+110*k,0,T);c.stroke();
     dot(x,y,14+110*k,'#ffffff73')
    });
    local(x,y,pop(57.61+i*.143,.4),()=>{c.shadowColor='#0009';c.shadowOffsetY=8;c.shadowBlur=9;txt('?',0,0,131)},a)
   }
  });
  alpha(env(60.42,67.46,.55),()=>{
   for(const [x,y,str,begin,delay] of [[37.62,55.75,'Moscow',60.63,63.54],[91,61.6,'Siberia',61.27,63.82],[60.4,57.2,'Urals',62.04,64.08],[134,58.9,'Far East',62.83,64.36]]){
    const [X,Y]=pt(x,y);
    tag(str,X,Y+49,35,pop(begin,.39));
    dial(X,Y-65,.94*pop(delay,.44),2,0,delay+.24)
   }
   local(540,1190,pop(65.53,.42),()=>txt('2014',0,0,97,light))
  })
 }
 if(t>66.88){
  alpha(env(67.03,68.59,.36),()=>{
   let [x,y]=pt(25.8,64.1);dial(x,y,1.16*pop(67.22,.47),4,-u(67.65,68.29));tag('Finland',x,y+134,43,pop(67.21,.52))
  });
  let rows=[[-121,39,9],[-108.5,42,10],[-96.7,40,11],[-82.4,38.4,12]];
  let spring=u(73.92,74.79);
  alpha(env(68.85,71.35,.44)+env(73.24,75.25,.42),()=>{
   for(let [i,[x,y,h]] of rows.entries()){
    let start=t>72?73.24:68.85;let [X,Y]=pt(x,y);
    dial(X,Y,.79*pop(start+i*.092,.35),h,-u(69.69,70.58)+spring)
   }
  });
  alpha(env(70.92,73.57,.37)+u(74.92,75.31),()=>{
   for(let [x,y,h,w] of [[-153,63,8,7],[-124,54.1,9,9],[-109,54.7,10,10],[-95.5,57.7,11,11],[-73.2,52,12,11],[-61.7,53.7,13,12],[-56.4,48.1,13.5,12.5],[-63.58,44.65,13,12],...rows.map(([x,y,h])=>[x,y,h,h-1])]){
    let val=t<74?w:h;
    tag((Math.floor(val)%12||12)+(val%1?':30':'')+(val>=12?' PM':' AM'),...pt(x,y),(revised?1.10:1)*(23+.03*(s-420)))
   }
  })
 }
}
