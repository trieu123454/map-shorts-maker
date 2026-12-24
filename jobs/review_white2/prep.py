from pathlib import Path
p=Path(__file__).parent
def patch(name,pairs):
 f=p/name;s=f.read_text('utf8')
 for a,b in pairs:
  assert a in s,a
  s=s.replace(a,b)
 f.write_text(s,'utf8')
patch('narration.json',[('Ghít Hớp','GitHub')])
patch('mix.py',[('pos=281','pos=315'),('for i,x in tracks:audio',"""rabbit=read('output/Rabbit_Fence_OriginalMap_1080p60.mp4')[:306*frame]
rabbit*=.125/np.sqrt(np.mean(rabbit**2))
rabbit[-6500:]*=np.linspace(1,0,6500)
audio[:len(rabbit)]=rabbit
for i,x in tracks:audio"""),("sf.write(a/'speech.wav'", """poses=[]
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
sf.write(a/'speech.wav'""")])
patch('index.html',[('<script src="draw.js">','<script src="face.js"></script><script src="draw.js">')])
patch('finish.py',[('Review_Trang','Review_Skill_V2'),('00:09  Mở bằng đoạn Rabbit không tiếng.','00:10  Rabbit có tiếng gốc.'),('len(X)==2560','len(X)==tl["endcard"]["end"]'),('abs(Y[:144000]).max()<.001','abs(Y[:144000]).max()>.1'),('140,303,749,1040,1510,2077,2185,2490','140,350,749,2111,2480,2590,2700,2810'),('if not (p/', 'if not (p/')])
f=p/'finish.py'
s=f.read_text()
s=s[:s.index("run(['-i',p/'capture/part0")]+"""run(['-i',p/'capture/part0.mp4','-i',p/'audio/final.wav','-c:v','copy','-c:a','aac','-b:a','192k','-movflags','+faststart',v])
"""+s[s.index("print('1080 ready"):]
f.write_text(s)

