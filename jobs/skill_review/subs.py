from pathlib import Path
import json, re, numpy as np, difflib,unicodedata
base=Path(__file__).resolve().parent
def read(s):return json.loads((base/s).read_text('utf8'))
data=read('timing.json');words=[w for c in read('words.json')['captions'] for w in c['words']]
def clean(s): return re.sub('[^a-z0-9]','',unicodedata.normalize('NFD',s.lower().replace('đ','d')))
def fmt(frame):
 frames=round(frame*1000/30);mm,ss=divmod(frames,60000)
 return f'00:{mm:02d}:{ss//1000:02d},{ss%1000:03d}'
def cut(text):
 if 'kháng cáo' in text:return ['Nhưng mà không phải lúc nào','kháng cáo thành công cũng là chuyện tốt.']
 if text.startswith('Ở đây mình tách'):return ['Ở đây mình tách riêng ba chuyển động.','Bản đồ, bàn tay cầm kính, và hình bên trong kính.']
 if len(text)<64:return [text]
 def cost(j):
  a,b=text[:j],text[j:].strip()
  return abs(len(b)-len(a))*.43-(12 if re.search('[.!?,]$',a) else 0)-(7 if b.split()[0] in ['để','mà','thì','vẫn','rồi','còn','lại','nhưng','và','hay','nên'] else 0)+(25 if max(len(a),len(b))>65 else 0)
 j=min((n for n,c in enumerate(text) if c==' '),key=cost)
 return [text[:j],text[j+1:]]
subs=[];lines=['# Map Shorts Maker — từ giọng mẫu đến cảnh phim','', 'Video review bằng tiếng Việt · 1920 × 1080 · 30 fps','', 'Giọng dẫn được nhân bản bằng VieNeu-TTS từ mẫu do người làm video cung cấp. Đoạn đối chiếu có nhãn “Giọng gốc” sử dụng lời nói đã tách nhạc. Giao diện minh họa được dựng riêng cho dự án Rabbit Fence.','']
for key,item in data.items():
 start,end=item['start'],item['stop']
 parts=cut(item['text']);observed=[w for w in words if start/30-.06<(w['s']+w['e'])/2<end/30+.06]
 times=[start]
 if len(parts)>1:
  expected=round(start+(end-start)*len(parts[0])/len(item['text']))
  def score(j):
   return sum(difflib.SequenceMatcher(None,clean(t),clean(' '.join(w['w'] for w in ww))).ratio() for t,ww in zip(parts,[observed[:j],observed[j:]]))-.014*abs(observed[j]['s']*30-expected)
  bound=round(observed[max(range(1,len(observed)),key=score)]['s']*30) if len(observed)>1 else expected
  times.append(bound if abs(bound-expected)<10 else expected)
 times.append(min(item['end'],end+5))
 for a,b,t in zip(times,times[1:],parts):
  t=t.replace('giây thứ sáu phẩy ba tư','mốc 6,34 giây').replace('sáu phẩy ba lăm giây','6,35 giây').replace('chữ zoom','chữ “zoom”')
  subs.append([a,b,t])
 label='Giọng gốc' if key=='quote' else 'Giọng AI'
 lines.append('**'+fmt(start)[3:8]+' · '+label+'**  \n'+item['text']+'\n')
(base/'subs.js').write_text('const subs='+json.dumps(subs,ensure_ascii=False)+';','utf8')
Path('output/Review_Map_Shorts_Maker_VI.srt').write_text('\n\n'.join(f'{i+1}\n{fmt(a)} --> {fmt(b)}\n{t}' for i,(a,b,t) in enumerate(subs))+'\n','utf-8-sig')
Path('output/Review_Map_Shorts_Maker_Kich_ban.md').write_text('\n'.join(lines),'utf8')
print(len(subs),len(lines),max(len(row[2]) for row in subs))

