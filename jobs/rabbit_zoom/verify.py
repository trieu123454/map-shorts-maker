import numpy as np,cv2,soundfile as sf,scipy.signal as s,subprocess,sys,json
v='output/Rabbit_Fence_Zoom_1080p60.mp4'
cap=cv2.VideoCapture(v)
meta=[cap.get(j) for j in [3,4,5,7]]
print(meta,flush=True)
p=None;black=[];exact=[];frames=[];times=[];i=0;diffs=[]
samples=[1.3,2.93,3.34,3.78,5.98,6.34,7.45,7.61,8.18,8.38,8.65,8.98,9.48,9.94,10.15,10.39,10.69,11.05,11.61,12.17,20.1,43.99,58.16,60.3,62.84,65.28,66.02,67.2,69.4,72.81]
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
if len(frames)==30:cv2.imwrite('jobs/rabbit_zoom/verify.jpg',np.vstack([np.hstack(frames[j:j+5]) for j in range(0,30,5)]))
x,r=sf.read('jobs/rabbit_full/mix.wav')
y=np.frombuffer(subprocess.check_output([sys.argv[1],'-v','error','-i',v,'-vn','-f','f32le','-']),dtype='<f4')
print('audio offsets',[(i,int(s.correlate(y[i*r:(i+1)*r],x[i*r:(i+1)*r]).argmax()-r+1)) for i in (0,10,19,20,30,44,50,60,72)])

