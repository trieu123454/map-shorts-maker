import sys,os,pathlib
import numpy as np,soundfile as sf
here=pathlib.Path(__file__).resolve().parent
base=here.parent/'banaba'
os.chdir(base)
sys.path.insert(0,str(base))
from pocket_tts_onnx import PocketTTSOnnx
lines=[
("Take a look at Australia. Oh, damn! It's upside down!",.27,.69),
("Okay, that's better. Now, let's zoom in a little more.",.21,.63),
("Nope, not there! There it is!",.14,.71),
("That's a fence over eighteen hundred kilometers long, built just to keep this cute little guy out.",.21,.62),
("He's cute, right? But Australian farmers? They absolutely hate these guys!",.20,.61),
("Back in eighteen fifty-nine, a guy named Thomas Austin released thirteen wild rabbits on his property in Victoria, just so he could hunt them for fun.",.15,.61),
("But these guys breed crazy freaking fast!",.14,.66),
("Just seven years later, hunters had already killed fourteen thousand rabbits on that property alone!",.18,.63),
("They devoured crops and native plants as they spread across the continent, reaching Western Australia by the eighteen nineties.",.16,.61),
("So, in nineteen oh one, workers started building this massive fence to protect farmland in the west.",.13,.61),
("But by nineteen oh two, before the fence was even finished, rabbits were already hopping around on the western side.",.25,.61),
("Wait... that's the side we were supposed to protect!",.44,.69),
("So they built another fence farther west. And then a third one!",.16,.65),
("Over thirty-two hundred kilometers of fencing in total.",.17,.61),
("By the late nineteen forties, Australia had an estimated six hundred million rabbits.",.40,.61),
("And Thomas just wanted to go hunting.",.23,.63)]
if __name__=='__main__':
 tts=PocketTTSOnnx(models_dir='onnx',language='english_2026-04',precision='int8',temperature=.61,lsd_steps=2)
 v=tts.encode_voice('voice.wav')
 for i,(line,_,temp) in enumerate(lines):
  f=here/f'line{i:02}.wav'
  if f.exists() and str(i) not in sys.argv:continue
  np.random.seed((34 if i==4 else 24+i)+int(os.getenv('TAKE','0'))*103)
  tts.temperature=temp
  x=tts.generate(line,voice=v,frames_after_eos=3).flatten()
  sf.write(f,x/max(1,abs(x).max()*1.1),tts.sample_rate,subtype='PCM_24')
  print(i,round(len(x)/tts.sample_rate,2),flush=True)
