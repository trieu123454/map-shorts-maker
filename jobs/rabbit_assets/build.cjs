const sharp=require('sharp'),fs=require('fs')
process.chdir('assets/rabbit')
const tags={bunny:'innocent wink plotting laugh shock eat',crew:'hammering fixing stunned wheat furious pointing',austin:'portrait proud release shock panic deadpan',gags:'kiss caught magnifier pinch closed open',run:'crouch push rise leap descend land',props:'fence mesh hammer wheat stubble carrot'}
const bg='#f7efdc'
async function main(){
fs.mkdirSync('png',{recursive:true})
let layers=[],y=0
async function row(paths,w,h){
for(let i=0;i<paths.length;i++){
let input=await sharp(paths[i]).resize(w-16,h-16,{fit:'contain',background:'#00000000'}).png().toBuffer()
layers.push({input,left:i*w+8,top:y+8})}
y+=h
}
let photos=fs.readdirSync('photos').map(x=>'photos/'+x)
for(let i=0;i<photos.length;i+=3)await row(photos.slice(i,i+3),600,330)
for(let [k,v] of Object.entries(tags)){
let p='sheets/'+k+'.png';if(!fs.existsSync(p))continue
let {data:a,info:{width:w,height:h}}=await sharp(p).extractChannel('alpha').raw().toBuffer({resolveWithObject:true})
function gap(x,y,r,vertical,lo,hi){
let best=1e12,b
for(let i=Math.floor(x-r);i<x+r;i++){
let t=Math.abs(x-i)*.01
for(let j=lo;j<hi;j++){let val=a[vertical?j*w+i:i*w+j];if(val>50)t+=val}
if(t<best){best=t;b=i}}
if(best>255)console.log('check',k,b,best)
return b}
let mid=gap(h/2,0,h*.1,false,0,w),files=[]
for(let [t,b] of [[0,mid],[mid,h]]){
let xs=[0,1,2,3].map(i=>i==0?0:i==3?w:gap(i*w/3,0,w*.115,true,t,b))
for(let i=0;i<3;i++){
let file='png/'+k+'_'+v.split(' ')[files.length]+'.png'
let buf=await sharp(p).extract({left:xs[i],top:t,width:xs[i+1]-xs[i],height:b-t}).png().toBuffer()
await sharp(buf).trim({threshold:25}).extend({top:6,bottom:6,left:6,right:6,background:'#00000000'}).png().toFile(file)
files.push(file)
}}
await row(files,300,295)
}
await sharp({create:{width:1800,height:y,channels:3,background:bg}}).composite(layers).jpeg({quality:93}).toFile('../../output/Rabbit_Preview.jpg')
await sharp('../../output/Rabbit_Preview.jpg').resize(740).toFile('../../jobs/rabbit_assets/check.jpg')
}
main()
