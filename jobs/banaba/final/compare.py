from cue_audio import *
from PIL import Image
ref=next((Path.home()/'Downloads').glob('*jW0QR07SykY*(1).mp4'))
v='output/Banaba_smooth_1080p60.mp4'
def read(f,t,n,w):
 return np.frombuffer(sp.check_output([ff,'-v','error','-ss',str(t),'-i',str(f),'-frames:v',str(n),'-vf',f'scale={w}:-1','-pix_fmt','rgb24','-f','rawvideo','-']),'u1').reshape(n,-1,w,3)
def grid(x,n,name):
 Image.fromarray(np.vstack([np.hstack(i) for i in np.split(x,n)])).save(p/(name+'.png'))
x=read(v,45,270,180)
grid(x[[0,60,96,102,108,120,150,156,162,168,174,180,186,192,198,204]],2,'switch')
d=np.abs(np.diff(x[:,60:260].astype('i2'),axis=0)).mean((1,2,3))
print([(round(45+i/60,2),round(d[i:i+6].mean(),2)) for i in range(84,216,6)])
grid(read(ref,39,330,144)[::30],1,'nauru')
