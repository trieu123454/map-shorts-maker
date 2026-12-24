import torch,torchaudio as ta, numpy as np,soundfile as sf,scipy.signal as s
torch.set_num_threads(5)
m=ta.pipelines.HDEMUCS_HIGH_MUSDB_PLUS.get_model().eval()
x,r=sf.read('jobs/tzaudio/src.wav',dtype='float32')
a=s.resample_poly(x,147,160,axis=0)
n=44100
b=np.pad(a,((n,n*7),(0,0)))
y=np.zeros(len(b));w=np.zeros(len(b))
with torch.inference_mode():
 for i in range(0,len(a),6*n):
  seg=torch.tensor(b[i:i+7*n].T).unsqueeze(0).contiguous()
  out=m(seg)[0,3].mean(0).numpy()
  win=np.minimum(1,np.minimum(np.arange(len(out)),np.arange(len(out))[::-1])/n)
  y[i:i+len(out)]+=win*out;w[i:i+len(out)]+=win
  print(i//n,flush=True)
v=s.resample_poly((y/np.maximum(w,1e-8))[n:n+len(a)],160,147)[:len(x)]
print(np.corrcoef(x[:,0],v),v.std(),x.std())
sf.write('jobs/tzaudio/speech.wav',v,r,subtype='FLOAT')
