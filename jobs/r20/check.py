import cv2,numpy as np
from pathlib import Path
v=cv2.VideoCapture('output/Rabbit_Fence_20s.mp4')
print(v.get(5),v.get(3),v.get(4),v.get(7))
previous=None;exact=[];pr=None;nums=[];black=[];still=[];arr=[];i=0
while True:
 ok,b=v.read()
 if not ok:break
 if i in [45,177,205,283,401,465,516,564,644,702,764,827,882,935,1040,1150]:arr.append(cv2.resize(b,(270,480),interpolation=cv2.INTER_AREA))
 a=cv2.resize(b,(108,192),interpolation=cv2.INTER_AREA)
 if a.mean()<10:black.append(i)
 if pr is not None:
  diff=cv2.absdiff(a,pr).mean();nums.append(diff)
  if diff<.08 and np.array_equal(b,previous):exact.append(i)
  if diff<.08:still.append((i,round(float(diff),3)))
 pr=a;previous=b;i+=1
print('exact',exact);print('frames',i,'black',black[:20],'near-duplicates',len(still),still[:20],'peak differences',sorted(enumerate(nums,1),key=lambda x:-x[1])[:5])
cv2.imwrite('jobs/r20/final.jpg',np.vstack([np.hstack(arr[j:j+4]) for j in range(0,16,4)]))

