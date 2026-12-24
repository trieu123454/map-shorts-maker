const $=s=>document.querySelector('#'+s),clip=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),format=t=>t.toFixed(2).replace('.',',')+' s'
const player=$('picture'),setFrame=(n,t)=>{const v='media/'+n+'.jpg';if(player.getAttribute('src')!==v)player.src=v;$('tc').textContent=format(t)}
let active='guide',cue=6.35,atTime=5.45,timer=0,drag=null,lastClick=null,chosen=0
function page(which){
 active=which;for(const [id,p] of [['guide','overview'],['sync','timecode'],['qa','results']]){
 $(id).classList.toggle('open',id===which);$(p).classList.toggle('on',id===which)}
 if(which==='sync')seek(atTime);if(which==='qa')showSample(1)
}
$('overview').onclick=()=>page('guide');$('timecode').onclick=()=>page('sync');$('results').onclick=()=>page('qa')
function guide(i){
 chosen=i; document.querySelectorAll('.guide').forEach((d,k)=>d.classList.toggle('chosen',i==k))
 const t=[14.8,6.37,7.32,45.23][i];setFrame('f'+Math.round(t*30),t)
}
for(let i=0;i<4;i++)$('g'+i).onclick=()=>{guide(i); if(!window.directing&&i>0)page(i===3?'qa':'sync')}
guide(0)
const phrase=stamps.filter(w=>w.s>=5.44&&w.s<=6.89)
for(let [i,w] of phrase.entries()){
 const b=document.createElement('button');b.innerHTML=w.w+'<small>'+format(w.s)+'</small>';b.onclick=()=>seek(w.s);b.id='word'+i;$('words').appendChild(b)
}
const c=$('wave').getContext('2d')
function drawWave(){
 c.clearRect(0,0,1050,107);let x=0
 for(let value of wave){const h=Math.max(4,98*clip(Math.pow(value/.32,.73)));c.fillStyle=x<(atTime-5.2)/2.4*1050?'#8ee1f9':'#507a88';c.fillRect(x,53-h/2,2.9,h);x+=1050/wave.length}
}
for(let j=0;j<=6;j++){const i=document.createElement('span');i.textContent=(5.2+.4*j).toFixed(1).replace('.',',');$('ticks').appendChild(i)}
let renderDemo
const loadDemo=()=>renderDemo||(renderDemo=makeDemo())
function seek(t){
 atTime=clip(t,5.2,7.6);const n=Math.round((atTime-5.2)*30)
 $('head').style.left=(atTime-5.2)/2.4*100+'%'
 $('cue').style.left=(cue-5.2)/2.4*100+'%';$('value').textContent=format(cue)
 $('value').style.color=cue<6.2?'var(--coral)':'var(--lime)'
 for(let [i,w] of phrase.entries())$('word'+i).classList.toggle('active',atTime>=w.s&&atTime<w.e)
 if(cue===5.85||cue===6.35){
  setFrame((cue<6.1?'early':'fixed')+n,atTime)
 }else window.painting=loadDemo().then(p=>{player.src=p(atTime,cue).toDataURL('image/jpeg',.93);$('tc').textContent=format(atTime)})
 drawWave()
}
function fromMouse(x){let r=$('timeline').getBoundingClientRect();return Math.round(100*(5.2+2.4*(x-r.left)/r.width))/100}
$('timeline').onmousedown=e=>{drag=e.target.id==='cue'?'cue':'scrub';if(drag==='scrub')seek(fromMouse(e.clientX))}
window.addEventListener('mousemove',e=>{
 $('pointer').style.left=e.clientX-4+'px';$('pointer').style.top=e.clientY-3+'px'
 if(drag==='cue'){cue=clip(fromMouse(e.clientX),5.55,6.83);seek(atTime)}
 if(drag==='scrub')seek(fromMouse(e.clientX))
})
window.addEventListener('mouseup',()=>{drag=null})
window.addEventListener('mousedown',e=>lastClick=[window.now||0,e.clientX,e.clientY])
$('toggle').onclick=()=>{
 if(window.directing){window.playStart=window.now;return}
 const start=performance.now();cancelAnimationFrame(timer)
 function step(){let t=(performance.now()-start)/1000;seek(5.2+t);if(t<2.4)timer=requestAnimationFrame(step)}
 step()
}
$('frames').textContent=tests.frames.toLocaleString('vi-VN');$('black').textContent=tests.black;$('dupe').textContent=tests.duplicates
const samples=[3.4,19.6,45.4,56.91,69.7]
function showSample(i){const t=samples[i];setFrame('f'+Math.round(t*30),t);document.querySelectorAll('.tile').forEach((n,k)=>n.classList.toggle('current',k===i))}
samples.forEach((t,i)=>{const n=document.createElement('button');n.className='tile';n.id='sample'+i;n.innerHTML='<img src="media/f'+Math.round(t*30)+'.jpg"><span>'+format(t)+'</span>';n.onclick=()=>showSample(i);$('samples').appendChild(n)})
window.directing=location.search.includes('record')
if(window.directing){$('pointer').style.display='block';for(let src of ['edit.js','direct.js']){const tag=document.createElement('script');tag.async=false;tag.src=src;document.body.appendChild(tag)}}

