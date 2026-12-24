import json
from pathlib import Path
from scipy.interpolate import PchipInterpolator
import numpy as np
p=Path(__file__).parent
a=json.loads((p/'remix.json').read_text(encoding='utf8'))
for layer in a['motion']:
 if 'text' in layer:
  layer['text']=layer['text'].replace('\u00c2\u00b2','\u00b2')
a.update(canvas_encoder=True,hq_terrain=True,sampled_camera=True,motion_blur=[])
groups=[m for m in a['motion'] if m['kind']=='group']
l,r=groups[:2]
for k,v in zip(['cx','cy','scale'],[224,242,2.04]):
 keys=l[k][:-1]+[[49.85,v]]+r[k][1:]
 l[k]=r[k]=keys
l['fade_out']=0
r['fade_in']=.25
for g in groups:
 for k in ['cx','cy','scale']:
  x,y=np.array(g[k]).T
  curve=PchipInterpolator(x,y)
  g[k]=[[i/60,round(float(curve(np.clip(i/60,x[0],x[-1]))),6),'linear'] for i in range(int(g['start_s']*60)-1,int(g['end_s']*60)+3)]
def part(label,first,last,**opts):
 (p/(label+'.json')).write_text(json.dumps(dict(a,frame_offset=first,duration_s=(last-first)/60,**opts)))
part('trialB',2487,3267)
part('trialC',2487,3267,supersample=4/3)
part('detail',0,5220)
