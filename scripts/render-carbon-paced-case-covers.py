"""Review-only case-cover films, using original UI pixels and authored camera motion.

Does not mutate dist. Render: /tmp/portfolio-media-tools/bin/python scripts/render-carbon-paced-case-covers.py
Native ambient voice waveform follows the source VoiceWaveform.tsx. No generated UI copy.
Motion is informed by the user's Phation skill (enter/move timing), not paid code.
"""
from pathlib import Path
import math, sys, json, subprocess, functools
from PIL import Image, ImageDraw, ImageFilter, ImageChops, ImageFont
import imageio_ffmpeg as ff

ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/'source-previews/carbon-paced-case-covers'
C=ROOT/'source-previews/card-covers/captures'
V=ROOT/'dist/assets/activation'
W,H,FPS=1160,870,60
DARK='#111111'; LIGHT='#fbfbfb'
for p in [OUT, OUT/'posters', OUT/'contact-sheets']: p.mkdir(parents=True,exist_ok=True)

@functools.lru_cache(maxsize=160)
def src(name,box=None):
    a=Image.open(name).convert('RGBA')
    return a.crop(box) if box else a

def crop(path,box):return src(str(path),box)
def clamp(x):return max(0.,min(1.,x))
def move(x):
    x=clamp(x);return x*x*x*(x*(x*6-15)+10)
def enter(x):return 1-(1-clamp(x))**4
def mix(a,b,p):return a+(b-a)*p

def put(dst,a,x,y,w=None,h=None,alpha=1,scale=1,radius=0,angle=0):
    if alpha<=0:return
    w=(w or a.width)*scale;h=(h or w/scale*a.height/a.width)*scale
    size=(max(1,round(w)),max(1,round(h)))
    a=a.resize(size,Image.Resampling.LANCZOS)
    if radius:
        mask=Image.new('L',size);ImageDraw.Draw(mask).rounded_rectangle((0,0,size[0]-1,size[1]-1),radius*scale,fill=255)
        a.putalpha(ImageChops.multiply(a.getchannel('A'),mask))
    if alpha<1:a.putalpha(a.getchannel('A').point(lambda v:round(v*alpha)))
    if angle:a=a.rotate(angle,Image.Resampling.BICUBIC,expand=True)
    dst.alpha_composite(a,(round(x-a.width/2),round(y-a.height/2)))

def bg(col=DARK):return Image.new('RGBA',(W,H),col)

def tap(dst,x,y,t,start,col='#f42bf2'):
    # One modest native-accent acknowledgement, never perpetual pulsing.
    p=(t-start)/.38
    if 0<p<1:
        a=Image.new('RGBA',(W,H));d=ImageDraw.Draw(a);r=9+19*enter(p)
        c=tuple(int(col[i:i+2],16) for i in (1,3,5))+(round(180*(1-p)),)
        d.ellipse((x-r,y-r,x+r,y+r),outline=c,width=3);dst.alpha_composite(a)

def transition(a,b,p,axis='x',colour=DARK):
    # Opaque travelling panels. No crossfade, duplicate text, or reversed playback.
    q=move(p);out=bg(colour)
    if axis=='x':
        out.alpha_composite(a,(round(-W*q),0));out.alpha_composite(b,(round(W*(1-q)),0))
    else:
        out.alpha_composite(a,(0,round(-H*q)));out.alpha_composite(b,(0,round(H*(1-q))))
    return out

def sequence(t,scenes,cuts,duration,colour=DARK,axes=None,travel=.62):
    starts=[0]+cuts
    for i,c in enumerate(cuts):
        if c<=t<c+travel:
            return transition(scenes[i](c-starts[i]),scenes[i+1](t-c), (t-c)/travel,(axes or ['x']*len(cuts))[i],colour)
    if t>=duration-travel:
        return transition(scenes[-1](duration-travel-starts[-1]),scenes[0](0), (t-(duration-travel))/travel,'x',colour)
    i=sum(t>=c+travel for c in cuts)
    return scenes[i](max(0,t-starts[i]))

# AGENTS: the request, the explanation, and the retained context are three readable shots.
def agent_request(t):
    out=bg();z=1+.045*(1-enter(t/.85))
    put(out,crop(C/'handoff-context.png',(646,550,1484,716)),580,280,w=940,scale=z)
    q=enter((t-.30)/.48)
    put(out,crop(C/'handoff-reason.png',(744,302,1525,468)),580,525+45*(1-q),w=940,alpha=q)
    return out

def agent_reason(t):
    out=bg();q=move((t-2.05)/.65)
    # The message stays whole as the preparing state enters below it.
    put(out,crop(C/'handoff-reason.png',(610,514,850,575)),226,218-62*q,w=252)
    put(out,crop(C/'handoff-reason.png',(600,590,1490,906)),580,445-62*q,w=974)
    if q:
        put(out,crop(C/'handoff-progress.png',(610,662,1072,802)),370,704+50*(1-q),w=555,alpha=q)
    return out

def agent_receipt(t):
    out=bg();q=enter((t-.25)/.6);pan=460*move((t-1.65)/.7)
    # Two close camera details of the same intact receipt. The final request and
    # return control are readable at the site's ~360px card size.
    put(out,crop(C/'handoff-context.png',(610,160,1120,300)),421,132-pan,w=650)
    put(out,crop(C/'handoff-context.png',(610,380,1524,1058)),580,681+65*(1-q)-pan,w=1020,alpha=q)
    return out

def agents(t):return sequence(t,[agent_request,agent_reason,agent_receipt],[2.05,5.35],9.8)

# MARKETING: original campaign goal, live concept previews, selection feedback, budget.
VIDEO={}
def live_video(index,t):
    if index not in VIDEO:
        name=['027e6dff-91f6-4816-9054-d5c8bfabae3b.mp4','9955cdb0-9d3c-4204-8822-2b69c7a086b3.mp4'][index]
        p=ROOT/'source-previews/case-marketing-campaign/public/media'/name
        r=ff.read_frames(str(p),output_params=['-t','5','-vf','fps=30,scale=402:602:force_original_aspect_ratio=increase,crop=402:602'])
        next(r);VIDEO[index]=[Image.frombytes('RGB',(402,602),f).convert('RGBA') for f in r]
    frames=VIDEO[index];return frames[min(len(frames)-1,round(t*30))].copy()

@functools.lru_cache(maxsize=4)
def concept_label(index):
    box=(190,654,463,707) if index==0 else (624,654,900,707)
    a=crop(C/'campaign-choice-0.png',box).copy()
    rr,gg,bb,_=a.split();m=ImageChops.darker(ImageChops.darker(rr,gg),bb).point(lambda v:round(clamp((v-165)/90)*255));a.putalpha(m);return a

def marketing_goal(t):
    out=bg('#1c1c1c');p=enter(t/.85)
    # A selected-goal close-up, readable at the site's 359px card width.
    # Both the complete heading and card are unmodified native source pixels.
    put(out,crop(C/'campaign-business.png',(180,394,724,440)),580,120,w=900)
    put(out,crop(C/'campaign-business.png',(182,520,580,815)),580,mix(523,510,p),w=mix(742,760,p))
    return out

def marketing_concepts(t):
    out=bg();state=0 if t<1.25 else 1 if t<2.5 else 2
    put(out,crop(C/'campaign-choice-0.png',(86,48,684,104)),432,84,w=702)
    put(out,crop(C/f'campaign-choice-{state}.png',(845,58,965,94)),1016,84,w=131)
    for i in range(2):
        at=1.25 if i==0 else 2.5
        card=live_video(i,max(0,t-.5));g=Image.new('RGBA',card.size);d=ImageDraw.Draw(g)
        for y in range(410,602):d.line((0,y,402,y),fill=(0,0,0,round(150*(y-410)/192)))
        card.alpha_composite(g);card.alpha_composite(concept_label(i),(105,520))
        card.alpha_composite(crop(C/'campaign-choice-0.png',((102 if i==0 else 535),641,(182 if i==0 else 615),722)),(18,506))
        selected=t>=at
        if selected:
            native=crop(C/f'campaign-choice-{1 if i==0 else 2}.png',((353 if i==0 else 786),151,(468 if i==0 else 901),211))
            card.alpha_composite(native,(266,18))
        else:card.alpha_composite(crop(C/'campaign-choice-0.png',((398 if i==0 else 831),149,(471 if i==0 else 904),222)),(311,16))
        pulse=math.sin(math.pi*clamp((t-at+.12)/.26)) if at-.12<t<at+.14 else 0
        sc=1-.022*pulse;cx=322+516*i
        put(out,card,cx,477,w=425,scale=sc,radius=32)
        if selected:
            border=Image.new('RGBA',(425,637));ImageDraw.Draw(border).rounded_rectangle((1,1,423,635),32,outline='#ed2cf2',width=3)
            put(out,border,cx,477,w=425,scale=sc)
        tap(out,cx+153,207,t,at-.1)
    return out

def marketing_budget(t):
    out=bg('#1c1c1c');q=enter((t-.1)/.6)
    put(out,crop(C/'campaign-budget.png',(180,396,920,446)),580,120,w=1000)
    # The original Recommended $35/day choice is the resting focus. Estimates,
    # other choices, and the inconsistent custom input remain outside the shot.
    put(out,crop(C/'campaign-budget.png',(600,552,1010,879)),580,520+28*(1-q),w=740,alpha=q)
    return out

def marketing(t):return sequence(t,[marketing_goal,marketing_concepts,marketing_budget],[1.9,6.05],9.4,axes=['x','y'])

# VOICE: native controls persist while request and reply enter in reading order.
@functools.lru_cache(maxsize=1)
def voice_background():
    # Native empty gradient area, rather than an imposed portfolio card treatment.
    return crop(C/'voice-listening.png',(0,480,1280,960)).resize((W,H),Image.Resampling.LANCZOS)

def remove_light(a):
    # Dark native glyphs, with the antialiased source edge retained.
    a=a.copy();r,g,b,_=a.split();m=ImageChops.darker(ImageChops.darker(r,g),b).point(lambda v:round(clamp((245-v)/160)*255));a.putalpha(m);return a

@functools.lru_cache(maxsize=12)
def voice_part(state,box):return remove_light(crop(C/f'voice-{state}.png',box))

def waveform(t,width=640,height=128):
    # Exact 36-bar layout, native gradient and ambient formula from VoiceWaveform.tsx.
    a=Image.new('RGBA',(width,height));d=ImageDraw.Draw(a);gap=2.5*width/380;bw=(width-gap*35)/36
    stops=[(0,(215,55,207)),(.52,(255,77,240)),(1,(189,50,231))]
    for i in range(36):
        pos=i/35;lo,hi=(stops[0],stops[1]) if pos<.52 else (stops[1],stops[2]);p=(pos-lo[0])/(hi[0]-lo[0]);col=tuple(round(mix(lo[1][j],hi[1][j],p)) for j in range(3))+(255,)
        level=.1+abs(math.sin(t*1000/520+i*.47))*.14;bh=max(5*width/380,level*height*(.72+math.sin(i/36*math.pi)*.28))
        x=i*(bw+gap);d.rounded_rectangle((x,(height-bh)/2,x+bw,(height+bh)/2),radius=min(bw/2,2*width/380),fill=col)
    return a

def voice(t):
    out=voice_background().copy();duration=9.2
    wave_t=t*(math.pi*.52*6/duration)
    # The camera eases away from the control detail to reveal the complete statement.
    detail=1-move((t-.55)/.85)
    cx=580;cy=mix(600,480,detail);cw=mix(395,485,detail)
    put(out,waveform(wave_t),580,mix(155,270,detail),w=mix(650,750,detail))
    put(out,crop(C/'voice-listening.png',(510,278,770,416)),cx,cy,w=cw,radius=cw*.265)
    speaking=4.25<=t<8.25
    state='speaking' if speaking else 'listening'
    put(out,voice_part(state,(535,428,747,466)),580,cy+cw*138/520+58,w=330)
    # Word-boundary crops preserve every original word; speaker labels remain native.
    if not speaking:
        p=enter((t-1.00)/.5) if t<8.25 else 0
        if p:
            put(out,voice_part('listening',(39,159,89,194)),580,248,w=65,alpha=p)
            put(out,voice_part('listening',(158,155,504,202)),580,325+24*(1-p),w=554,alpha=p)
            put(out,voice_part('listening',(510,155,868,202)),580,388+24*(1-p),w=573,alpha=p)
    else:
        p=enter((t-4.25)/.48)
        put(out,voice_part('speaking',(39,159,98,194)),580,248,w=77,alpha=p)
        put(out,voice_part('speaking',(158,155,651,202)),580,325+24*(1-p),w=740,alpha=p)
        put(out,voice_part('speaking',(658,155,1080,202)),580,388+24*(1-p),w=633,alpha=p)
    if t>=8.25:
        r=move((t-8.25)/.95)
        # Return controls to the same opening framing, with the transcript gone.
        out=voice_background().copy()
        put(out,waveform(wave_t),580,mix(155,270,r),w=mix(650,750,r))
        cw=mix(395,485,r)
        put(out,crop(C/'voice-listening.png',(510,278,770,416)),580,mix(600,480,r),w=cw,radius=cw*.265)
        put(out,voice_part('listening',(535,428,747,466)),580,mix(600,480,r)+cw*138/520+58,w=330)
    return out

# ACTIVATION: native three-way choice -> original content choice -> corresponding tools.
@functools.lru_cache(maxsize=8)
def light_ink(path,box):
    a=crop(path,box);r,g,b,_=a.split();light=ImageChops.lighter(ImageChops.lighter(r,g),b)
    mask=light.point(lambda v:round(clamp((v-17)/238)*255) if v>90 else 0)
    glyph=Image.new('RGBA',a.size,'white');glyph.putalpha(mask);return glyph

def activation_intent(t):
    out=bg();q=enter(t/.8)
    # Full native hierarchy and all three complete options.
    put(out,light_ink(V/'intent.png',(85,302,1038,551)),580,131,w=700)
    for i,box in enumerate([(68,662,1062,891),(68,963,1062,1192),(68,1263,1062,1493)]):
        put(out,crop(V/'intent.png',box),580,330+210*i,w=780,radius=47)
    tap(out,580,330,t,1.50)
    return out

def activation_content(t):
    out=bg();q=enter((t-.05)/.5)
    put(out,light_ink(V/'video-content.png',(62,292,1067,588)),580,225,w=920)
    for i,box in enumerate([(60,646,547,1029),(579,646,1067,1029)]):
        r=enter((t-.14-i*.06)/.55)
        put(out,crop(V/'video-content.png',box),330+i*500,560+35*(1-r),w=455,alpha=r,radius=45)
    return out

def activation_destination(t):
    out=bg('#ffffff');q=enter((t-.12)/.6)
    put(out,crop(V/'video-landing.png',(32,160,340,252)),250,133,w=330)
    put(out,crop(V/'video-landing.png',(192,302,387,377)),580,252,w=221)
    put(out,crop(V/'video-landing.png',(33,421,298,477)),245,358,w=288)
    # The two original complete tools stay side-by-side in their original order.
    for i,box in enumerate([(38,525,446,829),(461,525,869,829)]):
        r=enter((t-.18-i*.07)/.6)
        put(out,crop(V/'video-landing.png',box),324+i*512,580+43*(1-r),w=450,alpha=r)
    return out

def activation(t):return sequence(t,[activation_intent,activation_content,activation_destination],[2.0,4.85],8.8,axes=['x','y'])

# ALBUMS: the original effect selection, original generation state, source result,
# and conversation. The paired source result is a placeholder, not a new AI image.
A=ROOT/'dist/assets/work-originals/approved'

def albums_choose(t):
    out=bg(LIGHT)
    put(out,crop(A/'albums-filters.png',(118,579,465,655)),332,82,w=360)
    put(out,crop(A/'albums-filters.png',(57,692,1069,1927)),338,449,w=500,radius=8)
    press=1-.035*math.sin(math.pi*clamp((t-1.25)/.3)) if 1.25<t<1.55 else 1
    put(out,crop(A/'albums-filters.png',(304,1975,535,2211)),876,430,w=320,scale=press,radius=12)
    if t>1.42:
        d=ImageDraw.Draw(out);d.rounded_rectangle((714,264,1038,596),14,outline='#c700cd',width=4)
    tap(out,876,430,t,1.28,col='#c700cd')
    return out

def albums_loading(t):
    out=bg(LIGHT)
    put(out,crop(A/'albums-loading.png',(150,1024,975,1585)),580,435,w=1000,radius=16)
    return out

def albums_result(t):
    out=bg(LIGHT)
    put(out,crop(A/'albums-applied.png',(118,579,465,655)),580,75,w=360)
    put(out,crop(A/'albums-applied.png',(65,692,1058,1781)),580,394,w=510,radius=8)
    q=enter((t-.18)/.5)
    put(out,crop(A/'albums-applied.png',(48,2098,1080,2238)),580,756+20*(1-q),w=940,alpha=q,radius=65)
    tap(out,580,756,t,1.9,col='#c700cd')
    return out

def albums_comments(t):
    out=bg(LIGHT)
    put(out,crop(C/'albums-comments.png',(32,1036,748,1094)),580,113,w=945)
    put(out,crop(C/'albums-comments.png',(32,1133,748,1254)),580,286,w=945)
    r=enter((t-1.05)/.48)
    put(out,crop(C/'albums-comments.png',(32,1283,748,1402)),580,476+25*(1-r),w=945,alpha=r)
    p=enter((t-1.55)/.5)
    put(out,crop(C/'albums-comments.png',(32,1433,748,1603)),580,699+24*(1-p),w=945,alpha=p)
    return out

def albums(t):return sequence(t,[albums_choose,albums_loading,albums_result,albums_comments],[1.8,3.35,5.65],10.4,LIGHT,axes=['x','x','y'])

JOBS={
 'case-agents':(agents,9.8,1.2),
 'case-marketing':(marketing,9.4,4.9),
 'case-voice':(voice,9.2,5.7),
 'case-activation':(activation,8.8,3.8),
 'case-albums':(albums,10.4,4.9),
}

FONT=ImageFont.truetype('/System/Library/Fonts/Helvetica.ttc',20)

def timeline(name,fn,duration):
    times={
      'case-agents':[0,.9,2.85,4.95,6.35,6.85,8.25,9.68],
      'case-marketing':[0,1.4,2.65,3.4,4.7,5.5,7.15,9.28],
      'case-voice':[0,1.7,3.6,4.55,5.7,7.7,8.65,9.08],
      'case-activation':[.2,1.65,2.9,4.3,5.6,6.5,7.7,8.68],
      'case-albums':[.8,1.55,2.7,4.2,5.3,6.4,8.2,9.2],
    }[name]
    sheet=Image.new('RGB',(4*464,2*383),'#e9e9eb');d=ImageDraw.Draw(sheet)
    for i,t in enumerate(times):
        im=fn(t).convert('RGB');im.thumbnail((464,348));x=i%4*464;y=i//4*383
        sheet.paste(im,(x,y+35));d.text((x+12,y+7),f'{t:.2f}s',font=FONT,fill='#161616')
    sheet.save(OUT/'contact-sheets'/f'{name}-timeline.jpg',quality=94)

def render(name,fn,duration,poster):
    timeline(name,fn,duration)
    fn(poster).convert('RGB').save(OUT/'posters'/f'{name}.jpg',quality=95,subsampling=0)
    if '--stills' in sys.argv:return
    wr=ff.write_frames(str(OUT/f'{name}.mp4'),(W,H),fps=FPS,codec='libx264',pix_fmt_in='rgb24',pix_fmt_out='yuv420p',quality=None,macro_block_size=2,output_params=['-crf','20','-preset','fast','-movflags','+faststart','-an'],ffmpeg_log_level='error');wr.send(None)
    for n in range(round(duration*FPS)):
        wr.send(fn(n/FPS).convert('RGB').tobytes())
        if n%180==0:print(name,n,'/',round(duration*FPS),flush=True)
    wr.close();print('COMPLETE',name,flush=True)

def comparison():
    sheet=Image.new('RGB',(3*360,2*311),'#efeff0');d=ImageDraw.Draw(sheet)
    for i,name in enumerate(JOBS):
        p=OUT/'posters'/f'{name}.jpg'
        if not p.exists():continue
        im=Image.open(p).resize((360,270),Image.Resampling.LANCZOS);x=i%3*360;y=i//3*311
        sheet.paste(im,(x,y+41));d.text((x+12,y+10),name.replace('case-','').title(),font=FONT,fill='#121212')
    d.text((742,354),'Five review-only covers',font=FONT,fill='#121212')
    d.text((742,388),'360 × 270 · 60fps exports',font=FONT,fill='#555555')
    sheet.save(OUT/'contact-sheets'/'five-up-card-scale.jpg',quality=94)

if __name__=='__main__':
    names=[s for s in sys.argv[1:] if s in JOBS] or list(JOBS)
    for name in names:render(name,*JOBS[name])
    comparison()
