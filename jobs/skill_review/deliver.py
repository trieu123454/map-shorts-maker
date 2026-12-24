from pathlib import Path
import subprocess, sys,json,time
import numpy as np,soundfile as sf,cv2,scipy.signal as sg
import imageio_ffmpeg
cv2.setNumThreads(3)
root=Path(__file__).resolve().parent
ff=imageio_ffmpeg.get_ffmpeg_exe()
timeline=json.loads((root/'timing.json').read_text('utf8'));n=timeline['close']['end']
def run(cmd):
 subprocess.run([ff,'-loglevel','error','-y']+list(map(str,cmd)),check=True)
def test(path,N):
 c=cv2.VideoCapture(str(path));meta=[round(c.get(i),3)for i in (3,4,5,7)]
 print(path.name,meta,flush=True)
 if meta[2]!=30 or meta[3]!=N or meta[0]!=1920 or meta[1]!=1080:raise ValueError('metadata')
 c.release()
caps=root/'capture'
files=[caps/('part'+str(k)+'.mp4')for k in [0,1239,1908]]
for p,length in zip(files,[1239,669,n-1908]):test(p,length)
(caps/'list.txt').write_text(''.join("file '"+f.name+"'\n"for f in files))
logfile=caps/'timing.txt' if (caps/'timing.txt').exists() else caps/'log1.txt'
log=logfile.read_text('utf-16' if logfile.read_bytes().startswith(b'\xff\xfe') else 'utf8')
if not ('5.85' in log and '6.35' in log):raise ValueError('check demo '+log)
target=Path('output/Review_Map_Shorts_Maker_1080p.mp4')
run(['-f','concat','-safe',0,'-i',caps/'list.txt','-i',root/'audio/final.wav','-map','0:v:0','-map','1:a:0','-c:v','copy','-video_track_timescale','30000','-c:a','aac','-ar','48000','-b:a','192k','-metadata','title=Map Shorts Maker | Dựng video bản đồ và nhân giọng','-metadata:s:a:0','language=vie','-movflags','+faststart',target])
test(target,n)
cap=cv2.VideoCapture(str(target))
moments=[.93,3.3,6.39,9.06,12.7,16.4,19,22.3,25.5,28.15,31.66,34.76,39.2,44.12,46.65,50.8,54.59,56.3,60.18,62.45,63.4,65.97,69.67,72.6,75.33,78.36,81.3,85.48]
idx=[round(30*v) for v in moments];frames=[];times=[];i=0;black=[];last=None;holds=[];count=0
while True:
 ok,x=cap.read()
 if not ok:break
 if i in idx:frames.append(cv2.resize(x,(396,223),interpolation=cv2.INTER_AREA))
 if i in [1651,1807,1889,2187]:cv2.imwrite(str(root/('proof'+str(i)+'.jpg')),x,[cv2.IMWRITE_JPEG_QUALITY,96])
 y=x[::11,::11]
 if np.mean(y)<7:black.append(i)
 if last is not None and cv2.absdiff(y,last).max()<3:count+=1
 else:
  if count>8:holds.append((i-count,count))
  count=0
 last=y.copy()
 times.append(cap.get(cv2.CAP_PROP_POS_MSEC))
 i+=1
cap.release()
delta=np.diff(times)
print('frames',i,'black',black,'frame ms',min(delta),max(delta),'still screen holds',holds,flush=True)
assert len(frames)==len(idx) and not black and i==n and max(abs(delta-1000/30))<.15
cv2.imwrite(str(root/'review.jpg'),np.vstack([np.hstack(frames[j:j+4])for j in range(0,len(frames),4)]),[cv2.IMWRITE_JPEG_QUALITY,95])
x,sr=sf.read(root/'audio/final.wav')
z=np.frombuffer(subprocess.check_output([ff,'-v','error','-i',str(target),'-vn','-f','f32le','-']),dtype='<f4')
offsets=[int(sg.correlate(z[j*sr:(j+1)*sr],x[j*sr:(j+1)*sr]).argmax()-sr+1) for j in (1,8,16,24,28,31,39,48,56,63,68,78,85)]
print('offsets',offsets,'peak dB',20*np.log10(max(abs(z))),'audio sec',len(z)/sr,flush=True)
assert max(abs(k) for k in offsets)<100 and abs(len(z)/sr-n/30)<.05
print('QA passed',flush=True)

