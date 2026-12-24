from pathlib import Path
import json,subprocess,sys,math
import numpy as np, soundfile as sf,scipy.signal as sg
import imageio_ffmpeg
folder=Path(__file__).resolve().parent
a=folder/'audio';out=Path('output');ff=imageio_ffmpeg.get_ffmpeg_exe()
data=json.loads((folder/'narration.json').read_text('utf-8'))
rate=48000;fps=30; frame=rate//fps
def read(f,speed=1):
 cmd=[ff,'-loglevel','error','-i',str(f),'-ar','48000','-ac','1']
 if speed!=1:cmd+=['-af',f'atempo={speed}']
 return np.frombuffer(subprocess.check_output(cmd+['-f','f32le','-']),dtype='<f4').copy()
def voice(k):
 path=a/('quote.wav' if k=='quote' else 'read_'+k+'.wav')
 if path.exists():
  x=read(path,1 if k in ('quote','new') else .966)
 elif '--preview' in sys.argv:
  x=np.zeros(int(48000*max(2,len(dict(data)[k].split())*.19)))
 else:raise ValueError(k)
 x=sg.sosfilt(sg.butter(2,72,fs=rate,btype='highpass',output='sos'),x)
 idx=np.flatnonzero(np.abs(x)>.009)
 if idx.size:x=x[max(0,idx[0]-1440):idx[-1]+2800]
 edge=320
 x[:edge]*=np.linspace(0,1,edge);x[-edge:]*=np.linspace(1,0,edge)
 x*=.133/max(.02,np.mean(x**2)**.5)
 return x
tracks=[];keymap={};pos=315
pauses={'hook':7,'oops':11,'half':9,'title':6,'guide':6,'why':9,'load':10,'voice':7,'ref':9,'quote':15,'new':13,'clone':8,'review':11,'word':6,'zoom':9,'layers':7,'early':11,'freeze':9,'correct':11,'play':14,'map':9,'problem':7,'arm':14,'check':10,'take':11,'close':31}
for k,s in data:
 x=voice(k);dur=math.ceil(len(x)/frame)
 tracks.append((pos*frame,x));keymap[k]=dict(start=pos,stop=pos+dur,text=s)
 pos+=dur+pauses.get(k,36 if k=='endcard' else 10)
for k,z in keymap.items():
 end=pos if k=='endcard' else list(keymap.values())[list(keymap).index(k)+1]['start']
 z['end']=end; z['wave']=[round(float(np.mean(abs(v))**.65),4) for v in np.array_split(tracks[list(keymap).index(k)][1],132)]
audio=np.zeros(pos*frame)
rabbit=read('output/Rabbit_Fence_OriginalMap_1080p60.mp4')[:306*frame]
rabbit*=.125/np.sqrt(np.mean(rabbit**2))
rabbit[-6500:]*=np.linspace(1,0,6500)
audio[:len(rabbit)]=rabbit
for i,x in tracks:audio[i:i+len(x)]=x
poses=[]
for i in range(pos):
 x=audio[max(0,i*frame-350):(i+1)*frame+350]
 spec=abs(np.fft.rfft(x*np.hanning(len(x)),4096))**2
 energy=np.sqrt(np.mean(x*x))
 vowel=spec[9:320].sum()+1e-8
 openv=np.clip((energy-.012)*5.6,0,1)**.69
 openv*=.47+.53*np.clip(spec[30:94].sum()/vowel*2.4,0,1)
 roundv=np.clip((spec[12:105].sum()/vowel-.62)*3,0,1)
 poses.append([openv,roundv*openv])
poses=sg.convolve(np.array(poses),np.array([.13,.55,.27,.05])[:,None],mode='same')
(folder/'face.js').write_text('const lips='+json.dumps(poses.round(3).tolist()))
sf.write(a/'speech.wav',audio*.84/max(1,abs(audio).max()),rate,subtype='PCM_24')
template=Path('assets/sfx/download_11')
def sfx(k,fraction,name,peak):
 start=keymap[k]['start'];end=keymap[k]['end']
 wav=read(next(template.glob('*_'+name+'.wav')))
 loc=abs(wav).argmax();wav=wav/(abs(wav).max()+1e-6)*peak
 j=int((start+(end-start)*fraction)*frame-loc)
 if j>=0 and j+len(wav)<len(audio):audio[j:j+len(wav)]+=wav
for k,frac,name,pk in [('intro',.03,'click',.06),('reveal',0,'whoosh',.061),('prompt',.96,'click',.062),('play',.04,'click',.046),('voice',0,'whoosh',.055),('joke',.58,'click',.056),('take',0,'whoosh',.045)]:sfx(k,frac,name,pk)
sf.write(a/'premix.wav',.88*np.tanh(audio/.88),rate,subtype='PCM_24')
subprocess.run([ff,'-loglevel','error','-y','-i',str(a/'premix.wav'),'-af','loudnorm=I=-16.5:TP=-1.8:LRA=8','-ar','48000','-ac','1','-c:a','pcm_s24le',str(a/'final.wav')],check=True)
(folder/'timing.json').write_text(json.dumps(keymap,ensure_ascii=False),'utf8')
(folder/'timing.js').write_text('const tl='+json.dumps(keymap,ensure_ascii=False)+';', 'utf8')
print('Duration',pos/30,'frames',pos)
print(' '.join('%s %.1f'%(k,(v['end']-v['start'])/30) for k,v in keymap.items()))

