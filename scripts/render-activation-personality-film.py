"""Activation's intent-led film: original UI, guided focus and a matching destination.
Review output only. Phation-informed focus/enter curves; no paid source code.
"""
from pathlib import Path
from PIL import Image,ImageDraw,ImageFilter,ImageChops
import numpy as np,cv2,math,json,hashlib,sys
import imageio_ffmpeg as ff
ROOT=Path(__file__).resolve().parents[1];V=ROOT/'dist/assets/activation';OUT=ROOT/'source-previews/activation-personality-direction';OUT.mkdir(parents=True,exist_ok=True)
W,H,FPS,DURATION=1160,870,60,10.8
CROPS={
 'intent-title':('intent',(85,302,1038,551),'ink'),
 'intent-video':('intent',(68,662,1062,891),50),
 'intent-photo':('intent',(68,963,1062,1192),50),
 'intent-ai':('intent',(68,1263,1062,1493),50),
 'content-title':('video-content',(62,292,1067,588),'ink'),
 'vlogs':('video-content',(60,646,547,1029),52),
 'reels':('video-content',(579,646,1067,1029),52),
 'cartoons':('video-content',(60,1083,547,1467),52),
 'ads':('video-content',(579,1083,1067,1467),52),
 'next':('video-content',(64,2185,1061,2306),60),
 'cadence-title':('cadence',(85,302,1040,550),'ink'),
 'daily':('cadence',(68,662,1062,891),50),
 'weekly':('cadence',(68,963,1062,1192),50),
 'project':('cadence',(68,1263,1062,1493),50),
 'create':('video-landing',(32,160,340,252),'dark-ink'),
 'videos-tab':('video-landing',(192,302,387,377),'dark-ink'),
 'tools-title':('video-landing',(33,421,298,477),'dark-ink'),
 'generator':('video-landing',(38,525,446,829),0),
 'studio':('video-landing',(461,525,869,829),0),
}
native={};sprites={}
for name,(src,box,masktype) in CROPS.items():
 im=Image.open(V/(src+'.png')).convert('RGBA').crop(box)
 if masktype=='ink':
  a=np.array(im);light=a[:,:,:3].max(axis=2);alpha=np.where(light>90,np.clip((light.astype(float)-17)/238,0,1)*255,0).astype('uint8');im=Image.new('RGBA',im.size,'white');im.putalpha(Image.fromarray(alpha))
 elif masktype=='dark-ink':
  a=np.array(im);alpha=255-a[:,:,:3].min(axis=2);im.putalpha(Image.fromarray(alpha.astype('uint8')))
 elif masktype:
  mask=Image.new('L',im.size);ImageDraw.Draw(mask).rounded_rectangle((0,0,im.width-1,im.height-1),masktype,fill=255);im.putalpha(mask)
 native[name]=im
 # Original native selected border from the current prototype's CSS.
 if name=='weekly':
  im=im.copy();ImageDraw.Draw(im).rounded_rectangle((2,2,im.width-3,im.height-3),48,outline='#ec43f3',width=5);native['weekly-selected']=im
for name,im in native.items():
 pad=65;canvas=Image.new('RGBA',(im.width+pad*2,im.height+pad*2));alpha=Image.new('L',canvas.size);alpha.paste(im.getchannel('A'),(pad,pad+12));alpha=alpha.filter(ImageFilter.GaussianBlur(18)).point(lambda v:int(v*(0 if name.endswith('title') or name in ['create','videos-tab'] else .23)));sh=Image.new('RGBA',canvas.size,(0,0,0,0));sh.putalpha(alpha);canvas.alpha_composite(sh);canvas.alpha_composite(im,(pad,pad));sprites[name]=(np.array(canvas),im.size,pad)

def clamp(p):return max(0,min(1,p))
def smooth(p):p=clamp(p);return p*p*p*(p*(p*6-15)+10)
def ease(p):return 1-(1-clamp(p))**4
def mix(a,b,p):return a+(b-a)*p
def ramp(t,a,b):return smooth((t-a)/(b-a))
Y,X=np.mgrid[0:H,0:W]
# Quiet magenta light echoes the original source background; no spatial grid.
glow=np.exp(-(((X-W*.18)/(W*.55))**2+((Y-H*.26)/(H*.5))**2))
DARK=np.stack([17+20*glow,17+2*glow,17+21*glow],axis=-1).astype('uint8')
WHITE=np.full((H,W,3),255,dtype='uint8')

def sprite(out,name,x,y,width,angle=0,opacity=1,pitch=0):
 if opacity<=.001:return
 a,(iw,ih),pad=sprites[name];z=width/iw;sw,sh=a.shape[1]*z,a.shape[0]*z
 pts=np.array([[-sw/2,-sh/2],[sw/2,-sh/2],[sw/2,sh/2],[-sw/2,sh/2]],float)
 depth=1+pts[:,1]*math.sin(math.radians(pitch))/1900;pts[:,0]/=depth;pts[:,1]/=depth
 th=math.radians(angle);pts=pts@np.array([[math.cos(th),math.sin(th)],[-math.sin(th),math.cos(th)]])+[x,y]
 x0=max(0,int(pts[:,0].min())-2);y0=max(0,int(pts[:,1].min())-2);x1=min(W,int(pts[:,0].max())+3);y1=min(H,int(pts[:,1].max())+3)
 if x1<=x0 or y1<=y0:return
 src=np.float32([[0,0],[a.shape[1],0],[a.shape[1],a.shape[0]],[0,a.shape[0]]]);m=cv2.getPerspectiveTransform(src,(pts-[x0,y0]).astype('float32'));im=cv2.warpPerspective(a,m,(x1-x0,y1-y0),flags=cv2.INTER_LINEAR)
 al=im[:,:,3:4].astype(float)*opacity/255;out[y0:y1,x0:x1]=(out[y0:y1,x0:x1]*(1-al)+im[:,:,:3]*al).astype('uint8')

def tap(out,x,y,t,start):
 p=(t-start)/.32
 if 0<p<1:
  a=out.copy();cv2.circle(a,(round(x),round(y)),round(8+20*ease(p)),(236,67,243),2,cv2.LINE_AA);cv2.addWeighted(a,1-p,out,p,0,out)

def opening(out,t,entry=1):
 e=ease(t/.55);focus=ramp(t,1.28,1.92)
 sprite(out,'intent-title',580,124,730,opacity=entry*(1-focus))
 for i,name in enumerate(['intent-video','intent-photo','intent-ai']):
  lift=ease((t-i*.055)/.55);basey=330+i*205+14*(1-lift)
  if i==0:
   x=580;y=mix(basey,435,focus);w=mix(850,1000,focus);op=1-ramp(t,1.7,2.08);ang=-1.1*(1-lift)
  else:
   x=580+(-1 if i==1 else 1)*550*focus;y=basey+70*focus;w=850*(1-.12*focus);op=1-focus;ang=(i*2-3)*(1-lift)+(-8 if i==1 else 8)*focus
  sprite(out,name,x,y,w,angle=ang,opacity=entry*op,pitch=2*(1-lift))
 tap(out,580,330,t,1.06)

def content(out,t):
 arrival=ramp(t,1.73,2.28);focus=ramp(t,3.42,4.02);leave=ramp(t,4.28,4.83)
 sprite(out,'content-title',580,118+35*(1-arrival),700,opacity=ramp(t,1.92,2.28)*(1-focus))
 for i,name in enumerate(['reels','cartoons','ads','vlogs']):
  index={'vlogs':0,'reels':1,'cartoons':2,'ads':3}[name];x=370+(index%2)*420;y=370+(index//2)*315
  p=ease((t-1.87-index*.065)/.63)
  if name=='vlogs':
   x=mix(x,580,focus);y=mix(y,430,focus);width=mix(370,510,focus);angle=-4*(1-p);op=p*(1-leave)
  else:
   x+=(1 if index%2 else -1)*490*focus;y+=30*focus;width=370*(1-.1*focus);angle=(4 if index%2 else -4)*(1-p)+(-6 if index%2 else 6)*focus;op=p*(1-focus)
  sprite(out,name,x,y+65*(1-p)-80*leave,width,angle=angle,opacity=op,pitch=6*(1-p))
 p=ease((t-3.64)/.5);sprite(out,'next',580,752+40*(1-p)-80*leave,610,opacity=p*(1-leave))
 tap(out,580,752,t,4.04)

def cadence(out,t):
 arrive=ramp(t,4.75,5.15);focus=ramp(t,5.77,6.39);leave=ramp(t,6.32,6.84)
 sprite(out,'cadence-title',580,123+38*(1-arrive),740,opacity=arrive*(1-focus))
 for i,name in enumerate(['daily','weekly','project']):
  p=ease((t-4.53-i*.06)/.58);y=330+i*205+38*(1-p);x=580;w=850
  if i==1:
   x=580;y=mix(y,435,focus);w=mix(850,1000,focus);op=p*(1-leave);name='weekly-selected' if t>=5.75 else name
  else:x+=(1 if i==0 else -1)*620*focus;op=p*(1-focus)
  sprite(out,name,x,y,w,angle=(i-1)*1.4*(1-p),opacity=op,pitch=3*(1-p))
 tap(out,580,535,t,5.52)

def landing(out,t):
 p=ramp(t,6.43,7.05);leaving=ramp(t,9.25,9.98)
 # The selected cadence card's surface becomes the light destination. The
 # original Videos tab stays visible inside that same growing rounded shape.
 dest=WHITE.copy();header=ease((p-.32)/.55)
 sprite(dest,'videos-tab',mix(580,830,p),mix(435,150,p),mix(320,265,p))
 sprite(dest,'create',247,147,355,opacity=header)
 sprite(dest,'tools-title',252,322,320,opacity=header)
 for i,name in enumerate(['generator','studio']):
  q=ease((t-6.54-i*.08)/.62);x=318+524*i;y=554+65*(1-q)
  sprite(dest,name,x,y,470,angle=(-3 if i==0 else 3)*(1-q),opacity=q,pitch=6*(1-q))
 rw=mix(1000,W,p);rh=mix(230,H,p);rad=mix(50,0,p)
 mask=Image.new('L',(W,H));ImageDraw.Draw(mask).rounded_rectangle(((W-rw)/2,(H-rh)/2,(W+rw)/2,(H+rh)/2),rad,fill=255)
 mask=np.array(mask)
 if leaving:
  offset=-round((H+40)*leaving);matrix=np.float32([[1,0,0],[0,1,offset]])
  dest=cv2.warpAffine(dest,matrix,(W,H),flags=cv2.INTER_LINEAR,borderValue=(255,255,255));mask=cv2.warpAffine(mask,matrix,(W,H),flags=cv2.INTER_LINEAR)
 out[:]=(out*(1-mask[:,:,None]/255)+dest*(mask[:,:,None]/255)).astype('uint8')

def frame(t):
 out=DARK.copy()
 if t<2.12:opening(out,t)
 if 1.73<t<4.85:content(out,t)
 if 4.42<t<6.85:cadence(out,t)
 # Opening lives beneath the opaque departing surface; no empty loop stage.
 if t>=9.25:opening(out,0)
 if t>=6.43:landing(out,t)
 return Image.fromarray(out)

def stills():
 times=[0,.6,1.5,2.05,2.7,3.7,4.5,5.2,6.1,6.8,7.7,9.8]
 sheet=Image.new('RGB',(1400,945),'#dddddf');d=ImageDraw.Draw(sheet)
 for i,t in enumerate(times):
  im=frame(t);im.save(OUT/f'frame-{t:.2f}.jpg',quality=95);im.thumbnail((350,263));x=(i%4)*350;y=(i//4)*315;sheet.paste(im,(x,y+25));d.text((x+10,y+7),f'{t:.2f}s',fill='#222')
 sheet.save(OUT/'contact-sheet.jpg',quality=95);frame(2.75).save(OUT/'case-activation.jpg',quality=96)
 frame(0).save(OUT/'opening.png');frame(DURATION-1/FPS).save(OUT/'ending.png')

def render():
 writer=ff.write_frames(str(OUT/'case-activation.mp4'),(W,H),fps=FPS,codec='libx264',pix_fmt_in='rgb24',pix_fmt_out='yuv420p',quality=None,macro_block_size=2,output_params=['-crf','18','-preset','fast','-movflags','+faststart','-an'],ffmpeg_log_level='error');writer.send(None)
 for n in range(round(DURATION*FPS)):
  writer.send(frame(n/FPS).tobytes())
  if n%120==0:print(n,flush=True)
 writer.close()
if __name__=='__main__':
 stills()
 if '--stills' not in sys.argv:render()
