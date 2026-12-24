import requests,sys,concurrent.futures as cf
from bs4 import BeautifulSoup
def get(c):
 s=BeautifulSoup(requests.get('https://commons.wikimedia.org/wiki/Category:'+c,headers={'User-Agent':'RabbitFenceShorts/1.0 (educational video; local asset research)'},timeout=15).content,'html.parser')
 print(c,[a.get('title','')[5:] for a in s.select('.gallerytext a') if any(k in a.get('title','').lower() for k in sys.argv[2].split(','))][:30])
with cf.ThreadPoolExecutor(4) as p:list(p.map(get,sys.argv[1].split(',')))
