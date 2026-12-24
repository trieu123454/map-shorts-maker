from pathlib import Path
import torch, torchaudio as ta, soundfile as sf, numpy as np
torch.set_num_threads(7)
folder=Path(__file__).resolve().parent/'audio'
x,s=sf.read(folder/'sample_mix.wav',dtype='float32')
m=ta.pipelines.HDEMUCS_HIGH_MUSDB_PLUS.get_model().eval()
print(m.sources,flush=True)
y=torch.from_numpy(x.T.copy())
ref=y.mean(0)
with torch.inference_mode():
 v=m(((y-ref.mean())/ref.std())[None])[0,m.sources.index("vocals")].mean(0)*ref.std()
v=v.numpy()
for a,b,f in [(1.63,8.95,'sample'),(5.94,8.66,'quote')]:
 q=v[int(a*s):int(b*s)].copy()
 edge=int(s*.018)
 q[:edge]*=np.linspace(0,1,edge)
 q[-edge:]*=np.linspace(1,0,edge)
 sf.write(folder/(f+'.wav'),q*.87/(abs(q).max()+1e-7),s,subtype='PCM_24')

