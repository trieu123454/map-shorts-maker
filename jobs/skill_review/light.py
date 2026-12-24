from pathlib import Path
import sys,subprocess,imageio_ffmpeg,cv2
p=Path('output');root=Path(__file__).parent
inp=p/'Review_Map_Shorts_Maker_1080p.mp4'
out=p/'Review_Map_Shorts_Maker_Nhom_720p.mp4'
ff=imageio_ffmpeg.get_ffmpeg_exe()
def run(args):subprocess.run([ff,'-hide_banner','-loglevel','error','-y']+list(map(str,args)),check=True)
run(['-i',inp,'-vf','scale=1280:720:flags=lanczos','-c:v','libx264','-preset','veryfast','-threads',5,'-crf',21,'-maxrate','2300k','-bufsize','3600k','-pix_fmt','yuv420p','-c:a','copy','-movflags','+faststart',out])
cap=cv2.VideoCapture(str(out)); assert (round(cap.get(3)),round(cap.get(4)),round(cap.get(5)))==(1280,720,30)
n=0
while cap.grab():n+=1
cap.release()
assert n==2641,n
print('720p',n,'frames',out.stat().st_size,flush=True)
run(['-ss',54.92,'-i',out,'-frames:v',1,'-q:v',2,root/'phone.jpg'])
run(['-ss',9.21,'-i',inp,'-frames:v',1,'-q:v',2,root/'title.jpg'])

