from pathlib import Path
import json,subprocess as sp
p=Path('jobs/banaba/final')
def render(name,a):
 a.update(canvas_encoder=True)
 path=p/(name+'.json')
 path.write_text(json.dumps(a))
 v=p/(name+'.mp4')
 sp.run(['node','render.mjs',path,'--silent-only','--workers','1','--out',v],check=True)
 b=v.read_bytes();i=b.find(b'stsz')
 assert int.from_bytes(b[i+12:i+16],'big')==round(a['duration_s']*60)
if __name__=='__main__':
 for code in 'BC':
  a=json.loads((p/('trial'+code+'.json')).read_text())
  render('compare'+code,a)
