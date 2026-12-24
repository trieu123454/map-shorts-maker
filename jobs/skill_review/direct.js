const points={guide:['guide',0],why:['guide',1],load:['guide',3],word:['sync',0],zoom:['sync',0],layers:['sync',0],early:['sync',0],freeze:['sync',0],correct:['sync',0],play:['sync',0],problem:['qa',0],check:['qa',0]}
const aim=(id,frac=.5,vertical=.5)=>{const q=$(id).getBoundingClientRect();return [q.x+q.width*frac,q.y+q.height*vertical]}
function path(a,b,p){const q=so(p);return [a[0]+(b[0]-a[0])*q, a[1]+(b[1]-a[1])*q-Math.sin(q*pi)*19]}
function planMouse(){
 let target,click=false,down=false,up=false
 const a=aim('timeline',(6.35-5.2)/2.4,.793),b=aim('timeline',(5.85-5.2)/2.4,.793)
 function move(start,end,q,duration=.5){return path(start,end,q/duration)}
 const l=f-d.start,idx=j=>aim('g'+j,.70,.54)
 if(k==='guide'){target=move([1642,378],idx(0),u,.45);click=l===Math.round((d.end-d.start)*.46)}
 if(k==='why'){
  let j=u<.34?1:u<.68?2:3
  const t=(d.end-d.start)*[0,0,.34,.68][j]
  target=move(idx(j-1),idx(j),(l-t)/30,.51);click=l===Math.round(t)+16
 }
 if(k==='load')target=move(idx(3),aim('timecode'),u,.7)
 if(k==='word'){target=move(aim('timecode'),aim('word1'),u-.17,.59);click=l===0||l===Math.round((d.end-d.start)*.77)}
 if(k==='zoom'){target=move(aim('word1'),aim('word2'),u,.27);click=l===Math.round((d.end-d.start)*.27)}
 if(k==='layers'){target=move(aim('word2'),[997+so((u-.46)*2)*668,905],u,.36)}
 if(k==='early'||k==='correct'){
  const from=k==='early'?a:b,to=k==='early'?b:a
  let prev=k==='early'?[1665,905]:[424,621],m=Math.round((d.end-d.start)*.28),n=Math.round((d.end-d.start)*.74)
  target=l<m?path(prev,from,l/m):path(from,to,(l-m)/(n-m))
  if(l>=m&&l<=n)target[1]=to[1]
  down=l===m;up=l===n
 }
 if(k==='freeze')target=move(b,[424,621],u,.57)
 if(k==='play'){target=move(a,aim('toggle'),u,.17);click=l===Math.round((d.end-d.start)*.18)}
 if(k==='problem'){target=move(aim('results'),aim('sample1'),u,.75);click=l===0||l===Math.round((d.end-d.start)*.77)}
 if(k==='check'){
  let j=u<.45?2:u<.67?3:1
  target=u<.45?move([887,263],[1694,362],u,.4):u<.67?move([1694,362],aim('sample3'),u-.45,.19):move(aim('sample3'),aim('sample1'),u-.67,.15)
  click=l===Math.round((d.end-d.start)*.65)||l===Math.round((d.end-d.start)*.83)
 }
 return {target,click,down,up}
}
window.step=(frame,preview)=>{
 f=frame;window.now=f;k=keys.filter(i=>tl[i].start<=f).at(-1)||'hook';d=tl[k];u=clip((f-d.start)/(d.end-d.start));sec=(f-d.start)/30
 let ui=k in points
 r.style.display=ui?'none':'block';$('pointer').style.display=ui?'block':'none'
 if(!ui)return {}
 if(active!==points[k][0]&&(preview||!(f===d.start&&['word','problem'].includes(k))))page(points[k][0])
 if(preview&&k==='freeze'){cue=5.85;seek(6.16)}
 if(k==='guide'&&active==='guide'&&f===d.start)guide(0)
 if(k==='early'&&f===d.start)seek(6.16)
 if(k==='zoom'&&u>.36)seek(6.34)
 if(k==='layers')seek(5.28+2.02*so(u))
 if(k==='play'&&u>.18){let s=Math.min(2.39,Math.max(0,(u-.18)*3.06));seek(5.2+s)}
 return planMouse()
}
window.paint=async()=>{
 const ui=k in points
 if(!ui){
  if(['hook','oops','half'].includes(k))await intro()
  if(k==='title'||k==='close')await cover(k==='close')
  if(['voice','ref','quote','new','clone','review'].includes(k))await voices()
  if(k==='arm')await compareArm()
  if(k==='map')await panorama()
  if(k==='take')await tips()
 }else{
  if(window.painting)await window.painting
  if(k==='guide')setFrame(full(12.8+sec),12.8+sec)
  if(k==='load')setFrame(full(38.6+sec),38.6+sec)
  if(k==='word'&&active==='sync'&&u<.73)seek(5.2+u*1.27)
  if(k==='why'){
   const start=[16.2,4.72,5.15,42.07][chosen],s=start+sec
   setFrame(full(s),s)
  }
  if(k==='problem'){const s=17.56+sec;setFrame(full(s),s)}
  if(k==='check'&&u<.67){
    const index=Math.min(4,Math.floor(u*8));showSample(index)
  }
  await player.decode()
 }
 if(lastClick&&ui&&f-lastClick[0]<13){
  const p=(f-lastClick[0])/13,b=12+43*out(p)
  Object.assign($('ripple').style,{left:lastClick[1]-b+'px',top:lastClick[2]-b+'px',width:2*b+'px',height:2*b+'px',opacity:1-p})
 }else $('ripple').style.opacity=0
 const sub=subs.find(s=>s[0]<=f&&f<s[1])
 document.querySelector('#cap b').textContent=sub?sub[2]:''
 const cuts=['title','guide','voice','word','map','problem','arm','check','take','close'].map(j=>tl[j].start)
 const cut=cuts.find(v=>Math.abs(v-f)<6)
 $('flash').style.display=cut?'block':'none'
 if(cut){
  const p=(f-cut)/6
  $('flash').style.clipPath='polygon('+(-4+105*p)+'% 0,'+(9+105*p)+'% 0,'+(-2+105*p)+'% 100%,'+(-15+105*p)+'% 100%)'
 }
 if(f>tl.close.stop+13)$('stage').style.opacity=Math.max(.02,1-so((f-tl.close.stop-13)/20)*.89)
}
window.ready=true

