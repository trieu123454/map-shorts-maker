from voice import here,lines,np,sf,sys
import subprocess
sys.path.insert(0,str(here.parents[1]))
from prep_audio import find_ffmpeg,HF_CACHE
ff=find_ffmpeg()
out=here.parents[1]/'output'/'Rabbit_Fence_EN_1.1x'
parts=[]
for i,(line,gap,_) in enumerate(lines):
 x,s=sf.read(here/f'line{i:02}.wav')
 h=s//100
 rms=np.sqrt(np.mean(x[:len(x)//h*h].reshape(-1,h)**2,axis=1))
 active=np.where(rms>0.004)[0]
 x=x[max(0,(active[0]-5)*h):(active[-1]+10)*h]
 fade=np.linspace(0,1,int(s*.008))
 x[:len(fade)]*=fade
 x[-len(fade):]*=fade[::-1]
 x*=min(1.45,.13/np.sqrt(np.mean(rms[rms>.012]**2)))
 print(i,round(sum(len(a) for a in parts)/s/1.1,2),round(len(x)/s/1.1,2),flush=True)
 parts.extend([x,np.zeros(int(s*gap*1.1))])
raw=np.concatenate(parts).astype('<f4')
wav=str(out)+'.wav'
mp3=str(out)+'.mp3'
chain='atempo=1.1,highpass=f=65,volume=10dB,acompressor=threshold=0.24:ratio=2.4:attack=5:release=85:knee=3,aresample=96000,alimiter=limit=0.81:attack=4:release=75:level=false,aresample=48000'
subprocess.run([ff,'-y','-v','error','-f','f32le','-ar',str(s),'-ac','1','-i','pipe:0','-af',chain,'-c:a','pcm_s24le',wav],input=raw.tobytes(),check=True)
subprocess.run([ff,'-y','-v','error','-i',wav,'-b:a','192k',mp3],check=True)
for p in [wav,mp3]:
 r=subprocess.run([ff,'-hide_banner','-nostats','-i',p,'-af','ebur128=peak=true:framelog=verbose','-f','null','-'],capture_output=True)
 print(p,r.stderr.decode(errors='ignore')[-370:],flush=True)
print(sf.info(wav),flush=True)
from faster_whisper import WhisperModel
data=np.frombuffer(subprocess.check_output([ff,'-v','error','-i',mp3,'-ar','16000','-ac','1','-f','f32le','pipe:1']),dtype=np.float32)
model=WhisperModel('small',device='cpu',compute_type='int8',cpu_threads=10,download_root=HF_CACHE,local_files_only=True)
segs,_=model.transcribe(data,language='en',beam_size=3,word_timestamps=True)
for seg in segs:print(round(seg.start,2),seg.text,flush=True)
