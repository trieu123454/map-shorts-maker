function createFlowFilm(c, config, imgs, countries, borders) {
 const R=Math.PI/180,T=2*Math.PI,merc=d=>Math.asinh(Math.tan(d*R));
 const clamp=x=>Math.min(1,Math.max(0,x)),ease=x=>clamp(x)**2*(3-2*clamp(x)),lerp=(a,b,t)=>a+(b-a)*t;
 const light='#fffef6',gold='#ffdf5e',dark='#08141e',coral='#ff5147',sky='#76e6ff',mint='#75ffbf';
 const colorType=config.labelStyle==='regional';
 // 16:00 UTC is the common instant used for the North America times.
 const hourPaint={7:'#008883',8:'#0379c6',9:'#288715',10:'#ca6b02',11:'#cf252e',12:'#a58106',12.5:'#8438bf',13:'#a62ac4',13.5:'#7f24c6'};
 const revised=config.revision===3;
 const [world,europe,baltic,usa,west,detail]=[...config.maps.slice(0,4),config.maps[16],...(revised?[config.maps[17]]:[])].map((name,i)=>{
  let im=imgs[name];if(!i)return im; if(revised&&name===config.maps[4])return null;
  let b=document.createElement('canvas');b.width=im.width;b.height=im.height;
  let g=b.getContext('2d');
  if(revised&&i===5)g.filter='brightness(110%) contrast(103%)';
  g.drawImage(im,0,0);g.filter='none';g.globalCompositeOperation='destination-in';
  for(let k=0;k<2;k++){
   let grad=g.createLinearGradient(0,0,k?0:b.width,k?b.height:0);
   for(let [v,a] of [[0,'transparent'],[.08,'black'],[.92,'black'],[1,'transparent']])grad.addColorStop(v,a);
   g.fillStyle=grad;g.fillRect(0,0,b.width,b.height)
  }
  return b
 });
 const fine=config.firstPass,art=config.maps.slice(4).map(n=>imgs[n]);
 const focus=document.createElement('canvas');focus.width=150;focus.height=267;
 const geo=d3.geoPath(d3.geoMercator().scale(1000).translate([0,0]).precision(.7));

 const states=new Path2D(geo(config.states)),lines=new Path2D(geo(borders));
 const can=new Path2D(geo(config.admin.CAN)),ru=new Path2D(geo(config.admin.RUS));
 const finMask=new Path2D(geo(countries['246'])),ruMask=new Path2D(geo(countries['643']));
 const [north,nov,russia]=config.maps.slice(-3).map(f=>imgs[f]);
 const haze=document.createElement('canvas');haze.width=c.canvas.width;haze.height=c.canvas.height;
 const ink={8:'#077fca',7:'#19950c',6:'#d98000',5:'#cf1417',4:'#c4a710',3:'#ac3ccb',2.5:'#7901bd'};
 const utcRu=revised?{3:7,5:6,7:5,8:4,9:8,10:3,11:5,12:8}:{3:7,5:6,7:5,8:4,9:8,10:7,11:6,12:5};
  const city={Moscow:[37.617,55.75],Vladivostok:[131.88,43.12],Helsinki:[24.94,60.17],'St. Petersburg':[30.314,59.94]};

 const us=[[-153.2,64,-8],[-120,44.5,-7],[-108.2,51.3,-6],[-95.8,40,-5],[-77.7,46,-4],[-61,54,-3],[-57.2,47.7,-2.5]];
 const rus=[[40.5,58,3],[62.4,62,5],[92,61,7],[109,55,8],[128,66,9],[137,50.3,10],[165.5,65,12]];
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
 function local(x,y,z,fn,turn=0){
  if(z<.001)return;c.save();c.translate(x,y);c.rotate(turn);c.scale(z,z);fn();c.restore()
 }
 function alpha(k,fn){if(k<=0)return;c.save();c.globalAlpha*=clamp(k);fn();c.restore()}
 return t=>{
  const [lon,lat,s,deg]=config.cam[Math.min(config.cam.length-1,Math.round(t*60))],a=deg*R,C=Math.cos(a),S=Math.sin(a);
  const u=(start,end)=>ease((t-start)/(end-start)),env=(start,end,f=.35)=>u(start,start+f)*(1-u(end-f,end));
  const pop=(start,len=.32)=>{let q=clamp((t-start)/len)-1;return 1+1.53*q*q*q+.53*q*q};
  const cx=540,cy=862,bx=-lon*R*s,by=merc(lat)*s;
  function pt(x,y){let dx=s*R*(x-lon-360*Math.round((x-lon)/360)),dy=by-s*merc(y);return [cx+dx*C-dy*S,cy+dx*S+dy*C]}

  const ending=config.full&&t>=40;
  const zones=env(.03,26.46,.76)+env(30.71,35.65,.69)+(ending?env(55.55,60.46,.61)+u(66.71,67.67):0);
  const night=u(17.13,18.18)*(ending?env(55.15,67.6,.48)+env(69.72,74.88,.73):1);
  c.imageSmoothingQuality='medium';
   c.save();c.lineJoin='round';c.lineCap='round';
  let skyfill=c.createLinearGradient(0,0,0,1920);skyfill.addColorStop(0,'#164981');skyfill.addColorStop(1,'#215095');c.fillStyle=skyfill;c.fillRect(0,0,1080,1920);
  for(let i=0;i<=1920;i+=58){line([[0,i],[1080,i]],'#beebff1b',1);line([[i,0],[i,1920]],'#beebff1b',1)}
  c.save();c.translate(cx,cy);c.rotate(a);c.translate(bx,by);
  for(let wrap=-1;wrap<=1;wrap++){
   const offset=wrap*T*s;
   if(Math.abs(offset+bx)>Math.PI*s+680)continue;
   c.save();c.translate(offset,0);
   const paint=(img,z,x,y,k)=>{if(!img||k<=0)return;let w=T*s/(1<<z);c.globalAlpha=k;c.drawImage(img,x*w-Math.PI*s,y*w-Math.PI*s,img.width*w/256,img.height*w/256);c.globalAlpha=1};
   paint(world,4,0,0,1);
   if(s>640){
    if(Math.abs(lon-360*wrap+97)<60)paint(usa,6,6,16,ease((s-640)/300));
    if(Math.abs(lon-360*wrap-27)<44)paint(europe,6,31,9,ease((s-640)/340));
    if(s>1280&&Math.abs(lon-360*wrap+97)<30)paint(west,7,20,41,ease((s-1280)/480));
    if(s>2490)paint(baltic,8,142,68,ease((s-2490)/1450));
    if(detail&&s>3550)paint(detail,9,286,137,ease((s-3550)/1550))
   }
   c.fillStyle=revised?'#00111e0a':'#00111e19';c.fillRect(-Math.PI*s,-Math.PI*s,T*s,T*s);
   
   line([[-Math.PI*s,-Math.PI*s],[Math.PI*s,-Math.PI*s]],'#e3fbff',3);

   const layer=(im,left,top,k)=>{
    if(k<=0||im===art[0])return;
    c.globalAlpha=k;
    c.drawImage(im,left*R*s,-merc(top)*s,im.width*s/(im===north?1910:im===nov?980:1390),im.height*s/(im===north?1910:im===nov?980:1390));
   };
   let near=lon-wrap*360;
   if(near<65) {
    layer(north,-180,84,zones*(1-night)*.794);
    layer(nov,-180,84,zones*night*.794);
   }
   if(near>-45)layer(russia,18,83,zones*.79);
   c.scale(s/1000,s/1000);
   c.globalAlpha=1;
   const stroke=(path,w,style)=>{
    c.lineWidth=w*1000/s;c.strokeStyle=style;c.stroke(path)
   };
   if(ending&&near>-25&&near<185){
    const tint=(path,col,opacity)=>{
     if(opacity<=0)return;
     c.globalAlpha=opacity;c.fillStyle=col;c.fill(path,'evenodd');c.globalAlpha=1
    };
    tint(finMask,'#40ad0a',.77*env(40.91,44.35,.57)+.79*env(66.94,68.74,.38));
    tint(ruMask,'#088de6',.77*env(40.91,44.35,.57));
    if(t>60&&t<67.46){
     c.save();c.clip(ruMask,'evenodd');
     for(const [l,r,b] of [[18,52,60.65],[52,70,62.03],[70,117,61.28],[117,181,62.8]]){
       c.globalAlpha=.58*env(b,67.46,.54);
       let tintBand=c.createLinearGradient(l*R*1000-70,0,r*R*1000+70,0);
       let ramp=140/((r-l)*R*1000+140);
       tintBand.addColorStop(0,'#f2f3ec00');tintBand.addColorStop(ramp,'#f2f3ec');tintBand.addColorStop(1-ramp,'#f2f3ec');tintBand.addColorStop(1,'#f2f3ec00');
       c.fillStyle=tintBand;c.fillRect(l*R*1000-70,-3100,(r-l)*R*1000+140,2600)
     }
     c.restore();
    }
   }
   const lw=1.92+1.04*ease((s-470)/1400);
   if(near<0){
    stroke(states,lw+2,'#4323074a');stroke(can,lw+2,'#4323074a');
    stroke(states,lw,'#fffcebf2');stroke(can,lw,'#fffcebf2')
   }
   if(near>-45&&s<2600) {
     c.globalAlpha=(.42+.32*(1-zones))*(1-ease((s-1330)/1270));stroke(ru,lw*.94,'#ffffef');c.globalAlpha=1;
   }
   stroke(lines,lw+1,'#17212555');stroke(lines,lw+.38,'#fffff0db');
   c.restore()
  }
  c.restore();
  let shade=c.createLinearGradient(0,0,0,1920);
  for(let [y,v] of [[0,.095],[.25,0],[.64,0],[.78,.14],[1,.38]])shade.addColorStop(y,'rgba(0,14,27,'+v+')');
  c.fillStyle=shade;c.fillRect(0,0,1080,1920);
   function tag(str,x,y,n,k=1,col=null){
   if(colorType&&!col){
    if(t>31&&t<34&&str==='12 PM')col='#288715';
    else if(t>31&&t<34&&str==='7 PM')col='#8c31ca';
    else if(t>40&&t<44.5&&str==='9 AM')col='#288715';
    else if(t>40&&t<44.5&&str==='10 AM')col='#0477bd';
    else if(str==='94°'||str==='5.4°')col='#067b94';
    else if(/ (AM|PM)$/.test(str)){
     let hour=Number.parseInt(str)%12+(str.endsWith(' PM')?12:0)+(str.includes(':30')?.5:0);
     col=hourPaint[hour]
    }
   }
   if(revised&&str.includes(':30')&&x>840){
     const margin=n*(str.startsWith('UTC')?3.66:3.15);
     k*=1-ease((x-1040)/86);
     x=Math.min(x,1080-margin)
   }
   local(x,y,k*n/64,()=>{
    c.font='bold 64px Arial';let w=c.measureText(str).width+40;
    const half=w*k*n/128;
    const room=Math.min(x,1080-x);
    c.globalAlpha*=ease((room-half*.82)/Math.max(n*1.2,30));
    if(c.globalAlpha===0)return;
    if(colorType){
     c.textAlign='center';c.textBaseline='middle';
     if(!col){
      c.font='900 64px Arial';c.lineJoin='round';c.lineWidth=9;
      c.shadowBlur=n*.16;c.shadowOffsetY=n*.09;c.shadowColor='#06203877';
      c.strokeStyle='#10354bf2';c.strokeText(str,0,3);c.shadowBlur=0;c.shadowOffsetY=0;
      c.fillStyle='#fffefa';c.fillText(str,0,3);return
     }
     c.shadowColor='#10283b66';c.shadowBlur=n*.19;c.shadowOffsetY=n*.115;
     box(0,0,w,84,15,col);c.shadowBlur=0;c.shadowOffsetY=0;
     const grad=c.createLinearGradient(0,-42,0,42);
     grad.addColorStop(0,'#ffffff31');grad.addColorStop(.40,'#ffffff03');grad.addColorStop(1,'#46254520');
     box(0,0,w,84,15,grad);c.lineWidth=3.4;c.strokeStyle='#fffffff2';c.stroke();
     c.shadowColor='#4420248c';c.shadowBlur=n*.09;c.shadowOffsetY=n*.05;
     c.fillStyle='white';c.fillText(str,0,3);return
    }
    c.shadowColor='#000b';c.shadowBlur=n*.27;c.shadowOffsetY=n*.22;
    box(0,0,w,84,11,col||'#090904c9');
    c.shadowBlur=0;c.shadowOffsetY=0;
    if(col){
      let shine=c.createLinearGradient(0,-42,0,42);
      shine.addColorStop(0,'#ffffff48');shine.addColorStop(.42,'#ffffff04');shine.addColorStop(1,'#00000039');
      box(0,0,w,84,11,shine);
      c.strokeStyle='#ffffffec';c.lineWidth=3;c.stroke()
    }
    c.shadowBlur=n*.135;c.shadowOffsetY=n*.075;c.shadowColor='#000b';
    c.fillStyle='white';c.textAlign='center';c.textBaseline='middle';c.fillText(str,0,3)
   },a)
  }
  function grid(x){
   local(...pt(x,lat),1,()=>{c.shadowBlur=17;c.shadowColor='white';line([[0,-1700],[0,1700]],'#fff8',5.8);line([[0,-1700],[0,1700]],light,1.9)},a)
  }
  alpha(env(4.78,8.16,.64),()=>{for(let x=-165;x<=-45;x+=15)grid(x)});
  alpha(env(.32,2.56,.54),()=>{for(let [x,y,z] of rus)tag('UTC+'+z,...pt(x,y),s*(revised?.066:.060),1,revised&&z===12?'#008e99':ink[utcRu[z]])});
  alpha(env(2.02,7.83,.49),()=>{for(let [x,y,z] of us)tag('UTC'+(z===-2.5?'-2:30':z),...pt(x,y),Math.min(revised?42:39,s*(revised?.069:.064)),1,ink[-z])});
  alpha(env(7.64,14.64,.48)+env(18.32,21.19,.45),()=>{
    const rows=[[-153,63,8,7],[-124,54.1,9,9],[-109,54.7,10,10],[-95.5,57.7,11,11],[-73.2,52,12,11],[-61.7,53.7,13,12],[-56.42,48.1,13.5,12.5],[-63.58,44.65,13,12],[-120,39.2,9,8],[-108.2,38.2,10,9],[-94,40,11,10],[-82,37.5,12,11]];
    for(let [x,y,h,b] of rows){
     let v=t>17?b:h;
     tag((Math.floor(v)%12||12)+(v%1?':30':'')+(v>=12?' PM':' AM'),...pt(x,y),(revised?1.10:1)*(23+.03*(s-420)))
    }
  });
  let east=u(10.48,12.91),westward=u(12.96,14.36),move=east-westward;
  const edge=[[-104.016, 48.999], [-104.016, 48.96], [-104.016, 48.92], [-104.016, 48.881], [-104.016, 48.841], [-104.016, 48.802], [-104.016, 48.762], [-104.016, 48.723], [-104.016, 48.683], [-104.016, 48.643], [-104.016, 48.604], [-104.016, 48.564], [-104.016, 48.524], [-104.016, 48.485], [-104.016, 48.445], [-104.016, 48.405], [-104.016, 48.365], [-104.016, 48.325], [-104.016, 48.285], [-104.016, 48.245], [-104.016, 48.205], [-104.016, 48.165], [-104.016, 48.125], [-104.016, 48.085], [-104.016, 48.045], [-104.016, 48.005], [-103.926, 47.965], [-103.926, 47.925], [-103.926, 47.885], [-103.776, 47.844], [-103.776, 47.804], [-103.776, 47.764], [-103.776, 47.723], [-103.716, 47.683], [-103.716, 47.643], [-103.716, 47.602], [-103.566, 47.562], [-102.186, 47.521], [-102.186, 47.481], [-102.186, 47.44], [-102.186, 47.4], [-102.186, 47.359], [-102.126, 47.318], [-102.126, 47.278], [-102.126, 47.237], [-102.126, 47.196], [-102.126, 47.155], [-102.126, 47.114], [-102.126, 47.074], [-102.126, 47.033], [-102.096, 46.992], [-102.066, 46.951], [-102.066, 46.91], [-102.066, 46.869], [-102.066, 46.828], [-102.066, 46.787], [-102.066, 46.746], [-101.676, 46.705], [-101.676, 46.663], [-101.256, 46.622], [-101.256, 46.581], [-101.256, 46.54], [-101.256, 46.499], [-101.256, 46.457], [-101.256, 46.416], [-101.016, 46.374], [-101.016, 46.333], [-101.016, 46.292], [-101.046, 46.25], [-101.076, 46.209], [-101.166, 46.167], [-101.226, 46.126], [-101.286, 46.084], [-101.316, 46.042], [-101.316, 46.001]];
  alpha(env(11.52,12.43,.37)+env(13.12,13.79,.30),()=>{
    let pts=edge.map(x=>pt(...x));c.shadowColor='#fff000';c.shadowBlur=26;
    line(pts,'#ffd300aa',13);line(pts,'#fffb9c',4)
  });
  local(...pt(-119.5+24*move,46.92+.76*Math.sin(Math.PI*move)),pop(9.78,.49)*(1-u(13.97,14.38))*.89,()=>{
   c.save();c.scale(1,.36);c.shadowColor='#000';c.shadowBlur=16;dot(3,0,21,'#0008');c.restore();
   c.rotate(.77*(Math.sin(Math.PI*east)-Math.sin(Math.PI*westward)));
   c.drawImage(art[0],-98,-191,182,217)
  },a);
  let show=u(13.68,14.99)*(1-u(18.19,19.5));
  function shutter(){
   const i=Math.round(t*60),lo=Math.max(i-1,0),hi=Math.min(i+1,config.cam.length-1);
   const [x0,y0,s0,d0]=config.cam[lo],[x1,y1,s1,d1]=config.cam[hi],k=1/(hi-lo);
   let dx=-(x1-x0)*s*R*k,dy=(merc(y1)-merc(y0))*s*k,dr=(d1-d0)*R*k,dl=Math.log(s1/s0)*k;
   let speed=Math.hypot(dx,dy,dr*700,dl*700);
   let amount=ease((speed-3)/9)*(1-show);
   if(amount<.005)return;
   let h=haze.getContext('2d');h.drawImage(c.canvas,0,0);
   c.save();c.imageSmoothingQuality='low';c.translate(cx,cy);c.rotate(a);
   for(let [j,v] of [[-1,.16],[1,.13793],[-2,.08474],[2,.078125],[-3,.03759],[3,.03623]]){
     const q=j*.098*amount;
     c.save();c.globalAlpha=v;c.translate(q*dx,q*dy);c.rotate(q*dr-a);c.scale(1+q*dl,1+q*dl);
     c.drawImage(haze,-cx,-cy,1080,1920);c.restore()
   }
   c.restore()
  }
  if(show>0){
    alpha(show,()=>{
      focus.getContext('2d').drawImage(c.canvas,0,0,150,267);
      c.filter='blur(12px)';c.drawImage(focus,-18,-28,1116,1976)
    });
  }
  const usaDate=t>=16.42;
  const dialVisibility=1-u(16.21,16.42)+u(16.42,16.64);
  if(revised)alpha(env(14.35,18.83,.34)*dialVisibility,()=>{
    local(540,308,1,()=>{
      if(colorType){
       c.shadowBlur=14;c.shadowColor='#10314755';c.shadowOffsetY=6;
       box(0,0,476,133,21,'#fffdf6');c.shadowColor='transparent';
       c.textAlign='center';c.textBaseline='middle';c.fillStyle=usaDate?'#a83a27':'#056c97';c.font='bold 32px Arial';
       c.fillText(usaDate?'U.S.  /  2026':'FINLAND  /  2026',0,-28);
       c.fillStyle='#104769';c.font='bold 53px Arial';c.fillText(usaDate?'2 AM  →  1 AM':'4 AM  →  3 AM',0,28);return
      }
      box(0,0,478,134,20,'#07141fcf');
      txt(usaDate?'U.S.  /  2026':'FINLAND  /  2026',0,-29,33,'#ffdf5e');
      txt(usaDate?'2 AM  →  1 AM':'4 AM  →  3 AM',0,28,53,'#ffffff')
    })
  });
  const faceY=1265-62*u(14,19)+1515*(1-show);
  local(540+15*Math.sin(t-14),faceY,show>0?1+.085*u(13.85,19.4):0,()=>{

   function metal(r,colors){let g=c.createLinearGradient(0,-r,0,r);colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));dot(0,0,r,g)}
   c.shadowColor='#0008';c.shadowBlur=30;metal(769,['#fff','#bbb','#777']);c.shadowBlur=0;
   metal(736,['#aaa','#f7f7f7','#ddd']);c.save();c.shadowColor='#0007';c.shadowBlur=10;
   for(let i=0;i<60;i++)local(0,0,1,()=>line([[0,-693],[0,i%5?-667:-561]],'#181818',i%5?7:13),i*T/60);
   let turn=u(16.03,16.99);
   const back=usaDate?u(17.15,17.94):u(15.05,15.9);
   const hour=revised?(usaDate?2:4)-back:4-2*turn;
   c.save();if(revised)c.globalAlpha*=dialVisibility;
   for(let [angle,len,w] of [[revised?-back*T:0,535,26],[hour*T/12,435,48]])local(0,0,1,()=>{c.lineCap='butt';line([[0,27],[0,-len]],'#171717',w)},angle);
   dot(0,0,43,'#191919');c.restore();c.restore();
   alpha(env(14.57,18.60,.19),()=>{
   box(0,-332,462,137,12,'#555');box(0,-332,450,125,9,'#ccc');box(0,-332,422,104,6,'#444');box(0,-330,415,95,6,'#eee');
   c.beginPath();c.rect(-204,-375,408,90);c.clip();c.font='bold 55px Arial';c.textAlign='center';c.textBaseline='middle';c.fillStyle='#151515';
   if(revised){
    c.globalAlpha*=dialVisibility;c.fillText(usaDate?'November 1':'October 25',0,-328)
   }else{c.fillText('October 25',0,-328-turn*116);c.fillText('November 1',0,-212-turn*116)}
   });
  });
  if(!ending)shutter();
  const smear=4*show*(1-show);
  if(smear>.06){
   const h=haze.getContext('2d');h.drawImage(c.canvas,0,0);
   for(const [j,v] of [[-1,.24],[1,.194],[-2,.118],[2,.106],[-3,.07],[3,.065]])
    alpha(v,()=>c.drawImage(haze,0,j*smear*2.7,1080,1920))
  }
  function mark(name,start,end,dy=-57){
   let [x,y]=pt(...city[name]);
   alpha(env(start,end),()=>{
    dot(x,y,11,'#111');dot(x,y,8,'white');let f=u(start,start+.91);
    alpha(1-f,()=>{c.strokeStyle='white';c.lineWidth=4;c.beginPath();c.arc(x,y,12+80*f,0,T);c.stroke()});
    tag(name,x,y+dy,Math.min(39,21+s*.018),pop(start))
   })
  }
  let A=pt(...city.Moscow),B=pt(...city.Vladivostok),X=(A[0]+B[0])/2,Y=(A[1]+B[1])/2;
  alpha(env(25.84,31.3,.58),()=>{
   let e=u(25.98,26.88),p=[lerp(A[0],B[0],e),lerp(A[1],B[1],e)];
   line([A,p],'#fff9',7);line([A,p],'#161616',6,[13,11]);
   local(X,Y-30,pop(26.65),()=>txt('4,000 mi',0,0,42,gold),Math.atan2(B[1]-A[1],B[0]-A[0]));
  });
  alpha(env(28.53,31.46),()=>{
   grid(37.617);grid(131.88);let L=pt(37.617,66),H=pt(131.88,66);
   line([L,H],'#fffc',3,[8,8]);tag('94\u00b0',(L[0]+H[0])/2,(L[1]+H[1])/2,49)
  });
  mark('Moscow',21.77,33.95);mark('Vladivostok',23.55,34.2,60);
  alpha(env(31.1,33.85),()=>{tag('12 PM',A[0],A[1]+65,47);tag('7 PM',B[0],B[1]-65,47)});
  let [px,py]=pt(...city['St. Petersburg']);
  alpha(env(33.89,35.63),()=>{c.strokeStyle='white';c.lineWidth=6;c.beginPath();c.arc(px,py,15+90*u(33.89,34.83)+540*u(34.78,35.62),0,T);c.stroke()});
  if(!ending){mark('Helsinki',35.47,43,-65);mark('St. Petersburg',35.12,43,69)}
  alpha(u(36.9,37.54)*(ending?1-u(40.75,41.4):1),()=>{
    for(let x of [24.94,30.314]){grid(x);tag(x.toFixed(2)+'\u00b0 E',...pt(x,61.45),31)}
    let l=pt(24.94,59.13),h=pt(30.314,59.13);
    alpha(u(38.42,38.85),()=>{line([l,h],'#fffd',3,[7,10]);tag('5.4\u00b0',(l[0]+h[0])/2,(l[1]+h[1])/2,51)})
  });
  if(ending){
   drawZoneEnding({colorType,revised,c,t,pt,city,s,a,R,T,light,gold,lerp,ease,clamp,u,pop,alpha,env,tag,txt,box,dot,line,local,mark});
   shutter()
  }
  c.restore()
 }
}
