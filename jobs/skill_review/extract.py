from pathlib import Path
import cv2, numpy as np, soundfile as sf, json
p=Path(__file__).parent
cv2.setNumThreads(3)
x,s=sf.read("jobs/rabbit_full/mix.wav")
if x.ndim==2:x=x.mean(1)
x=x[int(5.2*s):int(7.6*s)]
rms=[round(float(np.sqrt(np.mean(a*a))),5) for a in np.array_split(x,252)]
(p/'wave.js').write_text('const wave='+json.dumps(rms))
cap=cv2.VideoCapture('output/Rabbit_Fence_OriginalMap_1080p60.mp4')
for k in range(4408):
 if not cap.grab():raise ValueError(k)
 if k%2:continue
 t=k/60
 if (21<t<38 or 49<t<53.5):continue
 ok,frame=cap.retrieve()
 if not ok:raise ValueError(k)
 img=cv2.resize(frame,(720,1280),interpolation=cv2.INTER_AREA)
 cv2.imwrite(str(p/'media'/('f%d.jpg'%(k//2))),img,[cv2.IMWRITE_JPEG_QUALITY,94])
cap.release()
print('complete')
