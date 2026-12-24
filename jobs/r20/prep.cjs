const s=require('../rabbit_assets/node_modules/sharp'),fs=require('fs');
(async()=>{for(const [z,l,t,w,h] of [[5,21,11,14,15],[6,49,28,13,12]]){
let list=[];for(let x=0;x<w;x++)for(let y=0;y<h;y++)list.push({input:'assets/tiles/'+z+'/'+((x+l)%2**z)+'/'+(y+t)+'.jpg',left:x*256,top:y*256})
await s({create:{width:w*256,height:h*256,channels:3,background:'#093046'}}).composite(list).png().toFile('jobs/r20/m'+z+'.png')
await s('jobs/r20/m'+z+'.png').modulate({saturation:1.21}).linear(1.07,-6).sharpen({sigma:1}).jpeg({quality:96,chromaSubsampling:'4:4:4'}).toFile('jobs/r20/map'+z+'.jpg')
await s('jobs/r20/map'+z+'.jpg').resize(420).toFile('jobs/r20/test'+z+'.jpg')}
let geo=require('topojson-client').feature(require('world-atlas/countries-50m.json'),require('world-atlas/countries-50m.json').objects.countries).features.find(f=>f.id=='036')
fs.writeFileSync('jobs/r20/aus.json',JSON.stringify(geo.geometry.coordinates.filter(p=>p[0].length>100)))
})()
