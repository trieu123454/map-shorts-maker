from cue_audio import *
import csv,functools
from scipy.io.wavfile import write
out=Path('output')
N=87*sr
bus=np.zeros((N,2),np.float32)
cues=[]
@functools.lru_cache(None)
def sample(key):
 return get(cat[key]['file'])
def put(t,key,a,level,action,pan=0,bed=False):
 a=a.copy()
 fade=min(int(sr*.012),len(a)//6)
 a[:fade]*=np.linspace(0,1,fade)
 tail=min(len(a)//4,int(sr*(.48 if bed else .09)))
 a[-tail:]*=np.linspace(1,0,tail)
 e=env(a,480)
 peak=(e.argmax()+.5)*.01
 a*=10**(level/20)/max(e)
 start=round((t-(0 if bed else peak))*sr)
 if start<0:a=a[-start:];start=0
 a=a[:N-start]
 lr=np.linspace(-pan,pan,len(a)) if 'whoosh' in key else np.full(len(a),pan)
 bus[start:start+len(a),0]+=a*np.sqrt(1-lr)
 bus[start:start+len(a),1]+=a*np.sqrt(1+lr)
 cues.append([t,round(start/sr,3),key,level,action])
def fx(t,key,db,action,pitch=1,pan=0):
 a=sample(key)
 if key=='droplet':a=a[:int(sr*.75)]
 a=np.interp(np.arange(0,len(a)-1,pitch),np.arange(len(a)),a)
 put(t,key,a,db,action,pan)
def bed(t,key,start,dur,db,action):
 a=sample(key)[round(sr*start):round(sr*(start+dur))].copy()
 a[:9600]*=np.linspace(0,1,9600)
 put(t,key,a,db,action,bed=True)
def sweep(t,kind,dur,db,action,pan=0):
 key,lo,hi={'I':('whoosh_long',.1,1.10),'O':('whoosh',.08,.95),'P':('whoosh',.13,.89),'D':('cinematic_whoosh',.32,2.67),'S':('double_swish',.38,.93),'T':('whoosh_short',.27,.65)}[kind]
 a=sample(key)[round(lo*sr):round(hi*sr)]
 if kind=='O':a=a[::-1]
 u=np.linspace(0,1,round(dur*sr))
 q=u+({'I':-.31,'O':.36,'D':.24}.get(kind,0))*u*(1-u)
 a=np.interp(q*(len(a)-1),np.arange(len(a)),a)
 a=signal.sosfilt(signal.butter(2,[110,12500],fs=sr,btype='bandpass',output='sos'),a)
 a*=np.sin(np.pi*u)**.64
 put(t,key,a,db,action,pan)
for row in [
(.82,'P',1.32,-23,'Pacific pan',-.43),(3.52,'I',1.5,-21,'cloud dive'),(4.06,'P',.54,-30,'reef reveal'),
(11.68,'I',1.26,-21,'island zoom'),(12.21,'P',.51,-27,'office landing',-.18),
(14.82,'P',.58,-30,'boss lean',-.23),(16.27,'O',.65,-26,'pull to clerk',.28),
(18.43,'P',.63,-26,'boss reaction',-.32),(19.92,'O',.74,-26,'desk pullback',.24),
(22.61,'P',1.12,-23,'pan to engineer',.53),(25.27,'P',1.04,-22,'pan back to boss',-.53),
(29.01,'I',.85,-21,'dive into model'),(30.23,'O',1.38,-21,'map pullback'),
(34.23,'I',1.42,-22,'phosphate closeup'),(37.99,'O',1.16,-26,'cart pullback'),(39.77,'I',1.15,-26,'push to port'),
(43.06,'P',.98,-25,'pan to settlement',.41),(46.12,'O',1.02,-28,'railway pullback'),(47.54,'O',1.21,-23,'island area reveal'),
(50.86,'D',1.84,-24,'pull out from money'),(52.51,'P',.85,-26,'bird enters',.46),
(55.45,'I',1.48,-26,'phosphate formation'),(59.76,'I',1.29,-25,'approach boat'),
(62.46,'O',1.02,-20,'pull out to Fiji route'),(67.82,'I',.98,-21,'return dive'),
(70.96,'O',1.43,-25,'reveal extent of mining'),(74.57,'I',1.32,-22,'dive to rock field'),
(81.57,'O',1.34,-23,'present day pullback'),(86.2,'D',1.78,-29,'final pullback')]:sweep(*row)
fx(1.68,'radar_ping',-27,'location marker')
fx(7.02,'button_1',-25,'Banaba label')
fx(13.56,'punch',-27,'rocks on desk',1.45)
fx(15.59,'metal',-26,'pickaxe',1.12)
fx(16.75,'page_turn',-24,'lease')
fx(19.64,'page_turn',-25,'banknotes',1.22)
fx(21.28,'button_1',-27,'island model')
fx(26.59,'button_1',-27,'island model',.91)
sweep(27.89,'T',.32,-26,'pickaxe swing')
fx(28.04,'metal',-24,'pickaxe strike',.89)
fx(31.97,'click',-27,'date')
fx(35.22,'punch',-27,'ore emerges',1.18)
fx(37.49,'gear',-29,'ore cart')
fx(38.25,'page_turn',-26,'cash appears')
fx(38.83,'collect',-26,'money count')
bed(39.63,'ocean_waves',.24,3.12,-31,'harbour')
bed(40.2,'seagulls',1.36,2.05,-33,'port birds')
for j,t in enumerate([43.83,44.22,44.95]):fx(t,'click',-28,'building placed',1+j*.11)
fx(45.7,'pencil',-27,'rail line')
for j in range(3):fx(46.32+.59*j,'gear',-29-j,'train wheels',1.22+j*.08)
fx(48.33,'button_2',-25,'6 km2')
fx(50.47,'page_turn',-27,'notes spread')
fx(51.62,'button_1',-27,'question mark')
bed(52.28,'seagulls',1.11,2.45,-26,'gull in flight')
for j,t in enumerate([53.71,54.26,54.57]):fx(t,'droplet',-26-j,'impact on island',1+.16*j)
fx(56.23,'button_1',-26,'phosphate')
fx(58.46,'paper_crumble',-30,'plant grows',1.28)
bed(60,'ocean_waves',.48,2.58,-30,'departure')
bed(63.31,'ocean_waves',.4,3.92,-34,'crossing')
fx(66.93,'radar_ping',-27,'arrival Rabi',1.08)
for j in range(3):fx(68.41+.72*j,'gear',-28-j,'mine carts',1+j*.11)
bed(69.42,'ocean_waves',.32,2.15,-32,'shipping')
fx(73.39,'click',-25,'90 percent')
bed(75.32,'ocean_waves',.5,2.38,-34,'coastline')
fx(77.84,'camera_click',-25,'archive photograph')
bed(82.02,'ocean_waves',.22,4.96,-30,'island coast')
bus[-sr:]*=np.linspace(1,0,sr)[:,None]
write(p/'scene_fx.wav',sr,bus)
with (p/'scene_cues.csv').open('w',newline='') as f:
 w=csv.writer(f);w.writerow(['event_s','start_s','sample','peak_10ms_db','picture']);w.writerows(sorted(cues))
print(len(cues),'cues, peak',np.max(abs(bus)))
