"""Author an Agents-specific grid workspace from native product UI captures.

No generated UI/text. Camera staging is editorial; queue/handoff share a brief,
while Canvas is a separate board. Run with --stills to inspect before encoding.
"""
from pathlib import Path
import sys, math, json, hashlib
import numpy as np
import cv2
from PIL import Image, ImageDraw, ImageFilter
import imageio_ffmpeg as ff

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'source-previews/agents-grid-direction'
OUT.mkdir(parents=True, exist_ok=True)
L = ROOT / 'dist/assets/motion-layers'
C = ROOT / 'source-previews/card-covers/captures'
W, H, FPS, DURATION = 1160, 870, 60, 10.8

def load(p): return Image.open(p).convert('RGBA')
def crop(p, box, radius=0):
    im = load(p).crop(box)
    if radius:
        mask = Image.new('L', im.size)
        ImageDraw.Draw(mask).rounded_rectangle((0,0,im.width-1,im.height-1), radius, fill=255)
        im.putalpha(mask)
    return im

def queue(which):
    # Preserve the real overlap between the queue and input component.
    editing = which in ('edit', 'edited')
    tray = load(L / ('queue-editing.png' if editing else ('queue-final.png' if which == 'final' else 'queue-two.png')))
    comp = load(L / ('composer-edited.png' if which == 'edited' else 'composer-edit-original.png' if editing else 'composer-idle.png'))
    offset = 420 if editing else 600
    im = Image.new('RGBA', (1824, offset + comp.height))
    im.alpha_composite(tray)
    im.alpha_composite(comp, (0,offset))
    return im

native = {
    'queue': queue('initial'), 'queue-edit': queue('edit'),
    'queue-edited': queue('edited'), 'queue-final': queue('final'),
    'preparing': crop(C/'handoff-progress.png', (614,666,1062,794), 64),
    'received': crop(C/'handoff-context.png', (614,166,1114,294), 64),
    'visual': crop(C/'handoff-context.png', (648,556,1476,712), 24),
}
canvas = ROOT/'dist/assets/work-originals/canvas-working.png'
native['artifact'] = crop(canvas, (486,272,743,575), 15)
native['choice'] = crop(canvas, (1137,130,1485,371), 17)

# Bake soft directional shadows once. Native RGBA corners are preserved.
sprites = {}
for name, im in native.items():
    pad = 96
    layer = Image.new('RGBA', (im.width+pad*2,im.height+pad*2))
    alpha = Image.new('L', layer.size)
    alpha.paste(im.getchannel('A'), (pad,pad+24))
    alpha = alpha.filter(ImageFilter.GaussianBlur(30)).point(lambda v: int(v*.22))
    shadow = Image.new('RGBA', layer.size, (25,24,40,0)); shadow.putalpha(alpha)
    layer.alpha_composite(shadow); layer.alpha_composite(im,(pad,pad))
    sprites[name] = (np.array(layer), im.size, pad)

def clamp(v): return max(0., min(1., v))
def smooth(v):
    v=clamp(v); return v*v*v*(v*(v*6-15)+10)
def ease(v):
    v=clamp(v); return 1-(1-v)**4
def mix(a,b,p): return a+(b-a)*p
def ramp(t,a,b): return smooth((t-a)/(b-a))

# x / y / zoom / roll. The same grid continues through every camera move.
CAM = [
 (0,(-30,-45,1.10,-3.2)), (.58,(0,-10,1.02,-2)),
 (.88,(0,-10,1.02,-2)), (1.35,(65,105,1.16,-.8)),
 (1.85,(65,105,1.16,-.8)), (2.3,(0,-10,1.02,-2)),
 (2.8,(0,-10,1.02,-2)), (3.48,(1450,-360,1.05,2.6)),
 (4.05,(1450,-360,1.05,2.6)), (4.8,(1450,-330,1.,1.2)),
 (5.35,(1450,-330,1.,1.2)), (6.12,(2670,280,1.24,-3.5)),
 (6.42,(2670,280,1.24,-3.5)), (7.35,(2880,280,.96,0)),
 (8.65,(2880,280,.96,0)), (9.12,(2820,280,.88,0)),
 (10.15,(-30,-45,1.10,-3.2)), (10.8,(-30,-45,1.10,-3.2)),
]
def camera(t):
    for (a,av),(b,bv) in zip(CAM,CAM[1:]):
        if a<=t<=b:
            p=smooth((t-a)/(b-a)); return np.array([mix(x,y,p) for x,y in zip(av,bv)])
    return np.array(CAM[-1][1])

def project(points, cam):
    cx,cy,z,roll=cam; th=math.radians(roll)
    mat=np.array([[math.cos(th),-math.sin(th)],[math.sin(th),math.cos(th)]])
    return ((np.asarray(points)-[cx,cy])@mat.T)*z+[W/2,H/2]

yy,xx=np.mgrid[0:H,0:W]
glow=np.exp(-(((xx-W*.63)/(W*.7))**2+((yy-H*.43)/(H*.8))**2))
BG=np.stack([247-6*glow,247-7*glow,249-3*glow],axis=-1).astype(np.uint8)

def background(cam,t):
    out=BG.copy(); cx,cy,z,_=cam
    reach=1250/z; step=48
    for x in range(math.floor((cx-reach)/step)*step,math.ceil((cx+reach)/step)*step,step):
        p=project([(x,cy-reach),(x,cy+reach)],cam).astype(int)
        cv2.line(out,tuple(p[0]),tuple(p[1]),(219,219,227) if x%240==0 else (233,233,239),1,cv2.LINE_AA)
    for y in range(math.floor((cy-reach)/step)*step,math.ceil((cy+reach)/step)*step,step):
        p=project([(cx-reach,y),(cx+reach,y)],cam).astype(int)
        cv2.line(out,tuple(p[0]),tuple(p[1]),(219,219,227) if y%240==0 else (233,233,239),1,cv2.LINE_AA)
    # Registration crosses belong to the grid, not to a fictional product flow.
    for x in range(math.floor((cx-reach)/240)*240,math.ceil((cx+reach)/240)*240,240):
        for y in range(math.floor((cy-reach)/240)*240,math.ceil((cy+reach)/240)*240,240):
            p=project([(x,y)],cam)[0].astype(int)
            if -10<p[0]<W+10 and -10<p[1]<H+10:
                cv2.line(out,(p[0]-3,p[1]),(p[0]+3,p[1]),(194,193,208),1,cv2.LINE_AA)
                cv2.line(out,(p[0],p[1]-3),(p[0],p[1]+3),(194,193,208),1,cv2.LINE_AA)
    return out

def sprite(out,name,x,y,width,cam,angle=0,pitch=0,opacity=1):
    if opacity<.001:return
    image,(iw,ih),pad=sprites[name]; scale=width/iw
    sw,sh=image.shape[1]*scale,image.shape[0]*scale
    pts=np.array([[-sw/2,-sh/2],[sw/2,-sh/2],[sw/2,sh/2],[-sw/2,sh/2]])
    # Subtle perspective on lifted components, without squeezing the UI.
    depth=1+pts[:,1]*math.sin(math.radians(pitch))/1900
    pts[:,0]/=depth;pts[:,1]/=depth
    th=math.radians(angle)
    pts=pts@np.array([[math.cos(th),math.sin(th)],[-math.sin(th),math.cos(th)]])+[x,y]
    dst=project(pts,cam).astype(np.float32)
    if dst[:,0].max()<-20 or dst[:,0].min()>W+20 or dst[:,1].max()<-20 or dst[:,1].min()>H+20:return
    x0=max(0,int(dst[:,0].min())-2);y0=max(0,int(dst[:,1].min())-2)
    x1=min(W,int(dst[:,0].max())+3);y1=min(H,int(dst[:,1].max())+3)
    if x1<=x0 or y1<=y0:return
    src=np.float32([[0,0],[image.shape[1],0],[image.shape[1],image.shape[0]],[0,image.shape[0]]])
    m=cv2.getPerspectiveTransform(src,(dst-[x0,y0]).astype(np.float32))
    warped=cv2.warpPerspective(image,m,(x1-x0,y1-y0),flags=cv2.INTER_LINEAR)
    alpha=warped[:,:,3:4].astype(np.float32)*(opacity/255.)
    out[y0:y1,x0:x1]=(out[y0:y1,x0:x1]*(1-alpha)+warped[:,:,:3]*alpha).astype(np.uint8)

def tap(out,x,y,t,start,cam):
    p=(t-start)/.32
    if not 0<=p<=1:return
    c=project([(x,y)],cam)[0].astype(int)
    overlay=out.copy(); r=int(10+26*ease(p))
    cv2.circle(overlay,tuple(c),r,(224,42,243),2,cv2.LINE_AA)
    cv2.circle(overlay,tuple(c),5,(239,67,255),-1,cv2.LINE_AA)
    cv2.addWeighted(overlay,1-p,out,p,0,out)

def frame(t):
    cam=camera(t); out=background(cam,t)
    # The campaign queue: select → edit → save. Reset only off camera.
    qt=t if t<9 else 0
    state='queue' if qt<.86 else 'queue-edit' if qt<1.20 else 'queue-edited' if qt<1.93 else 'queue-final'
    sprite(out,state,0,0,900,cam,pitch=4)
    tap(out,290,-65,t,.68,cam)
    tap(out,391,145,t,1.73,cam)

    # The same campaign gets a new specialist, preserving the approved visual.
    done=ramp(t,4.08,4.34)
    hand_name='preparing' if done<.5 else 'received'
    hand_width=mix(785,875,done)
    sprite(out,'visual',1450,-195+mix(34,0,ramp(t,3.6,4.5)),875,cam,angle=-1,pitch=4)
    sprite(out,hand_name,1450,-440,hand_width,cam,angle=0,pitch=3)
    if 3.45<t<4.2:
        # Original status progress indicator, animated over its native ring.
        center=project([(1165,-440)],cam)[0].astype(int)
        a=int((t-3.45)*400)
        cv2.ellipse(out,tuple(center),(int(72*cam[2]),int(72*cam[2])),cam[3],a,a+90,(238,78,254),2,cv2.LINE_AA)

    # A separate Canvas example: the actual generated object and agent prompt.
    # It ends at the choice; no unrecorded outcome or extra colour variants.
    p=ramp(t,6.3,7.1)
    sprite(out,'artifact',2630,280,450,cam,angle=mix(-3,0,p),pitch=3*(1-p))
    p=ramp(t,6.45,7.15)
    sprite(out,'choice',3160+120*(1-p),280+30*(1-p),525,cam,angle=2*(1-p),opacity=p)

    # Brief directional blur on fast camera travel; settled UI stays pin sharp.
    before=camera(max(0,t-1/120));after=camera(min(DURATION,t+1/120))
    speed=np.linalg.norm((after[:2]-before[:2])*cam[2])
    if speed>12:
        radius=min(10,int(speed*.14)); direction=(after[:2]-before[:2])
        direction=direction/max(1,np.linalg.norm(direction))
        blurred=np.zeros_like(out,dtype=np.float32)
        for k in [-2,-1,0,1,2]:
            shift=direction*radius*k/2
            moved=cv2.warpAffine(out,np.float32([[1,0,shift[0]],[0,1,shift[1]]]),(W,H),borderMode=cv2.BORDER_REPLICATE)
            blurred+=moved.astype(np.float32)/5
        out=blurred.astype(np.uint8)
    return out

times=[0,.7,1.35,2.45,3.75,4.65,6.15,6.9,7.8,9.5,10.79]
sheet=Image.new('RGB',(4*390,3*310),(242,242,246)); draw=ImageDraw.Draw(sheet)
for i,t in enumerate(times):
    im=Image.fromarray(frame(t));im.save(OUT/f'frame-{t:05.2f}.jpg',quality=95)
    sheet.paste(im.resize((390,293),Image.Resampling.LANCZOS),((i%4)*390,(i//4)*310))
    draw.text(((i%4)*390+8,(i//4)*310+294),f'{t:.2f}s',fill=(20,20,30))
sheet.save(OUT/'contact-sheet.jpg',quality=94)
if '--stills' in sys.argv:
    print(OUT/'contact-sheet.jpg');sys.exit(0)

video=OUT/'case-agents.mp4'
writer=ff.write_frames(str(video),(W,H),fps=FPS,codec='libx264',pix_fmt_in='rgb24',pix_fmt_out='yuv420p',quality=None,
    output_params=['-crf','18','-preset','slow','-movflags','+faststart','-an'],macro_block_size=2)
writer.send(None)
for i in range(round(DURATION*FPS)):
    writer.send(frame(i/FPS))
    if i%120==0:print(f'Rendered {i}/{round(DURATION*FPS)}',flush=True)
writer.close()
Image.fromarray(frame(4.65)).save(OUT/'case-agents.jpg',quality=95)
reader=ff.read_frames(str(video));meta=next(reader);count=sum(1 for _ in reader)
report={'dimensions':meta['size'],'fps':meta['fps'],'duration':meta['duration'],'decoded_frames':count,
    'bytes':video.stat().st_size,'sha256':hashlib.sha256(video.read_bytes()).hexdigest(),
    'ui':'Native queue component layers, campaign handoff states and separate Canvas board. No redrawn text.',
    'loop_frame_mean_difference':float(np.abs(frame(0).astype(float)-frame(DURATION-1/FPS).astype(float)).mean())}
(OUT/'validation.json').write_text(json.dumps(report,indent=2)+'\n')
print(json.dumps(report,indent=2))
