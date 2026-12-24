from cue_audio import *
v='output/Banaba_remix_1080p60.mp4'
out='output/Banaba_smooth_1080p60.mp4'
def run(*args):sp.run([ff,'-v','error','-y',*args],check=True)
run('-ss','8.55','-i',v,'-an','-c','copy',p/'rest425.mp4')
(p/'splice425.txt').write_text('file intro425.mp4\nduration 7.083333\nfile rest425.mp4\n')
run('-f','concat','-safe','0','-i',p/'splice425.txt','-i',v,'-filter_complex','[1:a]asplit=3[a][b][c];[a]atrim=end=5.91[x];[b]atrim=start=6.79:end=7.65,asetpts=PTS-STARTPTS[y];[c]atrim=start=8.18,asetpts=PTS-STARTPTS[z];[x][y]acrossfade=d=0.02[m];[m][z]acrossfade=d=0.02[o]','-map','0:v','-map','[o]','-c:v','copy','-c:a','aac','-b:a','192k','-movflags','+faststart',out)
