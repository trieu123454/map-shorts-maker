from pathlib import Path
import subprocess as sp,numpy as np,re
from PIL import Image,ImageDraw
ff=str(next((Path.home()/'AppData/Local/CapCut/Apps').glob('*/ffmpeg.exe')))
out=Path("output")
v=out/'Banaba_documentary_1080p60.mp4'
def run(*args):
 r=sp.run([ff,'-hide_banner','-i',str(v),*args],capture_output=True,check=True)
 return r.stdout,r.stderr.decode(errors='replace')
audio,msg=run('-vn','-ac','1','-ar','48000','-f','f32le','-')
print([x.strip()[:165] for x in msg.splitlines() if 'Duration:' in x or 'Stream #0' in x][:3])
a=np.frombuffer(audio,'<f4')
print('audio seconds, peak dB, rms dB',len(a)/48000,20*np.log10(np.max(abs(a))),10*np.log10(np.mean(a*a)))
raw,log=run('-an','-vf','scale=108:192,format=gray,showinfo','-vsync','0','-f','rawvideo','-')
frames=np.frombuffer(raw,np.uint8).reshape(-1,192,108)
pts=np.array([int(x) for x in re.findall(r'pts:\s*(-?\d+) pts_time:',log)])
print('frames',len(frames),'pts count',len(pts),'increments',np.unique(np.diff(pts),return_counts=True))
diff=np.mean(abs(np.diff(frames.astype(np.int16),axis=0)),axis=(1,2))
print('black',sum(frames.mean(axis=(1,2))<5),'repeat',sum(diff==0),'largest changes',[(round((int(i)+1)/60,3),round(float(diff[i]),2)) for i in np.argsort(diff)[-8:]])
for t in [12.1,22.65,25.2,29.5,53.15,62.83,65.38,67.6,75.15,77.75,79.47,81]:
 i=round(t*60)
 print(t,round(float(diff[i-12:i+12].max()),2))
times=[11.98,12.08333,12.1,12.11667,12.24,22.65,25.2,29.36,29.5,29.7,53.1,62.85,65.38,67.61,76.1,78.3,79.9,80.98,81.25,86.3]
filt="select='"+'+'.join('eq(n\\,%d)'%round(t*60)for t in times)+"',scale=216:384"
raw,_=run('-an','-vf',filt,'-vsync','0','-pix_fmt','rgb24','-f','rawvideo','-')
grid=Image.new('RGB',(1080,1536))
for i,x in enumerate(np.frombuffer(raw,np.uint8).reshape(-1,384,216,3)):
 im=Image.fromarray(x);ImageDraw.Draw(im).text((4,5),str(times[i]),fill='white',stroke_width=2,stroke_fill='black')
 grid.paste(im,(216*(i%5),384*(i//5)))
grid.save(out/'Banaba_documentary_check.jpg',quality=94)
grid.thumbnail((675,960));grid.save('jobs/banaba/final/review_doc.jpg')
vo=sp.check_output([ff,'-v','error','-i','output/Banaba_final_EN.wav','-ac','1','-ar','48000','-f','f32le','-'])
b=np.frombuffer(vo,'<f4')
for sec in [1,22,50,75]:
 j=sec*48000
 ref=b[j:j+144000]
 mix=a[j-2400:j+146400]
 size=2**19
 corr=np.fft.irfft(np.fft.rfft(mix,size)*np.conj(np.fft.rfft(ref,size)),size)[:4801]
 k=int(np.argmax(corr))
 print('time',sec,'lag ms',round((k-2400)/48,2),'corr',round(float(np.corrcoef(mix[k:k+len(ref)],ref)[0,1]),3))
