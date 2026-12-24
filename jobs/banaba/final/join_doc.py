import subprocess as sp
from pathlib import Path
ff=str(next((Path.home()/'AppData/Local/CapCut/Apps').glob('*/ffmpeg.exe')))
p=Path('jobs/banaba/final')
v='output/Banaba_documentary_1080p60.mp4'
def run(*args):
 sp.run([ff,'-y','-v','error',*args],check=True)
run('-i',v,'-an','-frames:v','1305','-c:v','copy',p/'partA.mp4')
run('-ss','26.017','-i',v,'-an','-c:v','copy',p/'partB.mp4')
(p/'parts.txt').write_text("file partA.mp4\nduration 21.750000\nfile pan.mp4\nduration 4.283333\nfile partB.mp4\n")
run('-f','concat','-safe','0','-i',p/'parts.txt','-i',v,'-map','0:v','-map','1:a','-c','copy','-movflags','+faststart',p/'smooth.mp4')
