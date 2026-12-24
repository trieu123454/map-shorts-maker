import numpy as np,cv2,soundfile as sf,scipy.signal as s,subprocess,sys,json
v='output/Rabbit_Fence_OriginalMap_1080p60.mp4'
cap=cv2.VideoCapture(v)
meta=[cap.get(j) for j in [3,4,5,7]]
print(meta,flush=True)
p=None;black=[];exact=[];frames=[];times=[];i=0;diffs=[];low=[]
samples=[3.4,6.08,7.36,10.55,12.13,14.73,17.53,19.84,22.55,24.46,26.07,27.8,31.18,34.97,37.68,40.69,44.34,45.23,46.5,48.61,50.59,52.78,55.8,57.9,60.36,64.15,65.95,67.48,69.68,72.97]
while True:
 ok,a=cap.read()
 if not ok:break
 times.append(cap.get(cv2.CAP_PROP_POS_MSEC))
 if i in [round(t*60) for t in samples]:frames.append(cv2.resize(a,(180,320),interpolation=cv2.INTER_AREA))
 sm=a[5::10,5::10]
 if sm.mean()<8:black.append(i)
 if p is not None:
  d=cv2.absdiff(sm,prev).mean()
  if d<0.05:low.append(i)
  if d<.15 and np.array_equal(a,p):exact.append(i)
  diffs.append((round(float(d),2),i))
 p=a;prev=sm;i+=1
print('low motion',len(low),low[:10]);print('decoded',i,'time delta range',np.min(np.diff(times)),np.max(np.diff(times)),'black',black,'identical',len(exact),exact[:10],'largest changes',sorted(diffs,reverse=True)[:6],flush=True)
if len(frames)==30:cv2.imwrite('jobs/rabbit_restore/verify.jpg',np.vstack([np.hstack(frames[j:j+5]) for j in range(0,30,5)]))
x,r=sf.read('jobs/rabbit_full/mix.wav')
y=np.frombuffer(subprocess.check_output([sys.argv[1],'-v','error','-i',v,'-vn','-f','f32le','-']),dtype='<f4')
print('audio offsets',[(i,int(s.correlate(y[i*r:(i+1)*r],x[i*r:(i+1)*r]).argmax()-r+1)) for i in (0,10,19,20,30,44,50,60,72)])


