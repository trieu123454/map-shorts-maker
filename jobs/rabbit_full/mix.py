import numpy as np,soundfile as sf
from scipy.signal import butter,sosfilt
from scipy.ndimage import maximum_filter1d,gaussian_filter1d
r=48000
a,rate=sf.read('output/Rabbit_Fence_EN_1.1x.wav')
assert rate==r
a=np.r_[a[:r*16+28800],a[r*16+39360:]]
a=np.pad(a,(0,4408*800-len(a)))
s=np.zeros_like(a);rng=np.random.default_rng(769)
def air(st,d,f,h,amp):
 t=np.arange(round(d*r))/r
 b=sosfilt(butter(2,[f,h],btype='bandpass',fs=r,output='sos'),rng.normal(size=len(t)))
 b=b/(np.std(b)*3.5)*np.sin(np.pi*t/d)**2
 i=int(st*r);s[i:i+len(t)]+=amp*b
def hit(st,gain=1,hard=False):
 n=int(.125*r);t=np.arange(n)/r
 tone=.12*np.sin(6.28*t*(177-390*t))*np.exp(-36*t)
 if hard:tone+=.055*np.sin(6.28*t*680)*np.exp(-28*t)
 tone*=np.minimum(1,t*670);i=int(st*r);s[i:i+n]+=tone*gain
 air(st,.042,510,5100,.115*gain)
def swoosh(center,d=.46,v=.095):
 air(center-.56*d,d,190,1580,v)
 air(center-.51*d,.88*d,75,450,1.16*v)
def crunch(c):
 for j in range(6):
  air(c+j*.017,.021,1100,8800,.087/(1+j*.18))
 air(c,.088,290,1600,.068)
for t in [2.74,3.53,6.18,8.59,10.18,12.83,16.93,20.39,24.75,26.44,31.71,36.83,38.9,43.39,45.18,49.15,54.23,58.59,65.88,71.03]:swoosh(t-.22,.6 if t in [3.53,6.18,10.18,38.9] else .39)
for t in [1.61,2.96,6.43,7.5,9.32,10.7,11.88,13.87,14.02,15.52,17.18,18.9,20.57,21.96,23.37,25.04,27.83,29.83,31.03,32.08,35.04,42.12,44.17,49.48,53.67,55.72,56.27,59.88,62.14,63.49,66.65,68.84,71.88,72.39]:
 hit(t-.22,.91)
for t in [23.57,23.81,24.06,28.81,29.06,29.15,29.41,29.68,29.88,30.27,30.54,30.61,30.81,31.09,52.38,52.7,53.03,53.49,53.88,54.58,54.83,55.18,67.88,68.21,68.49,69.12,69.65,69.91,70.18]:
 hit(t-.22,.48)
for t in [45.49,46.28,47.07,47.86,48.65,56.37]:
 hit(t-.22,1.33,True)
for t in [37.04,37.41,37.75,38.19,38.56]:crunch(t-.22)
for t in [10.51,26.39,40.54,43.58,59.37,61.82]:
 air(t-.22,.79,560,3350,.048)
for j in range(6):air(33.61+j*.135,.08,750,3750,.049)
air(22.95,.16,195,710,.095);air(55.6,.42,330,1070,.076)
mix=a+s
peak=maximum_filter1d(np.abs(mix),size=1281)
gain=gaussian_filter1d(np.minimum(1,.807/(peak[::48]+1e-10)),3)
mix*=np.interp(np.arange(len(a)),np.arange(len(gain))*48,gain)
mix[-2400:]*=np.linspace(1,0,2400)
print('secs peak speech rms fx rms',len(a)/r,abs(mix).max(),a.std(),s.std())
sf.write('jobs/rabbit_full/mix.wav',mix,48000,subtype='PCM_24')
