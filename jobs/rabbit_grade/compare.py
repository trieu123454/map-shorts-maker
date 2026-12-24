import cv2 as cv, numpy as np, sys
cv.setNumThreads(2)
short='--short' in sys.argv
src=cv.VideoCapture('output/Rabbit_Fence_Zoom_1080p60.mp4')
out=cv.VideoCapture('output/Rabbit_Grade_20s.mp4' if short else 'output/Rabbit_Fence_Grade_1080p60.mp4')
def frame(cap,t):
 cap.set(cv.CAP_PROP_POS_FRAMES,round(t*60))
 ok,im=cap.read()
 if not ok: raise IOError(t)
 return im
def gray(im):return cv.cvtColor(im,cv.COLOR_BGR2GRAY)
def compare(t):
 old=gray(frame(src,t)[340:1450,35:1045])
 new=gray(frame(out,t)[340:1450,35:1045])
 pts=cv.goodFeaturesToTrack(old,280,.003,20,blockSize=9)
 pts2,st,err=cv.calcOpticalFlowPyrLK(old,new,pts,None,winSize=(21,21),maxLevel=2)
 ok=(st.ravel()==1)&(err.ravel()<10)
 if ok.sum()<10: print(t,'no points');return
 M,inliers=cv.estimateAffinePartial2D(pts[ok],pts2[ok],ransacReprojThreshold=1.2)
 if M is None:print(t,'no match');return
 d=np.linalg.norm((M[:,:2]-np.eye(2))@np.array([[0,0,1000,1000],[0,1100,0,1100]])+M[:,2:3],axis=0)
 print('%5.2f %3d points, map offset up to %.2f px'%(t,inliers.sum(),d.max()),flush=True)
for t in [1.18,3.43,4.71,6.03,9.33,11.72,12.22,25.52,39.52,40.84,42.44,43.93,44.71,49.81,52.04,59.43,61.47,64.23,65.36,66.16,67.55,69.79]:
 if short and t>19:break
 compare(t)
for t,pts in [(17.73,[(177,836),(48,932),(420,1111)]),(45.55,[(694,783),(523,762),(572,816),(567,846),(952,1077)])]:
 if short and t>19:break
 im=frame(out,t)
 print(t,'Skin RGB medians face, hands, arms', [np.median(im[y-6:y+6,x-6:x+6,::-1],axis=(0,1)).astype(int).tolist() for x,y in pts])
src.release();out.release()

