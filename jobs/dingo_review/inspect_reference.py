import csv, json, math
from pathlib import Path
import cv2
import numpy as np
from PIL import Image, ImageDraw, ImageFont

ROOT=Path(__file__).resolve().parent
SRC=Path('references/dingo.mp4')
cap=cv2.VideoCapture(str(SRC))
fps=cap.get(cv2.CAP_PROP_FPS)
declared=int(cap.get(cv2.CAP_PROP_FRAME_COUNT))
font=ImageFont.truetype(r'C:\Windows\Fonts\arial.ttf',17)
shots=[]
rows=[]
prev=None
idx=0
contact=[]
while True:
    ok, frame=cap.read()
    if not ok: break
    gray=cv2.cvtColor(cv2.resize(frame,(108,192),interpolation=cv2.INTER_AREA),cv2.COLOR_BGR2GRAY)
    delta=float(np.abs(gray.astype(np.int16)-prev.astype(np.int16)).mean()) if prev is not None else 0.
    rows.append({'frame_0':idx,'time_s':round(idx/fps,6),'mean_luma':round(float(gray.mean()),4),'black_fraction':round(float((gray<8).mean()),4),'delta_mean':round(delta,4)})
    if idx%15==0:
        thumb=Image.fromarray(cv2.cvtColor(cv2.resize(frame,(216,384),interpolation=cv2.INTER_AREA),cv2.COLOR_BGR2RGB))
        tile=Image.new('RGB',(216,410),'#13212c')
        tile.paste(thumb,(0,26))
        ImageDraw.Draw(tile).text((5,4),f'F{idx:04d}  {idx/fps:05.2f}s',font=font,fill='white')
        contact.append(tile)
    prev=gray
    idx+=1
cap.release()
for p in range(math.ceil(len(contact)/24)):
    batch=contact[p*24:(p+1)*24]
    sheet=Image.new('RGB',(216*6,410*4),'#13212c')
    for j,tile in enumerate(batch): sheet.paste(tile,((j%6)*216,(j//6)*410))
    sheet.save(ROOT/f'overview_{p+1:02d}.jpg',quality=88)
with (ROOT/'frames.csv').open('w',newline='',encoding='utf-8-sig') as f:
    w=csv.DictWriter(f,fieldnames=list(rows[0]));w.writeheader();w.writerows(rows)
summary={'source':str(SRC),'fps':fps,'declared_frames':declared,'decoded_frames':idx,'video_seconds':idx/fps,'black_frames_under_threshold':[r['frame_0'] for r in rows if r['black_fraction']>.98], 'nearly_static_pairs':[r['frame_0'] for r in rows[1:] if r['delta_mean']<.015], 'largest_changes':sorted(rows[1:],key=lambda r:r['delta_mean'],reverse=True)[:35]}
(ROOT/'metrics.json').write_text(json.dumps(summary,indent=2),encoding='utf-8')
print(json.dumps(summary,indent=2))
