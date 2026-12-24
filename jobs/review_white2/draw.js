const c=document.querySelector('canvas').getContext('2d',{alpha:false}),ui=document.querySelector('section'),q=document.querySelector('textarea'),B='#192234',Y='#ffda42',R='#ff715e',G='#5ce0b1',L='#71caff',W='#fff',cl=x=>Math.max(0,Math.min(1,x)),ease=x=>cl(x)**2*(3-2*cl(x)),pop=x=>1+2.3*(cl(x)-1)**3+1.3*(cl(x)-1)**2
function setup(files){document.querySelector('aside').innerHTML=files.map(([f,z])=>f+'　'+(z<1e6?Math.round(z/1024)+' KB':Math.round(z/1e6)+' MB')).join('<br>')+'<br>'+[90,197,557].map(i=>'<img src="movie/'+i+'.jpg">').join('')}
let cache=new Map
async function load(path){if(!cache.has(path)){let im=new Image;im.src=path;cache.set(path,im);if(cache.size>25)cache.delete(cache.keys().next().value)}let im=cache.get(path);if(!im.complete)await im.decode();return im}
function box(x,y,w,h,r,col,b=0,shadow=0){c.beginPath();c.roundRect(x,y,w,h,r);if(shadow){c.save();c.translate(6,shadow);c.fillStyle=B;c.fillRect(x+r,y+h+shadow-10,w-2*r,9);c.restore()}c.fillStyle=col;c.fill();if(b){c.lineWidth=b;c.strokeStyle=B;c.stroke()}}
function text(s,x,y,z,color=B,width=1740,angle=0,cart=false){c.save();c.translate(x,y);c.rotate(angle);c.font='900 '+z+'px "Segoe UI",Arial';c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';if(cart){c.lineWidth=z*.085;c.strokeStyle=B;c.strokeText(s,0,6,width);c.strokeText(s,0,0,width)}c.fillStyle=color;c.fillText(s,0,0,width);c.restore()}
function title(s,x,y,z,color,w=880,a=-.04){text(s,x,y,z,color,w,a,true)}
function tag(s,x,y,w,col=Y){box(x-w/2+4,y-36,w,85,23,B);box(x-w/2,y-43,w,85,23,col,5);text(s,x,y-3,44,B,w-30)}
function cursor(x,y,scale=1){c.save();c.translate(x,y);c.scale(scale,scale);c.rotate(-.21);let p=new Path2D('M0 0 L0 92 Q0 105 12 93 L31 75 L51 116 L74 105 L55 65 L85 62 Q98 61 89 54 Z');c.lineWidth=8;c.lineJoin='round';c.strokeStyle=B;c.stroke(p);c.fillStyle=W;c.fill(p);c.restore()}
function ring(x,y,r,col=R){c.beginPath();c.ellipse(x,y,r,r*.92,-.17,0,6.29);c.strokeStyle=B;c.lineWidth=18;c.stroke();c.strokeStyle=col;c.lineWidth=11;c.stroke()}
function host(x,y,h,amp,n){c.save();c.translate(x,y);c.scale(h/2104,h/2104);c.rotate(.013*Math.sin(n/13));c.translate(-960,-2104);c.globalCompositeOperation='multiply';c.drawImage(avatar,0,0,1920,2104);c.globalCompositeOperation='source-over'

let blink=0
for(let at of [362,469,581,1205,1382,1433,1768,1889,2028,2529,2650,2789,2855]){
 let d=n-at;blink=Math.max(blink,d<0?ease(1+d/3):1-ease((d-1)/5))
}
if(blink>0){
 for(let [x0,y0,w,h] of [[888,697,192,87],[1205,658,205,109]]){
 c.save();c.translate(x0+w/2,y0+h/2)
 c.drawImage(avatar,x0,y0-18,w,7,-w/2,-h/2,w,h)
 c.translate(0,17*blink);if(blink>.6){c.beginPath();c.moveTo(-71,1);c.quadraticCurveTo(0,20,70,-4);c.lineWidth=14*blink;c.strokeStyle=B;c.stroke()};c.scale(1,1-.89*blink)
 c.drawImage(avatar,x0,y0,w,h,-w/2,-h/2,w,h)
 c.restore()
 }}
let [m,r]=n>=315?lips[n]:[0,0]
if(m>.025){
 c.save();c.translate(1168,1021);c.rotate(-.074)
 c.save();c.beginPath();c.ellipse(0,7,144,76,0,0,Math.PI*2);c.clip()
 c.drawImage(avatar,1024,935,288,15,-145,-76,290,155);c.restore()
 c.scale(1-.32*r-.11*m,1)
 const top=-8-19*m,bot=2+48*m
 function path(d,col,w=9){let P=new Path2D(d);c.fillStyle=col;c.fill(P);c.lineJoin='round';c.strokeStyle='#090708';c.lineWidth=w;c.stroke(P);return P}
 path('M-118 -6 Q-75 '+(top-47)+' -20 '+(top-24)+' Q-9 '+(top-18)+' 4 '+(top-25)+' Q45 '+(top-43)+' 116 -8 Q86 '+(bot+54)+' 0 '+(bot+38)+' Q-69 '+(bot+46)+' -118 -6Z','#f1a4a5',12)
 let cavity=path('M-116 -6 Q-47 '+(top-4)+' 0 '+top+' Q54 '+(top-9)+' 114 -8 Q75 '+bot+' 0 '+bot+' Q-64 '+bot+' -116 -6Z','#321721',10)
 c.clip(cavity)
 if(m>.22){c.fillStyle='#cd696e';c.beginPath();c.ellipse(0,bot+4,69,21*m,0,0,7);c.fill()}
 if(m>.32){c.fillStyle='#fffaf4';c.beginPath();c.ellipse(0,top-4,85,16*m+3,0,0,7);c.fill()}
 c.restore()
}c.restore()}
function frame(im,x,y,w,h,zoom=1,px=.5,py=.5){c.save();c.beginPath();c.roundRect(x-w/2,y-h/2,w,h,30);c.clip();let f=Math.max(w/im.width,h/im.height)*zoom;c.drawImage(im,x-w/2-(im.width*f-w)*px,y-h/2-(im.height*f-h)*py,im.width*f,im.height*f);c.restore();c.strokeStyle=B;c.lineWidth=6;c.stroke()}
function wave(k,x,y,w,t,col){let a=tl[k].wave;for(let i=0;i<a.length;i++){let h=10+Math.min(210,a[i]*510);box(x+i*w/a.length,y-h/2,w/a.length*.71,h,4,i/a.length<t?col:'#dbe3ed')}}
let avatar
load('../rabbit_cut/host.jpg').then(im=>{avatar=im;window.ready=true})
const movie=i=>load('movie/'+Math.min(629,Math.floor(i))+'.jpg'),media=(s,i)=>load('../skill_review/media/'+s+Math.floor(i)+'.jpg')
window.step=async n=>{
c.fillStyle=W;c.fillRect(0,0,1920,1080);c.imageSmoothingQuality='high';ui.hidden=true
let k=Object.keys(tl).reverse().find(k=>tl[k].start<=n)||'intro',o=tl[k],f=n-o.start,t=cl(f/(o.end-o.start)),v=cl(f/(o.stop-o.start)),amp=f<0?0:cl((o.wave[Math.floor(131*v)]||0)*3.8),bounce=pop(f/11),a=Math.sin(n/17),person=(x=1500,h=803)=>host(x,923,h+5*a,amp,n)
if(k=='intro'){
let r=ease((n-307)/23),h=1080-260*r,x=960-551*r
if(r>0){host(1500,930+610*(1-ease((n-310)/22)),785+a*6,amp,n);if(f>13)title(f<43?'Thấy sao?':'Đẹp phết!',1140,187,111*pop((f-13)/11),Y,590,-.08)}
let im=await movie(Math.min(309,n));if(n<308)c.drawImage(im,656,0,608,1080);else frame(im,x,540-61*r,h*9/16,h)
if(n>=304&&n<356)cursor(x+192-550*ease((n-330)/24)+500*(1-ease((n-304)/8)),542+310*ease((n-330)/24),1.14)
}else if(k=='reveal'||k=='why'){
person(1490,823);tag('SKILL CHO CODEX',569,156,506,L);title('MAP SHORTS',580,346,149,Y,990);title('MAKER',580,511,178,G,800,.026)
if(k=='reveal'){if(f>11)tag('Dự án   /   Rabbit Fence',580,737,630)}else ['Lời đọc','Bản đồ','Kiểm tra'].forEach((s,i)=>{let r=pop((f-i*32)/11);if(r>0)tag(s,225+341*i,742+120*(1-r),292,[L,Y,G][i])})
}else if(k=='talk'||k=='prompt'){
ui.hidden=false;let count=k=='talk'?0:Math.floor(o.text.length*cl(v*1.08));q.value=tl.prompt.text.slice(0,count);q.focus();q.setSelectionRange(count,count);text('Minh họa trên tệp dự án',960,76,38,'#4e6380');let x=k=='talk'?1380-521*ease(t*1.6):859+675*ease((t-.82)/.18),y=k=='talk'?700-134*ease(t*1.6):566+106*ease((t-.82)/.18)
ui.style.transform='translateY('+Math.round(k=='talk'?100*(1-ease(f/11)):0)+'px)';document.querySelector('button').style.background=t>.95&&k=='prompt'?G:Y
ui.style.cursor='none';let pointer=document.querySelector('#pointer');if(!pointer){pointer=document.createElement('div');pointer.id='pointer';pointer.style='position:absolute;font-size:73px;pointer-events:none;-webkit-text-stroke:3px #192234;color:white;transform:rotate(-24deg)';pointer.textContent='➤';document.body.append(pointer)}pointer.style.left=x+'px';pointer.style.top=y+'px'
}else if(k=='layers'){
document.querySelector('#pointer')?.remove();title('Tách thành 3 lớp',960,107,100,Y,1050,-.015)
for(let i=0;i<3;i++){let x=433+527*i,r=pop((f-i*5)/13);if(r>0){let im=await movie([115,174,212][i]);frame(im,x,495+200*(1-r),441,573,1+.04*t);tag(['Bản đồ','Bàn tay & kính','Hình trong kính'][i],x,839+200*(1-r),442,[L,Y,G][i])}}
}else if(k=='oops'||k=='play'){
let bad=k=='oops',idx=bad?Math.min(30,f):Math.min(74,f),im=await media(bad?'early':'fixed',idx)
frame(im,522,478,820,822,1.01+.06*t,.5,.43);tag(bad?'BẢN LỖI':'ĐÃ SỬA',1390,188,369,bad?R:G)
title(bad?'Lộ rồi!':'Đúng nhịp!',1380,401,128,bad?R:G,763)
text(bad?'Kính còn đang đi lên…':'Kính đến nơi trước.',1380,573,54,B,790)
if((bad&&f>29)||(!bad&&f>36)){tag(bad?'Đã thấy chuột túi':'Giờ mới thấy chuột túi',1380,748,650);if(bad)ring(515,449,180*pop((f-29)/11))}
}else if(k=='map'){
frame(await movie(24+f),486,478,467,830);person(1530,670);title('Cú xoay',1068,215,112,L,590);title('giữ nguyên!',1068,359,112,Y,604,.027)
}else if(['voice','ref','quote','compare','new','clone','review'].includes(k)){
let side=['ref','quote','compare','new'].includes(k)
if(!side){person();title(k=='review'?'Nghe lại nhé!':k=='clone'?'7 giây mẫu':'Giọng này…',586,242,124,Y,1000);title(k=='review'?'Số & tên riêng':k=='clone'?'Một câu mới':'AI đọc đấy!',580,420,123,L,1000,.025);wave(k,127,680,914,v,'#376ce2')}
else{let orig=k=='quote'||k=='ref';title('Nghe thử hai câu',960,126,101,Y,1080,-.026)
for(let i=0;i<2;i++){let active=orig==!i,y=367+316*i;box(130,y-135,1660,270,42,active?(i?'#e2fff1':'#e7f5ff'):'#f6f8fb',active?5:0);tag(i?'Giọng AI':'Mẫu gốc',409,y,392,i?G:L);wave(i?'new':'quote',699,y,1014,cl((n-tl[i?'new':'quote'].start)/(tl[i?'new':'quote'].stop-tl[i?'new':'quote'].start)),i?'#05876b':'#3068c9')}}
}else if(k=='problem'||k=='joke'||k=='check'){
let fix=k=='check'&&f>=48,im=fix?await movie(548+Math.min(79,(f-48)*.69)):await media('arm',k=='problem'?Math.min(12,1+Math.floor(f/3)):12)
frame(im,507,478,808,818,1.28+.025*t,.005,.623)
tag(fix?'BẢN ĐÃ SỬA':'SOI TỪNG KHUNG',1390,176,545,fix?G:L)
if(k=='problem'){person(1394,619)}else if(k=='joke'){let count=f<22?0:f<31?1:f<42?2:3;title(count===0?'Khoan…':count+' tay'+(count===3?'?!':''),1384,421,153,count===3?R:Y,800);if(count>0)ring(181,273,66,Y);if(count>1)ring(559,483,62,Y);if(count>2){ring(482,537,44);text('Tay này ở đâu ra?',1395,644,63)}}
else{title(fix?'Mình đếm!':'Máy kiểm tra',1382,415,106,fix?G:Y,797);text(fix?'Còn đúng hai tay.':'Khung đen, khung trùng',1387,601,54,B,808)}
}else if(k=='take'){
frame(await movie(143+Math.floor(f*.78)),1370,478,645,815);title('Dựng thử',519,283,135,L,851);title('đoạn khó',519,447,145,Y,859,.026);if(t>.47)tag('Chốt nhịp rồi dựng tiếp',520,688,668,G)
}else{

person(1471,807)
if(k==='skill'){
 title('MAP SHORTS',567,164,132,Y,966)
 title('MAKER',567,318,144,L,863,.018)
 ;['Giọng đọc','Chuyển động bản đồ','Kiểm tra video'].forEach((s,i)=>{
 let z=pop((f-i*28)/12);if(z>0)tag(s,570,493+i*142+65*(1-z),730,[L,Y,G][i])})
}else if(k==='git'){
 title('Tự làm thử?',565,233,121,Y,965)
 title('GitHub',565,437,169,L,907,.025)
 tag('Link ở phần mô tả',560,688,770,G)
 cursor(875+9*a,706+12*a,.86)
}else{
 title('Cần mình',567,207,127,Y,924)
 title('làm video?',567,389,144,G,962,.021)
 tag('Số điện thoại ở tiêu đề',566,650,869,L)
 cursor(909+10*a,653+11*a,.87)
}
}
if(n>=315&&n<o.stop&&k!='prompt'){let words=o.text.split(' '),m=Math.ceil(words.length/10),part=Math.min(m-1,Math.floor(v*m)),s=words.slice(Math.round(part*words.length/m),Math.round((part+1)*words.length/m)).join(' ');text(s,960,997,52,B,1680)}
return {ui:!ui.hidden}
}
