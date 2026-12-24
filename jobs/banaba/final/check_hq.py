from cue_audio import *
from PIL import Image
def sample(v,t,n,w):
 raw=sp.check_output([ff,'-v','error','-ss',str(t),'-i',v,'-frames:v',str(n),'-vf',f'scale={w}:-1','-pix_fmt','rgb24','-f','rawvideo','-'])
 return np.frombuffer(raw,'u1').reshape(n,-1,w,3)
files=['output/Banaba_smooth_1080p60.mp4',p/'compareB.mp4',p/'compareC.mp4']
def check(v,offset):
 x=sample(v,offset+6,180,180)
 d=np.abs(np.diff(x[:,65:245].astype('i2'),axis=0)).mean((1,2,3))
 print(v,'min max',round(d.min(),3),round(d.max(),3),np.round([d[i:i+12].mean() for i in range(0,179,12)],2))
 return np.vstack([sample(v,offset+t,1,1080)[0,y:y+300,220:680] for t,y in [(4.45,970),(7.48,870),(8.39,980)]])
if __name__=='__main__':
 imgs=[check(v,0 if i else 40) for i,v in enumerate(files) if Path(v).exists()]
 Image.fromarray(np.hstack(imgs)).save(p/'detail_check.png')
