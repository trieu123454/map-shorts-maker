import json,subprocess,time
from pathlib import Path
import imageio_ffmpeg,cv2,numpy as np
p=Path(__file__).parent
out=Path('output')
tl=json.loads((p/'timing.json').read_text('utf8'))
ff=imageio_ffmpeg.get_ffmpeg_exe()
def stamp(f):
 ms=round(f*1000/30)
 return f'00:{ms//60000:02}:{ms//1000%60:02},{ms%1000:03}'
srt=[];md=['# Review Map Shorts Maker','', '00:00 – 00:09  Mở bằng đoạn Rabbit không tiếng.','']
for k,d in tl.items():
 a,b=d['start'],d['stop']
 md.append('**'+stamp(a)[3:8]+'**  '+d['text']+'\n')
 words=d['text'].split()
 m=(len(words)+9)//10
 for i in range(m):
  t1,t2=[round(a+(b-a)*j/m) for j in (i,i+1)]
  s=' '.join(words[int((i*len(words)/m)+.5):int(((i+1)*len(words)/m)+.5)])
  srt.append(str(len(srt)+1)+'\n'+stamp(t1)+' --> '+stamp(t2)+'\n'+s+'\n')
(out/'Review_Trang_VI.srt').write_text('\n'.join(srt),'utf-8-sig')
(out/'Review_Trang.md').write_text('\n'.join(md),'utf8')
while not (p/'capture/part0.finished').exists():
 if not (p/'capture/part0.active').exists():raise Exception('Check renderer')
 time.sleep(2)
def run(args):
 subprocess.run([ff,'-nostdin','-loglevel','error','-y']+list(map(str,args)),check=True)
v=out/'Review_Trang_1080p.mp4';small=out/'Review_Trang_720p.mp4'
opts=['-pix_fmt','yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-movflags','+faststart','-preset','veryfast','-threads','8','-c:v','libx264']
run(['-i',p/'capture/part0.mp4','-i',p/'capture/part2021.mp4','-i',p/'audio/final.wav','-filter_complex','[0:v]split=2[a][b];[a]trim=end_frame=2021,setpts=PTS-STARTPTS[x];[b]trim=start_frame=2110,setpts=PTS-STARTPTS[z];[x][1:v][z]concat=n=3:v=1:a=0,setpts=N/(30*TB)[v]','-map','[v]','-map','2:a','-r','30','-crf','16','-c:a','aac','-b:a','192k',*opts,v])
print('1080 ready',flush=True)
run(['-i',v,'-vf','scale=1280:720:flags=lanczos','-crf','22','-c:a','copy',*opts,small])
for path in [v,small]:
 x=subprocess.check_output([ff,'-v','error','-i',str(path),'-vf','scale=160:90,format=gray','-f','rawvideo','-'])
 X=np.frombuffer(x,np.uint8).reshape(-1,90,160)
 y=subprocess.check_output([ff,'-v','error','-i',str(path),'-vn','-ar','16000','-ac','1','-f','f32le','-'])
 Y=np.frombuffer(y,'<f4')
 print(path,path.stat().st_size,X.shape,'min contrast',X.std((1,2)).min(),'audio',len(Y)/16000,'intro',abs(Y[:144000]).max(),'peak',abs(Y).max(),flush=True)
 assert len(X)==2560 and X.std((1,2)).min()>8 and abs(Y[:144000]).max()<.001
cap=cv2.VideoCapture(str(v))
frames=[]
for n in [140,303,749,1040,1510,2077,2185,2490]:
 cap.set(1,n);frames.append(cv2.resize(cap.read()[1],(408,230),interpolation=cv2.INTER_AREA))
cv2.imwrite(str(p/'check.jpg'),np.vstack([np.hstack(frames[i:i+2]) for i in range(0,8,2)]))
