from pathlib import Path
import subprocess, time,sys
import imageio_ffmpeg
d=Path('jobs/rabbit_restore')
ff=imageio_ffmpeg.get_ffmpeg_exe()
def run(args):
 print('run',args[-1],flush=True)
 subprocess.run([ff,'-hide_banner','-loglevel','error','-y']+args,check=True)
for idx,start,end in [('a',0,1200)]:
 src=d/f'{start}.h264'
 target=d/(idx+'.mp4')
 if target.exists() and (not src.exists() or target.stat().st_mtime>src.stat().st_mtime): continue
 for attempt in range(540):
  if src.exists() and (d/f'{idx}.log').exists() and str(((end-1)//120)*120) in (d/f'{idx}.log').read_text(encoding='utf-16' if (d/f'{idx}.log').read_bytes()[:2]==b'\xff\xfe' else 'utf8',errors='ignore').split() and time.time()-src.stat().st_mtime>4:break
  time.sleep(3)
 else:raise RuntimeError('render incomplete')
 run(['-r','60','-i',str(src),'-an','-filter_threads','3','-vf',"settb=1/60000,setpts=N*1000,lutyuv=u='val+0.105*max(128-val,0)':v='128+(val-128)*0.98',eq=contrast=1.013:brightness=0.003,cas=strength=0.36:planes=1",'-fps_mode','passthrough','-c:v','libx264','-threads','7','-preset','veryfast','-crf','14','-maxrate','44M','-bufsize','88M','-g','120','-bf','0','-pix_fmt','yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','iec61966-2-1','-video_track_timescale','60000',str(target)])
 import cv2
 cap=cv2.VideoCapture(str(target));n=cap.get(7);print(idx,'frames',n,cap.get(5),flush=True);cap.release()
 if int(n)!=end-start:raise RuntimeError(n)
 if idx=='a':run(['-i',str(target),'-i','jobs/rabbit_full/mix.wav','-t','20','-map','0:v','-map','1:a','-c:v','copy','-c:a','aac','-b:a','192k','-movflags','+faststart','output/Rabbit_OriginalMap_20s.mp4'])
(d/'concat.txt').write_text("file 'a.mp4'\nfile '../rabbit_polish/b.mp4'\nfile '../rabbit_polish/c.mp4'\n")
run(['-f','concat','-safe','0','-i',str(d/'concat.txt'),'-i','jobs/rabbit_full/mix.wav','-map','0:v','-map','1:a','-c:v','copy','-bsf:v','setts=pts=N*1000:dts=N*1000:duration=1000:time_base=1/60000','-video_track_timescale','60000','-c:a','aac','-b:a','192k','-movflags','+faststart','output/Rabbit_Fence_OriginalMap_1080p60.mp4'])

