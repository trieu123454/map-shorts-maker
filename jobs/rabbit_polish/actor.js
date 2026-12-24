// Keep the actual facial features. Lift the source brows and blink the existing eyelids.
function face(x,y,w,angle,anger=0,shock=0,right=false){
 at(x,y,w/1000,angle,()=>{
  if(right)g.scale(-1,1)
  g.translate(-1189,-1249)
  g.drawImage(host.canvas,668,0)
  const blink=a=>S(a,a+.079)-S(a+.088,a+.195)
  const shut=blink(17.78)+blink(45.78)+blink(47.82)+blink(57.65)
  const brow=(x,y,W,H,angle,dy,sy)=>{
   g.fillStyle=skinFill
   g.fillRect(x-W/2,y-H/2,W,H)
   at(x,y+dy,1,angle,()=>{
    g.scale(1,sy)
    g.drawImage(host.canvas,x-W/2-668,y-H/2,W,H,-W/2,-H/2,W,H)
   })
  }
  if(anger+shock>.001){
   brow(969,635,216,69,.102*anger-.025*shock,6*anger-15*shock,1)
   brow(1299,607,242,78,-.096*anger+.019*shock,5*anger-20*shock,1)
  }
  if(shut>.001){
   brow(984,743,188,88,0,4*shut,1-.88*shut)
   brow(1304,714,208,106,0,5*shut,1-.88*shut)
  }
 })
}
// Anchor clean sleeves at the shoulder, including the portions that used to be hidden behind the overalls.
function ink(path,fill,width=4){
 const p=new Path2D(path)
 if(fill){g.fillStyle=fill;g.fill(p)}
 g.strokeStyle='#1c120d';g.lineJoin=g.lineCap='round';g.lineWidth=width;g.stroke(p)
}
function freeArm(x,y,theta,farmer,left=false){
 at(x,y,1,theta,()=>{
  if(left)g.scale(-1,1)
  const cloth=farmer?'#b99c6a':'#e5c69f'
  ink('M 11 51 Q 8 35 27 30 Q 41 28 49 40 C 61 68 69 97 69 118 Q 69 143 49 144 Q 31 145 27 129 Q 25 123 28 115 Z',skinFill,4.5)
  g.fillStyle='#e3a477'
  g.fill(new Path2D('M 26 72 Q 37 64 56 62 L 58 70 Q 40 73 28 82 Z'))
  ink('M -18 12 C -24 -20 -10 -35 6 -30 C 27 -22 42 2 52 34 L 12 59 C -2 50 -13 32 -18 12 Z',cloth,4.5)
  ink('M 5 36 Q 1 26 3 17',null,2.4)
  ink('M 5 44 Q 9 38 28 32 Q 46 26 53 28 Q 58 29 61 40 L 65 54 Q 67 62 61 64 Q 35 69 19 78 Q 13 80 10 74 L 2 55 Q -1 48 5 44 Z',farmer?'#c4a775':'#ecd1aa',4.3)
 })
}
function trunk(farmer,parts){
 g.save()
 const outline=farmer?
 'M 100 212 L 229 212 Q 219 238 212 275 C 227 305 241 315 252 345 Q 265 376 270 411 L 277 486 H 34 V 389 L 48 370 Q 53 345 65 319 L 93 271 Z':
 'M 143 195 L 244 194 L 254 218 L 258 257 L 282 307 Q 301 366 302 429 L 302 482 H 76 V 346 L 108 293 L 123 246 Z'
 if(farmer){
  g.fillStyle='#775443'
  g.fill(new Path2D('M 74 312 H 245 L 272 408 H 45 Z'))
 }
 g.clip(new Path2D(outline))
 for(const p of parts)if(p.name==='body'||p.name.startsWith('leg_'))g.drawImage(I[p.file],p.left,p.top)
 if(farmer){
  // Continue clean apron fabric into the region previously occupied by a baked-in hand.
  g.drawImage(I['farmer/leg_R.png'],37,49,26,44,251,356,22,50)
  g.drawImage(I['farmer/leg_R.png'],37,49,26,44,46,340,10,32)
 }
 g.restore()
 if(farmer){
  ink('M 228 214 Q 219 238 212 275 C 227 305 241 315 252 345 Q 268 383 270 417 Q 272 450 264 467',null,4.4)
  ink('M 94 269 L 65 319 Q 49 350 46 390',null,4.3)
 }else{
  ink('M 280 309 Q 301 366 301 421',null,4)
  ink('M 255 235 Q 257 268 277 299',null,3.8)
 }
}
function human(role,x,y,scale,react=0){
 const farmer=role==='farmer',surprised=role==='shock',parts=farmer?rig.farmer:rig.worker
 const phase=(t-45.07)/.79,cycle=phase-Math.floor(phase)
 const strike=S(.12,.54,cycle)-S(.54,.97,cycle),recoil=sin(pi*S(.54,.71,cycle))
 const hit=farmer||surprised?0:strike
 at(x,y,scale,0,()=>{
  g.translate(farmer?-154:-190,farmer?-487:-475)
  if(farmer)freeArm(213,243,-.142*react,true)
  else freeArm(254,244,surprised?-.49*react:0,false)
  if(surprised)freeArm(137,244,.58*react,false,true)
  else{
   const p=parts.find(p=>p.name==='arm_L')
   const a=farmer?.025+react*.092-.075*sin(pi*S(17.59,18.75)):-.015-.93*hit+.11*recoil
   if(farmer)ink('M 106 220 Q 72 218 47 268 L 60 316 L 84 304 L 109 249 Z','#bb9e6d')
   else ink('M 158 214 Q 139 204 123 212 L 107 237 L 122 266 L 154 247 Z','#e7cba3')
   at(p.x,p.y,1,a,()=>{
    g.translate(p.left-p.x,p.top-p.y)
    if(!farmer)g.clip(new Path2D('M0 0 H86 L103 39 L105 68 L90 100 L145 146 V229 H0Z'))
    else g.clip(new Path2D('M0 0 H105 V160 L82 200 Q56 248 12 222 L0 198Z'))
    g.drawImage(I[p.file],0,0)
    if(farmer)ink('M 22 218 Q 32 231 53 226 Q 70 219 78 202',null,4)
   })
  }
  if(!farmer&&!surprised){
   g.fillStyle='#e6c8a4'
   g.fill(new Path2D('M 123 200 Q 136 191 158 211 L 146 232 L 130 223 Z'))
   ink('M 118 201 Q 137 188 156 211',null,3.8)
  }
  trunk(farmer,parts)
  if(farmer)face(159,239,192,.075-.113*react+.031*sin(pi*S(17.28,18.01)),react,0,true)
  else if(surprised)face(196,215,188,-.057+react*.088,0,react)
  else face(196,211,177,-.06-.105*hit+.026*recoil)
 })
}

