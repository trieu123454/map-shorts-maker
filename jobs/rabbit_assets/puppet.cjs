const fs=require('fs'),puppeteer=require('puppeteer-core'),sharp=require('sharp')
const root='assets/rabbit/',out='output/Rabbit_Rig/'
fs.mkdirSync(out,{recursive:true})
async function main(){
const browser=await puppeteer.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe'})
try{
const page=await browser.newPage()
const data={}
for(let [k,f] of Object.entries({rabbit:'photos/Oryctolagus_cuniculus_00002',worker:'png/crew_hammering',farmer:'png/crew_wheat',austin:'png/austin_shock'}))data[k]='data:image/png;base64,'+fs.readFileSync(root+f+'.png').toString('base64')
const parts=await page.evaluate(async data=>{
const all={},img={}
for(let k in data){img[k]=new Image;img[k].src=data[k];await img[k].decode()}
let id,c,s
function start(key){id=key;s=img[key];all[key]=[]}
function layer(name,x,y,d,draw,parent=null){
const el=document.createElement('canvas');el.width=s.width;el.height=s.height;c=el.getContext('2d')
if(d){c.save();c.clip(new Path2D(d));c.drawImage(s,0,0);c.restore()}
if(draw)draw()
all[id].push({name,x,y,parent,url:el.toDataURL()})
}
function paint(d,f,stroke='#28170e',w=5){const p=new Path2D(d);c.fillStyle=f;c.fill(p);if(stroke){c.lineJoin='round';c.strokeStyle=stroke;c.lineWidth=w;c.stroke(p)}}
function dot(x,y,r,col){c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,7);c.fill()}
function patch(d,dx,dy,flip=false){c.save();c.clip(new Path2D(d));c.translate(dx,dy);if(flip)c.scale(-1,1);c.drawImage(s,0,0);c.restore()}
start('rabbit')
layer('leg_back',570,475,'M510 463 Q550 400 638 449 L664 512 Q647 551 595 557 Q537 567 506 549 Q496 540 510 463Z',()=>patch('M497 520 Q578 482 647 526 Q548 573 499 552Z',0,102))
layer('body',515,425,'M341 389 Q355 321 443 322 C510 312 492 268 591 271 Q669 269 726 334 Q761 375 751 462 Q735 515 635 532 L567 503 Q475 534 415 547 Q330 542 341 389Z',()=>{
patch('M679 316 Q776 341 749 465 L695 488 Q654 410 679 316Z',1361,0,true)
})
layer('leg_front',425,475,'M384 472 Q419 428 469 474 L474 535 Q449 550 397 545 Q378 531 384 472Z',()=>patch('M393 515 Q433 504 470 514 L466 550 Q432 567 374 558 Q361 546 393 515Z',-32,47))
layer('haunch',612,441,'M554 428 Q580 379 630 393 L657 497 L606 538 L539 530 Z',()=>{
patch('M548 409 C586 348 728 352 746 428 C767 517 682 543 608 552 Q562 557 521 540 Q506 460 548 409Z',1184,74,true)
})
layer('ear_far',377,273,'M337 230 Q337 143 381 133 Q418 119 420 203 Q419 249 380 282Z',null,'head')
layer('head',372,380,'M210 413 Q222 363 247 323 Q277 277 331 269 Q384 257 408 311 Q431 354 391 394 Q353 443 320 451 Q278 459 251 462 Q211 453 210 413Z')
layer('ear',366,285,'M334 235 Q341 160 382 162 Q411 161 416 233 Q418 263 392 282 L369 316 Q335 291 334 235Z',null,'head')
layer('eye',288,363,null,()=>paint('M258 365 C258 323 321 314 320 356 C319 396 258 410 258 365Z','#fffdf4','#201814',5),'head')
layer('pupil',287,363,null,()=>{dot(282,363,14,'#1f1512');dot(278,358,4,'white')},'head')
layer('brow',286,318,null,()=>paint('M257 327 Q275 304 308 311 Q311 317 302 318 Q280 316 257 327','#241812',null),'head')
layer('smile',263,431,null,()=>paint('M241 435 Q270 438 300 412 Q286 442 241 435','#25170f',null),'head')
layer('laugh',262,430,null,()=>{paint('M239 432 Q265 436 301 413 Q296 451 268 452 Q249 451 239 432','#3c1714','#221511',4);paint('M257 447 Q266 437 284 443 Q273 454 257 447','#ef8172',null);paint('M246 434 L267 431 L267 438 L252 440Z','white',null)},'head')
start('worker')
layer('arm_L',135,218,'M151 204 L136 265 L117 262 L77 234 L62 219 L41 176 L24 205 L5 198 L7 175 L15 158 L14 129 L34 106 L50 106 L58 78 L34 63 L47 36 L74 37 L96 49 L112 74 L111 101 L87 89 L75 117 L80 143 L113 161Z')
layer('arm_R',270,240,'M248 222 L265 213 L316 268 L337 300 L335 384 L298 400 L273 310Z')
layer('leg_L',150,345,'M106 320 L189 320 L194 480 L76 480 L76 394Z')
layer('leg_R',237,345,'M187 321 L282 320 L315 411 L307 481 L191 482Z')
layer('body',191,327,'M153 180 L252 197 L264 232 L286 318 L292 345 L102 340 L104 295 L123 256Z',()=>patch('M153 201 L246 201 L250 214 L161 214Z',0,-16))
layer('head',196,199,'M103 77 L106 26 L186 38 L214 5 L260 4 L318 44 L321 100 L363 128 L366 191 L310 193 L283 213 Q220 229 169 213 L126 190 L111 144 L113 102Z')
start('farmer')
layer('arm_L',94,251,'M109 219 L77 221 L58 239 L67 194 L51 172 L52 136 L13 87 L3 95 L5 151 L35 184 L5 204 L6 301 L32 330 L66 332 L92 292 Z')
layer('arm_R',231,247,'M215 225 L230 205 L285 234 L311 291 L307 406 L260 410 L245 377 L241 331 L209 285Z')
layer('leg_L',109,359,'M66 335 L147 336 L150 497 L35 494 L36 409Z')
layer('leg_R',207,359,'M144 335 L254 331 L285 409 L273 498 L148 497Z')
layer('body',156,321,'M100 213 L173 184 L229 211 L234 287 L257 339 L254 360 L51 365 L58 318 L89 277Z',()=>patch('M66 309 L82 303 L80 342 L57 355Z',-10,-28))
layer('head',156,202,'M43 94 L53 44 L120 49 L154 3 L206 5 L265 32 L269 90 L320 111 L321 184 L269 184 L244 213 L225 210 Q180 250 121 240 L81 225 L58 201 L60 160 L75 122Z')
start('austin')
layer('arm_L',100,224,'M105 199 L100 271 L47 245 L4 196 L5 135 L48 76 L60 80 Q80 25 120 52 L133 77 L96 123 L81 156 L85 187Z')
layer('arm_R',255,218,'M246 179 L258 135 L245 63 L260 49 L296 60 L343 128 L344 209 L283 264 L247 210Z')
layer('leg_L',120,394,'M43 398 L178 390 L178 478 L54 481Z')
layer('leg_R',235,395,'M176 398 L319 396 L317 475 L174 479Z')
layer('body',177,348,'M111 178 L250 184 L285 257 L341 426 L271 437 L141 438 L23 423 L47 303Z')
layer('head',192,192,'M85 153 L95 112 L129 72 L113 41 L147 5 L255 6 L268 54 L250 62 L288 116 L296 173 L267 199 Q205 230 132 203 L86 185Z')
return all},data)
for(const [key,items] of Object.entries(parts)){
fs.mkdirSync(out+key,{recursive:true})
for(let obj of items){
let im=sharp(Buffer.from(obj.url.split(',')[1],'base64'))
let {data,info}=await im.trim({threshold:10}).png().toBuffer({resolveWithObject:true})
obj.left=-info.trimOffsetLeft;obj.top=-info.trimOffsetTop;obj.file=key+'/'+obj.name+'.png'
fs.writeFileSync(out+obj.file,data);delete obj.url
}}
fs.writeFileSync(out+'rig.json',JSON.stringify(parts,null,2))
}finally{await browser.close()}}
main()



