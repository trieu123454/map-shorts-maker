from pathlib import Path
import subprocess as sp
ff=str(next((Path.home()/'AppData/Local/CapCut/Apps').glob('*/ffmpeg.exe')))
p=Path('jobs/banaba/final')
(p/'new_parts.txt').write_text("file new_head.mp4\nduration 73.783333\nfile new_tail.mp4\n")
sp.run([ff,'-v','error','-y','-f','concat','-safe','0','-i',p/'new_parts.txt','-c','copy',p/'new_video.mp4'],check=True)
sp.run(['node','render_upload_tail.mjs',p/'upload.json','--mix-only',p/'new_video.mp4','--out','output/Banaba_upload_1080p60.mp4'],check=True)
src=(p/'verify_doc.py').read_text(encoding='utf-8-sig').replace('Banaba_documentary','Banaba_upload').replace('review_doc.jpg','review_upload.jpg').replace('[12.1,22.65','[73.7833,12.1,22.65')
src=src.replace("run('-vn','-ac','1'","run('-vn','-af','pan=mono|c0=0.5*c0+0.5*c1','-ac','1'")
exec(src)
assert len(pts)==5220 and np.all(np.diff(pts)==256)

