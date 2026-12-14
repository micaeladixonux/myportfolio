"""Render restrained card motion from original UI exports and reviewed source films.
Requires Pillow and imageio-ffmpeg. No generated UI text or invented product states.
"""
from pathlib import Path
from PIL import Image, ImageDraw, ImageChops, ImageFilter
import imageio_ffmpeg as ff, math, subprocess, json, sys
ROOT=Path(__file__).resolve().parent.parent
D=ROOT/'dist'; O=D/'assets/work-originals'; A=O/'approved'; L=D/'assets/motion-layers'; P=D/'assets/projects'; C=ROOT/'source-previews/card-covers/captures'; OUT=D/'assets/covers'
W,H,FPS=960,720,30
cache={}
def asset(path,box=None):
 key=(str(path),str(box))
 if key not in cache:
  im=Image.open(path).convert('RGBA')
  if box: im=im.crop(box)
  cache[key]=im
 return cache[key]
def smooth(t):
 t=max(0,min(1,t));return t*t*(3-2*t)
def stage():
 im=Image.new('RGB',(W,H),'#fafafa');d=ImageDraw.Draw(im)
 for y in range(10,H,20):
  for x in range(10,W,20):d.ellipse((x,y,x+1,y+1),fill='#d9d9df')
 return im
BG=stage()
def place(bg,im,cx=W/2,cy=H/2,maxw=840,maxh=600,scale=1,r=22):
 s=min(maxw/im.width,maxh/im.height)*scale;size=(max(1,round(im.width*s)),max(1,round(im.height*s)));im=im.resize(size,Image.Resampling.LANCZOS)
 mask=Image.new('L',size,0);ImageDraw.Draw(mask).rounded_rectangle((0,0,size[0]-1,size[1]-1),r,fill=255)
 if im.mode=='RGBA':mask=ImageChops.multiply(mask,im.getchannel('A'))
 x,y=round(cx-size[0]/2),round(cy-size[1]/2)
 shadow=Image.new('RGBA',(W,H));sh=Image.new('RGBA',size,(25,25,35,26));shadow.paste(sh,(x,y+10),mask);bg.paste(Image.alpha_composite(bg.convert('RGBA'),shadow.filter(ImageFilter.GaussianBlur(18))).convert('RGB'))
 bg.paste(im,(x,y),mask)
 return (x,y,size[0],size[1])
def ring(bg,x,y,p):
 if 0<p<1:
  overlay=Image.new('RGBA',(W,H));d=ImageDraw.Draw(overlay);rr=10+26*p;d.ellipse((x-rr,y-rr,x+rr,y+rr),outline=(223,30,230,round(190*(1-p))),width=3);bg.paste(Image.alpha_composite(bg.convert('RGBA'),overlay).convert('RGB'))
def shots(items,t,duration=9):
 # Cross-fade between complete original UI details; no empty entrance or exit.
 per=duration/len(items); i=int(t/per)%len(items);local=t%per
 def scene(idx,u):
  item=items[idx%len(items)];im=asset(item[0],item[1] if len(item)>1 else None);out=BG.copy();bounds=place(out,im,scale=1+.025*smooth(u/per));
  if len(item)>2:
   tx,ty=item[2];ring(out,bounds[0]+bounds[2]*tx,bounds[1]+bounds[3]*ty,(u-.9)/.6)
  return out
 out=scene(i,local)
 if local>per-.3:out=Image.blend(out,scene(i+1,0),smooth((local-per+.3)/.3))
 return out
# Crop only original exported interface groups, never redraw their text.
scenes={
 'onboarding':[(A/'onboarding-offer.png',(50,180,1070,2120)),(A/'onboarding-filters.png',(45,250,1080,1600)),(A/'onboarding-edit.png',(45,300,1080,1900))],
 'case-activation':[(D/'assets/activation/intent.png',(51,630,1074,1515),(.5,.16)),(D/'assets/activation/video-content.png',(48,540,1074,1515),(.24,.32)),(D/'assets/activation/video-landing.png',(21,408,1086,1130))],
 'carbon-search':[(P/'carbon-search.png',(1075,340,1440,700)),(P/'carbon-search.png',(270,260,880,550))],
 'carbon-feedback':[(P/'carbon-explainability.png',(28,130,462,355)),(P/'carbon-explainability.png',(28,378,462,550))],
 'carbon-rules':[(P/'carbon-allocation.png',(2538,609,3058,701)),(P/'carbon-allocation.png',(1910,827,2430,1041))],
 'carbon-material':[(O/'carbon-material.png',(40,154,432,385)),(O/'carbon-material.png',(40,437,430,678)),(O/'carbon-material.png',(458,154,880,379))],
 'carbon-method':[(O/'carbon-method.png',(30,380,445,625)),(O/'carbon-method.png',(37,153,874,359))],
 'voice':[(O/'voice-listening.jpg',(200,110,440,343)),(O/'voice-speaking.jpg',(8,125,632,343))],
 'campaign':[(C/'campaign-choice-0.png',None,(.42,.22)),(C/'campaign-choice-1.png',None,(.84,.22)),(C/'campaign-choice-2.png',None)],
 'case-marketing':[(C/'campaign-business.png',(174,382,1442,824)),(C/'campaign-choice-2.png',None),(C/'campaign-budget.png',(174,385,1430,881))],
 'handoff':[(C/'handoff-reason.png',(580,500,1540,930)),(C/'handoff-progress.png',(580,200,1540,900)),(C/'handoff-context.png',(580,150,1540,1070))],
 'canvas':[(O/'canvas.png',(1131,188,1511,590)),(O/'canvas-working.png',(450,240,800,600))],
 'sage':[(O/'sage-room-source.png',None)],
 'case-carbon':[(P/'carbon-search.png',(1075,340,1440,700)),(P/'carbon-explainability.png',(28,130,462,355)),(O/'carbon-method.png',(37,391,874,693))],
}
def original_reactions(t):
 out=BG.copy();panel=Image.new('RGB',(880,540),'#111');mask=Image.new('L',(880,540));ImageDraw.Draw(mask).rounded_rectangle((0,0,880,540),32,fill=255);out.paste(panel,(40,90),mask);phase=t%6
 place(out,asset(L/'answer.png'),cy=390,maxw=790,maxh=150,r=5)
 if phase<3.5:place(out,asset(L/'quickbar-noheart.png'),cy=235,maxw=650,maxh=120,r=5)
 if phase>=3.0:place(out,asset(L/'user-heart.png'),cx=126,cy=490,maxw=74,maxh=74,r=4)
 else:place(out,asset(L/'quick-heart-button.png'),cx=190,cy=235,maxw=74,maxh=74,r=4)
 ring(out,190,235,(phase-2.3)/.6)
 return out

def original_queue(t):
 phase=t%8; out=BG.copy();mask=Image.new('L',(880,550));ImageDraw.Draw(mask).rounded_rectangle((0,0,880,550),32,fill=255);out.paste(Image.new('RGB',(880,550),'#111'),(40,85),mask)
 q='queue-one-collapsed' if phase<2 else 'queue-two' if phase<4 else 'queue-editing' if phase<6 else 'queue-final'
 place(out,asset(L/(q+'.png')),cy=310,maxw=800,maxh=280,r=5)
 c='composer-second' if phase<2 else 'composer-idle' if phase<4 else 'composer-edited' if phase<6 else 'composer-idle'
 place(out,asset(L/(c+'.png')),cy=520,maxw=800,maxh=155,r=5)
 return out

def cupid(t):
 # Native SVG frames preserve the character geometry; old captures were squashed.
 n=int(t*30)%81;im=asset(ROOT/'source-previews/albums-personality-direction/cupid-native'/f'cupid-{n}.jpg')
 return im.convert('RGB').resize((W,H),Image.Resampling.LANCZOS)

def album_case(t):
 # The original Cupid animation, followed by focused moments from the original UI.
 duration=9;per=3;phase=int(t/per);local=t%per
 def scene(i,u):
  if i%3==0:return cupid((u+1.3)%2.7)
  box=(0,92,780,590) if i%3==1 else (28,890,752,1435)
  path=C/('albums-welcome.png' if i%3==1 else 'albums-comments.png')
  out=BG.copy();place(out,asset(path,box),scale=1+.025*smooth(u/per));return out
 out=scene(phase,local)
 if local>per-.35:out=Image.blend(out,scene(phase+1,0),smooth((local-per+.35)/.35))
 return out

def voice(t):
 # Original exported controls + original running canvas frames, enlarged as UI details.
 phase=t%7.2;out=BG.copy();state='listening' if phase<3.6 else 'speaking'
 im=asset(C/f'voice-{state}.png',(480,250,800,490))
 if 3.3<phase<3.6:im=Image.blend(im,asset(C/'voice-speaking.png',(480,250,800,490)),smooth((phase-3.3)/.3))
 if phase>6.9:im=Image.blend(im,asset(C/'voice-listening.png',(480,250,800,490)),smooth((phase-6.9)/.3))
 place(out,im,cy=420,maxw=460,maxh=345,r=32)
 wave=asset(C/f'voice-wave-{int(phase*10)%20:03}.png').resize((600,120),Image.Resampling.LANCZOS)
 out.paste(wave,(180,130),wave.getchannel('A'))
 return out

def ar_footage():
 reader=ff.read_frames(str(O/'ar-demo-sage-room.mp4'),pix_fmt='rgb24',output_params=['-ss','18','-t','9','-vf','fps=30,scale=576:1024']);next(reader);frames=[]
 for raw in reader:
  im=Image.frombytes('RGB',(576,1024),raw).crop((10,220,566,1024));out=BG.copy();place(out,im,maxw=800,maxh=660,r=28);frames.append(out)
 def sample(t):
  out=frames[min(len(frames)-1,int(t*FPS))]
  if t>8.6:out=Image.blend(out,frames[0],smooth((t-8.6)/.4))
  return out
 return sample

def agents_case():
 filters='[0:v]trim=start=0:end=3.1,setpts=PTS-STARTPTS,fps=30,settb=AVTB[a];[1:v]trim=start=1.4:end=4.8,setpts=PTS-STARTPTS,fps=30,settb=AVTB[b];[2:v]trim=start=2.8:end=6.3,setpts=PTS-STARTPTS,fps=30,settb=AVTB[c];[a][b]xfade=transition=fade:duration=0.3:offset=2.8[ab];[ab][c]xfade=transition=fade:duration=0.3:offset=5.9[out]'
 subprocess.run([ff.get_ffmpeg_exe(),'-y','-loglevel','error','-i',str(OUT/'matching.mp4'),'-i',str(OUT/'handoff.mp4'),'-i',str(OUT/'schedule.mp4'),'-filter_complex',filters,'-map','[out]','-an','-c:v','libx264','-pix_fmt','yuv420p','-crf','21','-preset','fast','-movflags','+faststart',str(OUT/'case-agents.mp4')],check=True)
 reader=ff.read_frames(str(OUT/'case-agents.mp4'),pix_fmt='rgb24',output_params=['-frames:v','1']);next(reader);Image.frombytes('RGB',(W,H),next(reader)).save(OUT/'case-agents.jpg',quality=93);reader.close();print('case-agents',flush=True)

def write(name,fn,dur,poster=0):
 OUT.mkdir(exist_ok=True);writer=ff.write_frames(str(OUT/(name+'.mp4')),(W,H),fps=FPS,codec='libx264',pix_fmt_in='rgb24',pix_fmt_out='yuv420p',quality=None,output_params=['-crf','21','-preset','fast','-movflags','+faststart','-an'],ffmpeg_log_level='error');writer.send(None)
 for n in range(round(dur*FPS)):writer.send(fn(n/FPS).tobytes())
 writer.close();fn(poster).save(OUT/(name+'.jpg'),quality=93,optimize=True);print(name,flush=True)

# Only the reviewed scheduling / matching clips keep Claude's camera moves.
# Their source UI matches the original players. Other films use original exports.
def reviewed_film(name):
 path=ROOT/f'source-previews/claude-covers/original/assets/covers/{name}.mp4'
 reader=ff.read_frames(str(path),pix_fmt='rgb24',output_params=['-vf',f'fps={FPS},scale=960:662','-ss','0.6','-t','4.95']);meta=next(reader);frames=[]
 for raw in reader:
  im=Image.frombytes('RGB',(960,662),raw)
  # Change only the white stage connected to its edges. Enclosed white UI stays intact.
  small=im.resize((240,166));r,g,b=small.split();mask=ImageChops.darker(ImageChops.darker(r,g),b).point(lambda v:255 if v>244 else 0)
  for seed in [(0,0),(239,0),(0,165),(239,165)]:
   if mask.getpixel(seed)==255:ImageDraw.floodfill(mask,seed,128,thresh=0)
  alpha=mask.point(lambda v:0 if v==128 else 255).resize((960,662),Image.Resampling.BILINEAR)
  out=BG.copy();out.paste(im,(0,29),alpha);frames.append(out)
 def sample(t):
  # Slow the useful portion, hold the result, then blend straight into visible UI.
  dur=6.6;f=t/dur*(len(frames)-1);idx=min(len(frames)-1,int(f));out=frames[idx]
  if t>dur-.32:out=Image.blend(out,frames[0],smooth((t-dur+.32)/.32))
  return out
 return sample

if __name__=='__main__':
 selected=set(sys.argv[1:])
 jobs={name:(lambda t,items=items,d=(9 if name.startswith('case-') else 7.2):shots(items,t,d),9 if name.startswith('case-') else 7.2) for name,items in scenes.items()}
 jobs.update({'reactions':(original_reactions,6),'queue':(original_queue,8),'albums':(cupid,5.4),'case-albums':(album_case,9),'voice':(voice,7.2),'case-voice':(voice,7.2)})
 for name in ['schedule','matching']:
  if not selected or name in selected:jobs[name]=(reviewed_film(name),6.6)
 if not selected or 'sage' in selected:jobs['sage']=(ar_footage(),9)
 for name,(fn,dur) in jobs.items():
  if selected and name not in selected:continue
  write(name,fn,dur,0 if name!='albums' else 1.3)
 if not selected or 'case-agents' in selected:agents_case()
