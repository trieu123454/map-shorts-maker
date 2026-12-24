from pathlib import Path
import cv2, re
d=Path('jobs/rabbit_restore')
def access_points(raw):
    offsets={}
    slices=0
    for m in re.finditer(b'\x00\x00\x00?\x01',raw):
        k=raw[m.end()]&31
        if k==7:
            assert slices%8==0
            offsets[slices//8]=m.start()
        if k in (1,5):slices+=1
    return offsets
a,b=[Path('jobs',p,'0.h264').read_bytes() for p in ('rabbit_restore','rabbit_polish')]
ka,kb=access_points(a),access_points(b)
assert a[ka[840]:ka[960]]==b[kb[840]:kb[960]]
print('Two seconds of identical encoded frames at join, frames 840..959',flush=True)
src=d/'recovered.h264'
src.write_bytes(a[:ka[840]]+b[kb[840]:])
cap=cv2.VideoCapture(str(src));n=0
while cap.grab():n+=1
cap.release()
assert n==1200,n
print('Recovered',n,flush=True)
from subprocess import run
import sys
enc=(d/'encode.py').read_text()
enc=enc[:enc.index(" src=d/")]+" src=d/'recovered.h264'\n target=d/'a.mp4'\n"+enc[enc.index(" run(['-r'"):]
(d/'encode_recovered.py').write_text(enc)
run([sys.executable,str(d/'encode_recovered.py')],check=True)
