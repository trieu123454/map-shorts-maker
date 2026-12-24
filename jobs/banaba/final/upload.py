from pathlib import Path
import json
p=Path('jobs/banaba/final')
s=json.loads((p/'documentary.json').read_text(encoding='utf8'))
m=s['motion']
m[30].update(img='banaba/user1.png',x=[[75.04,841],[77.8,901]],y=960,h=1940,scale=[[75.04,1.01],[77.9,1.09]],end_s=77.99,fade_out=.43)
m[31].update(img='banaba/user0.png',x=540,y=[[77.56,889],[81.15,886]],h=1050,scale=[[77.56,.97],[81.15,1.045]],shadow=True,end_s=81.15,fade_in=.38,fade_out=.32)
m[33].update(y=179,size=99)
m[34].update(y=282,size=45)
m.pop(32)
m[29]['fade_in']=.32
s['preview_times']=[75.42,76.96,77.86,78.51,79.98,80.95]
for name,t,vol,dur,start in [('radar_ping',1.34,.068,.78,0),('metal',27.99,.082,.48,0),('water_splash',40.85,.081,.93,0),('droplet',53.82,.039,.48,.22),('droplet',54.12,.033,.5,.22),('radar_ping',62.72,.073,.95,0),('punch',75.08,.052,.47,.3),('paper_crumble',77.25,.42,1.05,.5),('gear',78.34,1.1,1.5,0),('whoosh_short',79.03,.045,.81,0)]:
 s['sfx'].append(dict(sfx=name,at=t,vol=vol,dur=dur,start=start,fade_in=.013))
s['sfx'].sort(key=lambda x:x['at'])
s['voice_gain']=1.56
s['mix_limit']=.82
(p/'upload.json').write_text(json.dumps(s,ensure_ascii=False),encoding='utf8')
r=Path('render.mjs').read_text(encoding='utf8').replace('volume=1.10,','volume=${sb.voice_gain ?? 1.10},').replace('alimiter=limit=0.92','alimiter=limit=${sb.mix_limit ?? 0.92}:level=0:latency=1').replace('Math.round(Number(sb.duration_s) * fps)','793').replace('Math.ceil(totalFrames / nWorkers)','204').replace('fps, ch.s, ch.e,','fps, ch.s+4427, ch.e+4427,')
Path('render_upload_tail.mjs').write_text(r,encoding='utf8')


