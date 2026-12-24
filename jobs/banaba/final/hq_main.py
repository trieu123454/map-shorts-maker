from hq_pass import *
a=json.loads((p/'detail.json').read_text())
def section(name,start,end,source=a,factor=1):
 data=dict(source,duration_s=(end-start)/60,frame_offset=start,supersample=factor)
 render(name,data)
if __name__=='__main__':
 intro=json.loads((p/'smooth_intro.json').read_text())
 intro.update(motion_blur=[],sampled_camera=True)
 section('hqIntro',0,425,intro)
 section('hqOffice',512,1305)
 section('hqBridge',1561,1761)

