from pathlib import Path
import cv2,os,subprocess,json, numpy as np,soundfile as sf,imageio_ffmpeg as iff
from scipy.signal import correlate
p=Path(__file__).parent;d=json.loads((p/'timing.json').read_text('utf8'));ff=iff.get_ffmpeg_exe()
x,s=sf.read(p/'audio/final.wav')
for k,left,right in [('freeze',.167,.095),('hook',.185,.036),('oops',.177,.045),('close',.15,.015)]:
 b=d[k]['stop']/30
 l=int((b-left)*s);r=int((b-right)*s)
 x[l:r]*=np.cos(np.linspace(0,np.pi/2,r-l))**2;x[r:int(b*s)]=0
master=p/'audio/mix_clean.wav'
sf.write(master,x,s,subtype='PCM_24')
def buf(file,args):
 return subprocess.check_output([ff,'-loglevel','error','-i',str(file)]+args+['-'])
for name in ['1080p','Nhom_720p']:
 v=Path('output')/('Review_Map_Shorts_Maker_'+name+'.mp4');tmp=p/(name+'.mp4')
 subprocess.run([ff,'-v','error','-y','-i',str(v),'-i',str(master),'-map','0:v:0','-map','1:a:0','-c:v','copy','-video_track_timescale','30000','-c:a','aac','-b:a','192k','-metadata:s:a:0','language=vie','-movflags','+faststart',str(tmp)],check=True)
 arg=['-map','0:v:0','-c:v','copy','-f','h264']
 assert buf(v,arg)==buf(tmp,arg)
 z=np.frombuffer(buf(tmp,['-vn','-f','f32le']),dtype='<f4')
 offsets=[int(correlate(z[j*s:(j+1)*s],x[j*s:(j+1)*s]).argmax()-s+1)for j in (1,8,16,24,28,31,39,48,56,63,68,78,85)]
 assert abs(len(z)/s-2641/30)<.04 and max(abs(k)for k in offsets)==0
 cap=cv2.VideoCapture(str(tmp));assert round(cap.get(7))==2641;cap.release()
 tmp.replace(v);print(name,v.stat().st_size,'bytes',20*np.log10(max(abs(z))),'dB',offsets)

