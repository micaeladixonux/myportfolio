"""Case-card stories using original UI layers and native motion captures.

Requires Pillow and imageio-ffmpeg. Source captures are authoring assets only.
No generated product copy, screenshot dissolves or simulated success metrics.
"""
from pathlib import Path
import importlib.util, sys, math
from PIL import Image, ImageDraw, ImageChops
import imageio_ffmpeg as ff

ROOT = Path(__file__).resolve().parents[1]
spec = importlib.util.spec_from_file_location('launch', ROOT/'scripts/render-launch-covers.py')
m = importlib.util.module_from_spec(spec); spec.loader.exec_module(m)
img, layer, ease, move, spring, tap = m.img, m.layer, m.ease, m.move, m.spring, m.tap
C, O, OUT, QA = m.C, m.O, m.OUT, m.QA
W, H, FPS, DURATION = 960, 720, 30, 10

def sheet(): return Image.new('RGBA', (W,H))

def finish(content, dark=True):
    bg=m.background(dark)
    mask=Image.new('L',(W,H)); ImageDraw.Draw(mask).rounded_rectangle((24,24,936,696),36,fill=255)
    content.putalpha(ImageChops.multiply(content.getchannel('A'),mask))
    bg.alpha_composite(content)
    return bg.convert('RGB')

def phase(t,start,end):
    """Move UI groups through the stage, keeping a stable product surface."""
    incoming=move((t-start)/.65) if start else 1
    outgoing=move((t-end)/.65)
    return 1040*(1-incoming)-1040*outgoing

def case_agents(t):
    c=sheet()
    # The approved asset stays recognisable as it becomes part of the receipt.
    asset=img(C/'handoff-context.png',(646,550,1484,716))
    request=img(C/'handoff-reason.png',(744,302,1525,468))
    reason=img(C/'handoff-reason.png',(600,590,1490,906))
    label=img(C/'handoff-reason.png',(610,514,850,575))
    complete=img(C/'handoff-context.png',(610,160,1120,300))
    brief=img(C/'handoff-context.png',(638,414,1486,526))
    receipt_request=img(C/'handoff-context.png',(642,744,1490,852))
    q=ease((t+.12)/.65)
    shift=move((t-2.3)/.6); context=move((t-5.15)/.65); reset=move((t-9.15)/.85)
    # The first composition returns directly; the flow never scrubs backwards.
    q=q*(1-reset)+ease(.12/.65)*reset
    effective_context=context*(1-reset)
    ay=210+226*effective_context
    aw=760+10*effective_context
    layer(c,asset,480,ay+28*(1-q),width=aw,opacity=1,shadow=True,radius=22)
    opening=(1-shift)*(1-reset)+reset
    layer(c,request,480+(1040*(1-reset) if t>=9.15 else 1040*shift),420,width=760,opacity=1,shadow=True,radius=28)
    explain=1 if 2.3<t<6 else 0
    ex=480-1040*(1-shift)-1040*context
    layer(c,label,ex,325,width=190,opacity=explain)
    layer(c,reason,ex,485,width=770,opacity=explain,radius=30)
    receipt=1 if t>5.15 else 0
    rx=480+1040*(1-context)-1040*reset
    layer(c,complete,rx,135+25*(1-context),width=535,opacity=receipt)
    layer(c,brief,rx,300+35*(1-context),width=770,opacity=receipt)
    layer(c,receipt_request,rx,574+40*(1-context),width=770,opacity=receipt)
    return finish(c)

def light_ink(a):
    a=a.copy();r,g,b,_=a.split();light=ImageChops.lighter(ImageChops.lighter(r,g),b)
    a.putalpha(light.point(lambda v:round(max(0,min(1,(v-40)/120))*255)))
    return a

def goal_panel(t):
    c=sheet(); dx=phase(t,0,2.8)
    layer(c,light_ink(img(C/'campaign-business.png',(180,394,724,440))),480+dx,150,width=800)
    for i,box in enumerate([(182,520,580,815),(606,520,1004,815),(1028,520,1428,815)]):
        p=ease((t+.12-i*.12)/.65)
        layer(c,img(C/'campaign-business.png',box),205+i*275+dx,380+70*(1-p),width=250,opacity=.5+.5*p,scale=.93+.07*p,radius=18)
    tap(c,205+dx,380,t,1.6)
    return c

def case_marketing(t):
    c=goal_panel(t)
    # Real concept videos and original selection controls are animated by the
    # interaction renderer, inside the same dark product surface.
    if t>=2.8:
        dx=phase(t,2.8,6.35)
        video=m.campaign(max(0,min(5.8,t-2.8))).convert('RGBA')
        # Cut away only the editorial outside rim. Preserve native product UI.
        inner=video.crop((24,24,936,696))
        layer(c,inner,480+dx,360,width=912,radius=36)
    if t>=6.35:
        dx=phase(t,6.35,9.15)
        layer(c,light_ink(img(C/'campaign-budget.png',(180,396,900,446))),480+dx,154,width=800)
        for i,box in enumerate([(180,552,590,879),(600,552,1010,879),(1016,552,1430,879)]):
            p=ease((t-6.35-i*.1)/.7)
            layer(c,img(C/'campaign-budget.png',box),205+i*275+dx,390+45*(1-p),width=250,opacity=p,radius=16)
        tap(c,480+dx,390,t,7.45)
    if t>=9.15:
        opening=goal_panel(0).copy();layer(c,opening,480+1040*(1-move((t-9.15)/.85)),360,width=960)
    return finish(c)

def clean_pixels(a, colour):
    """Remove only the light capture background, retaining native glyphs."""
    a=a.copy(); r,g,b,_=a.split()
    dark=ImageChops.darker(ImageChops.darker(r,g),b)
    mask=dark.point(lambda v:round(max(0,min(1,(244-v)/125))*255))
    a.putalpha(mask)
    return a

def voice_line(state):
    # Break at original word boundaries to keep the full native sentence legible.
    source=img(C/f'voice-{state}.png')
    if state=='listening':
        # Full original user line fits a single card-width line at the chosen scale.
        return [(source.crop((150,155,1200,202)),0)]
    return [(source.crop((158,155,654,202)),0),(source.crop((654,155,1080,202)),1)]

def case_voice(t):
    c=sheet()
    # Keep the native light voice treatment. No black theme imposed on it.
    panel=img(C/'voice-listening.png',(0,465,1280,960))
    layer(c,panel,480,360,width=912,height=672,radius=36)
    p=1; speaking=3.7<=t<8.8
    state='speaking' if speaking else 'listening'
    controls=img(C/f'voice-{state}.png',(510,278,770,416))
    layer(c,controls,480,450+45*(1-p),width=420,scale=.94+.06*p,radius=108)
    status=clean_pixels(img(C/f'voice-{state}.png',(535,428,747,466)),None)
    layer(c,status,480,582,width=335)
    wave=img(C/f'voice-wave-{int(t*10)%20:03}.png')
    wave_w=620+22*math.sin(t*math.pi/5)
    layer(c,wave,480,142,width=wave_w,height=124)
    # Native transcript pixels move independently from the persistent controls.
    if speaking:
        a=img(C/'voice-speaking.png',(158,155,654,202));b=img(C/'voice-speaking.png',(654,155,1080,202))
        q=ease((t-3.7)/.6)
        layer(c,clean_pixels(a,None),480,245+20*(1-q),width=730,opacity=q)
        q2=ease((t-3.95)/.6)
        layer(c,clean_pixels(b,None),480,302+20*(1-q2),width=627,opacity=q2)
    else:
        # Original user transcript is one full uncut line, enlarged as a detail.
        a=img(C/'voice-listening.png',(155,155,920,202))
        layer(c,clean_pixels(a,None),480,262,width=820,opacity=p)
    return finish(c,False)

JOBS={'case-agents':case_agents,'case-marketing':case_marketing,'case-voice':case_voice}

def write(name,fn):
    QA.mkdir(parents=True,exist_ok=True)
    wr=ff.write_frames(str(OUT/(name+'.mp4')),(W,H),fps=FPS,codec='libx264',pix_fmt_in='rgb24',pix_fmt_out='yuv420p',quality=None,output_params=['-crf','19','-preset','fast','-movflags','+faststart','-an'],ffmpeg_log_level='error');wr.send(None)
    for n in range(DURATION*FPS):wr.send(fn(n/FPS).tobytes())
    wr.close();fn(1.4).save(OUT/(name+'.jpg'),quality=95)
    contact=Image.new('RGB',(1280,560),'#eee');dr=ImageDraw.Draw(contact)
    for i,t in enumerate([0,.5,1.5,3.3,4.5,6.8,8.4,9.8]):
        f=fn(t);f.thumbnail((320,240));x=i%4*320;y=i//4*280;contact.paste(f,(x,y+22));dr.text((x+10,y+6),f'{t}s',fill='#111')
    contact.save(QA/(name+'-timeline.jpg'),quality=94)
    print(name,flush=True)

if __name__=='__main__':
    for name in sys.argv[1:] or JOBS: write(name,JOBS[name])
