import numpy as np,soundfile as sf,scipy.signal as s,scipy.ndimage as nd
v,r=sf.read('jobs/tzaudio/speech.wav');v=v[:3698400]
def filt(y,f,kind='band',order=3):return s.sosfiltfilt(s.butter(order,f,fs=r,btype=kind,output='sos'),y)
v=filt(v,87,'high')
mid=filt(v,[215,8000])
env=np.sqrt(np.mean(mid.reshape(-1,240)**2,axis=1))
gate=nd.gaussian_filter1d(np.clip((20*np.log10(nd.maximum_filter1d(env,10)+1e-8)+55)/22,0,1),2.8)
v*=np.interp(np.arange(len(v)),np.arange(len(gate))*240,.035+.965*gate)
v*=.153/np.std(v)
effects=np.zeros((len(v),2));rng=np.random.default_rng(38)
def air(at,d,a,lo,hi,pan=0):
 u=np.arange(int(d*r))/(d*r)
 z=filt(rng.normal(size=len(u)),[lo,hi])*np.sin(np.pi*u)**2
 j=round(at*r);effects[j:j+len(z)]+=(z*a/max(abs(z)))[:,None]*np.sqrt([1-pan,1+pan])
def tick(t,amp):
 air(t,.016,amp,1400,4900);air(t+.012,.022,amp*.68,620,1800)
for ti in [1.93,14.45,18.98,23.71,35.02,43.78,55.53,67.65]:
 air(ti-.18,.31,.078,170,1360);air(ti-.1,.19,.037,910,3600)
for ti in [15.12,15.86,17.19,17.92,46.82,49.96,63.56,63.86,64.13,69.79,70.52,74.05,74.76]:tick(ti,.082)
for ti in [45.03,50.27]:
 air(ti,.66,.062,160,890)
 for i in range(3):
  tick(ti+.205*i,.048);tick(ti+.205*i+.052,.037)
base=10**(-1.2/20)
v*=base*10**(5/20)
peak=nd.maximum_filter1d(np.abs(v),size=1199)
gain=nd.gaussian_filter1d(np.minimum(1,.82/(peak[::48]+1e-10)),4)
v*=np.interp(np.arange(len(v)),np.arange(len(gain))*48,gain)
for name,mix in [('speech_only',v),('nomusic',v[:,None]+effects)]:
 mix=mix.copy()
 mix[-2400:]*=np.linspace(1,0,2400).reshape((-1,)+(1,)*(mix.ndim-1))
 print(name,np.max(abs(mix)),np.std(mix))
 sf.write('jobs/tzaudio/'+name+'.wav',mix,r,subtype='PCM_24')
