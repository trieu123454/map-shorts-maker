from pathlib import Path
def edit(name,*pairs):
 f=Path(name)
 s=f.read_text(encoding='utf8')
 for a,b in pairs:
  assert a in s,a
  s=s.replace(a,b)
 f.write_text(s,encoding='utf8')
edit('engine.html',('canvas.width = W; canvas.height = H;',"""const factor = SB.supersample || 1;
    canvas.width = Math.round(W*factor); canvas.height = Math.round(H*factor);
    ctx.scale(factor,factor);
    if(SB.hq_terrain) ctx.imageSmoothingQuality='high';"""),('dissolveBuffer.width = W;', 'dissolveBuffer.width = canvas.width;'),('dissolveBuffer.height = H;', 'dissolveBuffer.height = canvas.height;'),('ctx.drawImage(dissolveBuffer,0,0);','ctx.drawImage(dissolveBuffer,0,0,W,H);'),('const u = easeInOutCubic((t - a.t) / Math.max(0.001, b.t - a.t));',"""const fraction = (t-a.t)/Math.max(.001,b.t-a.t);
        const u = SB.sampled_camera && b.t-a.t < .04 ? fraction : easeInOutCubic(fraction);"""))
edit('motion.js',('const base=canvas(3072,3072)',"""const size=board.hq_terrain ? img.naturalWidth : 3072;
      const detail=board.hq_terrain ? size : 1536;
      const base=canvas(size,size)"""),('g.drawImage(img,0,0,3072,3072);',"""g.scale(size/3072,size/3072);
      g.drawImage(img,0,0,3072,3072);"""),('canvas(1536,1536)','canvas(detail,detail)'),('d.filter=filter;d.drawImage(base,0,0,1536,1536);',"""d.filter=board.hq_terrain ? (name==='green'?'saturate(128%) contrast(118%)':'grayscale(95%) contrast(135%)') : filter;
        d.drawImage(base,0,0,detail,detail);"""),('d.fillStyle=tint;d.fillRect(0,0,1536,1536);',"""d.fillStyle=board.hq_terrain ? tint.slice(0,7)+'18' : tint;
        d.fillRect(0,0,detail,detail);"""))
edit('render.mjs',('const inflightTiles',"""const framePipes = new Map();
const inflightTiles"""),("if (urlPath === '/favicon.ico')", """if (req.method==='POST' && framePipes.has(urlPath)) {
        const pipe=framePipes.get(urlPath);
        req.pipe(pipe,{end:false});
        req.on('end',()=>res.end());
        return;
      }
      if (urlPath === '/favicon.ico')"""),('encArgs, label) {',"""encArgs, label, sb) {
  const raw=sb.raw_frames;
  const factor=sb.supersample||1;
  const w=sb.width||1080,h=sb.height||1920;
  const route='/frames/'+label;
  const filters=[];
  if(factor!==1) filters.push('scale='+w+':'+h+':flags=lanczos');
  if(sb.detail_boost) filters.push('unsharp=5:5:'+Number(sb.detail_boost)+':3:3:0');"""),("'-f', 'image2pipe', '-vcodec', 'mjpeg', '-r', String(fps), '-i', 'pipe:0',", """...(raw ? ['-f','rawvideo','-pixel_format','rgba','-video_size',Math.round(w*factor)+'x'+Math.round(h*factor)] : ['-f','image2pipe','-vcodec','mjpeg']),
    '-r',String(fps),'-i','pipe:0',
    ...(filters.length?['-vf',filters.join(',')]:[]),"""),('  for (let f = startF;',"""  const done=new Promise(r=>proc.once('close',r));
  if(raw) framePipes.set(route,proc.stdin);
  try {
  for (let f = startF;"""),('    const b64 = await page.evaluate(idx => {',"""    if(raw) {
      if(proc.exitCode!==null) throw new Error(err);
      await page.evaluate(async (idx,url)=>{
        window.renderFrame(idx);
        const c=document.getElementById('stage');
        const data=c.getContext('2d').getImageData(0,0,c.width,c.height).data;
        const response=await fetch(url,{method:'POST',body:data});
        if(!response.ok) throw new Error('Frame transfer failed');
      }, f+(sb.frame_offset||0), route);
    } else {
    const b64 = await page.evaluate(idx => {"""),('    }, f);','    }, f+(sb.frame_offset||0));'),('    if ((f - startF','    }\n    if ((f - startF'),("  proc.stdin.end();\n  const rc = await new Promise(r => proc.on('close', r));","  } finally {framePipes.delete(route);proc.stdin.end();}\n  const rc = await done;"),("encArgs, 'w0');","encArgs, 'w0', sb);"),('encArgs, `w${ch.idx}`)', 'encArgs, `w${ch.idx}`,sb)'))
