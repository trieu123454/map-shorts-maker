from cue_audio import *
from PIL import Image
v='output/Banaba_smooth_1080p60.mp4'
x=np.frombuffer(sp.check_output([ff,'-v','error','-i',v,'-frames:v','480','-vf','scale=144:256','-pix_fmt','rgb24','-f','rawvideo','-']),'u1').reshape(-1,256,144,3)
d=np.abs(np.diff(x.astype('i2'),axis=0)).mean((1,2,3))
print(d.min(),d[422:428])
Image.fromarray(np.hstack(x[[0,50,108,200,288,360,375,424,425,442]])).save(p/'introcheck.jpg')
a=get(v,11);b=get('output/Banaba_remix_1080p60.mp4',13)
for i,j,r in [(0,5,0),(6,6.6,.9),(7,10,1.45)]:
 print(np.corrcoef(a[int(i*sr):int(j*sr)],b[round((i+r)*sr):round((j+r)*sr)])[0,1])
