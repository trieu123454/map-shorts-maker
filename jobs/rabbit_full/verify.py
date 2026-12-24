import numpy as np,cv2,soundfile as sf,scipy.signal as s,subprocess,sys,json
v='output/Rabbit_Fence_Final_1080p60.mp4'
cap=cv2.VideoCapture(v)
meta=[cap.get(j) for j in [3,4,5,7]]
print(meta,flush=True)
p=None;black=[];exact=[];frames=[];times=[];i=0;diffs=[]
samples=[1.2,3.48,6.93,9.52,11.93,15.61,19.91,20.51,22.22,24.08,25.66,27.35,30.79,32.57,34.94,37.93,40.02,42.26,43.82,46.18,48.91,51.59,53.27,55.94,57.33,59.98,62.67,64.13,69.81,73.32]
while True:
 ok,a=cap.read()
 if not ok:break
 times.append(cap.get(cv2.CAP_PROP_POS_MSEC))
 if i in [round(t*60) for t in samples]:frames.append(cv2.resize(a,(180,320),interpolation=cv2.INTER_AREA))
 sm=cv2.resize(a,(108,192))
 if sm.mean()<8:black.append(i)
 if p is not None:
  d=cv2.absdiff(sm,prev).mean()
  if d<.15 and np.array_equal(a,p):exact.append(i)
  diffs.append((round(float(d),2),i))
 p=a;prev=sm;i+=1
print('decoded',i,'time delta range',np.min(np.diff(times)),np.max(np.diff(times)),'black',black,'identical',len(exact),exact[:10],'largest changes',sorted(diffs,reverse=True)[:6],flush=True)
if len(frames)==30:cv2.imwrite('jobs/rabbit_full/verify.jpg',np.vstack([np.hstack(frames[j:j+5]) for j in range(0,30,5)]))
x,r=sf.read('jobs/rabbit_full/mix.wav')
y=np.frombuffer(subprocess.check_output([sys.argv[1],'-v','error','-i',v,'-vn','-f','f32le','-']),dtype='<f4')
print('audio offsets',[(i,int(s.correlate(y[i*r:(i+1)*r],x[i*r:(i+1)*r]).argmax()-r+1)) for i in (0,10,19,20,30,44,50,60,72)])
