from pathlib import Path
import json,numpy as np
p=Path('jobs/banaba/final')
s=json.loads((p/'banaba_release.json').read_text(encoding='utf8'))
m=s['motion']
s['scenes'][0]['end_s']=12.0999
for v in s['stickers']:
 if v['end_s']==12.1:v['end_s']=12.0999
 if v['start_s']==26.48:v.update(fade_out=0,end_s=29.5)
 if v['start_s']==27.79:v.update(end_s=28.97,fade_out=.22)
for k in s['camera']:
 if 55<=k['t']<=63:k['scale']=2640 if k['t']==63 else 2620
cam=s['scenes'][1]['stage_cam']
ts=np.array([k['t'] for k in cam])
for key,target in zip(['x','y','zoom'],[310,976,5.35]):
 a=np.array([k[key]for k in cam])
 for i,k in enumerate(cam):
  t=k['t']
  sigma=.178 if t>21 else .095
  f=max(0,min(1,(t-21.75)/.45,(26.0-t)/.42))
  sigma+=.20*f
  if 13<t<28:
   weights=np.exp(-.5*((ts-t)/sigma)**2)
   k[key]=round(float(np.average(a,weights=weights)),5)
  if key=='zoom':k[key]-=.31*f*sum(np.exp(-.5*((t-c)/.38)**2) for c in (22.65,25.24))
  if t>28.64:
   f=(t-28.64)/.86
   k[key]=round(k[key]+(target-k[key])*f*f*(3-2*f),5)
s['dissolves']=[{'at':12.1,'duration':.20},{'at':29.5,'duration':.30}]
m[20].update(start_s=52.04,x=[[52.04,-218],[53.24,530],[53.62,553],[55.15,1310]],y=[[52.04,480],[53.24,685],[53.56,689],[55.15,358]],angle=[[52.04,17],[53.14,6],[54.48,-14]],scale=[[52.04,.64],[53.3,1],[55.15,.79]])
def photo(i,a,b,x,y,z):
 return dict(kind='sprite',start_s=a,end_s=b,img=f'banaba/doc/{i}.jpg',x=[[a,x],[b,y]],y=960,h=1990,scale=[[a,1.02],[b,z]],fade_in=.32)
photos=[photo(5,75.04,77.92,512,572,1.13),photo(7,77.6,79.63,650,510,1.07),photo(0,79.31,81.15,470,546,1.10)]
photos[-1]['fade_out']=.32
m[27]['fade_out']=0
m[34].update(start_s=80.83,fade_in=0)
m[34]['layers'][0]['start_s']=80.83
m[32]['end_s']=80.82
m[33]['end_s']=80.82
s['motion']=m[:19]+m[20:30]+[m[34]]+photos+m[32:34]+m[35:]
for a in s['sfx']:
 a['at']={22.16:22.23,24.88:24.79,29.04:29.24,74.775:74.725,80.615:80.56}.get(a['at'],a['at'])
s['preview_times']=[12.1,12.22,22.65,25.2,29.39,29.62,52.99,65.4,76.23,78.6,79.99,81.22]
(p/'documentary.json').write_text(json.dumps(s,ensure_ascii=False),encoding='utf8')
