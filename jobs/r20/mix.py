import numpy as np,soundfile as sf
from scipy.signal import butter,sosfilt
r=48000
a,_=sf.read('jobs/r20/audio.wav')
a=np.r_[a[:r*16+28800],a[r*16+39360:]][:r*20]
s=np.zeros_like(a);rng=np.random.default_rng(92)
def tone(at,d,f,e,amp,noise=0):
 t=np.arange(round(d*r))/r;u=t/d
 ph=np.cumsum(f*(e/f)**u)*np.pi*2/r
 if noise:
  b=sosfilt(butter(2,[f,e],btype='bandpass',fs=r,output='sos'),rng.normal(size=len(t)))
  b=b/(np.std(b)*3.5)*np.sin(np.pi*u)**2
 else:b=(np.sin(ph)+.11*np.sin(2*ph))*np.sin(np.pi*u)**.48*np.exp(-2.3*u)
 i=int(at*r);s[i:i+len(t)]+=amp*b
for st,d in [(2.41,.42),(3.04,.84),(5.8,.59),(8.26,.53),(9.99,.51),(12.5,.65),(16.47,.5)]:
 tone(st,d,155,1300,.096,1);tone(st+.04,d*.82,60,340,.13,1)
for at,f in [(1.56,230),(2.89,460),(6.37,635),(7.51,346),(9.19,680),(10.55,380),(11.73,530),(13.39,320),(13.99,680),(15.49,940),(16.94,246),(18.69,172)]:
 tone(at,.16,f,f*1.85,.108);tone(at,.17,154,65,.084)
for at in [6.66,6.91,15.55]:
 tone(at,.27,1180,1176,.041);tone(at+.047,.23,1780,1778,.036)
for at in [7.53,7.67,18.74,18.87]:
 tone(at,.15,410,113,.097)
tone(10.61,1.08,750,2700,.041,1)
tone(18.68,.31,152,47,.17)
s=sosfilt(butter(2,5800,fs=r,output='sos'),s)
v=a+s;v[-1400:]*=np.linspace(1,0,1400)
print(len(v),np.max(abs(v)),np.std(a),np.std(s))
sf.write('jobs/r20/mix.wav',v*.95,48000,subtype='PCM_24')
