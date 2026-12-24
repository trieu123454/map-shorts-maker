# Track visible terrain over adjacent frames independently of text and foreground.
import sys, numpy as np, cv2 as cv
cv.setNumThreads(2)
cap=cv.VideoCapture(sys.argv[1])
last=None; rec=[]
for i in range(0,732):
 ok,f=cap.read()
 if not ok: raise RuntimeError(i)
 t=i/60
 if t<2.5:continue
 small=cv.resize(f[350:1430],(360,360),interpolation=cv.INTER_AREA)
 gray=cv.cvtColor(small,cv.COLOR_BGR2GRAY)
 if last is not None:
  if 5.27<t<6.42:
   mask=np.zeros_like(gray);mask[:122,:]=255;mask[:188,:76]=255
  elif 7.7<t<10.61:
   mask=np.zeros_like(gray);cv.circle(mask,(173,156),99,255,-1)
  else: mask=None
  x=cv.goodFeaturesToTrack(last,210,.002,10,mask=mask)
  y,ok,e=cv.calcOpticalFlowPyrLK(last,gray,x,None,winSize=(21,21),maxLevel=3)
  good=(ok.flatten()>0)&(e.flatten()<25)
  if good.sum()>12:
   M,inliers=cv.estimateAffinePartial2D(x[good],y[good],ransacReprojThreshold=1.5)
   if M is not None:
    a,b=M[0,:2]
    delta=M@np.array([180,180,1])-np.array([180,180])
    rec.append([t,np.rad2deg(np.arctan2(b,a)),100*(np.hypot(a,b)-1),delta[0]*3,delta[1]*3,inliers.sum()])
 last=gray
cap.release()
a=np.array(rec)
for name,l,r,col in [('rotation deg/frame',2.65,4.25,1),('map zoom pct/frame',5.36,6.26,2),('pan px/frame',8.00,9.18,3),('fence zoom pct/frame',9.49,10.51,2)]:
 x=a[(a[:,0]>=l)&(a[:,0]<=r)]
 v=x[:,col]
 print(name,'frames tracked',len(v),'min %.3f max %.3f 95%% abs %.3f, peak delta %.3f'%(min(v),max(v),np.percentile(abs(v),95),max(abs(np.diff(v)))),'sum %.3f'%v.sum())
np.savetxt(sys.argv[2],a,fmt='%.4f')

