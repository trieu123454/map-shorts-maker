function createMatchFilm(c, config, imgs, countries, borders) {
 const R=Math.PI/180,T=2*Math.PI,merc=d=>Math.asinh(Math.tan(d*R));
 const clamp=x=>Math.min(1,Math.max(0,x)),ease=x=>clamp(x)**2*(3-2*clamp(x)),lerp=(a,b,t)=>a+(b-a)*t;
 const light='#fffef6',gold='#ffdf5e',dark='#08141e',coral='#ff5147',sky='#76e6ff',mint='#75ffbf';
 const [world,europe,baltic,usa,west]=[...config.maps.slice(0,4),config.maps.at(-1)].map((name,i)=>{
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
 const focus=document.createElement('canvas');focus.width=150;focus.height=267;
 const geo=d3.geoPath(d3.geoMercator().scale(1000).translate([0,0]).precision(.7));
 const states=new Path2D(geo(config.states)),lines=new Path2D(geo(borders)),masks={};
 for(let [code,id] of [['US','840'],['RU','643'],['FI','246']])masks[code]=new Path2D(geo(countries[id]));
 const regions=config.zones.map(([k,a,b,path])=>({k,a,b,path:new Path2D(path)}));
 const palette=['#cd66ef','#ff7097','#4baaff','#ff9b2b','#ff4b4f','#62cc36','#ffc121','#cd66e9','#06beae','#eb437e','#f9732b','#59c140','#42b4ed'];
 const color=z=>z<0?({'-10':'#9f60eb','-9':'#33dfd5','-8':'#2389fa','-7':'#65da34','-6':'#ff9f20','-5':'#f73545','-4':'#eece2b'})[z]:palette[z];
 const city={Moscow:[37.617,55.75],Vladivostok:[131.88,43.12],Helsinki:[24.94,60.17],'St. Petersburg':[30.314,59.94]};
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
 return t=>{
  const [lon,lat,s,deg]=config.cam[Math.min(config.cam.length-1,Math.round(t*60))],a=deg*R,C=Math.cos(a),S=Math.sin(a);
  const u=(start,end)=>ease((t-start)/(end-start)),env=(start,end,f=.35)=>u(start,start+f)*(1-u(end-f,end));
  const pop=(start,len=.32)=>{let q=clamp((t-start)/len)-1;return 1+2.45*q*q*q+1.45*q*q};
  const cx=540,cy=862,bx=-lon*R*s,by=merc(lat)*s;
  function pt(x,y){let dx=s*R*(x-lon-360*Math.round((x-lon)/360)),dy=by-s*merc(y);return [cx+dx*C-dy*S,cy+dx*S+dy*C]}
  const zones=env(.52,26.28,.48)*(1-env(13.89,18.98,.4)*.45)+env(30.96,35.43,.38)+env(40.86,44.14,.51)+env(55.04,60.45,.56)+env(66.81,76.81,.54);
  const night=u(18.6,19.72)*(1-u(73.55,74.47)),gray=env(60.28,67.32,.54);
  c.save();c.lineJoin='round';c.lineCap='round';
  let skyfill=c.createLinearGradient(0,0,0,1920);skyfill.addColorStop(0,'#164981');skyfill.addColorStop(1,'#215095');c.fillStyle=skyfill;c.fillRect(0,0,1080,1920);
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
    if(s>1280&&Math.abs(lon-360*wrap+97)<30)paint(west,7,20,41,ease((s-1280)/480));
    if(s>2490)paint(baltic,8,142,68,ease((s-2490)/1450))
   }
   c.fillStyle='#00111e19';c.fillRect(-Math.PI*s,-Math.PI*s,T*s,T*s);
   if(false)line([[-Math.PI*s,-Math.PI*s],[-Math.PI*s,Math.PI*s]],'#fff9',1.7,[12,11]);
   line([[-Math.PI*s,-Math.PI*s],[Math.PI*s,-Math.PI*s]],'#e3fbff',3);
   c.scale(s/1000,s/1000);
   if(zones>0||gray>0){
    for(let k of ['RU','US','FI']){
     if(s>2500&&k==='US')continue;
     c.save();c.clip(masks[k],'evenodd');
     for(let r of regions){
      if(r.k!==k)continue;
      const start=k==='RU'?.81+(r.a-2)*.045:k==='US'?1.83+(-4-r.a)*.05:1;
      if(fine && t<3){
       c.globalAlpha=.56*env(.61,2.12,.4);c.fillStyle='#fffbd5';c.fill(r.path,'evenodd')
      }
      c.globalAlpha=.78*zones*u(start,start+.34);
      c.fillStyle=color(r.a);c.fill(r.path,'evenodd');
      if(night&&r.a!==r.b){c.globalAlpha*=night;c.fillStyle=color(r.b);c.fill(r.path,'evenodd')}
      if(fine && k==='US' && r.a===-5 && t<9){
       c.globalAlpha=.38*env(5.92,8.03,.45);c.fillStyle='#fff8b3';c.fill(r.path,'evenodd')
      }
      if(k==='RU' && (r.a===3||r.a===10)){
       c.globalAlpha=.48*env(31.45,33.56,.43);c.fillStyle='#fff5a1';c.fill(r.path,'evenodd')
      }
      c.globalAlpha=.78*zones*u(start,start+.34);c.strokeStyle='#fff9df';c.lineWidth=1.6*1000/s;c.stroke(r.path);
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
  let shade=c.createLinearGradient(0,0,0,1920);for(let [y,v] of [[0,.08],[.28,0],[.63,0],[.79,.19],[1,.45]])shade.addColorStop(y,'rgba(0,14,27,'+v+')');
  c.fillStyle=shade;c.fillRect(0,0,1080,1920);
  function tag(str,x,y,n,k=1){
   local(x,y,k,()=>{
    c.font='bold '+n+'px Arial';let w=c.measureText(str).width+n*.48;
    c.shadowColor='#0009';c.shadowBlur=8;box(0,0,w,n*1.32,n*.11,'#080909c9');c.shadowBlur=0;
    c.fillStyle='white';c.textAlign='center';c.textBaseline='middle';c.fillText(str,0,n*.06)
   },a)
  }
  function grid(x){
   local(...pt(x,lat),1,()=>{c.shadowBlur=17;c.shadowColor='white';line([[0,-1700],[0,1700]],'#fff9',6);line([[0,-1700],[0,1700]],light,2)},a)
  }
  alpha(env(.65,2.33),()=>{for(let [x,y,z] of rus)tag('UTC+'+z,...pt(x,y),Math.min(21,s*.05))});
  alpha(env(2.7,7.79),()=>{for(let [x,y,z] of us)tag('UTC'+(z+1),...pt(x,y),Math.min(35,s*.047))});
  alpha(env(4.91,7.98),()=>{for(let x=-165;x<=-45;x+=15)grid(x)});
  alpha(env(7.47,14.36)+env(18.88,21.15),()=>{
   for(let [x,y,z] of us){
    let h=16+z-(t>18?1:0),n=Math.min(64,s*.049);
    tag(h+' AM',...pt(x,y+(43-y)*u(9.77,10.6)),n);
    alpha(u(9.8,10.55)*(1-u(14,14.32)),()=>tag(h+' AM',...pt(x,32.7),n))
   }
  });
  let move=u(10.94,12.69)-u(12.93,14.01);
  local(...pt(-107+22*move,36.7),pop(10.32)*(1-u(13.97,14.31)),()=>{
   c.save();c.scale(1,.36);c.shadowColor='#000';c.shadowBlur=16;dot(3,0,21,'#0008');c.restore();
   c.rotate(.58*(Math.sin(Math.PI*u(10.94,12.69))-Math.sin(Math.PI*u(12.93,14.01))));
   c.drawImage(art[0],-98,-191,182,217)
  },a);
  let show=env(13.98,19.46,.61);
  alpha(show,()=>{
    focus.getContext('2d').drawImage(c.canvas,0,0,150,267);
    c.filter='blur(10px)';c.drawImage(focus,-8,-12,1096,1944)
  });
  local(540,1190+1350*(1-show),show*(.98+.06*u(14,19)),()=>{
   function metal(r,colors){let g=c.createLinearGradient(0,-r,0,r);colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));dot(0,0,r,g)}
   c.shadowColor='#0008';c.shadowBlur=30;metal(769,['#fff','#bbb','#777']);c.shadowBlur=0;
   metal(736,['#aaa','#f7f7f7','#ddd']);c.save();c.shadowColor='#0007';c.shadowBlur=10;
   for(let i=0;i<60;i++)local(0,0,1,()=>line([[0,-693],[0,i%5?-667:-561]],'#181818',i%5?7:13),i*T/60);
   let turn=u(16.09,16.92);
   for(let [angle,len,w] of [[-turn*T,535,26],[(4-2*turn)*T/12,435,48]])local(0,0,1,()=>{c.lineCap='butt';line([[0,27],[0,-len]],'#171717',w)},angle);
   dot(0,0,43,'#191919');c.restore();
   box(0,-332,462,137,12,'#555');box(0,-332,450,125,9,'#ccc');box(0,-332,422,104,6,'#444');box(0,-330,415,95,6,'#eee');
   c.beginPath();c.rect(-204,-375,408,90);c.clip();c.font='bold 55px Arial';c.textAlign='center';c.textBaseline='middle';c.fillStyle='#151515';
   c.fillText('October 25',0,-328-turn*116);c.fillText('November 1',0,-212-turn*116)
  });
  function mark(name,start,end,dy=-57){
   let [x,y]=pt(...city[name]);
   alpha(env(start,end),()=>{
    dot(x,y,11,'#111');dot(x,y,8,'white');let f=u(start,start+.91);
    alpha(1-f,()=>{c.strokeStyle='white';c.lineWidth=4;c.beginPath();c.arc(x,y,12+80*f,0,T);c.stroke()});
    tag(name,x,y+dy,Math.min(39,21+s*.018),pop(start))
   })
  }
  let A=pt(...city.Moscow),B=pt(...city.Vladivostok),X=(A[0]+B[0])/2,Y=(A[1]+B[1])/2;
  alpha(env(25.98,31.3),()=>{
   let e=u(25.98,26.88),p=[lerp(A[0],B[0],e),lerp(A[1],B[1],e)];
   line([A,p],'#fff9',7);line([A,p],'#161616',6,[13,11]);
   local(X,Y-30,pop(26.65),()=>txt('4,000 mi',0,0,42,gold),Math.atan2(B[1]-A[1],B[0]-A[0]));
  });
  alpha(env(28.53,31.46),()=>{
   grid(37.617);grid(131.88);let L=pt(37.617,66),H=pt(131.88,66);
   line([L,H],'#fffc',3,[8,8]);tag('94Â°',(L[0]+H[0])/2,(L[1]+H[1])/2,49)
  });
  mark('Moscow',21.77,34.65);mark('Vladivostok',23.55,34.2,60);
  alpha(env(31.1,34.2),()=>{tag('12 PM',A[0],A[1]+63,43);tag('7 PM',B[0],B[1]-61,43)});
  let [px,py]=pt(...city['St. Petersburg']);
  alpha(env(34.33,35.56),()=>{c.strokeStyle='white';c.lineWidth=6;c.beginPath();c.arc(px,py,15+90*u(34.33,34.75)+540*u(34.73,35.56),0,T);c.stroke()});
  mark('Helsinki',35.47,43,-65);mark('St. Petersburg',35.12,43,69);
  alpha(u(36.9,37.54),()=>{
    for(let x of [24.94,30.314]){grid(x);tag(x.toFixed(2)+'Â° E',...pt(x,61.45),31)}
    let l=pt(24.94,59.13),h=pt(30.314,59.13);
    alpha(u(38.42,38.85),()=>{line([l,h],'#fffd',3,[7,10]);tag('5.4Â°',(l[0]+h[0])/2,(l[1]+h[1])/2,51)})
  });
  c.restore()
 }
}

