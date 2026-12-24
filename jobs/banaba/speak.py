import numpy as np,soundfile as sf,pathlib
from pocket_tts_onnx import PocketTTSOnnx
np.random.seed(24)
tts=PocketTTSOnnx(models_dir='onnx',language='english_2026-04',precision='int8',temperature=.61,lsd_steps=2)
v=tts.encode_voice('voice.wav')
parts=[]
for i,line in enumerate(pathlib.Path('script.txt').read_text().splitlines()):
 f=pathlib.Path(f'line{i:02}.wav')
 x=sf.read(f)[0] if f.exists() else tts.generate(line,voice=v)
 s=tts.sample_rate
 x=x.flatten()
 if not f.exists():sf.write(f,x/max(1,abs(x).max()*1.1),s)
 print(i,round(len(x)/s,2),flush=True)
 parts.extend([x,np.zeros(int(.10*s))])
x=np.concatenate(parts)
sf.write('../../output/Banaba_EN.wav',x*.93/abs(x).max(),s,subtype='PCM_24')
