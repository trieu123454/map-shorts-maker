function createZoneFilm(c, config, imgs, countries, borders) {
 const R=Math.PI/180,T=2*Math.PI,merc=d=>Math.asinh(Math.tan(d*R));
 const clamp=x=>Math.min(1,Math.max(0,x)),ease=x=>clamp(x)**2*(3-2*clamp(x)),lerp=(a,b,t)=>a+(b-a)*t;
 const light='#fffef6',gold='#ffdf5e',dark='#08141e',coral='#ff5147',sky='#76e6ff',mint='#75ffbf';
 const [world,europe,baltic,usa]=config.maps.slice(0,4).map((name,i)=>{
  let im=imgs[name];if(!i)return im;
  let b=document.createElement('canvas');b.width=im.width;b.height=im.height;
  let g=b.getContext('2d');g.drawImage(im,0,0);g.globalCompositeOperation='destination-in';
  for(let k=0;k<2;k++){
   let grad=g.createLinearGradient(0,0,k?0:b.width,k?b.height:0);
   for(let [v,a] of [[0,'transparent'],[.08,'black'],[.92,'black'],[1,'transparent']])grad.addColorStop(v,a);
   g.fillStyle=grad;g.fillRect(0,0,b.width,b.height)
  }
  return b
 });
 const fine=config.firstPass,art=config.maps.slice(4).map(n=>imgs[n]);
 const focus=document.createElement('canvas');focus.width=180;focus.height=320;
 const geo=d3.geoPath(d3.geoMercator().scale(1000).translate([0,0]).precision(.7));
 const states=new Path2D(geo(config.states)),lines=new Path2D(geo(borders)),masks={};
 for(let [code,id] of [['US','840'],['RU','643'],['FI','246']])masks[code]=new Path2D(geo(countries[id]));
 const regions=config.zones.map(([k,a,b,path])=>({k,a,b,path:new Path2D(path)}));
 const palette=['#cd66ef','#ff7097','#4baaff','#ff9b2b','#ff4b4f','#62cc36','#ffc121','#cd66e9','#06beae','#eb437e','#f9732b','#59c140','#42b4ed'];
 const color=z=>z<0?({'-10':'#9f60eb','-9':'#33dfd5','-8':'#2389fa','-7':'#65da34','-6':'#ff9f20','-5':'#f73545','-4':'#eece2b'})[z]:palette[z];
 const city={Moscow:[37.617,55.75],Vladivostok:[131.88,43.12],Helsinki:[24.94,60.17],'St. Petersburg':[30.315,59.94]};
 const us=[[-120.3,38.8,-8],[-109.3,42,-7],[-98.1,39,-6],[-82,37.9,-5]];
 const rus=[[40,57,3],[60,60,5],[89,61,7],[111,60,8],[135,62,9],[142,50,10],[165,62,12]];
 function line(ps,col,w,dash=[]){
  c.beginPath();for(let i=0;i<ps.length;i++)i?c.lineTo(...ps[i]):c.moveTo(...ps[i]);c.strokeStyle=col;c.lineWidth=w;c.setLineDash(dash);c.stroke();c.setLineDash([])
 }
 function box(x,y,w,h,r,col){
  c.fillStyle=col;c.beginPath();c.roundRect(x-w/2,y-h/2,w,h,r);c.fill()
 }
 function dot(x,y,r,col){c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,T);c.fill()}
 function txt(s,x,y,n,col=light,m=930,weight=900){
  c.font=weight+' '+n+'px Arial,sans-serif';c.textAlign='center';c.textBaseline='middle';c.lineWidth=n*.125;c.strokeStyle='#04131bf0';c.strokeText(s,x,y,m);c.fillStyle=col;c.fillText(s,x,y,m)
 }
 function label(str,x,y,n=40,col=light,w=0){
  c.font='900 '+n+'px Arial';w=w||c.measureText(str).width+34;
  x=Math.max(w/2+26,Math.min(1054-w/2,x));box(x,y,w,n+23,11,'#06141eee');txt(str,x,y+2,n,col,w-19)
 }
 function local(x,y,z,fn,turn=0){
  if(z<.001)return;c.save();c.translate(x,y);c.rotate(turn);c.scale(z,z);fn();c.restore()
 }
 function alpha(k,fn){if(k<=0)return;c.save();c.globalAlpha*=clamp(k);fn();c.restore()}
 function clock(x,y,r,h,caption='',accent=coral){
  local(x,y,r/300,()=>{
   dot(0,11,312,'#00121f77');dot(0,0,308,dark);dot(0,0,299,'#aab5bd');dot(0,0,288,light);
   for(let i=0;i<60;i++){line([[0,-273],[0,i%5?-260:-241]],dark,i%5?3:9);c.rotate(T/60)}
   for(let i=1;i<=12;i++){c.textAlign='center';c.textBaseline='middle';c.font='bold 42px Arial';c.fillStyle=dark;c.fillText(i,213*Math.sin(i*T/12),-213*Math.cos(i*T/12))}
   if(caption){box(0,106,211,54,7,'#122435');txt(caption,0,107,29,light,202)}
   for(let [v,l,w,k] of [[h/12,137,23,dark],[h,228,12,accent]]){
    c.save();c.rotate(T*v);line([[0,27],[0,-l]],k,w);c.restore()
   }
   dot(0,0,20,dark);dot(0,0,10,accent)
  })
 }
 function lock(x,y,z){
  local(x,y,z,()=>{dot(0,5,59,'#03172680');dot(0,0,56,light);c.beginPath();c.arc(0,-7,19,Math.PI,0);c.strokeStyle=dark;c.lineWidth=10;c.stroke();box(0,13,59,41,7,'#ef3547');dot(0,10,7,light);box(0,17,6,13,2,light)})
 }
 function train(x,y,z){
  local(x,y,z,()=>{dot(0,5,66,'#00132399');dot(0,0,63,light);dot(0,0,56,'#007fc3');
   for(let a of [-1,1])line([[a*14,19],[a*30,41]],light,5);
   box(0,-4,64,67,14,light);box(0,-13,50,27,6,'#152f49');box(0,-13,4,27,1,light);box(0,-32,19,4,2,'#096e9a');
   for(let a of [-1,1])dot(a*17,13,6,'#ed7a20')
  })
 }
 function board(x,y,k,rev){
  local(x,y,k,()=>{
   box(0,5,366,164,18,'#00132596');box(0,0,356,155,16,'#101820');box(0,-72,332,6,3,rev?sky:gold);
   for(let [i,v] of (rev?[['HEL','10:00'],['SPB','15:00']]:[['SPB','10:00'],['HEL','13:00']]).entries()){
    let yy=i*65-31;
    txt(v[0],-104,yy,38);for(let j=0;j<5;j++){
     let xx=-8+j*39;box(xx,yy,36,51,5,'#303539');txt(v[1][j],xx,yy,40,gold,32);line([[xx-17,yy],[xx+17,yy]],'#19171e94',2)
    }
   }
  },rev?.04:-.04)
 }
 return t=>{
  const [lon,lat,s,deg]=config.cam[Math.min(config.cam.length-1,Math.round(t*60))],a=deg*R,C=Math.cos(a),S=Math.sin(a);
  const u=(start,end)=>ease((t-start)/(end-start)),env=(start,end,f=.35)=>u(start,start+f)*(1-u(end-f,end));
  const pop=(start,len=.32)=>{let q=clamp((t-start)/len)-1;return 1+2.45*q*q*q+1.45*q*q};
  const cx=540,cy=862,bx=-lon*R*s,by=merc(lat)*s;
  function pt(x,y){let dx=s*R*(x-lon-360*Math.round((x-lon)/360)),dy=by-s*merc(y);return [cx+dx*C-dy*S,cy+dx*S+dy*C]}
  function tag(name,when,off=-76){
   const [x,y]=pt(...city[name]);local(x,y,pop(when),()=>{
    let v=(t-when)%1.23/1.23;
    c.beginPath();c.arc(0,0,17+v*65,0,T);c.strokeStyle='rgba(255,255,255,'+(1-v)+')';c.lineWidth=4;c.stroke();
    dot(0,0,15,light);dot(0,0,9,'#ff4a31')
   });alpha(u(when,when+.27),()=>label(name,x,y+off,36))
  }
  function ticker(text,x,y,when,col=light,w=138){
   local(x,y,pop(when),()=>{box(0,0,w,55,9,'#04101edb');txt(text,0,1,36,col,w-11)})
  }
  const zones=env(.52,25.95,.83)*(1-env(13.89,18.98,.4)*.45)+env(30.96,35.88,.48)+env(40.86,44.14,.51)+env(55.04,60.45,.56)+env(66.81,76.81,.54);
  const night=u(18.6,19.72)*(1-u(73.55,74.47)),gray=env(60.28,67.32,.54);
  c.save();c.lineJoin='round';c.lineCap='round';
  let skyfill=c.createLinearGradient(0,0,0,1920);skyfill.addColorStop(0,'#062746');skyfill.addColorStop(1,'#12668f');c.fillStyle=skyfill;c.fillRect(0,0,1080,1920);
  for(let i=0;i<=1920;i+=58){line([[0,i],[1080,i]],'#beebff1b',1);line([[i,0],[i,1920]],'#beebff1b',1)}
  c.save();c.translate(cx,cy);c.rotate(a);c.translate(bx,by);
  for(let wrap=-1;wrap<=1;wrap++){
   const offset=wrap*T*s;
   if(Math.abs(offset+bx)>Math.PI*s+680)continue;
   c.save();c.translate(offset,0);
   const paint=(img,z,x,y,k)=>{if(k<=0)return;let w=T*s/(1<<z);c.globalAlpha=k;c.drawImage(img,x*w-Math.PI*s,y*w-Math.PI*s,img.width*w/256,img.height*w/256);c.globalAlpha=1};
   paint(world,4,0,0,1);
   if(s>640){
    if(Math.abs(lon-360*wrap+97)<60)paint(usa,6,6,16,ease((s-640)/300));
    if(Math.abs(lon-360*wrap-27)<44)paint(europe,6,31,9,ease((s-640)/340));
    if(s>2490)paint(baltic,8,142,68,ease((s-2490)/1450))
   }
   c.fillStyle='#00111e19';c.fillRect(-Math.PI*s,-Math.PI*s,T*s,T*s);
   if(s<355)line([[-Math.PI*s,-Math.PI*s],[-Math.PI*s,Math.PI*s]],'#fff9',1.7,[12,11]);
   line([[-Math.PI*s,-Math.PI*s],[Math.PI*s,-Math.PI*s]],'#e3fbff',3);
   c.scale(s/1000,s/1000);
   if(zones>0||gray>0){
    for(let k of ['RU','US','FI']){
     if(s>2500&&k==='US')continue;
     c.save();c.clip(masks[k],'evenodd');
     for(let r of regions){
      if(r.k!==k)continue;
      const start=k==='RU'?1.01+(r.a-2)*.067:k==='US'?1.83+(-4-r.a)*.078:1;
      if(fine && t<3){
       c.globalAlpha=.56*env(.61,2.12,.4);c.fillStyle='#fffbd5';c.fill(r.path,'evenodd')
      }
      c.globalAlpha=.73*zones*u(start,start+.34);
      c.fillStyle=color(r.a);c.fill(r.path,'evenodd');
      if(night&&r.a!==r.b){c.globalAlpha*=night;c.fillStyle=color(r.b);c.fill(r.path,'evenodd')}
      if(fine && k==='US' && r.a===-5 && t<9){
       c.globalAlpha=.38*env(5.92,8.03,.45);c.fillStyle='#fff8b3';c.fill(r.path,'evenodd')
      }
      c.strokeStyle='#fff9df';c.lineWidth=1.6*1000/s;c.stroke(r.path);
      if(gray&&k==='RU'){
       c.globalAlpha=.68*gray*u(r.a<5?60.49:r.a<7?61.97:r.a<10?61.35:62.69,r.a<5?60.89:r.a<7?62.37:r.a<10?61.75:63.09);
       c.fillStyle='#ecece3';c.fill(r.path,'evenodd')
      }
     }c.restore()
    }
   }
   c.strokeStyle=s<500?'#f3faff76':'#ffffffae';c.lineWidth=(s>2000?3.3:1.55)*1000/s;c.stroke(lines);if(s>460&&Math.abs(lon-wrap*360+98)<65){c.strokeStyle='#ffffffa8';c.lineWidth=1.45*1000/s;c.stroke(states)}c.restore()
  }
  c.restore();
  let shade=c.createLinearGradient(0,0,0,1920);for(let [y,v] of [[0,.44],[.28,0],[.63,0],[.79,.36],[1,.76]])shade.addColorStop(y,'rgba(0,14,27,'+v+')');
  c.fillStyle=shade;c.fillRect(0,0,1080,1920);
  if(fine){
   const vapor=(id,x,y,w,k)=>alpha(k,()=>c.drawImage(art[5+id],x-w/2,y-w/3,w,w*2/3));
   let q=u(0,3.6);vapor(0,160-460*q,1090+250*q,835+600*q,.49*(1-q));
   vapor(2,927+425*q,735-260*q,800+440*q,.38*(1-q));
   q=u(4.21,6.42);vapor(1,890+330*q,1020+225*q,710+530*q,.24*env(4.25,6.32,.6));
   q=u(20.56,22.27);vapor(3,300-540*q,820+220*q,870+440*q,.37*env(20.58,22.27,.51));
   q=u(34.43,35.94);
   vapor(1,747+436*q,803-318*q,845+610*q,.6*env(34.43,35.94,.45));
   vapor(2,298-548*q,1025+410*q,916+430*q,.54*env(34.43,35.94,.42));
  }
  function meridian(lon0,k,cap){
   let [x,y]=pt(lon0,lat);c.save();c.translate(x,y);c.rotate(a);
   c.shadowColor='#ffffff';c.shadowBlur=17;line([[0,1050],[0,1050-2050*k]],light,3);c.restore();
   if(cap)alpha(k,()=>label(cap,x,525,37,light))
  }
  function spinLabels(list,start,names){
   let used=[];list.forEach(([x,y,z],i)=>{
    let [X,Y]=pt(x,y);
    if(X<63||X>1017||Y<310||Y>1330)return;
    while(used.some(([p,q])=>Math.abs(p-X)<135&&Math.abs(q-Y)<60))Y+=72;
    used.push([X,Y]);ticker(names[i],X,Y,start+.08*i,light,131)
   })
  }
  alpha(env(.9,4.99),()=>{
   spinLabels(rus.filter((v,i)=>i%2===0),1.4,['UTC+3','UTC+7','UTC+9','UTC+12']);
   spinLabels(us.filter((v,i)=>i%2===0),2.15,['UTC-7','UTC-5'])
  });
  alpha(env(4.91,8.32),()=>{
   for(let j=0;j<5;j++)meridian(-120+j*10,u(5.09+j*.14,5.68+j*.14));
   for(let [i,y] of [47,38,30].entries()){
    let [X,Y]=pt(-98,y);ticker('10 AM',X,Y,6.41+i*.28,gold)
   }
  });
  alpha(env(8.12,14.21),()=>{
   let dl=us.map(([x,y,z])=>[x,y+6*u(9.71,10.43),z]);spinLabels(dl,8.12,['8 AM','9 AM','10 AM','11 AM']);
   let q=u(10.46,12.91)*(1-u(12.94,13.96)),[x,y]=pt(-115.14+15.5*q,fine?38.8+.35*q:36.17+.6*q);
   if(fine){
    const east=t<13.03, tilt=.41*env(10.48,12.98,.56)-.46*env(12.91,14.04,.37);
    local(x,y,pop(10.1,.31)*(1-u(13.87,14.19)),()=>{
     c.drawImage(art[0],-98,-191,182,217)
    },tilt);
    local(540,1192,pop(10.65)*(1-u(13.78,14.04)),()=>{
     box(0,0,278,84,42,'#06131de6');txt(east?'EAST':'WEST',east?-36:36,3,47,gold);
     c.drawImage(art[east?11:10],(east?82:-82)-39,-39,78,78)
    });
    return
   }
   local(x,y,pop(10.1),()=>{dot(0,0,15,light);line([[0,-5],[0,-39]],coral,22);dot(0,-42,34,coral);dot(0,-42,16,light)});
   if(t>10.49)txt(t<13?'EAST  →':'←  WEST',540,1220,52,gold)
  });
  if(fine && t>14.02 && t<19.43){
   const enter=u(14.02,14.55),leave=u(18.9,19.43),blur=enter*(1-leave);
   const g=focus.getContext('2d');g.drawImage(c.canvas,0,0,180,320);
   alpha(blur,()=>{c.save();c.filter='blur(8px)';c.drawImage(focus,-36,-64,1152,2048);c.restore();c.fillStyle='#00142475';c.fillRect(0,0,1080,1920)});
   const swap=u(16.19,16.65);
   for(const ny of [false,true]){
    if((ny&&swap===0)||(!ny&&swap===1))continue;
    let turn=ny?u(17.34,18.73):u(15.28,16.07);
    let r=ny?1.04-.08*u(16.45,18.9):1.09-.12*u(14.48,16.22);
    let X=540+((ny?1:0)-swap)*1260,Y=875+(1-enter)*1630+leave*1450;
    local(X,Y,r+.57*(1-enter),()=>{
     const layer=(i,angle=0)=>{c.save();c.rotate(angle*T);c.drawImage(art[i],-481,-481,962,962);c.restore()};
     layer(1);alpha(u(14.46,14.6)*(1-u(18.91,19.06)),()=>{layer(4);
     c.fillStyle='#101518';c.textAlign='center';c.textBaseline='middle';c.font='bold 43px Arial';c.fillText(ny?'November 1':'October 25',0,185,271)});
     layer(2,((ny?2:4)-turn)/12);layer(3,-turn);
     txt(ny?'NEW YORK':'FINLAND',0,-535,57);
     if(enter>.98&&leave<.02)txt(ny?'2 AM  →  1 AM':'4 AM  →  3 AM',0,514,43,gold)
    })
   }
  }
  if(!fine)alpha(env(13.84,19.21,.42),()=>{
   let ny=t>16.42,begin=ny?16.42:13.84;
   c.fillStyle='#00111e95';c.fillRect(0,0,1080,1920);
   let k=ny?pop(begin,.34):1-u(16.12,16.42);
   let v=ny?u(17.33,18.68):u(15.06,16.1);
   local(540,865,k,()=>{
    txt(ny?'NEW YORK':'FINLAND',0,-475,62);clock(0,0,392,(ny?2:4)-v,ny?'NOV 1':'OCT 25');
    label(ny?'2 AM → 1 AM':'4 AM → 3 AM',540,1310,36)
   })
  });
  alpha(env(fine?19.43:19.13,21.46),()=>{
   spinLabels([us[0],us[3]],19.12,['7 AM','10 AM']);
   spinLabels(rus.filter((r,i)=>i%2===0),19.5,['6 PM','10 PM','12 AM','3 AM'])
  });
  const M=pt(...city.Moscow),V=pt(...city.Vladivostok),H=pt(...city.Helsinki),P=pt(...city['St. Petersburg']);
  alpha(env(21.74,33.72),()=>{
   if(M[0]>-30)tag('Moscow',21.93);if(V[0]<1110)tag('Vladivostok',23.79,83);
   alpha(env(25.72,31.34),()=>{
    let q=u(25.78,27.61),end=M.map((x,i)=>lerp(x,V[i],q));
    line([M,end],dark,9);line([M,end],gold,5,[14,10]);
    const x=(M[0]+V[0])/2,y=(M[1]+V[1])/2;
    local(x,y-12,pop(26.93),()=>{box(0,0,282,61,7,dark);txt('4,000 miles',0,0,43,gold)},Math.atan2(V[1]-M[1],V[0]-M[0]));
    if(t>28.93){meridian(37.617,u(28.93,29.42));meridian(131.88,u(29.1,29.57));if(fine){
     alpha(u(29.24,29.72),()=>{
      const x1=M[0]+(M[1]-562)*Math.tan(a),x2=V[0]+(V[1]-562)*Math.tan(a);
      line([[x1,562],[x2,562]],light,3,[8,9]);box(540,562,149,80,16,dark);txt('94°',540,564,59)
     })
    }else txt('94°',540,562,73)}
   });
   if(t>31.05){ticker('12 PM',M[0],M[1]+85,31.15,gold);ticker('7 PM',V[0],V[1]-85,31.45,gold);alpha(u(31.82,32.21),()=>txt('7 HOURS APART',540,1215,61,gold))}
  });
  alpha(env(33.42,35.87),()=>{let [x,y]=P;if(fine){
   const r=48+100*u(33.45,34.12)+370*u(34.38,35.62);
   c.drawImage(art[9],x-r,y-r,r*2,r*2);dot(x,y,12,light);return
  }let r=120-96*u(33.51,35.41);c.strokeStyle=light;c.lineWidth=6;c.beginPath();c.arc(x,y,r,0,T);c.stroke()});
  alpha(env(35.38,55.39),()=>{
   alpha(env(37.15,41.54),()=>{
    meridian(24.94,u(37.26,38.29),'24.9° E');meridian(30.315,u(37.55,38.61),'30.3° E');
    if(fine)alpha(u(38.65,39.2),()=>line([[H[0]+(H[1]-782)*Math.tan(a),782],[P[0]+(P[1]-782)*Math.tan(a),782]],light,3,[9,10]));
    local(540,782,pop(39.12),()=>{box(0,0,176,92,16,dark);txt('5.4°',0,1,68,light)})
   });
   tag('St. Petersburg',35.54,88);tag('Helsinki',36.37,88);
   alpha(env(41.11,44.14),()=>{
    ticker('9 AM',H[0],H[1]-97,41.24,gold);ticker('10 AM',P[0],P[1]-97,41.62,gold);
    alpha(u(42.11,42.54),()=>txt('1 HOUR',540,1202,71,gold))
   });
   if(t>43.89){
    let track=[city['St. Petersburg'],[30.1,60.09],[29.94,60.27],[29.48,60.43],[28.75,60.71],[28.44,60.78],[28.19,60.94],[27.75,60.92],[27.3,60.91],[26.7,60.87],[26.1,60.99],[25.66,60.98],[25.24,60.72],[25.1,60.4],city.Helsinki].map(q=>pt(...q));
    let dist=[0];for(let j=1;j<track.length;j++)dist.push(dist[j-1]+Math.hypot(...track[j].map((x,i)=>x-track[j-1][i])));
    const sub=q=>{let d=dist.at(-1)*q,i=1;while(i<dist.length-1&&dist[i]<d)i++;let v=(d-dist[i-1])/(dist[i]-dist[i-1]);return [...track.slice(0,i),track[i-1].map((a,h)=>lerp(a,track[i][h],v))]};
    let trail=sub(u(43.93,45.5));line(trail,'#33121b',14);line(trail,coral,8);line(trail,'#ffb593',2,[9,10]);
    let q=u(44.89,47.94)-u(49.71,51.79)+u(52.56,54.5);
    let [x,y]=sub(q).at(-1);train(x,y,pop(44.29));
    alpha(1-u(52.23,52.79),()=>{
     board(307,1198,pop(47.12),false);board(763,1198,pop(50.15),true);
     local(307,1340,pop(47.91),()=>txt('3 HOURS',0,0,51,gold));
     local(763,1340,pop(51.31),()=>txt('5 HOURS',0,0,51,gold));
     alpha(env(44.04,47.23),()=>label('WINTER  /  EXAMPLE',540,465,35,gold))
    });
    if(t>52.71)local(540,1200,pop(53.24),()=>{txt('4 HOURS',0,0,95,gold);txt('EACH WAY',0,85,39)})
   }
  });
  alpha(env(55.65,60.42),()=>{
   for(let [i,[x,y]] of rus.entries()){
    let [X,Y]=pt(x,y);if(i%2)Y+=135;
    let k=pop(55.65+i*.22);
    local(X,Y,k,()=>{let q=(t+i*.27)%1;dot(0,0,27+q*77,'rgba(255,255,255,'+(.62*(1-q))+')');dot(0,0,14,light);if(t>58)local(0,-50,pop(58+i*.094),()=>txt('?',0,0,100))})
   }
  });
  alpha(env(60.31,67.91),()=>{
   for(let [x,y,str,start] of [[38,55.75,'Moscow',60.64],[89,62,'Siberia',61.34],[60,59,'Urals',62.07],[141,58,'Far East',62.75]]){
    let [X,Y]=pt(x,y);Y+=str==='Urals'?105:0;
    alpha(u(start,start+.26),()=>label(str,X,Y,33));lock(X,Y-100,pop(64.12+(start-60.64)*.61))
   }
   local(540,1210,pop(65.48),()=>txt('SINCE 2014',0,0,65,gold))
  });
  alpha(env(67.29,68.66),()=>{let [x,y]=H;clock(x,y,89*pop(67.43),4-u(67.65,68.24));label('Finland',x,y+143)});
  alpha(env(68.88,74.88),()=>{
   let spring=u(73.81,74.6);
   spinLabels(us,69.03,us.map((_,i)=>(i+8-(t>=70.12&&spring<.5?1:0))+' AM'));
   for(let [j,[x,y,z]] of us.entries()){
    let [X,Y]=pt(x,y);clock(X,Y-144,Math.min(60,s*.075)*pop(69.09+j*.12),8+j-u(69.62,70.62)+spring)
   }
   local(540,1195,pop(69.79),()=>txt(t<72.43?'−1 HOUR':'+1 HOUR',0,0,64,gold))
  });
  if (config.showCredits !== false) txt('Esri & contributors   /   Natural Earth   /   © OpenStreetMap contributors',540,1664,20,'#d3e6ec',906,500);
  c.restore()
 }
}
