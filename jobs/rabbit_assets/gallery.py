from pathlib import Path
from bs4 import BeautifulSoup
import html
root=Path('assets/rabbit')
sources=['Rabbit Fence | Wikimedia Commons | Original files, no edits. Preview images scaled to fit.','Ảnh hàng rào số 1 chụp năm 1926. Hình Barwon Park chỉ tham khảo kiến trúc, không dùng làm cảnh năm 1859.','']
for p in sorted((root/'photos').iterdir()):
 s=BeautifulSoup(Path('jobs/rabbit_assets/'+p.name+'.html').read_bytes(),'html.parser')
 lic=s.select_one('.licensetpl_short').get_text(strip=True)
 if lic.startswith('CC '):lic+=' https://creativecommons.org/licenses/'+lic.split()[1].lower()+'/'+lic.split()[2]+'/'
 sources.extend([p.name+' — '+s.select_one('#fileinfotpl_aut + td').get_text(' ',strip=True)+' — '+lic,'https://commons.wikimedia.org/wiki/File:'+p.name,''])
(root/'Credits.txt').write_text('\n'.join(sources),encoding='utf-8-sig')
doc="""<!doctype html><html lang=vi><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><title>Rabbit Fence</title><style>body{background:#182323;color:#fff4dd;font:18px system-ui;margin:4% auto;padding:0 3%;max-width:1180px}a{color:#ffd37b}section{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:18px}article{position:relative;aspect-ratio:4/5;background-size:cover;background-position:center;border-radius:18px;overflow:hidden}article img{position:absolute;filter:drop-shadow(0 4px 3px #24150665)}article b{position:absolute;top:0;left:0;right:0;padding:6%;background:linear-gradient(#14130fcf,transparent);height:22%}small{color:#fac36f;letter-spacing:3px}</style><small>AUSTRALIA &nbsp; / &nbsp; RABBIT FENCE</small><h1>Ba cảnh ghép thử</h1><section>"""
for title,bg,parts in [('Vừa nhắc đến thỏ…','34.',[('bunny_wink',24,5,52)]),('Bữa trưa miễn phí','Wheatbelt',[('crew_furious',4,23,40),('bunny_eat',49,5,47)]),('Ai ở nhầm bên hàng rào?','Rabbit-proof',[('crew_stunned',6,35,39),('props_fence',-4,15,62),('bunny_laugh',50,2,46)])]:
 doc+=f"""<article style="background-image:url('{next((root/'photos').glob(bg+'*')).relative_to(root).as_posix()}')"><b>{title}</b>"""
 for tag,x,y,w in parts:
  assert (root/f'png/{tag}.png').exists()
  doc+=f'<img src="png/{tag}.png" style="left:{x}%;bottom:{y}%;width:{w}%">'
 doc+='</article>'
doc+='</section><p>Minh họa bố cục. Ảnh hàng rào chụp năm 1926. <a href="Credits.txt">Tác giả và nguồn ảnh</a></p><h2>Bộ ảnh rời</h2>'
for group in ['photos','png']:
 doc+='<section>'
 for p in sorted((root/group).iterdir()):
  path=p.relative_to(root).as_posix()
  doc+=f'<a href="{path}"><img style="width:100%;height:220px;object-fit:contain;background:#fff1dc;border-radius:12px" src="{path}" alt="{p.stem}"></a>'
 doc+='</section>'
(root/'Xem.html').write_text(doc+'</html>',encoding='utf8')
