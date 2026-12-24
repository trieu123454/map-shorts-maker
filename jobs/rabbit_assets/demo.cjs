const fs=require('fs'),p=require('puppeteer-core'),root='output/Rabbit_Rig/',rig=JSON.parse(fs.readFileSync(root+'rig.json'))
const html=`<!DOCTYPE html><html lang=vi><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><title>Rabbit Fence | Thử chuyển động</title>
<style>body{background:#172827;color:#ffefd5;margin:auto;padding:3vw;font:16px system-ui;max-width:1440px}h1{margin:6px 0 18px}main{display:grid;grid-template-columns:1.5fr 1fr 1fr 1fr;gap:10px}article{background:#f5ead7;color:#352920;border-radius:16px;text-align:center;overflow:hidden}svg{width:100%;height:auto;display:block}h3{margin:12px}button,select,input{margin:5px;padding:9px;border-radius:8px;font:inherit;border:none;accent-color:#efbd6b}button{background:#ffcf76}a{color:#ffcf76}label{display:inline-block} @media(max-width:750px){main{grid-template-columns:1fr 1fr}} </style>
<small>RABBIT FENCE　 /　 THỬ KHỚP</small><h1>Diễn xuất bằng ảnh ghép</h1><main></main><p><button id=toggle>Tạm dừng</button><button id=reset>Về tư thế gốc</button><button id=face>Đổi nét mặt thỏ</button><select id=who></select></p><div id=controls></div><p>Kéo thanh trượt để xoay từng phần. L và R tính theo phía người xem. <a href="Credits.txt">Nguồn ảnh thỏ</a></p>
<script>
const rig=${JSON.stringify(rig)},titles=['Thỏ con','Công nhân','Nông dân','Thomas Austin'],boxes=['110 50 750 650','-60 -52 480 570','-82 -52 480 570','-65 -52 480 570'],manual={}
let play=true,t=0,faceMode=0
Object.keys(rig).forEach((k,i)=>{
who.add(new Option(titles[i],k));manual[k]={}
document.querySelector('main').insertAdjacentHTML('beforeend','<article><h3>'+titles[i]+'</h3><svg viewBox="'+boxes[i]+'">'+rig[k].map(o=>'<image id="'+k+o.name+'" x="'+o.left+'" y="'+o.top+'" href="'+o.file+'"/>').join('')+'</svg></article>')
})
function controlsFor(){
let k=who.value;controls.innerHTML=''
for(let o of rig[k]){if(o.parent&&!o.name.startsWith('ear'))continue
let l=document.createElement('label');l.textContent=({arm_L:'Tay L',arm_R:'Tay R',leg_L:'Chân L',leg_R:'Chân R',head:'Đầu',ear:'Tai gần',ear_far:'Tai xa',leg_back:'Chân sau',leg_front:'Chân trước',haunch:'Đùi',body:'Thân'})[o.name]
let inp=document.createElement('input');inp.type='range';inp.max=o.name.startsWith('leg')?4:o.name==='body'?3:k==='austin'?4:o.name==='head'?6:12;inp.min=-inp.max;inp.value=manual[k][o.name]||0;inp.oninput=()=>{pause();manual[k][o.name]=+inp.value};l.append(inp);controls.append(l)}}
who.onchange=controlsFor;controlsFor()
function pause(){play=false;toggle.textContent='Chạy thử'}
toggle.onclick=()=>{play=!play;toggle.textContent=play?'Tạm dừng':'Chạy thử'}
reset.onclick=()=>{pause();for(let k in manual)manual[k]={};controlsFor();faceMode=0;face.textContent='Đổi nét mặt thỏ'}
face.onclick=()=>{faceMode=(faceMode+1)%3;face.textContent=['Mắt trắng','Cười','Mặt thật'][faceMode]}
function draw(time){
let u=Math.sin(time),q=Math.sin(time*2),v=(q+1)/2
for(let [k,list] of Object.entries(rig)){
let h=list.find(o=>o.name=='head'),a=play?({rabbit:{head:5*u,ear:8*q,ear_far:-4*q,leg_front:3*q},worker:{arm_L:11*u,arm_R:-3*u,head:3*u},farmer:{arm_L:-6*u,arm_R:-4*u,head:-4*u},austin:{arm_L:-3*q,arm_R:3*q,head:3*u}})[k]:manual[k]
let rot=o=>' rotate('+(a[o.name]||0)+' '+o.x+' '+o.y+')'
let laugh=faceMode==1||(!faceMode&&play&&u>.55),blink=play&&Math.cos(time*2)>.97
for(let o of list){
let n=o.name,e=document.getElementById(k+n),tr=(o.parent?rot(h):'')+rot(o)
if(k=='rabbit'){
if(n=='pupil')tr+=' translate('+(play?u*9:0)+' 0)'
if(n=='brow')tr+=' rotate('+(laugh?24:-6)+' 284 318)'
if((n=='eye'||n=='pupil')&&blink)tr+=' translate(0 334) scale(1 .08)'
e.style.visibility=(n=='laugh'&&!laugh||n=='smile'&&laugh||faceMode==2&&['eye','pupil','brow','smile','laugh'].includes(n))?'hidden':'visible'
}
e.setAttribute('transform',tr)
}}}
function loop(ms){if(play)t=ms*.0024;draw(t);requestAnimationFrame(loop)}requestAnimationFrame(loop)
</script></html>`
fs.writeFileSync(root+'Xem.html',html)
fs.writeFileSync(root+'Credits.txt','Oryctolagus cuniculus 00002 — Paulo Costa, CC BY-SA 3.0\nhttps://commons.wikimedia.org/wiki/File:Oryctolagus_cuniculus_00002.png\nhttps://creativecommons.org/licenses/by-sa/3.0/\nRabbit cutouts and adaptations under CC BY-SA 3.0. Cropped, masked, layered, patched fur and cartoon face overlays.\nRig coordinates in source pixels. left/top = PNG origin. x/y = pivot in source coordinates. Apply parent transform first.\n')
;(async()=>{let b=await p.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe'});let a=await b.newPage();await a.setViewport({width:1400,height:870});await a.goto('file:///'+process.cwd().replaceAll('\\','/')+'/'+root+'Xem.html');await a.evaluate(()=>{pause();faceMode=1;manual.worker={arm_L:11,head:3};manual.austin={head:3,arm_L:3,arm_R:-3};manual.rabbit={head:5,ear:8};manual.farmer={arm_L:-6,head:-4}});await (await a.waitForSelector('main')).screenshot({path:'output/Rabbit_Rig.jpg',quality:95});await a.evaluate(()=>{manual.worker={arm_L:-11,head:-3};manual.austin={head:-3,arm_L:-3,arm_R:3};manual.rabbit={head:-5,ear:-8};manual.farmer={arm_L:6,head:4};faceMode=0});await new Promise(r=>setTimeout(r,100));await (await a.waitForSelector("main")).screenshot({path:"jobs/rabbit_assets/other.jpg"});await b.close()})()


