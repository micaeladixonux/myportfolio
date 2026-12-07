"""Activation: native onboarding choices on a continuous editorial grid.

One coherent Video → Vlogs → cadence → Videos route. UI crops and Gilroy
letterforms are reused from the original exports; the grid/camera are staging.
Run with /tmp/portfolio-media-tools/bin/python; --stills skips encoding.
"""
from pathlib import Path
import importlib.util, math, json, hashlib, sys
import numpy as np
import cv2
from PIL import Image, ImageDraw, ImageFilter
import imageio_ffmpeg as ff

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT/'source-previews/activation-grid-direction'
OUT.mkdir(parents=True, exist_ok=True)
W, H, FPS, DURATION = 1160, 870, 60, 10.8
spec = importlib.util.spec_from_file_location('activation_source', ROOT/'scripts/render-activation-personality-film.py')
source = importlib.util.module_from_spec(spec)
spec.loader.exec_module(source)
native = {name: im.copy() for name, im in source.native.items()}

# Preserve source heading letterforms on a detached dark surface. These are
# editorial crops, not new product controls or a recreation of the phone screen.
for name in ['intent-title', 'content-title', 'cadence-title']:
    title = native[name]
    panel = Image.new('RGBA', (title.width+100, title.height+66))
    ImageDraw.Draw(panel).rounded_rectangle((0,0,panel.width-1,panel.height-1),48,fill='#111111')
    panel.alpha_composite(title,(50,33))
    native[name] = panel
im = native['intent-video'].copy()
ImageDraw.Draw(im).rounded_rectangle((2,2,im.width-3,im.height-3),48,outline='#ec43f3',width=5)
native['intent-selected'] = im

# A separate native white toolbar leaves the grid visible around the destination.
bar = Image.new('RGBA',(1000,176))
ImageDraw.Draw(bar).rounded_rectangle((0,0,999,175),32,fill='white')
native['destination-bar'] = bar

sprites={}
for name,im in native.items():
    pad=80
    layer=Image.new('RGBA',(im.width+2*pad,im.height+2*pad))
    alpha=Image.new('L',layer.size)
    if name not in ['create','videos-tab','tools-title']:
        alpha.paste(im.getchannel('A'),(pad,pad+18))
        alpha=alpha.filter(ImageFilter.GaussianBlur(24)).point(lambda v:round(v*.17))
    shadow=Image.new('RGBA',layer.size,(37,29,51,0));shadow.putalpha(alpha)
    layer.alpha_composite(shadow);layer.alpha_composite(im,(pad,pad))
    a=np.array(layer,dtype=np.float32)/255
    a[:,:,:3]*=a[:,:,3:4]
    sprites[name]=(a,im.size,pad)

def clamp(p):return max(0.,min(1.,p))
def smooth(p):p=clamp(p);return p*p*p*(p*(p*6-15)+10)
def ease(p):return 1-(1-clamp(p))**4
def mix(a,b,p):return a+(b-a)*p
def ramp(t,a,b):return smooth((t-a)/(b-a))

# The final camera reaches a second copy of the opening, one 5000px grid period
# away. The loop travels forward; it never rewinds the onboarding journey.
CAM=[
 (0,(0,0,.94,-1.5)),(.65,(0,0,.94,-1.5)),
 (1.18,(0,-102,1.08,-.6)),(1.48,(0,-102,1.08,-.6)),
 (2.24,(1250,0,.91,1.2)),(3.15,(1250,0,.91,1.2)),
 (3.82,(1250,28,1.03,0)),(4.17,(1250,28,1.03,0)),
 (4.94,(2500,0,.94,-1.3)),(5.65,(2500,0,.94,-1.3)),
 (6.23,(2500,30,1.05,0)),(6.38,(2500,30,1.05,0)),
 (7.15,(3750,0,.97,1.2)),(8.65,(3750,0,.97,1.2)),
 (9.15,(3750,0,.97,1.2)),(10.24,(5000,0,.94,-1.5)),
 (10.8,(5000,0,.94,-1.5)),
]
def camera(t):
    for (a,av),(b,bv) in zip(CAM,CAM[1:]):
        if a<=t<=b:
            p=smooth((t-a)/(b-a))
            return np.array([mix(x,y,p) for x,y in zip(av,bv)])
    return np.array(CAM[-1][1])
def project(points,cam):
    cx,cy,z,roll=cam;th=math.radians(roll)
    rotation=np.array([[math.cos(th),-math.sin(th)],[math.sin(th),math.cos(th)]])
    return ((np.asarray(points)-[cx,cy])@rotation.T)*z+[W/2,H/2]

yy,xx=np.mgrid[0:H,0:W]
glow=np.exp(-(((xx-W*.55)/(W*.8))**2+((yy-H*.40)/(H*.9))**2))
BASE=np.stack([249-4*glow,248-6*glow,251-2*glow],axis=-1).astype(np.uint8)
def background(cam):
    out=BASE.copy();cx,cy,z,_=cam;reach=1200/z
    for axis,center in [(0,cx),(1,cy)]:
        for value in range(math.floor((center-reach)/50)*50,math.ceil((center+reach)/50)*50,50):
            points=[(value,cy-reach),(value,cy+reach)] if axis==0 else [(cx-reach,value),(cx+reach,value)]
            points=project(points,cam).astype(int)
            colour=(218,214,227) if value%250==0 else (233,230,239)
            cv2.line(out,tuple(points[0]),tuple(points[1]),colour,1,cv2.LINE_AA)
    return out

def sprite(out,name,x,y,width,cam,angle=0,opacity=1):
    if opacity<.001:return
    image,(iw,ih),pad=sprites[name];factor=width/iw
    sw,sh=image.shape[1]*factor,image.shape[0]*factor
    pts=np.array([[-sw/2,-sh/2],[sw/2,-sh/2],[sw/2,sh/2],[-sw/2,sh/2]])
    a=math.radians(angle);pts=pts@np.array([[math.cos(a),math.sin(a)],[-math.sin(a),math.cos(a)]])+[x,y]
    dst=project(pts,cam).astype(np.float32)
    x0=max(0,int(dst[:,0].min())-2);y0=max(0,int(dst[:,1].min())-2)
    x1=min(W,int(dst[:,0].max())+3);y1=min(H,int(dst[:,1].max())+3)
    if x1<=x0 or y1<=y0:return
    src=np.float32([[0,0],[image.shape[1],0],[image.shape[1],image.shape[0]],[0,image.shape[0]]])
    matrix=cv2.getPerspectiveTransform(src,(dst-[x0,y0]).astype(np.float32))
    warped=cv2.warpPerspective(image,matrix,(x1-x0,y1-y0),flags=cv2.INTER_CUBIC)
    alpha=np.clip(warped[:,:,3:4]*opacity,0,1);colour=np.clip(warped[:,:,:3]*opacity,0,1)
    out[y0:y1,x0:x1]=np.clip(out[y0:y1,x0:x1]*(1-alpha)+colour*255,0,255).astype(np.uint8)

def tap(out,x,y,t,start,cam):
    p=(t-start)/.3
    if not 0<p<1:return
    c=project([(x,y)],cam)[0].astype(int);over=out.copy()
    cv2.circle(over,tuple(c),round(8+23*ease(p)),(218,29,232),2,cv2.LINE_AA)
    cv2.circle(over,tuple(c),4,(218,29,232),-1,cv2.LINE_AA)
    cv2.addWeighted(over,1-p,out,p,0,out)

def intent(out,cam,t,origin=0):
    focus=ramp(t,.76,1.28) if origin==0 else 0
    sprite(out,'intent-title',origin,-307,756,cam,opacity=1-focus)
    for i,name in enumerate(['intent-video','intent-photo','intent-ai']):
        x=origin;y=-75+i*210;w=790;op=1
        if i==0:
            y=mix(y,-100,focus);w=mix(w,875,focus)
            name='intent-selected' if focus>.15 else name
        else:
            x+=(-1 if i==1 else 1)*145*focus;op=1-focus
        sprite(out,name,x,y,w,cam,angle=(-1 if i==0 else .6)*(1-focus),opacity=op)
    if origin==0:tap(out,240,-75,t,.66,cam)

def content(out,cam,t):
    focus=ramp(t,3.30,3.83)
    dismiss=ramp(t,3.16,3.43)
    sprite(out,'content-title',1250,-325,720,cam,opacity=1-dismiss)
    for i,name in enumerate(['vlogs','reels','cartoons','ads']):
        x=1250+(-197 if i%2==0 else 197);y=-38+(i//2)*294
        enter=ease((t-1.75-i*.045)/.55);y+=32*(1-enter)
        if i==0:
            x=mix(x,1250,focus);y=mix(y,-43,focus);w=mix(355,520,focus);op=1
        else:
            x+=(-1 if i%2==0 else 1)*185*focus;w=355;op=1-dismiss
        sprite(out,name,x,y,w,cam,angle=(-1.5 if i%2==0 else 1.5)*(1-enter),opacity=op)
    sprite(out,'next',1250,297,635,cam,opacity=ramp(t,3.72,3.94))
    tap(out,1250,297,t,3.93,cam)

def cadence(out,cam,t):
    focus=ramp(t,5.86,6.25)
    dismiss=ramp(t,5.66,5.88)
    sprite(out,'cadence-title',2500,-307,756,cam,opacity=1-dismiss)
    for i,name in enumerate(['daily','weekly','project']):
        x=2500;y=-75+i*210;w=790;op=1
        if i==1:
            y=mix(y,30,focus);w=mix(w,900,focus)
            name='weekly-selected' if t>=5.45 else name
        else:
            x+=(-1 if i==0 else 1)*230*focus;op=1-dismiss
        sprite(out,name,x,y,w,cam,angle=(i-1)*.6*(1-focus),opacity=op)
    tap(out,2750,135,t,5.28,cam)

def destination(out,cam,t):
    sprite(out,'destination-bar',3750,-245,940,cam)
    sprite(out,'create',3480,-246,260,cam)
    sprite(out,'videos-tab',4050,-246,210,cam)
    sprite(out,'tools-title',3444,-91,280,cam)
    for i,name in enumerate(['generator','studio']):
        p=ease((t-6.70-i*.10)/.63)
        sprite(out,name,3510+i*480,146+45*(1-p),440,cam,angle=(-2 if i==0 else 2)*(1-p),opacity=p)

def frame(t):
    cam=camera(t);out=background(cam)
    intent(out,cam,t)
    content(out,cam,t)
    cadence(out,cam,t)
    destination(out,cam,t)
    intent(out,cam,0,5000)
    return out

TIMES=[0,.7,1.25,1.85,2.5,3.5,3.95,4.65,5.2,5.95,6.6,7.25,8.3,9.45,10.3,10.78]
def stills():
    sheet=Image.new('RGB',(1400,284*math.ceil(len(TIMES)/4)),(237,235,241));draw=ImageDraw.Draw(sheet)
    for i,t in enumerate(TIMES):
        im=Image.fromarray(frame(t));im.save(OUT/f'frame-{t:05.2f}.jpg',quality=95)
        sheet.paste(im.resize((350,263),Image.Resampling.LANCZOS),((i%4)*350,(i//4)*284))
        draw.text(((i%4)*350+8,(i//4)*284+266),f'{t:.2f}s',fill='#222')
    sheet.save(OUT/'contact-sheet.jpg',quality=95)
    Image.fromarray(frame(2.65)).save(OUT/'case-activation.jpg',quality=96)

def render():
    video=OUT/'case-activation.mp4'
    writer=ff.write_frames(str(video),(W,H),fps=FPS,codec='libx264',pix_fmt_in='rgb24',pix_fmt_out='yuv420p',quality=None,macro_block_size=2,output_params=['-crf','18','-preset','slow','-movflags','+faststart','-an'],ffmpeg_log_level='error');writer.send(None)
    for n in range(round(DURATION*FPS)):
        writer.send(frame(n/FPS))
        if n%120==0:print(f'Rendered {n}/648',flush=True)
    writer.close()
    reader=ff.read_frames(str(video));meta=next(reader);count=0;first=None;last=None
    for data in reader:
        a=np.frombuffer(data,np.uint8).reshape(H,W,3)
        if first is None:first=a.copy()
        last=a.copy();count+=1
    assert count==648
    payload=video.read_bytes()
    validation={'dimensions':meta['size'],'fps':meta['fps'],'duration':meta['duration'],'decoded_frames':count,'codec':meta['codec'],'audio':meta.get('audio_codec'),'faststart':payload.find(b'moov')<payload.find(b'mdat'),'bytes':len(payload),'sha256':hashlib.sha256(payload).hexdigest(),'source_loop_difference':float(np.mean(np.abs(frame(0).astype(float)-frame(DURATION-1/FPS).astype(float)))),'decoded_loop_difference':float(np.mean(np.abs(first.astype(float)-last.astype(float)))),'sources':{str(p.relative_to(ROOT)):hashlib.sha256(p.read_bytes()).hexdigest() for p in [source.V/(name+'.png') for name in ['intent','video-content','cadence','video-landing']]}}
    (OUT/'validation.json').write_text(json.dumps(validation,indent=2)+'\n');print(json.dumps(validation,indent=2))

if __name__=='__main__':
    stills()
    if '--stills' not in sys.argv:render()
