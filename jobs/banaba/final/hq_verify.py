from check_hq import *
import re
v=Path('output/Banaba_HQ_1080p60.mp4')
def audio(f):
 return sp.check_output([ff,'-v','error','-i',f,'-map','0:a','-c','copy','-f','adts','-'])
assert audio(v)==audio(p/'hq_master.m4a')
r=sp.run([ff,'-hide_banner','-i',v,'-an','-vf','scale=108:192,format=gray,showinfo','-vsync','0','-f','rawvideo','-'],capture_output=True,check=True)
log=r.stderr.decode(errors='replace')
print([s for s in log.splitlines() if 'Duration:' in s or 'Stream #0:0' in s][:2])
pts=np.array([int(i) for i in re.findall(r'pts:\s*(-?\d+) pts_time:',log)])
frames=np.frombuffer(r.stdout,'u1').reshape(-1,192,108)
d=np.abs(np.diff(frames.astype('i2'),axis=0)).mean((1,2))
print(len(pts),np.unique(np.diff(pts),return_counts=True),'dark',sum(frames.mean((1,2))<5),'duplicate',np.where(d==0)[0][:30])
assert len(pts)==len(frames)==5133 and len(set(np.diff(pts)))==1
for i in [425,1218,1474,1674,2400,2802,2896,3180]:
 print(i,np.round(d[i-3:i+3],2))
indexes=[0,90,380,424,425,800,1217,1218,1473,1474,1673,1674,1960,2300,2555,2802,2845,2896,2910,3180,3420,3790,4010,4300,4560,4700,4880,5132]
Image.fromarray(np.vstack([np.hstack(row) for row in np.split(frames[indexes],4)])).save(p/'hq_review.png')
check(v,40)
