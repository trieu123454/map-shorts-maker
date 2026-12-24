from pathlib import Path
import json
import av,cv2,numpy as np
from PIL import Image,ImageDraw,ImageFont
ROOT=Path(__file__).resolve().parent
SRC=Path(json.loads((ROOT/'metrics.json').read_text())['source'])

font=ImageFont.truetype(r'C:\Windows\Fonts\arial.ttf',16)
ranges=[(1.3,2.2),(6.0,7.2),(7.8,8.7),(10.4,11.8),(17.7,18.5),(22.3,23.5),(27.5,28.5),(31.1,31.9),(34.5,35.3),(51.7,52.6),(56.3,57.2)]
cap=cv2.VideoCapture(str(SRC))
for k,(a,b) in enumerate(ranges,1):
    indices=list(range(round(a*30),round(b*30)+1,3))
    sheet=Image.new('RGB',(216*6,410*((len(indices)+5)//6)),'#13212c')
    for j,index in enumerate(indices):
        cap.set(cv2.CAP_PROP_POS_FRAMES,index)
        ok,fr=cap.read()
        if not ok:raise RuntimeError(index)
        thumb=Image.fromarray(cv2.cvtColor(cv2.resize(fr,(216,384),interpolation=cv2.INTER_AREA),cv2.COLOR_BGR2RGB))
        x,y=(j%6)*216,(j//6)*410
        sheet.paste(thumb,(x,y+26))
        ImageDraw.Draw(sheet).text((x+5,y+4),f'F{index:04d}  {index/30:.2f}s',font=font,fill='white')
    sheet.save(ROOT/f'detail_{k:02d}.jpg',quality=88)
cap.release()
with av.open(str(SRC)) as container:
    times=[float(f.pts*f.time_base) for f in container.decode(video=0)]
diff=np.diff(times)
result={'frames':len(times),'start_pts_s':times[0],'last_pts_s':times[-1],'min_interval_s':float(diff.min()),'max_interval_s':float(diff.max()),'intervals_outside_1_over_30':int(np.sum(np.abs(diff-1/30)>.00001))}
(ROOT/'timing.json').write_text(json.dumps(result,indent=2),encoding='utf-8')
print(json.dumps(result))
