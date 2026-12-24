from cue_audio import *
import csv
a=get('output/Banaba_remix_1080p60.mp4',87)
x=get(p/'scene_fx.wav',87)
b=get('output/Banaba_final_EN.wav',87)
g=get(p/'music.wav',87)
print(len(g))
r=a-b*1.56
if len(g)>=len(r):r-=g[:len(r)]*.073
for row in csv.DictReader((p/'scene_cues.csv').open()):
 if row['sample'] in ('whoosh','whoosh_long','cinematic_whoosh'):
  t=float(row['event_s']);i=int((t-.17)*sr);j=i+int(sr*.34)
  print(t,round(float(np.corrcoef(x[i:j],r[i:j])[0,1]),2))
