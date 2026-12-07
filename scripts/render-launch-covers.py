"""Product-launch motion made from original UI pixels and native state captures.
No invented copy or whole-screen crossfades. Preview media only; product remains native.
Motion timing informed by Phation Standard v1.0 (MIT), via the user's Phation skill.
"""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter, ImageChops
import math,sys,json
import imageio_ffmpeg as ff
ROOT=Path(__file__).resolve().parents[1];D=ROOT/'dist';OUT=D/'assets/covers';O=D/'assets/work-originals';A=O/'approved';L=D/'assets/motion-layers';P=D/'assets/projects';C=ROOT/'source-previews/card-covers/captures';QA=ROOT/'source-previews/card-covers/launch-review'
W,H,FPS,DURATION=960,720,30,8
CACHE={}
COMPOSITE=None
MOTION=None
LAYER_I=0
def img(p,box=None):
 k=(str(p),str(box))
 if k not in CACHE:
  a=Image.open(p).convert('RGBA');CACHE[k]=a.crop(box) if box else a
 return CACHE[k]
def clamp(v):return max(0,min(1,v))
def ease(v):v=clamp(v);return 1-(1-v)**4
def move(v):v=clamp(v);return v*v*(3-2*v)
def tween(t,a,b,start,d=.55):return a+(b-a)*move((t-start)/d)
def spring(v):v=clamp(v);return 1-math.exp(-8*v)*math.cos(9*v) if v<1 else 1

def background(dark=False):
 if COMPOSITE is not None:return COMPOSITE
 bg=Image.new('RGBA',(W,H),'#fafafa');dr=ImageDraw.Draw(bg)
 if True:
  for y in range(12,H,24):
   for x in range(12,W,24):dr.ellipse((x,y,x+1,y+1),fill='#e0e0e5')
 if dark:dr.rounded_rectangle((24,24,W-24,H-24),36,fill='#101011')
 return bg

def finish(bg,dark=False):
 if dark:
  # The original product elements remain inside their rounded native stage even in transit.
  mask=Image.new('L',(W,H));ImageDraw.Draw(mask).rounded_rectangle((24,24,W-24,H-24),36,fill=255)
  base=Image.new('RGBA',(W,H),'#fafafa');dr=ImageDraw.Draw(base)
  for y in range(12,H,24):
   for x in range(12,W,24):dr.ellipse((x,y,x+1,y+1),fill='#e0e0e5')
  return Image.composite(bg,base,mask).convert('RGB')
 return bg.convert('RGB')

def layer(bg,a,x,y,width=None,height=None,opacity=1,scale=1,angle=0,shadow=False,radius=0):
 global LAYER_I
 if MOTION:
  kind,p=MOTION;delay=.045*(LAYER_I%3);v=move(clamp((p-delay)/.55 if kind=='exit' else (p-.18-delay)/.72));LAYER_I+=1
  x+=(-150*v if kind=='exit' else 150*(1-v));opacity*=1-v if kind=='exit' else v
 if opacity<=0:return
 if width is None:width=a.width
 if height is None:height=width*a.height/a.width
 sz=(max(1,round(width*scale)),max(1,round(height*scale)));a=a.resize(sz,Image.Resampling.LANCZOS)
 if radius:
  mask=Image.new('L',sz);ImageDraw.Draw(mask).rounded_rectangle((0,0,sz[0]-1,sz[1]-1),radius*scale,fill=255);a.putalpha(ImageChops.multiply(mask,a.getchannel('A')))
 if opacity<1:a.putalpha(a.getchannel('A').point(lambda v:round(v*opacity)))
 if angle:a=a.rotate(angle,Image.Resampling.BICUBIC,expand=True)
 xy=(round(x-a.width/2),round(y-a.height/2))
 if shadow:
  s=Image.new('RGBA',bg.size);sa=Image.new('RGBA',a.size,(12,14,22,40));sa.putalpha(a.getchannel('A').point(lambda v:round(v*.13)));s.alpha_composite(sa,(xy[0],xy[1]+12));bg.alpha_composite(s.filter(ImageFilter.GaussianBlur(14)))
 bg.alpha_composite(a,xy)

def tap(bg,x,y,t,start):
 p=(t-start)/.48
 if 0<p<1:
  d=ImageDraw.Draw(bg);r=7+24*ease(p);d.ellipse((x-r,y-r,x+r,y+r),outline=(237,49,242,round(210*(1-p))),width=3)

def reset_time(t):
 # A rendered loop resets via per-layer exit/return, never by reversing product states.
 return min(t,7.1)


def handoff(t):
 t=reset_time(t);bg=background(True)
 message=img(C/'handoff-reason.png',(600,590,1490,906));label=img(C/'handoff-reason.png',(610,514,850,575))
 collapse=move((t-2.0)/.65);leave=move((t-4.1)/.5)
 entrance=ease((t+.12)/.7)
 y=340-140*collapse-260*leave+60*(1-entrance);w=(800-120*collapse)*(.95+.05*entrance)
 layer(bg,label,480,y-180+40*collapse,width=220,opacity=1-leave)
 layer(bg,message,480,y,width=w,opacity=1-leave,shadow=True,radius=38)
 p=move((t-2.1)/.55);done=move((t-4.1)/.4)
 if p:
  py=505-350*done;pw=490+90*done
  preparing=img(C/'handoff-progress.png',(610,662,1072,802));complete=img(C/'handoff-context.png',(610,160,1120,300))
  layer(bg,preparing,480,py+55*(1-p),width=pw,opacity=p*(1-done),scale=.92+.08*spring(p))
  layer(bg,complete,480,py+55*(1-p),width=pw,opacity=p*done,scale=.92+.08*spring(p))
 # The shared receipt grows from the handoff. Its original fields arrive in reading order.
 q=ease((t-4.45)/.55)
 if q:
  panel=Image.new('RGBA',(820,370),(25,25,25,255));dr=ImageDraw.Draw(panel);dr.rounded_rectangle((1,1,818,368),28,outline='#333333',width=2)
  layer(bg,panel,480,428+40*(1-q),width=820,height=370*q,opacity=q,radius=28)
  parts=[((638,414,1486,526),305,0),((646,550,1484,716),441,.12),((642,744,1490,852),566,.24)]
  for box,yy,delay in parts:
   r=ease((t-4.6-delay)/.5);layer(bg,img(C/'handoff-context.png',box),480,yy+32*(1-r),width=770,opacity=r)
 return finish(bg,True)

VIDEO_FRAMES={}
def original_video(index,t):
 if index not in VIDEO_FRAMES:
  path=ROOT/'source-previews/case-marketing-campaign/public/media'/(['027e6dff-91f6-4816-9054-d5c8bfabae3b.mp4','9955cdb0-9d3c-4204-8822-2b69c7a086b3.mp4'][index])
  reader=ff.read_frames(str(path),pix_fmt='rgb24',output_params=['-t','8','-vf','fps=15,scale=400:600:force_original_aspect_ratio=increase,crop=400:600']);next(reader)
  VIDEO_FRAMES[index]=[Image.frombytes('RGB',(400,600),raw).convert('RGBA') for raw in reader]
 frames=VIDEO_FRAMES[index];return frames[min(len(frames)-1,int(t*15))].copy()
def native_label(index):
 box=(190,654,463,707) if index==0 else (624,654,900,707)
 a=img(C/'campaign-choice-0.png',box).copy();r,g,b,_=a.split();mask=ImageChops.darker(ImageChops.darker(r,g),b).point(lambda v:round(clamp((v-165)/90)*255));a.putalpha(mask);return a

def campaign(t):
 media_time=t;t=reset_time(t);bg=background(True)
 layer(bg,img(C/'campaign-choice-0.png',(86,48,670,101)),411,79,width=665)
 state=0 if t<2.1 else 1 if t<4.5 else 2
 count=img(C/f'campaign-choice-{state}.png',(845,58,965,94));layer(bg,count,844,79,width=105)
 for i in range(2):
  enter=ease((t+.12-i*.12)/.75);shift=move((t-1.2)/.65)
  x=273+i*414+(-35 if i==0 else 70)*(1-enter);y=409+20*(1-enter)-8*shift
  box=(87,133,489,735) if i==0 else (518,133,920,735)
  card=original_video(i,media_time)
  gradient=Image.new('RGBA',card.size);gd=ImageDraw.Draw(gradient)
  for yy in range(380,600):gd.line((0,yy,400,yy),fill=(0,0,0,round(175*(yy-380)/220)))
  card.alpha_composite(gradient)
  label=native_label(i);card.alpha_composite(label,(105,520))
  play=img(C/'campaign-choice-0.png',(102 if i==0 else 535,641,182 if i==0 else 615,722));card.alpha_composite(play,(18,506))
  plus=img(C/'campaign-choice-0.png',(398 if i==0 else 831,149,471 if i==0 else 904,222));card.alpha_composite(plus,(305,16))
  selected=t>(2.1 if i==0 else 4.5)
  angle=(-4 if i==0 else 4)*(1-enter)
  press=1-.04*math.sin(math.pi*clamp((t-(1.93 if i==0 else 4.33))/.28)) if (1.93 if i==0 else 4.33)<t<(2.21 if i==0 else 4.61) else 1
  layer(bg,card,x,y,width=375,scale=(.80+.20*enter)*press,angle=angle,shadow=True,radius=30)
  if selected:
   # Native selection control and native selected border, laid over the unchanged media.
   outline=Image.new('RGBA',(375,562));ImageDraw.Draw(outline).rounded_rectangle((1,1,373,560),30,outline='#ed2cf2',width=2);layer(bg,outline,x,y,width=375)
   box2=(353,151,468,211) if i==0 else (786,151,901,211)
   control=img(C/f'campaign-choice-{1 if i==0 else 2}.png',box2)
   r=spring((t-(2.1 if i==0 else 4.5))/.45)
   layer(bg,control,x+116,y-237,width=109,scale=.86+.14*r)
  tap(bg,x+116,y-237,t,1.91 if i==0 else 4.31)
 return finish(bg,True)

def reactions(t):
 t=reset_time(t);bg=background(True);e=ease((t+.12)/.6)
 layer(bg,img(L/'answer.png'),480,350+35*(1-e),width=800)
 fly=move((t-1.8)/.65);hide=move((t-2.5)/.4)
 layer(bg,img(L/'quickbar-noheart.png'),480,198-110*hide+40*(1-e),width=680,opacity=1-hide)
 if t<2.5:
  hx=197+(122-197)*fly;hy=198+(472-198)*fly-75*math.sin(math.pi*fly)
  layer(bg,img(L/'quick-heart-button.png' if fly<.35 else L/'user-heart.png'),hx,hy,width=86,scale=1+.2*math.sin(math.pi*fly))
 else:layer(bg,img(L/'user-heart.png'),122,472,width=86,scale=1+.12*math.exp(-(t-2.5)*5)*math.sin((t-2.5)*14))
 tap(bg,197,198,t,1.55)
 r=ease((t-3.8)/.5);layer(bg,img(L/'praise.png'),620,550+32*(1-r),width=450,opacity=r)
 a=ease((t-4.7)/.45);layer(bg,img(L/'agent-heart.png'),807,620+25*(1-a),width=64,opacity=a,scale=.7+.3*spring(a))
 return finish(bg,True)

def queue(t):
 t=reset_time(t);bg=background(True);e=ease((t+.12)/.6);expanded=move((t-1.9)/.55);edit=move((t-4.7)/.5)
 panel=Image.new('RGBA',(810,310),img(L/'queue-final.png').getpixel((900,100)));pd=ImageDraw.Draw(panel);pd.rounded_rectangle((1,1,808,308),28,outline='#353535',width=2)
 layer(bg,panel,480,270,width=810,height=140+170*expanded,radius=28)
 header=img(L/('queue-one-collapsed.png' if t<2.2 else 'queue-two.png'),(52,83,650,160))
 layer(bg,header,242,222-62*expanded,width=265)
 rowone=img(L/'queue-row-one.png');rowtwo=img(L/'queue-row-two.png');final=img(L/'queue-final.png',(52,210,1772,388))
 layer(bg,final if t>5.2 else rowone,480,295-33*expanded,width=750)
 r=ease((t-2.2)/.55);layer(bg,rowtwo,480,347+150*(1-r),width=750,opacity=r)
 if t<2.2:layer(bg,img(L/'composer-second.png'),480,558+35*(1-e),width=810,radius=28)
 elif 4.6<t<5.8:layer(bg,img(L/'composer-edited.png'),480,558+20*(1-edit),width=810,radius=28)
 else:layer(bg,img(L/'composer-idle.png'),480,604,width=810,radius=28)
 tap(bg,830,605,t,1.7);tap(bg,750,260,t,4.45);tap(bg,830,605,t,5.25)
 return finish(bg,True)

def matching(t):
 t=reset_time(t);bg=background(True);e=ease((t+.1)/.6);change=move((t-2)/.65)
 brand=img(O/'matching-home.png',(778,364,1176,480));imagecard=img(O/'matching-home.png',(372,235,771,353))
 layer(bg,imagecard,480,236-200*change+40*(1-e),width=700,opacity=.45*(1-change),angle=-2*(1-change))
 layer(bg,brand,480,370-220*change+55*(1-e),width=800-250*change,opacity=1-change,shadow=True)
 tap(bg,480,370,t,1.7)
 badge=img(O/'matching-badge.png',(638,85,910,155));layer(bg,badge,480,173+80*(1-change),width=550,opacity=change,scale=.9+.1*spring(change))
 r=ease((t-2.7)/.55);layer(bg,img(O/'matching-intro.png',(101,161,640,246)),480,340+40*(1-r),width=780,opacity=r,radius=28)
 r2=ease((t-3.4)/.55);layer(bg,img(O/'matching-intro.png',(8,273,638,422)),480,524+40*(1-r2),width=820,opacity=r2)
 return finish(bg,True)

def schedule(t):
 t=reset_time(t);bg=background(True);out=move((t-5.3)/.55)
 # Keep the original title and complete field groups inside a generous screen inset.
 parts=[((22,25,553,60),110,-.1),((22,69,553,134),225,.04),((22,252,553,320),365,.18),((22,330,553,481),535,.32)]
 for box,y,delay in parts:
  e=ease((t+.12-delay)/.6);layer(bg,img(O/'schedule-current.jpg',box),480-160*out,y+24*(1-e),width=760,opacity=(.3+.7*e)*(1-out))
 credit=ease((t-2.5)/.6)
 if credit:
  dim=Image.new('RGBA',bg.size,(0,0,0,0));ImageDraw.Draw(dim).rounded_rectangle((28,28,932,692),32,fill=(16,16,17,round(185*credit*(1-out))));bg.alpha_composite(dim)
  layer(bg,img(O/'schedule-current.jpg',(22,496,552,575)),480-160*out,350+40*(1-credit),width=790,opacity=credit*(1-out),shadow=True)
  layer(bg,img(O/'schedule-current.jpg',(429,600,551,650)),480-160*out,500+40*(1-credit),width=238,opacity=credit*(1-out))
 tap(bg,480,500,t,5.05)
 if out:layer(bg,img(O/'schedule-confirmed-current.png',(380,172,918,445)),480+90*(1-out),360,width=780,opacity=out,shadow=True,radius=32)
 return finish(bg,True)

def voice(t):
 rawtime=t;t=reset_time(t);bg=background(False);e=ease((t+.12)/.65)
 clean=img(C/'voice-listening.png',(0,550,1280,960));layer(bg,clean,480,360,width=900,height=672,radius=36)
 wave=img(C/f'voice-wave-{int(rawtime*10)%20:03}.png');layer(bg,wave,480,219+35*(1-e),width=650)
 control=img(C/'voice-listening.png',(505,274,776,420));layer(bg,control,480,405+60*(1-e),width=370,shadow=True,radius=90)
 state='listening' if rawtime<3.7 or rawtime>7.3 else 'speaking'
 label=img(C/f'voice-{state}.png',(495,426,790,468)).copy();lum=label.convert('L');alpha=lum.point(lambda v:round(clamp((220-v)/150)*255));glyph=Image.new('RGBA',label.size,(96,88,98));glyph.putalpha(alpha)
 layer(bg,glyph,480,532,width=420)
 return bg.convert('RGB')

def albums(t):
 t=reset_time(t);bg=background(False);q=move((t-2.7)/.7)
 cupid=img(C/f'cupid-{int(t*30)%81}.png');layer(bg,cupid,480-235*q,345,width=780-300*q,opacity=1-.18*q,radius=30)
 # Original welcome polaroids keep their identity as the album arrives beside Cupid.
 p=ease((t-2.9)/.6);polaroids=img(C/'albums-welcome.png',(200,100,620,565));layer(bg,polaroids,660+140*(1-p),350,width=390,opacity=p,angle=3*(1-p),shadow=True,radius=22)
 c=ease((t-4.1)/.5);layer(bg,img(C/'albums-welcome.png',(40,1244,738,1350)),660,620+45*(1-c),width=460,opacity=c,radius=40)
 return bg.convert('RGB')

def onboarding(t):
 t=reset_time(t);bg=background(True);e=ease((t+.12)/.7);change=move((t-3.1)/.65)
 stars=img(A/'onboarding-stars.png',(0,220,1125,1100));layer(bg,stars,480-250*change,300-85*change,width=660-340*change,scale=.93+.07*e,angle=-3*(1-e),opacity=1-change)
 layer(bg,img(A/'onboarding-offer.png',(65,1130,1070,1500)),480,520,width=700,opacity=1-change)
 photo=img(A/'onboarding-edit.png',(50,300,1075,1575));r=ease((t-3.15)/.65);layer(bg,photo,325,350+85*(1-r),width=390,opacity=r,radius=22,shadow=True)
 filters=img(A/'onboarding-edit.png',(42,1620,1090,1994));r2=ease((t-3.4)/.6);layer(bg,filters,714,320+75*(1-r2),width=350,opacity=r2,radius=18)
 c=ease((t-4.3)/.5);layer(bg,img(A/'onboarding-edit.png',(38,2014,910,2170)),714,490+45*(1-c),width=340,opacity=c,radius=22)
 return finish(bg,True)

def canvas(t):
 t=reset_time(t);bg=background(True);e=ease((t+.12)/.65);detail=move((t-2.65)/.7)
 # One completed original artifact, followed by its actual agent decision.
 artifact=img(O/'canvas-working.png',(480,269,747,526))
 layer(bg,artifact,480-190*detail,360+26*(1-e),width=465-55*detail,scale=.94+.06*e,shadow=True,radius=22)
 if detail:
  choice=img(O/'canvas-working.png',(1137,129,1487,372))
  layer(bg,choice,703+160*(1-detail),360,width=390,opacity=detail,shadow=True,radius=20)
 return finish(bg,True)

# Source-only Carbon details. Each field/row is a separate original layer.

def carbon_search(t):
 t=reset_time(t);bg=background(False);q=ease((t+.1)/.6)
 layer(bg,img(P/'carbon-search.png',(278,294,682,353)),430,135+35*(1-q),width=730,shadow=True,radius=12)
 yes=ease((t-.9)/.45);layer(bg,img(P/'carbon-search.png',(806,378,863,438)),826,245+30*(1-yes),width=80,opacity=yes,shadow=True,radius=12)
 icon=ease((t-1.65)/.55);layer(bg,img(P/'carbon-search.png',(1124,357,1253,515)),480,370+38*(1-icon),width=170,opacity=icon)
 for i,box in enumerate([(1100,538,1310,581),(1100,586,1325,625),(1100,632,1284,670)]):
  r=ease((t-2.3-i*.5)/.5);layer(bg,img(P/'carbon-search.png',box),480,505+i*63+30*(1-r),width=380,opacity=r)
 return bg.convert('RGB')

def carbon_feedback(t):
 t=reset_time(t);bg=background(False);e=ease((t+.12)/.65)
 panel=Image.new('RGBA',(840,435),'white');layer(bg,panel,480,360,width=840,shadow=True,radius=28)
 # A single complete native field. Controls are split at their own original bounds.
 field=img(P/'carbon-explainability.png',(25,130,473,297))
 layer(bg,field,480,318+24*(1-e),width=800)
 for i,(box,x,w) in enumerate([((36,300,218,338),264,325),((382,300,467,338),796,152)]):
  r=ease((t-.2-i*.18)/.55);focus=.055*math.sin(math.pi*clamp((t-2.6-i*.55)/1.3))
  layer(bg,img(P/'carbon-explainability.png',box),x,506+24*(1-r),width=w,opacity=r,scale=1+focus)
 tap(bg,753,506,t,3.1)
 return bg.convert('RGB')

def carbon_rules(t):
 t=reset_time(t);bg=background(False);r=ease((t+.12)/.7)
 banner=img(P/'carbon-allocation.png',(2538,609,3058,701));layer(bg,banner,480,260+50*(1-r),width=830,shadow=True,radius=20)
 tap(bg,651,304,t,2.2)
 q=ease((t-2.55)/.55);layer(bg,img(P/'carbon-allocation.png',(1910,827,2430,1041)),480,500+65*(1-q),width=820,opacity=q,shadow=True,radius=16)
 return bg.convert('RGB')

def carbon_material(t):
 t=reset_time(t);bg=background(False);shift=move((t-3.1)/.7)
 layer(bg,img(O/'carbon-material.png',(37,44,500,103)),430,100,width=690)
 # Composition and linked products take turns at a readable scale.
 cx=480-980*shift
 head=img(O/'carbon-material.png',(38,149,433,181));layer(bg,head,cx,225,width=800,opacity=1-shift)
 for i in range(4):
  r=ease((t+.1-i*.09)/.6);box=(38,192+i*49,433,233+i*49)
  layer(bg,img(O/'carbon-material.png',box),cx,308+i*95+24*(1-r),width=800,opacity=(.45+.55*r)*(1-shift),radius=10)
 if shift:
  px=480+980*(1-shift)
  layer(bg,img(O/'carbon-material.png',(456,149,882,180)),px,226,width=800,opacity=shift)
  for i,box in enumerate([(456,186,882,278),(456,286,882,380)]):
   r=ease((t-3.15-i*.13)/.55);layer(bg,img(O/'carbon-material.png',box),px,352+i*205+22*(1-r),width=800,opacity=shift,shadow=True,radius=15)
 return bg.convert('RGB')

def carbon_method(t):
 t=reset_time(t);bg=background(False);shift=move((t-3.1)/.7);e=ease((t+.12)/.65)
 layer(bg,img(O/'carbon-method.png',(34,45,274,83)),318,112,width=450)
 cx=480-980*shift
 layer(bg,img(O/'carbon-method.png',(35,149,314,197)),cx,290+24*(1-e),width=730,opacity=1-shift,shadow=True,radius=12)
 chosen=ease((t-.5)/.55);layer(bg,img(O/'carbon-method.png',(35,320,370,365)),cx,466+24*(1-chosen),width=730,opacity=chosen*(1-shift))
 tap(bg,cx,290,t,2.35)
 if shift:
  for i,box in enumerate([(34,390,446,485),(34,521,446,615)]):
   r=ease((t-3.15-i*.15)/.6);layer(bg,img(O/'carbon-method.png',box),480+980*(1-shift),310+i*228+24*(1-r),width=790,opacity=shift,shadow=True,radius=16)
 return bg.convert('RGB')

JOBS={'handoff':handoff,'campaign':campaign,'reactions':reactions,'queue':queue,'matching':matching,'schedule':schedule,'voice':voice,'albums':albums,'onboarding':onboarding,'canvas':canvas,'carbon-search':carbon_search,'carbon-feedback':carbon_feedback,'carbon-rules':carbon_rules,'carbon-material':carbon_material,'carbon-method':carbon_method}

DARK={'handoff','campaign','reactions','queue','matching','schedule','onboarding','canvas'}
def loop_frame(name,fn,t):
 global COMPOSITE,MOTION,LAYER_I
 if t<7.1 or name=='voice':return fn(t)
 p=(t-7.1)/.9
 COMPOSITE=background(name in DARK)
 LAYER_I=0;MOTION=('exit',p);fn(7.1)
 LAYER_I=0;MOTION=('enter',p);fn(0)
 out=finish(COMPOSITE,name in DARK);COMPOSITE=None;MOTION=None
 return out

def write(name,fn):
 OUT.mkdir(exist_ok=True);QA.mkdir(parents=True,exist_ok=True)
 wr=ff.write_frames(str(OUT/(name+'.mp4')),(W,H),fps=FPS,codec='libx264',pix_fmt_in='rgb24',pix_fmt_out='yuv420p',quality=None,output_params=['-crf','19','-preset','fast','-movflags','+faststart','-an'],ffmpeg_log_level='error');wr.send(None)
 for n in range(DURATION*FPS):wr.send(loop_frame(name,fn,n/FPS).tobytes())
 wr.close();fn(1.4).save(OUT/(name+'.jpg'),quality=95)
 sheet=Image.new('RGB',(1280,720),'#ddd');dr=ImageDraw.Draw(sheet)
 for i,t in enumerate([0,.5,1.5,2.8,4,4.9,6.5,7.8]):
  f=loop_frame(name,fn,t);f.thumbnail((320,240));sheet.paste(f,((i%4)*320,(i//4)*360+24));dr.text(((i%4)*320+8,(i//4)*360+6),str(t)+'s',fill='#111')
 sheet.save(QA/(name+'-timeline.jpg'),quality=93)
 print(name,flush=True)
if __name__=='__main__':
 for name in sys.argv[1:] or JOBS:
  if name in JOBS:write(name,JOBS[name])
