import concurrent.futures as cf,requests,re,sys,pathlib,html
requests.utils.default_headers.__globals__["default_user_agent"]=lambda: "RabbitFenceShorts/1.0 (educational video; local asset research)"
def get(f):
 try:
  url='https://commons.wikimedia.org/wiki/File:'+f
  p=requests.get(url,timeout=18)
  data=p.text
  pathlib.Path('jobs/rabbit_assets/'+f+'.html').write_text(data,encoding='utf8')
  link=re.search('class="fullImageLink"[^>]*>.*?href="([^"]+)"',data,re.S)
  if not link:print(f,p.status_code,len(data));return
  r=requests.get(link[1].split("?")[0],timeout=30)
  if not r.ok:r=requests.get(re.search('class="fullImageLink".*?src="([^"?]+)',data)[1],timeout=25)
  print(f,r.status_code,len(r.content),re.findall('creativecommons.org/[^" ]{1,45}',data)[:1])
  if r.ok and 'image' in r.headers.get('content-type',''):pathlib.Path('assets/rabbit/photos/'+f).write_bytes(r.content)
 except Exception as e: print(str(e)[:120])
with cf.ThreadPoolExecutor(5) as pool:list(pool.map(get,sys.argv[1:]))
