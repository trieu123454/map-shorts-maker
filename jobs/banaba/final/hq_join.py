from cue_audio import *
import sys
choice=sys.argv[1]
parts=['hqIntro','hqOffice','pan','hqBridge','hqIsland'+choice,'compare'+choice,'hqEnd'+choice]
counts=[425,793,256,200,726,780,1953]
def count(v):
 b=v.read_bytes();i=b.find(b'stsz')
 return int.from_bytes(b[i+12:i+16],'big')
args=[]
for name,n in zip(parts,counts):
 f=p/(name+'.mp4')
 assert count(f)==n,(name,count(f))
 args+=['-i',f]
out=Path('output/Banaba_HQ_1080p60.mp4')
src=p/'hq_master.m4a'
filtergraph=''.join(f'[{i}:v]setsar=1,settb=1/60,setpts=N[v{i}];' for i in range(7))+''.join(f'[v{i}]' for i in range(7))+'concat=n=7:v=1:a=0,settb=1/60,setpts=N,unsharp=5:5:0.28:3:3:0[v]'
sp.run([ff,'-v','error','-y',*args,'-i',src,'-filter_complex',filtergraph,'-map','[v]','-map','7:a','-c:v','h264_qsv','-global_quality','15','-r','60','-pix_fmt','yuv420p','-c:a','copy','-movflags','+faststart',out],check=True)
assert count(out)==5133

