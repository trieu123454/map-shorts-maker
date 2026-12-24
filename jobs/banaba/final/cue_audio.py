import numpy as np,subprocess as sp,json
from pathlib import Path
from scipy import signal
p=Path('jobs/banaba/final')
ff=str(next((Path.home()/'AppData/Local/CapCut/Apps').glob('*/ffmpeg.exe')))
s=json.loads((p/'upload.json').read_text())
cat=json.loads(Path('sfx_catalog.json').read_text(encoding='utf-8-sig'))
sr=48000
def get(f,d=6):
 return np.frombuffer(sp.check_output([ff,'-v','error','-i',str(f),'-t',str(d),'-ar','48000','-af','aformat=channel_layouts=mono','-f','f32le','-']),'<f4').astype(float)
def env(a,n=960):
 return np.mean(a[:len(a)//n*n].reshape(-1,n)**2,axis=1)**.5
if __name__=='__main__':
 for key in sorted(set(v['sfx'] for v in s['sfx'])|{'double_swish'}):
  a=get(cat[key]['file']);e=env(a)
  idx=np.where(e>e.max()*.14)[0]
  print(key,round(idx[0]/50,2),e.argmax()/50,round(idx[-1]/50,2),round(20*np.log10(max(e)),1),''.join(' .:-+*#'[round(6*max(e[i:i+5])/max(e))] for i in range(0,len(e),5)))
