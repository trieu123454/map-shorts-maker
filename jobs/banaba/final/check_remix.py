from cue_audio import *
s['sfx']=[dict(file=(p/'scene_fx.wav').resolve().as_posix(),at=0,vol=1,dur=87,fade_in=.001)]
(p/'remix.json').write_text(json.dumps(s,ensure_ascii=False),encoding='utf8')
v='output/Banaba_remix_1080p60.mp4'
sp.run(['node','render_upload_tail.mjs',p/'remix.json','--mix-only','output/Banaba_upload_1080p60.mp4','--out',v],check=True)
for f in ['output/Banaba_upload_1080p60.mp4',v]:
 print(sp.check_output([ff,'-v','error','-i',f,'-map','0:v','-c:v','copy','-f','hash','-']).decode())
 r=sp.run([ff,'-i',f,'-vn','-af','ebur128=peak=true','-f','null','-'],capture_output=True)
 print(r.stderr.decode(errors='ignore').split('Summary:')[-1][:330])
a=get(v,87);b=get('output/Banaba_final_EN.wav',87)
print('duration',len(a)/sr)
for t in [1,22,50,75,82]:
 j=t*sr
 z=signal.correlate(a[j-2400:j+sr*3+2400],b[j:j+sr*3],mode='valid')
 print('lag ms',t,(z.argmax()-2400)/48)
