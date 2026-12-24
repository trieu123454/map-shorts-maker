import cv2 as cv, numpy as np,sys, subprocess, hashlib
cv.setNumThreads(2)
files=['output/Rabbit_Fence_'+key+'_1080p60.mp4' for key in ('Grade','OriginalMap')]
caps=[cv.VideoCapture(path) for path in files]
records=[]
for i in range(746):
 for cap in caps: assert cap.grab()
 if i%6 or 573<i<684:continue
 # Only compare exposed map texture when the lens takes up the middle.
 y0,y1=(35,335) if 315<=i<=573 else (354,1428)
 a,b=[cv.cvtColor(cap.retrieve()[1][y0:y1,30:1050],cv.COLOR_BGR2GRAY) for cap in caps]
 pts=cv.goodFeaturesToTrack(a,190,.003,16,blockSize=7)
 p,st,err=cv.calcOpticalFlowPyrLK(a,b,pts,None,winSize=(23,23),maxLevel=2)
 good=(st.ravel()==1)&(err.ravel()<8)
 if good.sum()<10:continue
 M,inliers=cv.estimateAffinePartial2D(pts[good],p[good],ransacReprojThreshold=1.1)
 if M is None:continue
 movement=np.linalg.norm((M[:,:2]-np.eye(2))@np.array([[0,0,1020,1020],[0,y1-y0,0,y1-y0]])+M[:,2:3],axis=0)
 records.append((i,i/60,inliers.sum(),movement.max()))
for c in caps:c.release()
np.savetxt('jobs/rabbit_restore/locations.tsv',records,fmt='%.4f')
print('Comparison frames',len(records),'largest map shift',max(r[-1] for r in records),'px. Rotation peak frames',records[33:36])
au=[subprocess.check_output([sys.argv[1],'-v','error','-i',path,'-map','0:a:0','-c:a','copy','-f','adts','-']) for path in files]
print('Identical audio packets',au[0]==au[1],len(au[1]),flush=True)
