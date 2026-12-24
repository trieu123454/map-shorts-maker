from pathlib import Path
import os,json,sys,random,numpy as np,soundfile as sf
p=Path(__file__).resolve().parent
for k in ['HF_HOME','HUGGINGFACE_HUB_CACHE','HF_HUB_CACHE']:os.environ[k]=r'D:/aieditvideo/cache/hf'
os.environ['HF_HUB_DISABLE_TELEMETRY']='1'
os.environ['HF_HUB_DISABLE_XET']='1'
os.environ['HF_HUB_OFFLINE']='1'
os.environ['OMP_NUM_THREADS']='6'
os.environ['PYTHONUTF8']='1'
from vieneu import Vieneu
script=json.loads((p/'narration.json').read_text('utf-8'))
model=Vieneu(mode='v3turbo',device='cpu',backend='onnx',precision='fp32',threads=7)
folder=p/'audio'
chosen=sys.argv[1:]
for i,(key,line) in enumerate(script):
 if key=='quote' or (chosen and key not in chosen): continue
 out=folder/('read_'+key+'.wav')
 if out.exists() and not chosen:continue
 line=line.replace('Map Shorts Maker','Map Shorts Maker').replace('Codex','Cô đéc').replace('AI','ây ai').replace('file','phai')
 seed=int(os.getenv('REVIEW_SEED','3731'))+i
 np.random.seed(seed);random.seed(seed)
 y=model.infer(line,ref_audio=str(folder/'sample.wav'),denoise=False,use_ref_codes=True,temperature=.62,top_p=.89,max_new_frames=345)
 model.save(y,str(out))
 print(key,sf.info(out).duration,flush=True)

