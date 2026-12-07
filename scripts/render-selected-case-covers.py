"""Three case launch films, assembled from original UI pixels as separate layers.

No fabricated copy/results, full-screen screenshot dissolves or reversed timelines.
Original source captures remain unchanged. Timing follows the user's Phation skill.
"""
from pathlib import Path
import importlib.util, sys
from PIL import Image, ImageDraw, ImageChops
import imageio_ffmpeg as ff

ROOT=Path(__file__).resolve().parents[1]
spec=importlib.util.spec_from_file_location('launch_helpers',ROOT/'scripts/render-launch-covers.py')
h=importlib.util.module_from_spec(spec);spec.loader.exec_module(h)
img,layer,move,ease,tap=h.img,h.layer,h.move,h.ease,h.tap
D=h.D;C=h.C;O=h.O;P=h.P;V=D/'assets/activation'

def envelope(t,start,end,enter=.55,exit=.65):
    return move((t-start)/enter)*(1-move((t-end)/exit))

def panel(bg,x,y,w,height,r=28,fill='#fdfdfd',opacity=1):
    a=Image.new('RGBA',(round(w),round(height)),fill)
    layer(bg,a,x,y,width=w,opacity=opacity,shadow=True,radius=r)

def light_type(a):
    a=a.copy();r,g,b,_=a.split();mask=ImageChops.darker(ImageChops.darker(r,g),b).point(lambda v:round(max(0,min(1,(v-80)/175))*255));a.putalpha(mask);return a

def albums(t):
    bg=h.background()
    # The photo itself persists throughout the film, keeping the conversation grounded.
    split=move((t-1.65)/.8)*(1-move((t-6.65)/1.3))
    cx=480-220*split;pw=716-316*split;py=359-62*split
    panel(bg,cx,360-45*split,812-374*split,620-180*split,32)
    layer(bg,img(C/'albums-comments.png',(32,444,748,492)),cx,124+28*split,width=pw)
    layer(bg,img(C/'albums-comments.png',(32,506,748,907)),cx,py,width=pw,radius=10,shadow=False)
    # Original reaction and participants row, with independent spring-like arrival.
    controls=1
    layer(bg,img(C/'albums-comments.png',(32,930,748,1016)),cx,612-165*split+14*(1-controls),width=pw)
    tap(bg,480-214,612,t,1.12)
    q=envelope(t,1.9,6.65,.65,1.15)
    if q:
        panel(bg,714+24*(1-q),368+35*(1-q),404,510,28,opacity=q)
        layer(bg,img(C/'albums-comments.png',(33,1036,745,1094)),714,164+28*(1-q),width=362,opacity=q)
        for box,yy,delay in [((32,1133,748,1254),263,0),((32,1283,748,1402),376,.19)]:
            r=envelope(t,2.35+delay,6.55+delay*.3,.55,1.15)
            layer(bg,img(C/'albums-comments.png',box),714,yy+30*(1-r),width=362,opacity=r)
        r=envelope(t,4.2,6.55,.55,1.2)
        layer(bg,img(C/'albums-comments.png',(32,1433,748,1603)),714,516+28*(1-r),width=362,opacity=r,radius=12)
    return bg.convert('RGB')

def activation(t):
    bg=h.background(True)
    travel=move((t-1.55)/.7)
    finish=move((t-6.65)/1.3)
    active=travel*(1-finish)
    # Actual intent title and all three original option tiles, already legible on frame 0.
    title=light_type(img(V/'intent.png',(85,302,1038,551)))
    title_op=1-active
    layer(bg,title,480,123-35*active,width=560,opacity=title_op)
    options=[(68,662,1062,891),(68,963,1062,1192),(68,1263,1062,1493)]
    for i,box in enumerate(options):
        if i==0:
            layer(bg,img(V/'intent.png',box),480,300-186*active,width=650-180*active,radius=31)
        else:
            out=move((t-1.55-i*.06)/.65)*(1-finish)
            settle=1-ease((t+.18-i*.07)/.6)
            layer(bg,img(V/'intent.png',box),480-34*out,458+(i-1)*158+100*out,width=650,opacity=1-out,radius=31)
    tap(bg,480,300,t,1.25)
    # Content choice arrives as independent source tiles, not a whole screen replacement.
    choices=envelope(t,2.0,4.25,.55,.55)
    if choices:
        layer(bg,light_type(img(V/'video-content.png',(100,295,1030,585))),480,275+25*(1-choices),width=650,opacity=choices)
        for i,box in enumerate([(60,646,547,1029),(579,646,1067,1029)]):
            q=envelope(t,2.18+i*.1,4.2+i*.04,.55,.6)
            layer(bg,img(V/'video-content.png',box),320+i*320,495+46*(1-q),width=285,opacity=q,radius=29,shadow=True)
        tap(bg,428,420,t,3.1)
    # Relevant original landing assets arrive as complete cards. No app chrome or clipped carousel.
    dest=envelope(t,4.45,6.65,.6,1.2)
    if dest:
        panel(bg,480,416+30*(1-dest),782,416,30,fill='#ffffff',opacity=dest)
        layer(bg,img(V/'video-landing.png',(192,302,387,377)),480,262+20*(1-dest),width=174,opacity=dest)
        layer(bg,img(V/'video-landing.png',(33,421,298,477)),225,330+20*(1-dest),width=212,opacity=dest)
        for i,box in enumerate([(38,525,446,829),(461,525,869,829)]):
            q=envelope(t,4.65+i*.1,6.65+i*.05,.55,1.1)
            layer(bg,img(V/'video-landing.png',box),294+i*373,469+35*(1-q),width=340,opacity=q,radius=17)
    return bg.convert('RGB')

def carbon(t):
    bg=h.background()
    panel(bg,480,360,842,610,30)
    ui=Image.new('RGBA',(960,720))
    out=move((t-3.45)/.65)
    back=move((t-6.65)/1.2)
    search_x=480-940*out if t<5 else 480+940*(1-back)
    if t<4.2 or t>6.65:
        layer(ui,img(P/'carbon-search.png',(904,157,1315,224)),search_x,129,width=640)
        layer(ui,img(P/'carbon-search.png',(1124,357,1252,483)),search_x,272,width=156)
        layer(ui,img(P/'carbon-search.png',(1140,493,1234,516)),search_x,370,width=155)
        for i,box in enumerate([(1103,543,1320,576),(1103,592,1320,625),(1103,640,1320,673)]):
            q=ease((t+.7-i*.7)/.5) if t<5 else (1 if i==0 else 0)
            layer(ui,img(P/'carbon-search.png',box),search_x,444+i*69+18*(1-q),width=360,opacity=q)
    enter=move((t-3.5)/.6);leave=move((t-6.5)/1.1)
    material_x=480+940*(1-enter)-940*leave
    if 3.5<t<7.6:
        layer(ui,img(O/'carbon-material.png',(38,42,455,93)),material_x,127,width=620)
        layer(ui,img(O/'carbon-material.png',(38,154,430,180)),material_x,215,width=620)
        # Individual source rows follow the title; all placeholder values stay as authored.
        for i,box in enumerate([(38,185,430,228),(38,236,430,279),(38,286,430,329),(38,337,430,380)]):
            q=ease((t-3.68-i*.08)/.5)
            layer(ui,img(O/'carbon-material.png',box),material_x+32*(1-q),285+i*78+16*(1-q),width=620,opacity=q)
    clip=Image.new('L',(960,720));ImageDraw.Draw(clip).rounded_rectangle((60,56,900,664),30,fill=255)
    ui.putalpha(ImageChops.multiply(ui.getchannel('A'),clip));bg.alpha_composite(ui)
    return bg.convert('RGB')

# Carbon now uses Micaela's approved film; import-carbon-preview.py owns that asset.
JOBS={'case-albums':albums,'case-activation':activation}

def write_case(name,fn):
    # These stories include their own object-level return to frame zero.
    # Do not apply the interaction renderer's additional loop transition.
    h.QA.mkdir(parents=True,exist_ok=True)
    writer=ff.write_frames(str(h.OUT/(name+'.mp4')),(960,720),fps=30,codec='libx264',pix_fmt_in='rgb24',pix_fmt_out='yuv420p',quality=None,output_params=['-crf','19','-preset','fast','-movflags','+faststart','-an'],ffmpeg_log_level='error');writer.send(None)
    for n in range(240):writer.send(fn(n/30).tobytes())
    writer.close();fn(1.4).save(h.OUT/(name+'.jpg'),quality=95)
    sheet=Image.new('RGB',(1280,720),'#ddd');dr=ImageDraw.Draw(sheet)
    for i,t in enumerate([0,.5,1.5,2.8,4,4.9,6.5,7.8]):
        frame=fn(t);frame.thumbnail((320,240));sheet.paste(frame,((i%4)*320,(i//4)*360+24));dr.text(((i%4)*320+8,(i//4)*360+6),str(t)+'s',fill='#111')
    sheet.save(h.QA/(name+'-timeline.jpg'),quality=93)
    print(name,flush=True)

if __name__=='__main__':
    for name in sys.argv[1:] or JOBS:
        if name in JOBS:write_case(name,JOBS[name])
