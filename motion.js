// Timed Canvas layers. All motion is evaluated from absolute time for parallel renders.
function createMapMotion(ctx, images) {
  let board, vapor, surface, history;
  const tau = Math.PI * 2;
  const clamp = x => Math.max(0, Math.min(1, x));
  const smooth = x => clamp(x) ** 2 * (3 - 2 * clamp(x));
  const mix = (a, b, u) => a + (b - a) * u;
  const fraction = x => x - Math.floor(x);
  const noise = i => fraction(Math.sin(i * 17.919 + 2.74) * 15937.39);

  // Keyframes use [absolute seconds, value]. A scalar represents a constant.
  function at(keys, t, fallback = 0) {
    if (!Array.isArray(keys)) return keys ?? fallback;
    if (t <= keys[0][0]) return keys[0][1];
    for (let i = 1; i < keys.length; i++) {
      const [b, y] = keys[i];
      if (t <= b) {
        const [a, x] = keys[i - 1];
        const u = (t - a) / (b - a);
        return mix(x, y, keys[i][2] === 'linear' ? u : smooth(u));
      }
    }
    return keys[keys.length - 1][1];
  }
  function opacity(o, t) {
    if (t < o.start_s || t >= o.end_s) return 0;
    return at(o.opacity,t,1) * (o.fade_in ? smooth((t-o.start_s)/o.fade_in) : 1)
      * (o.fade_out ? smooth((o.end_s-t)/o.fade_out) : 1);
  }
  function prepare(sb, needed) {
    board = sb;
    surface = history = null;
    function collect(layers) {
      for (const item of layers || []) {
        if (item.img) needed.add(item.img);
        collect(item.layers);
      }
    }
    collect(sb.motion);
  }
  function canvas(w,h) {
    const c = document.createElement('canvas');
    c.width=w; c.height=h;
    return c;
  }
  function cloudTexture() {
    const c = canvas(768,512), g=c.getContext('2d');
    const field = g.createImageData(c.width,c.height);
    const grids = [4,8,16,32,64,128,256].map(n => {
      const samples = Float32Array.from({length:(n+1)**2}, (_,i)=>noise(i+n*53));
      return (x,y) => {
        const u=x*n, v=y*n, k=Math.floor(v)*(n+1)+Math.floor(u);
        const a=smooth(fraction(u)), b=smooth(fraction(v));
        return mix(mix(samples[k],samples[k+1],a),mix(samples[k+n+1],samples[k+n+2],a),b);
      };
    });
    for(let y=0;y<c.height;y++) for(let x=0;x<c.width;x++){
      const u=x/c.width,v=y/c.height;
      let sum=0,weight=1;
      for(const sample of grids){sum+=(sample(u,v)-.46)*weight;weight*=.66;}
      const edge=smooth((1-(u*2-1)**2-(v*2-1)**2)*1.8);
      const k=(y*c.width+x)*4;
      field.data.set([217+30*sum,233+19*sum,249,Math.round(213*edge*smooth(sum+.22))],k);
    }
    g.putImageData(field,0,0);
    return c;
  }
  function clouds(t, cam, w, h) {
    for(const o of board.clouds || []){
      const alpha=opacity(o,t);
      if(!alpha) continue;
      vapor ??= cloudTexture();
      const dt=t-o.start_s;
      for(let j=0;j<3;j++){
        const depth=1+j*.42;
        const travel=(o.origin_lon-cam.lon)*o.pan*depth+dt*(18+j*11);
        const z=1+(depth+.1)*at(o.dive,t);
        for(let i=0;i<8;i++){
          const index=i+8*j;
          const x=(fraction(noise(index)+travel/(2.7*w))*2.7-1.35)*w;
          const y=(noise(index+102)-.5)*1.52*h+Math.sin(dt*.57+index)*33;
          const size=w*(.74+noise(index+63)*.62)*z;
          if(Math.abs(x*z)>w*.5+size || Math.abs(y*z)>h*.5+size*.65) continue;
          ctx.save();
          ctx.globalAlpha=alpha*(.37+j*.07);
          ctx.translate(w/2+x*z,h*.47+y*z);
          ctx.rotate((noise(index+14)-.5)*.9+dt*.021*(j-1));
          ctx.scale(i%2?1:-1,j===1?-1:1);
          ctx.drawImage(vapor,-size/2,-size*.24,size,size*.48);
          ctx.restore();
        }
      }
    }
  }
  function actor(st,t,x,y,h,sx,sy,rot,flip,alpha){
    const o=st.acting,im=images[st.img],w=h*im.width/im.height;
    const neck=h*o.neck, shake=at(o.shake,t), nod=at(o.nod,t);
    ctx.save();
    ctx.globalAlpha=alpha;ctx.translate(x,y);ctx.rotate(rot);
    ctx.scale(flip?-sx:sx,sy);ctx.translate(-w/2,-h/2);
    const cut=Math.round(im.height*o.neck);
    ctx.drawImage(im,0,cut,im.width,im.height-cut,0,neck,w,h-neck);
    ctx.save();ctx.translate(w*.5+shake*w*.045,neck+1);
    ctx.rotate(shake*.076+nod*.047);
    ctx.drawImage(im,0,0,im.width,cut+2,-w*.5,-neck+nod*3,w,neck+2);
    ctx.restore();
    const reach=at(o.reach,t);
    if(reach>.01){
      ctx.translate(w*.84,h*.57);
      ctx.rotate(-reach*1.27);
      ctx.lineCap='round';
      for(const [width,color] of [[.074,'#211822'],[.051,o.coat]]){
        ctx.strokeStyle=color;ctx.lineWidth=w*width;ctx.beginPath();
        ctx.moveTo(0,0);ctx.quadraticCurveTo(w*.06,h*.084,w*.02,h*.173);ctx.stroke();
      }
      ctx.fillStyle='#e5ac78';ctx.beginPath();ctx.arc(w*.02,h*.173,w*.044,0,tau);ctx.fill();
    }
    ctx.restore();
  }
  function follow(points,u) {
    const f=clamp(u)*(points.length-1),i=Math.min(points.length-2,Math.floor(f));
    const [x,y]=points[i], [x1,y1]=points[i+1];
    return [mix(x,x1,f-i),mix(y,y1,f-i),Math.atan2(y1-y,x1-x)];
  }
  function track(o,t) {
    const u=at(o.progress,t,1),w=o.width||3;
    const points=o.points.slice(0,Math.ceil(u*(o.points.length-1)));
    if(!points.length)return;
    points.push(follow(o.points,u));
    ctx.lineCap='round';ctx.lineJoin='round';
    ctx.beginPath();for(const [x,y] of points)ctx.lineTo(x,y);
    if(o.rail){
      ctx.setLineDash([w*.27,w*.52]);ctx.lineCap='butt';ctx.lineWidth=w*1.7;ctx.strokeStyle='#402815';ctx.stroke();
      ctx.setLineDash([]);ctx.lineWidth=w;ctx.strokeStyle='#e7ded0';ctx.stroke();
      ctx.lineWidth=w*.57;ctx.strokeStyle='#645747';ctx.stroke();
    }else{
      if(o.dash)ctx.setLineDash(o.dash);
      ctx.lineWidth=w+1;ctx.strokeStyle='#171921aa';ctx.stroke();
      ctx.lineWidth=w;ctx.strokeStyle=o.color||'#ffdb63';ctx.stroke();
    }
  }
  function particles(o,t){
    const dt=t-o.start_s, count=o.count||12;
    for(let i=0;i<count;i++){
      const age=dt-i*o.life/count;
      if(age<0)continue;
      const u=fraction(age/o.life), r=o.radius*(.55+noise(i)*.85);
      const x=o.vx*u+o.spread*(noise(i+75)-.5)*u;
      const y=o.vy*u+(o.gravity||0)*u*u;
      ctx.save();ctx.globalAlpha*=Math.sin(u*Math.PI)*.81;
      ctx.fillStyle=o.color;ctx.beginPath();
      if(o.smoke){
        const size=r*(.55+u*1.7);
        const grad=ctx.createRadialGradient(x,y,0,x,y,size);
        grad.addColorStop(0,o.color);grad.addColorStop(1,'transparent');
        ctx.fillStyle=grad;ctx.arc(x,y,size,0,tau);
      }else ctx.arc(x,y,r,0,tau);
      ctx.fill();ctx.restore();
    }
  }
  function terrain(o,t) {
    const img=images[o.img];
    if(!surface){
      const size=board.hq_terrain ? img.naturalWidth : 3072;
      const detail=board.hq_terrain ? size : 1536;
      const base=canvas(size,size),g=base.getContext('2d');
      g.scale(size/3072,size/3072);
      g.drawImage(img,0,0,3072,3072);
      const mask=g.createRadialGradient(1472,1580,1050,1472,1580,1450);
      mask.addColorStop(0,'#000');mask.addColorStop(1,'transparent');
      g.globalCompositeOperation='destination-in';g.fillStyle=mask;g.fillRect(0,0,3072,3072);
      surface={base};
      for(const [name,filter,tint] of [['green','saturate(165%)','#4b8c343e'],['rock','grayscale(94%) contrast(124%)','#dec19736']]){
        const layer=canvas(detail,detail),d=layer.getContext('2d');
        d.filter=board.hq_terrain ? (name==='green'?'saturate(128%) contrast(118%)':'grayscale(95%) contrast(135%)') : filter;
        d.drawImage(base,0,0,detail,detail);
        d.filter='none';d.globalCompositeOperation='source-atop';d.fillStyle=board.hq_terrain ? tint.slice(0,7)+'18' : tint;
        d.fillRect(0,0,detail,detail);surface[name]=layer;
      }
    }
    ctx.drawImage(surface.base,0,0,480,480);
    const amount=at(o.mined,t);
    if(o.mined==null)return;
    const boundary=new Path2D(o.outline);
    ctx.clip(boundary);
    ctx.drawImage(surface.green,0,0,480,480);
    if(amount<=0)return;
    // Measure land pixels along the uneven advancing edge, excluding the ocean.
    const offset=y=>6*Math.sin(y/12)+noise(y)*10;
    if(!surface.area){
      const mask=canvas(480,480).getContext('2d');
      mask.fill(boundary);
      const pixels=mask.getImageData(0,0,480,480).data;
      const area=[];
      for(let i=3;i<pixels.length;i+=4){
        if(pixels[i]>127){
          const index=(i-3)/4;
          area.push(index%480-offset(Math.floor(index/480)));
        }
      }
      surface.area=area.sort((a,b)=>a-b);
    }
    const edge=surface.area[Math.floor(clamp(amount)*(surface.area.length-1))];
    ctx.beginPath();ctx.moveTo(30,40);
    for(let y=40;y<=430;y++)ctx.lineTo(edge+offset(y),y);
    ctx.lineTo(30,430);ctx.closePath();ctx.clip();ctx.drawImage(surface.rock,0,0,480,480);
  }
  function drawLayer(o,t) {
    const alpha=opacity(o,t);
    if(!alpha)return;
    ctx.save();ctx.globalAlpha*=alpha;
    let x=at(o.x,t),y=at(o.y,t),angle=at(o.angle,t)*Math.PI/180;
    if(o.path){
      const [px,py,heading]=follow(o.path,at(o.progress,t));
      x+=px;y+=py;
      if(o.orient)angle+=heading;
    }
    ctx.translate(x,y);ctx.rotate(angle);
    let scale=at(o.scale,t,1);
    if(o.pop){
      const u=clamp((t-o.start_s)/o.pop)-1;
      scale*=1+2.6*u**3+1.6*u**2;
    }
    if(scale<.001){ctx.restore();return;}
    ctx.scale(o.flip?-scale:scale,scale);
    ctx.translate(-at(o.cx,t),-at(o.cy,t));
    if(o.kind==='terrain')terrain(o,t);
    else if(o.kind==='track')track(o,t);
    else if(o.kind==='particles')particles(o,t);
    else if(o.kind==='ring'){
      const u=fraction((t-o.start_s)/o.period);
      ctx.strokeStyle=o.color;ctx.globalAlpha*=1-u;ctx.lineWidth=o.width;
      ctx.beginPath();ctx.arc(0,0,o.radius*(.25+.75*u),0,tau);ctx.stroke();
    }else if(o.kind==='text'){
      const value=o.value==null?'':Math.round(at(o.value,t)).toLocaleString('en-US');
      const text=(o.prefix||'')+value+(o.text||'');
      ctx.font='900 '+o.size+'px Arial, sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';
      ctx.lineJoin='round';ctx.lineWidth=o.size*.115;
      ctx.strokeStyle='#071921';ctx.fillStyle=o.color||'#fff';
      if(o.glow){ctx.shadowColor=o.color;ctx.shadowBlur=26;}
      ctx.strokeText(text,0,0);ctx.fillText(text,0,0);
    }else if(o.kind==='gull'){
      const beat=Math.sin(tau*t*2.35)*at(o.flap,t,1);
      ctx.fillStyle='#f3f5ef';ctx.strokeStyle='#344653';ctx.lineWidth=1.2;
      for(const side of [-1,1]){
        ctx.save();ctx.scale(side,1);
        const elbow=-17+15*beat,tip=-8+24*beat;
        ctx.beginPath();ctx.moveTo(0,3);
        ctx.quadraticCurveTo(14,elbow-6,23,elbow);
        ctx.quadraticCurveTo(34,elbow+1,48,tip);
        ctx.lineTo(24,elbow+7);ctx.lineTo(2,8);ctx.closePath();ctx.fill();ctx.stroke();
        ctx.restore();
      }
      ctx.beginPath();ctx.ellipse(0,5,11,6,0,0,tau);ctx.fill();
      ctx.beginPath();ctx.arc(8,2,5,0,tau);ctx.fill();
      ctx.fillStyle='#eb9f40';ctx.fillRect(12,2,5,2);
      ctx.fillStyle='#181e23';ctx.beginPath();ctx.arc(9,1,1,0,tau);ctx.fill();
    }else if(o.kind==='cart'){
      ctx.fillStyle='#22212a';
      for(const dx of [-5,5]){ctx.beginPath();ctx.arc(dx,0,2.6,0,tau);ctx.fill();}
      ctx.fillStyle='#ad5d31';ctx.strokeStyle='#321d19';ctx.lineWidth=1;
      ctx.beginPath();ctx.moveTo(-9,-9);ctx.lineTo(9,-9);ctx.lineTo(6,-1);ctx.lineTo(-6,-1);ctx.closePath();ctx.fill();ctx.stroke();
      ctx.drawImage(images[o.img],-8,-14,16,7);
    }else if(o.kind==='people'){
      const total=Math.ceil(at(o.value,t));
      for(let i=0;i<total;i++){
        const dx=(i%o.cols-(o.cols-1)*.5)*o.space,dy=Math.floor(i/o.cols)*o.space*1.5;
        ctx.fillStyle=i%4===0?'#ffe688':'white';
        ctx.beginPath();ctx.arc(dx,dy-6,2.25,0,tau);ctx.fill();
        ctx.fillRect(dx-2.4,dy-3,4.8,6);ctx.fillRect(dx-2.4,dy,1.8,7);ctx.fillRect(dx+.6,dy,1.8,7);
      }
    }else if(o.img){
      const img=images[o.img],h=o.h,w=h*img.width/img.height;
      if(o.shadow){ctx.shadowColor='#03162399';ctx.shadowBlur=10;ctx.shadowOffsetY=5;}
      ctx.drawImage(img,-w/2,-h*(o.anchor??.5),w,h);
    }
    for(const child of o.layers||[])drawLayer(child,t);
    ctx.restore();
  }
  function draw(t) {
    for(const layer of board.motion||[])drawLayer(layer,t);
    for(const cut of board.motion_blur||[]){
      const strength=opacity(cut,t);
      if(!strength)continue;
      history??=canvas(ctx.canvas.width,ctx.canvas.height);
      const w=history.width,h=history.height;
      history.getContext('2d').drawImage(ctx.canvas,0,0);
      ctx.save();ctx.translate(w/2,h/2);
      for(let i=1;i<=4;i++){
        const u=strength*i/4;
        ctx.globalAlpha=.14*strength;
        const z=1+u*(cut.zoom||0);
        ctx.drawImage(history,-w*z/2+u*(cut.dx||0),-h*z/2,w*z,h*z);
      }
      ctx.restore();
    }
  }
  return { prepare, clouds, actor, draw };
}
