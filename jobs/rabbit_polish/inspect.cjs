const sharp=require('../rabbit_assets/node_modules/sharp'),path='jobs/rabbit_polish/'
;(async()=>{
let list=[],times=JSON.parse(process.argv[2]),cols=+process.argv[3]||3
for(let [i,t] of times.entries()){
 let left=t<24?0:340
 let input=await sharp(path+'still'+t+'.jpg').extract({left,top:480,width:560,height:820}).resize(414).png().toBuffer()
 list.push({input,left:i%cols*414,top:Math.floor(i/cols)*607})
}
await sharp({create:{width:cols*414,height:Math.ceil(list.length/cols)*607,channels:3,background:'white'}}).composite(list).jpeg({quality:95}).toFile(path+'actors.jpg')
})()
