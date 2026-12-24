const {execFileSync}=require('child_process')
const ff=process.argv[2], clip='output/Rabbit_Fence_OriginalMap_1080p60.mp4'
function save(path,f){
 execFileSync(ff,['-v','error','-y','-i',clip,'-vf',f,'-frames:v','1','-q:v','2',path])
}
const sample=arr=>"select='"+arr.map(t=>'eq(n,'+Math.round(t*60)+')').join('+')+"'"
save('jobs/rabbit_restore/poses.jpg',sample([17.37,18.61,19.6,45.26,45.55,47.4,55.23,55.53,56.91])+",crop=620:810:'if(lt(t,24),0,419)':490,scale=396:-2:flags=lanczos,tile=3x3")
save('jobs/rabbit_restore/open.jpg',sample([2.65,3.1,3.45,3.68,4,5.42,5.85,6.18,6.45,6.74,7.4,8.12,8.32,8.54,8.75,9.55,9.77,9.97,10.11,10.24,10.46,10.69,10.98,11.22,11.88])+",scale=196:-2:flags=lanczos,tile=5x5")

