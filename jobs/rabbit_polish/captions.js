function introCaption(){
 const i=caps.findLastIndex(c=>c[0]<=t),[start,,a]=caps[i],end=caps[i+1]?.[0]??20.3
 g.font='900 63px "Segoe UI Black"'
 const widths=a.map(([w])=>g.measureText(w).width+16),total=widths.reduce((a,b)=>a+b)-16
 let entering=S(start,start+.112),leaving=S(end-.091,end)
 let alpha=i===0?1:.73+.27*entering
 at(518,1570+(i===0?0:2*(1-entering))-1.5*leaving,Math.min(1,910/total),0,()=>{
  let x=-total/2
  for(const [j,[w,s]] of a.entries()){
   const e=a[j+1]?.[1]??end,hot=(j?S(s-.034,s+.041):1)*(j===a.length-1?1:1-S(e-.034,e+.041))
   const mid=x+(widths[j]-16)/2
   if(hot<1)plate(w,mid,0,63,'white')
   if(hot>0){g.save();g.globalAlpha*=hot;plate(w,mid,0,63,gold);g.restore()}
   x+=widths[j]
  }
 },alpha*(1-.28*leaving))
}
