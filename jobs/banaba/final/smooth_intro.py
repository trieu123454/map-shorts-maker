import json,math
from pathlib import Path
from scipy.interpolate import PchipInterpolator
p=Path(__file__).parent
a=json.loads((p/'remix.json').read_text())
w=json.loads((p/'timed.json').read_text())
a['duration_s']=425/60
a['words_json']='tight.json'
for c in w['captions']:
 d=.9 if c['start']==6.97 else 1.45 if c['start']>7 else 0
 for k in ['start','end']:c[k]-=d
 for v in c['words']:
  for k in ['s','e']:v[k]-=d
(p/'tight.json').write_text(json.dumps(w))
z=PchipInterpolator([0,1.8,2.4,2.9,3.5,4.15],[math.log(x) for x in [544,666,745,940,2080,5450]])
a['camera']=[]
for i in range(251):
 t=i/60
 u=min(t/1.84,1)
 f=(1-u)**2*(1+1.55*u)
 a['camera'].append(dict(t=t,lon=169.54+64*f,lat=-.86+10*f,scale=math.exp(z(t))))
a['motion_blur']=[dict(start_s=0,end_s=1.84,fade_in=.28,fade_out=.85,zoom=0,dx=-8)]
a['stickers'][3]['start_s']=6.02
cam=a['scenes'][0]['stage_cam']
g=PchipInterpolator([3.71,4.6,5.8,6.5,7.083333,7.6],[1,1.37,2.18,2.91,3.49,3.95])
a['scenes'][0]['stage_cam']=[dict(t=i/60,x=540,y=960,zoom=float(g(i/60))) for i in range(222,428)]
(p/'smooth_intro.json').write_text(json.dumps(a))
