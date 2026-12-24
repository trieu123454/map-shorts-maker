import numpy as np, soundfile as sf, scipy.signal as s,scipy.ndimage as nd
x,r=sf.read('jobs/tzaudio/src.wav');x=x.mean(1)[:3698400]
def filt(y,f,kind='band',order=3):return s.sosfiltfilt(s.butter(order,f,fs=r,btype=kind,output='sos'),y)
y=filt(x,88,'high',3)
f,t,Z=s.stft(y,fs=r,nperseg=3072,noverlap=2592)
P=abs(Z)**2
quiet=np.argsort(P[(f>240)&(f<4800)].sum(0))[:400]
floor=nd.gaussian_filter1d(np.median(P[:,quiet],axis=1),1)
N=floor[:,None]*np.where(f<300,5.2,2.8)[:,None]
G=np.clip(1-N/(nd.gaussian_filter(P,(.8,1.25))+1e-14),.09,1)**.75
G=nd.gaussian_filter(G,(.8,1.4))
G*=1-.15*np.exp(-((f[:,None]-160)/104)**2)
_,clean=s.istft(Z*G,fs=r,nperseg=3072,noverlap=2592)
v=clean[:len(x)]
mid=filt(v,[220,7000])
def rms(x):return np.sqrt(np.mean(x*x)+1e-15)
def db(x):return round(20*np.log10(rms(x)),1)
env=np.sqrt(np.mean(mid.reshape(-1,240)**2,axis=1))
env=nd.maximum_filter1d(env,10)
gate=nd.gaussian_filter1d(np.clip((20*np.log10(env+1e-8)+56)/23,0,1),2.4)
v*=np.interp(np.arange(len(v)),np.arange(len(env))*240,0.11+.89*gate)
v*=1.035
print('voice',db(x),db(v),'pauses',[(p,db(x[int(p*r):int(p*r)+3840]),db(v[int(p*r):int(p*r)+3840])) for p in [3.2,7.3,14.2,31,43.4,58,71.8]])
effects=np.zeros((len(v),2));rng=np.random.default_rng(71)
def put(at,z,level,pan=0):
 z=z*level/(max(abs(z))+1e-8)
 j=round(at*r);effects[j:j+len(z)]+=z[:,None]*np.sqrt([1-pan,1+pan])
def tone(at,f,end,d,a,pan=0,b=3):
 u=np.arange(int(d*r))/(d*r)
 w=2*np.pi*np.cumsum(f*(end/f)**u)/r
 put(at,(np.sin(w)+.12*np.sin(2*w))*np.sin(np.pi*u)**.62*np.exp(-b*u),a,pan)
def air(at,d,a,lo,hi,pan=0):
 u=np.arange(int(d*r))/(d*r)
 put(at,filt(rng.normal(size=len(u)),[lo,hi])*np.sin(np.pi*u)**2,a,pan)
def sweep(at,d=.52,a=.128,pan=0):
 air(at-d*.62,d,a,115,980,pan);air(at-d*.44,d*.81,a*.54,760,4100,-pan)
def pop(t,f=390,a=.121,p=0):
 tone(t,f*.68,f*1.7,.124,a,p,4);tone(t,160,85,.115,a*.67,p)
def tick(t,h=1,a=.114):
 air(t,.025,a,1450*h,5250*h);tone(t,1240*h,922*h,.039,a*.76);tone(t,485,322,.048,a*.56)
def ding(t,f=830,a=.082):
 for m,g in [(1,1),(1.501,.44),(2.013,.17)]:tone(t,f*m,f*m,.43,a*g,0,7)
for ti,d,p in [(1.93,.69,.19),(4.28,.46,0),(7.95,.55,-.15),(10.29,.48,.22),(13.22,.4,-.23),(14.45,.65,0),(16.43,.37,.14),(18.98,.59,0),(20.62,.78,-.2),(23.71,.65,.2),(26.22,.55,-.15),(31.27,.63,.2),(35.02,.81,-.24),(40.99,.5,.1),(43.78,.55,0),(55.53,.76,.16),(60.15,.49,0),(67.65,.72,-.2),(70.91,.53,.17),(73.75,.43,.12),(75.14,.42,0)]:sweep(ti,d,.116,p)
for ti,h in [(.21,364),(2.76,466),(5.67,344),(9.92,460),(11.63,358),(12.73,421),(14.92,310),(17.02,366),(21.72,411),(24.39,483),(26.75,448),(28.86,528),(32.18,385),(32.48,490),(34.08,478),(38.58,440),(41.24,412),(41.56,518),(44.36,380),(53.21,346),(56.67,412),(65.62,328),(67.32,450),(71.28,495),(75.35,480)]:pop(ti,h)
for t0 in [15.1,17.18,67.72,69.77,74.01]:
 for i in range(4):tick(t0+i*.19,1 if i%2 else .81,.111 if i<3 else .146)
for t0 in [37.08,37.38,46.79,49.92,63.58,63.86,64.14,64.42]:
 tick(t0,.7,.14);tone(t0+.021,277,154,.075,.093)
for ti in [47.9,51.35,65.69]:ding(ti,784,.084)
for ti in [45.03,50.27,52.58]:
 air(ti,.98,.085,154,1530)
 for j in range(4):
  for dt in [0,.058]:tick(ti+.22*j+dt,.51,.062)
for n in range(5):pop(57.68+.143*n,340+n*60,.076)
for n in range(4):tick(68.84+n*.092,.84,.076)
tone(76.29,523,523,.41,.068);ding(76.48,784,.077)
print('fx',db(effects),abs(effects).max())
# Raise narration from the previous 10 setting to 15 before peak control.
base=10**(-1.2/20)
v*=base*10**(5/20)
peak=nd.maximum_filter1d(np.abs(v),size=1199)
gain=nd.gaussian_filter1d(np.minimum(1,.85/(peak[::48]+1e-10)),4)
v*=np.interp(np.arange(len(v)),np.arange(len(gain))*48,gain)
mix=v[:,None]+effects*base
peak=nd.maximum_filter1d(np.max(abs(mix),axis=1),size=489)
gain=nd.gaussian_filter1d(np.minimum(1,.85/(peak[::24]+1e-10)),2)
mix*=np.interp(np.arange(len(v)),np.arange(len(gain))*24,gain)[:,None]
mix[-2400:]*=np.linspace(1,0,2400)[:,None]
print('mix',db(mix),abs(mix).max())
sf.write('jobs/tzaudio/voice15.wav',mix,r,subtype='PCM_24')
