from hq_main import *
from cue_audio import ff
section('hqComplete',2377,2487,factor=4/3)
(p/'finish_island.txt').write_text('file recovered.mp4\nduration 10.266667\nfile hqComplete.mp4\n')
sp.run([ff,'-v','error','-y','-f','concat','-safe','0','-i',p/'finish_island.txt','-c','copy',p/'hqIslandC.mp4'],check=True)
