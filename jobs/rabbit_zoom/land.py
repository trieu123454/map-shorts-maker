import math,requests,pathlib,concurrent.futures
def tile(a):
 x,y=a
 u=f'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'
 try:
  b=requests.get(u,timeout=8)
  if b.ok:pathlib.Path(f'jobs/rabbit_zoom/{x-x0}_{y-y0}.jpg').write_bytes(b.content)
  else:print(b.status_code)
 except: print("failed")
z=15
x0=int((119.78+180)*2**z/360)-3
y0=int((1-math.asinh(math.tan(math.radians(-28.18)))/math.pi)*2**(z-1))-3
with concurrent.futures.ThreadPoolExecutor(8) as pool:list(pool.map(tile,[(x0+x,y0+y) for x in range(7) for y in range(7)]))
