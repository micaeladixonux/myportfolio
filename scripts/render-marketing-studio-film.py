"""Review-only Marketing Studio film. Native UI and source concept footage.

A fixed dark workbench with individual popup/card depth and focus changes.
No grid, screen slides, text crossfades, invented copy, metrics or output claims.
Writes only source-previews/marketing-studio-direction.
"""
from pathlib import Path
import sys,math,json,hashlib,subprocess,struct,re
import numpy as np
import cv2
from PIL import Image,ImageDraw,ImageFilter,ImageChops,ImageFont,ImageStat
import imageio_ffmpeg as ff

ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/'source-previews/marketing-studio-direction'
OUT.mkdir(parents=True,exist_ok=True)
C=ROOT/'source-previews/card-covers/captures'
MEDIA=ROOT/'source-previews/case-marketing-campaign/public/media'
W,H,FPS,DURATION=1160,870,60,10.4

def clamp(x):return max(0.,min(1.,x))
def smooth(x):
    x=clamp(x);return x*x*x*(x*(x*6-15)+10)
def ease(x):return 1-(1-clamp(x))**4
def ramp(t,a,b):return smooth((t-a)/(b-a))
def mix(a,b,p):return a+(b-a)*p

def load(path,box=None):
    a=Image.open(path).convert('RGBA')
    return a.crop(box) if box else a

def rounded(a,r):
    a=a.copy();m=Image.new('L',a.size);ImageDraw.Draw(m).rounded_rectangle((0,0,a.width-1,a.height-1),r,fill=255)
    a.putalpha(ImageChops.multiply(a.getchannel('A'),m));return a

def native_type(path,box,matte=28):
    # Remove only the flat native matte around glyphs. Preserve their pixel shapes.
    a=load(path,box);arr=np.array(a);v=arr[:,:,:3].max(axis=2).astype(float)
    alpha=np.clip((v-matte)/(255-matte),0,1)
    fg=np.zeros_like(arr);fg[:,:,:3]=255;fg[:,:,3]=(alpha*255).astype(np.uint8)
    return Image.fromarray(fg)

GOAL=rounded(load(C/'campaign-business.png',(182,520,580,815)),26)
BUDGET=rounded(load(C/'campaign-budget.png',(600,552,1010,879)),35)
HEAD_GOAL=native_type(C/'campaign-business.png',(180,394,724,440))
HEAD_BUDGET=native_type(C/'campaign-budget.png',(180,396,920,446))
HEAD_CONCEPT=native_type(C/'campaign-choice-0.png',(86,48,684,104),17)
COUNTS=[native_type(C/f'campaign-choice-{i}.png',(845,58,965,94),17) for i in range(3)]

# White source labels are unmatted against the original dark video gradient.
def label(index):
    box=(190,654,463,707) if index==0 else (624,654,900,707)
    a=load(C/'campaign-choice-0.png',box);ar=np.array(a);v=ar[:,:,:3].min(axis=2).astype(float)
    alpha=np.clip((v-165)/90,0,1);res=np.zeros_like(ar);res[:,:,:3]=255;res[:,:,3]=(alpha*255).astype(np.uint8)
    return Image.fromarray(res)
LABELS=[label(i) for i in range(2)]
PLAY=[rounded(load(C/'campaign-choice-0.png',((102 if i==0 else 535),641,(182 if i==0 else 615),722)),40) for i in range(2)]
PLUS=[rounded(load(C/'campaign-choice-0.png',((398 if i==0 else 831),149,(471 if i==0 else 904),222)),36) for i in range(2)]
SELECTED=[rounded(load(C/f'campaign-choice-{i+1}.png',((353 if i==0 else 786),151,(468 if i==0 else 901),211)),30) for i in range(2)]

VIDEOS={}
def video(index,t):
    if index not in VIDEOS:
        name=['027e6dff-91f6-4816-9054-d5c8bfabae3b.mp4','9955cdb0-9d3c-4204-8822-2b69c7a086b3.mp4'][index]
        rd=ff.read_frames(str(MEDIA/name),output_params=['-vf','scale=402:602:force_original_aspect_ratio=increase,crop=402:602'])
        meta=next(rd)
        VIDEOS[index]=(meta['fps'],[Image.frombytes('RGB',(402,602),r).convert('RGBA') for r in rd])
    fps,frames=VIDEOS[index];return frames[min(len(frames)-1,max(0,int(t*fps)))].copy()

GRAD=Image.new('RGBA',(402,602));gd=ImageDraw.Draw(GRAD)
for yy in range(395,602):gd.line((0,yy,402,yy),fill=(0,0,0,round(163*(yy-395)/207)))

def concept(index,t,selected,defocus=0,press=0):
    a=video(index,t)
    if defocus>.05:a=a.filter(ImageFilter.GaussianBlur(defocus))
    a.alpha_composite(GRAD)
    a.alpha_composite(LABELS[index],(105,520));a.alpha_composite(PLAY[index],(18,506))
    control=SELECTED[index] if selected else PLUS[index]
    xy=(266,18) if selected else (311,16)
    if press:
        size=(round(control.width*(1-.09*press)),round(control.height*(1-.09*press)))
        b=control.resize(size,Image.Resampling.LANCZOS)
        a.alpha_composite(b,(xy[0]+(control.width-size[0])//2,xy[1]+(control.height-size[1])//2))
    else:a.alpha_composite(control,xy)
    a=rounded(a,31)
    # Native selection border; the media and controls retain their original order.
    if selected:ImageDraw.Draw(a).rounded_rectangle((1,1,400,600),31,outline='#ed2cf2',width=2)
    return a

# Bake shadows for static native controls; dynamic media shadows reuse the same shape.
SHADOWS={}
def padded(a,shadow=True):
    pad=70 if shadow else 2
    result=Image.new('RGBA',(a.width+pad*2,a.height+pad*2))
    if shadow:
        key=(a.width,a.height)
        if key not in SHADOWS:
            alpha=Image.new('L',result.size);alpha.paste(a.getchannel('A'),(pad,pad+22))
            alpha=alpha.filter(ImageFilter.GaussianBlur(22)).point(lambda v:round(v*.62))
            sh=Image.new('RGBA',result.size,(0,0,0,0));sh.putalpha(alpha);SHADOWS[key]=sh
        result.alpha_composite(SHADOWS[key])
    result.alpha_composite(a,(pad,pad))
    return np.array(result),pad
STATIC={}
for n,a in [('goal',GOAL),('budget',BUDGET),('head-goal',HEAD_GOAL),('head-budget',HEAD_BUDGET),('head-concept',HEAD_CONCEPT)]+[(f'count-{i}',a) for i,a in enumerate(COUNTS)]:
    STATIC[n]=(padded(a,not n.startswith(('head','count'))),a.size)

# The stage remains fixed: a native dark-plum atmosphere, with no graphic grid.
yy,xx=np.mgrid[0:H,0:W]
light=np.exp(-(((xx-W*.50)/(W*.58))**2+((yy-H*.23)/(H*.72))**2))
plum=np.exp(-(((xx-W*.55)/(W*.40))**2+((yy-H*.70)/(H*.63))**2))
BG=np.stack([15+8*light+4*plum,15+5*light,17+8*light+5*plum],axis=-1).astype(np.uint8)

# Independent object perspective: no world camera or cross-screen board travel.
def blit(out,item,cx,cy,width,roll=0,yaw=0,pitch=0,shadow=True):
    if isinstance(item,str):
        (arr,pad),(iw,ih)=STATIC[item]
    else:
        iw,ih=item.size;arr,pad=padded(item,shadow)
    scale=width/iw;sw=arr.shape[1]*scale;sh=arr.shape[0]*scale
    p=np.array([[-sw/2,-sh/2,0],[sw/2,-sh/2,0],[sw/2,sh/2,0],[-sw/2,sh/2,0]],dtype=float)
    ya,pi,ro=map(math.radians,(yaw,pitch,roll))
    rx=np.array([[1,0,0],[0,math.cos(pi),-math.sin(pi)],[0,math.sin(pi),math.cos(pi)]])
    ry=np.array([[math.cos(ya),0,math.sin(ya)],[0,1,0],[-math.sin(ya),0,math.cos(ya)]])
    rz=np.array([[math.cos(ro),-math.sin(ro),0],[math.sin(ro),math.cos(ro),0],[0,0,1]])
    p=p@rx.T@ry.T@rz.T;depth=1+p[:,2]/1650
    q=p[:,:2]/depth[:,None]+[cx,cy]
    if q[:,0].max()<0 or q[:,0].min()>W or q[:,1].max()<0 or q[:,1].min()>H:return
    x0=max(0,int(q[:,0].min())-2);x1=min(W,int(q[:,0].max())+3)
    y0=max(0,int(q[:,1].min())-2);y1=min(H,int(q[:,1].max())+3)
    if x1<=x0 or y1<=y0:return
    corners=np.float32([[0,0],[arr.shape[1],0],[arr.shape[1],arr.shape[0]],[0,arr.shape[0]]])
    mat=cv2.getPerspectiveTransform(corners,(q-[x0,y0]).astype(np.float32))
    warped=cv2.warpPerspective(arr,mat,(x1-x0,y1-y0),flags=cv2.INTER_CUBIC)
    alpha=warped[:,:,3:4].astype(float)/255
    out[y0:y1,x0:x1]=(out[y0:y1,x0:x1]*(1-alpha)+warped[:,:,:3]*alpha).astype(np.uint8)

# Actual UI responses: first + -> quantity at 2.78 s, second at 4.48 s.
FIRST,SECOND=2.78,4.48

def pulse(t,at):
    p=(t-at+.13)/.26
    return math.sin(math.pi*p) if 0<p<1 else 0

def goal(out,t,returning=False):
    if returning:
        e=ramp(t,9.22,10.05)
        hy=mix(-120,125,ramp(t,9.52,9.96))
        blit(out,'head-goal',580,hy,930,shadow=False)
        blit(out,'goal',580,mix(550,515,e),mix(1500,730,e),roll=mix(-4,-1.25,e),yaw=mix(-9,0,e),pitch=4)
    else:
        leave=ramp(t,1.30,1.70)
        blit(out,'head-goal',580,mix(125,-120,ramp(t,1.30,1.53)),930,shadow=False)
        blit(out,'goal',580,mix(515,550,leave),mix(730,1550,leave),roll=mix(-1.25,-5,leave),yaw=-12*leave,pitch=4)

def concepts(out,t):
    arrive=ramp(t,1.70,2.38);depart=ramp(t,5.80,6.18)
    rack=ramp(t,3.42,4.08);settle=ramp(t,4.86,5.42)
    selected=[t>=FIRST,t>=SECOND];count=sum(selected)
    head_arrive=ramp(t,2.04,2.40);head_depart=ramp(t,5.78,6.03)
    hy=mix(-120,85,head_arrive)-210*head_depart
    blit(out,'head-concept',447,hy,730,shadow=False)
    blit(out,f'count-{count}',1002,hy,163,shadow=False)
    poses=[]
    for i in range(2):
        focus=(1-rack) if i==0 else rack
        targetw=mix(mix(378,445,focus),420,settle)
        targetx=mix(mix(310,330,focus) if i==0 else mix(845,823,focus),320+520*i,settle)
        targetroll=mix((-1 if i==0 else 1)*mix(2.5,1.25,focus),(-.3 if i==0 else .3),settle)
        targetyaw=mix((-1 if i==0 else 1)*mix(13,2,focus),0,settle)
        e=ramp(t,1.70,2.38)
        # On-motion cuts preserve a dominant native object through each edit.
        # The first creative opens in macro; the second takes the final close-up.
        x=mix(580 if i==0 else 1580,targetx,e)
        y=mix(510,477,e)
        w=mix(1050 if i==0 else 430,targetw,e)
        roll=mix(-4 if i==0 else 3,targetroll,e)
        pitch=3*(1-e)
        if depart:
            x=mix(x,-700 if i==0 else 580,depart)
            y=mix(y,480,depart)
            w=mix(w,500 if i==0 else 1050,depart)
            roll=mix(roll,-6 if i==0 else -3,depart)
        defocus=(1-focus)*(1-settle)*1.65
        # All type is composited after footage defocus, so controls stay sharp.
        card=concept(i,max(0,min(5.0,t-1.7)),selected[i],defocus,pulse(t,FIRST if i==0 else SECOND))
        poses.append((focus+(10*depart if i==1 else 0),card,x,y,w,roll,targetyaw,pitch))
    for _,card,x,y,w,r,yaw,pitch in sorted(poses,key=lambda p:p[0]):
        blit(out,card,x,y,w,r,yaw,pitch)

def budget(out,t):
    arrive=ramp(t,6.18,6.92);depart=ramp(t,8.75,9.22)
    hy=mix(-120,125,ramp(t,6.44,6.88))-245*ramp(t,8.72,8.98)
    blit(out,'head-budget',580,hy,1000,shadow=False)
    blit(out,'budget',580+145*(1-arrive)+145*depart,mix(580,520,arrive)+30*depart,mix(mix(1320,710,arrive),1450,depart),
         roll=mix(-3,.7,arrive)-4*depart,yaw=mix(-6,-2,arrive)-6*depart,pitch=0)

def frame(t):
    out=BG.copy()
    if t<1.70:goal(out,t)
    elif t<6.18:concepts(out,t)
    elif t<9.22:budget(out,t)
    else:goal(out,t,True)
    return out

FONT=ImageFont.truetype('/System/Library/Fonts/Helvetica.ttc',17)
TIMES=[0,1.0,1.62,2.1,2.85,3.76,4.6,5.4,6.17,6.7,7.5,8.5,9.12,9.68,10.38]

def stills():
    sheet=Image.new('RGB',(4*360,4*297),'#ececee');dr=ImageDraw.Draw(sheet)
    for i,t in enumerate(TIMES):
        im=Image.fromarray(frame(t));im.save(OUT/f'frame-{t:05.2f}.jpg',quality=94)
        im.thumbnail((360,270));x=i%4*360;y=i//4*297;sheet.paste(im,(x,y+27));dr.text((x+9,y+5),f'{t:.2f}s',font=FONT,fill='#202020')
    sheet.save(OUT/'contact-sheet.jpg',quality=94)
    comp=Image.new('RGB',(1050,287),'#ececee');dr=ImageDraw.Draw(comp)
    for i,(t,label_) in enumerate([(1.0,'Campaign goal'),(5.4,'Selected video concepts'),(7.5,'Campaign budget')]):
        im=Image.fromarray(frame(t)).resize((350,263),Image.Resampling.LANCZOS);comp.paste(im,(i*350,24));dr.text((i*350+8,3),label_,font=FONT,fill='#202020')
    comp.save(OUT/'card-scale.jpg',quality=95)
    # Inspect both sides of each hard cut, not only settled review frames.
    trans=Image.new('RGB',(3*350,3*290),'#ececee');td=ImageDraw.Draw(trans)
    for i,t in enumerate([1.68,1.70,1.76,6.15,6.18,6.24,9.20,9.22,9.28]):
        im=Image.fromarray(frame(t)).resize((350,263),Image.Resampling.LANCZOS)
        x=i%3*350;y=i//3*290;trans.paste(im,(x,y+27));td.text((x+9,y+5),f'{t:.2f}s',font=FONT,fill='#202020')
    trans.save(OUT/'transitions.jpg',quality=94)
    Image.fromarray(frame(5.4)).save(OUT/'case-marketing.jpg',quality=95,subsampling=0)

def validate(path):
    rd=ff.read_frames(str(path));meta=next(rd);count=0;first=last=None
    for raw in rd:
        if first is None:first=raw
        last=raw;count+=1
    dec=subprocess.run([ff.get_ffmpeg_exe(),'-v','error','-i',str(path),'-f','null','-'],capture_output=True,text=True)
    probe=subprocess.run([ff.get_ffmpeg_exe(),'-hide_banner','-i',str(path)],capture_output=True,text=True)
    atoms=[]
    with path.open('rb') as f:
        while f.tell()<path.stat().st_size:
            at=f.tell();h=f.read(8)
            if len(h)<8:break
            size,name=struct.unpack('>I4s',h)
            if size==1:size=struct.unpack('>Q',f.read(8))[0]
            if size==0:size=path.stat().st_size-at
            atoms.append(name.decode());f.seek(at+size)
    diff=ImageStat.Stat(ImageChops.difference(Image.frombytes('RGB',(W,H),first),Image.frombytes('RGB',(W,H),last)))
    report={'file':path.name,'dimensions':meta['size'],'fps':meta['fps'],'duration':meta['duration'],'decoded_frames':count,'codec':meta['codec'],'pixel_format':meta['pix_fmt'],
        'bytes':path.stat().st_size,'megabytes':round(path.stat().st_size/1e6,3),'sha256':hashlib.sha256(path.read_bytes()).hexdigest(),
        'full_decode_passed':dec.returncode==0 and not dec.stderr.strip(),'audio_present':bool(re.search(r'Stream.*Audio:',probe.stderr)),
        'fast_start':atoms.index('moov')<atoms.index('mdat'),'poster_dimensions':Image.open(OUT/'case-marketing.jpg').size,
        'source_footage_fps':24,'authored_loop_mean_pixel_difference':float(np.abs(frame(0).astype(float)-frame(DURATION-1/FPS).astype(float)).mean()),
        'decoded_loop_mean_pixel_difference':sum(diff.mean)/3,'ui_provenance':'Original goal/budget options, native concept controls and source catalog videos. No new UI copy, metrics or campaign output.'}
    assert count==round(DURATION*FPS) and meta['size']==(W,H) and meta['fps']==FPS
    assert report['full_decode_passed'] and not report['audio_present'] and report['fast_start'] and report['bytes']<25_000_000
    (OUT/'validation.json').write_text(json.dumps(report,indent=2)+'\n');print(json.dumps(report,indent=2))

if __name__=='__main__':
    stills()
    if '--stills' in sys.argv:print(OUT/'contact-sheet.jpg');sys.exit(0)
    p=OUT/'case-marketing.mp4';wr=ff.write_frames(str(p),(W,H),fps=FPS,codec='libx264',pix_fmt_in='rgb24',pix_fmt_out='yuv420p',quality=None,
        output_params=['-crf','18','-preset','slow','-movflags','+faststart','-an'],macro_block_size=2,ffmpeg_log_level='error');wr.send(None)
    for n in range(round(DURATION*FPS)):
        wr.send(frame(n/FPS))
        if n%120==0:print(f'Rendered {n}/{round(DURATION*FPS)}',flush=True)
    wr.close();validate(p)
