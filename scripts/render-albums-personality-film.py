"""Shared Albums: native Cupid, tactile photos, reactions and a photo conversation.

Review-only output. Never mutates dist. All type/buttons/illustration are native
source pixels. Photo framing follows the source StackImage padding and radius;
the choreography is editorial, not a recording of production latency.

Run with /tmp/portfolio-media-tools/bin/python; --stills skips video encoding.
"""
from pathlib import Path
import sys, math, json, hashlib
import numpy as np
import cv2
from PIL import Image, ImageDraw, ImageFilter, ImageOps
import imageio_ffmpeg as ff

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'source-previews/albums-personality-direction'
OUT.mkdir(parents=True, exist_ok=True)
C = ROOT / 'source-previews/card-covers/captures'
A = ROOT / 'dist/assets/work-originals/approved'
M = ROOT / 'source-previews/case-shared-albums/public/media'
W, H, FPS, DURATION = 1160, 870, 60, 10.8


def clamp(v): return max(0., min(1., v))
def mix(a, b, p): return a + (b - a) * p
def smooth(v):
    v = clamp(v)
    return v*v*v*(v*(v*6-15)+10)
def ramp(t, a, b): return smooth((t-a)/(b-a))
def spring(v):
    # Bounded soft overshoot, like the source Polaroid opening (600ms / 100ms stagger).
    v = clamp(v)
    return 1 + 2.35*(v-1)**3 + 1.35*(v-1)**2
def pop(t, a, b): return spring((t-a)/(b-a))


SOURCES = {}
def load(path):
    SOURCES[str(path.relative_to(ROOT))] = hashlib.sha256(path.read_bytes()).hexdigest()
    return Image.open(path).convert('RGBA')
def crop(path, box, radius=0):
    im = load(path).crop(box)
    if radius:
        mask = Image.new('L', im.size)
        ImageDraw.Draw(mask).rounded_rectangle((0, 0, im.width-1, im.height-1), radius, fill=255)
        im.putalpha(mask)
    return im


# Original 1012 x 1235 photo. A crop of the actual approved UI, not an AI output.
PHOTO = np.asarray(crop(A/'albums-filters.png', (57, 692, 1069, 1927)))
BACK_PHOTOS = [load(M/f'memory-{i}.png') for i in [2, 3]]
paper_source = ImageOps.fit(load(M/'background.png'), (W, H), method=Image.Resampling.LANCZOS)
paper_opaque = Image.new('RGBA', (W,H), (253,248,251,255))
paper_opaque.alpha_composite(paper_source)
PAPER = np.asarray(paper_opaque.convert('RGB'))
PAPER = (PAPER.astype(float)*.62 + np.array([253,248,251])*.38).astype(np.uint8)
CUPID = []
for i in range(81):
    # Native SVG renders use one uniform 2.32× scale and a 4:3 editorial viewport.
    # The previous html2canvas captures had flattened the portrait source geometry.
    cupid_frame = load(OUT/'cupid-native'/f'cupid-{i}.jpg')
    assert cupid_frame.size == (W, H)
    CUPID.append(np.asarray(cupid_frame.convert('RGB')))

NATIVE = {
    'invite-hearts': crop(C/'albums-invite.png', (146, 161, 590, 453), 8),
    'together': crop(C/'albums-invite.png', (210, 610, 577, 663), 3),
    'invite': crop(C/'albums-invite.png', (282, 1011, 710, 1082), 35),
    'actions': crop(C/'albums-comments.png', (24, 921, 760, 1024), 10),
    'reactions': crop(A/'albums-reactions.png', (64, 1774, 610, 1931), 16),
    'selected-heart': crop(A/'albums-reactions.png', (68, 1944, 190, 2066), 61),
    'comments-title': crop(C/'albums-comments.png', (32, 1036, 351, 1091), 4),
    'alex': crop(C/'albums-comments.png', (32, 1135, 449, 1254), 4),
    'jamie': crop(C/'albums-comments.png', (32, 1286, 468, 1406), 4),
}

# Remove only the neutral screenshot matte around native glyphs/illustration;
# no text, colour, or illustration is regenerated.
for name in ['invite-hearts','together','comments-title']:
    im=np.array(NATIVE[name]).copy()
    alpha=np.clip((252-im[:,:,:3].min(axis=2).astype(float))/8,0,1)
    im[:,:,3]=(im[:,:,3]*alpha).astype(np.uint8)
    NATIVE[name]=Image.fromarray(im)


def paper_panel(im, padding=22, radius=26):
    # A presentation crop with breathing room; original product glyphs stay intact.
    canvas = Image.new('RGBA', (im.width+padding*2, im.height+padding*2))
    ImageDraw.Draw(canvas).rounded_rectangle((0, 0, canvas.width-1, canvas.height-1), radius, fill=(252,252,252,255))
    canvas.alpha_composite(im, (padding,padding))
    return canvas


for k in ['alex','jamie']:
    NATIVE[k] = paper_panel(NATIVE[k], padding=22, radius=22)


def native_polaroid(photo):
    # Source root = 130px image, 12px sides/top, 24px bottom, r8.
    im = Image.new('RGBA', (462, 498))
    ImageDraw.Draw(im).rounded_rectangle((0,0,461,497), 24, fill=(252,252,252,255))
    im.alpha_composite(ImageOps.fit(photo,(390,390),method=Image.Resampling.LANCZOS), (36,36))
    return im


NATIVE['memory-2'] = native_polaroid(BACK_PHOTOS[0])
NATIVE['memory-3'] = native_polaroid(BACK_PHOTOS[1])

# Bake delicate paper shadows once; shadows are editorial, never product claims.
SPRITES = {}
for key, im in NATIVE.items():
    pad = 65
    canvas = Image.new('RGBA', (im.width+pad*2, im.height+pad*2))
    if key not in ['invite-hearts','together','comments-title','selected-heart']:
        alpha = Image.new('L', canvas.size)
        alpha.paste(im.getchannel('A'), (pad,pad+14))
        alpha = alpha.filter(ImageFilter.GaussianBlur(20)).point(lambda x: round(x*.16))
        shadow = Image.new('RGBA', canvas.size, (70,31,62,0)); shadow.putalpha(alpha)
        canvas.alpha_composite(shadow)
    canvas.alpha_composite(im, (pad,pad))
    SPRITES[key] = (np.asarray(canvas), im.size, pad)


def composite(out, image, points, opacity=1):
    if opacity < .001: return
    dst = np.asarray(points,dtype=np.float32)
    x0=max(0,int(dst[:,0].min())-2);y0=max(0,int(dst[:,1].min())-2)
    x1=min(W,int(dst[:,0].max())+3);y1=min(H,int(dst[:,1].max())+3)
    if x1<=x0 or y1<=y0:return
    ih,iw=image.shape[:2]
    matrix=cv2.getPerspectiveTransform(np.float32([[0,0],[iw,0],[iw,ih],[0,ih]]),(dst-[x0,y0]).astype(np.float32))
    # Interpolate premultiplied colour so transparent paper corners cannot gain
    # a black fringe when rotating or scaling against the light background.
    premultiplied=image.astype(np.float32)/255.
    premultiplied[:,:,:3]*=premultiplied[:,:,3:4]
    warped=cv2.warpPerspective(premultiplied,matrix,(x1-x0,y1-y0),flags=cv2.INTER_CUBIC)
    alpha=np.clip(warped[:,:,3:4]*opacity,0,1)
    colour=np.clip(warped[:,:,:3]*opacity,0,1)
    out[y0:y1,x0:x1]=np.clip(out[y0:y1,x0:x1]*(1-alpha)+colour*255,0,255).astype(np.uint8)


def rect_points(cx,cy,w,h,angle=0):
    pts=np.array([[-w/2,-h/2],[w/2,-h/2],[w/2,h/2],[-w/2,h/2]])
    th=math.radians(angle)
    return pts@np.array([[math.cos(th),math.sin(th)],[-math.sin(th),math.cos(th)]])+[cx,cy]


def sprite(out,name,x,y,width,angle=0,opacity=1):
    image,(iw,ih),pad=SPRITES[name]
    factor=width/iw
    composite(out,image,rect_points(x,y,image.shape[1]*factor,image.shape[0]*factor,angle),opacity)


def framed_photo(out,x,y,width,height,angle=0,frame=1,opacity=1):
    """Continuously open the same Polaroid into its photo-detail crop.

    frame=1 is the source's 12/12/24 padding. frame=0 is the enlarged
    photo detail. The original image is crop-resized, never stretched.
    """
    bw,bh=max(2,round(width)),max(2,round(height))
    border=round(mix(12,width*12/154,frame))
    bottom=round(mix(12,width*24/154,frame))
    iw,ih=max(2,bw-border*2),max(2,bh-border-bottom)
    ratio=iw/ih;src_h,src_w=PHOTO.shape[:2]
    if src_w/src_h>ratio:
        ch=src_h;cw=ch*ratio;left=(src_w-cw)/2;top=0
    else:
        cw=src_w;ch=cw/ratio;left=0
        # Keep the same couple's faces visible while the viewport opens sideways.
        top=max(0,min(src_h-ch,(src_h-ch)*.43))
    extracted=cv2.getRectSubPix(PHOTO[:,:,:3],(max(2,round(cw)),max(2,round(ch))),(left+cw/2,top+ch/2))
    photo=cv2.resize(extracted,(iw,ih),interpolation=cv2.INTER_CUBIC)
    pad=58;canvas=np.zeros((bh+pad*2,bw+pad*2,4),dtype=np.uint8)
    mask=np.zeros((bh+pad*2,bw+pad*2),dtype=np.uint8)
    cv2.rectangle(mask,(pad+14,pad+24),(pad+bw-14,pad+bh+15),35,-1)
    mask=cv2.GaussianBlur(mask,(0,0),17)
    canvas[:,:,:3]=[65,33,57];canvas[:,:,3]=mask
    # Rounded paper silhouette, exact source padding proportion at rest.
    rounded=Image.new('RGBA',(bw,bh));ImageDraw.Draw(rounded).rounded_rectangle((0,0,bw-1,bh-1),mix(18,width*8/154,frame),fill=(252,252,252,255))
    body=np.array(rounded);body[border:border+ih,border:border+iw,:3]=photo
    canvas[pad:pad+bh,pad:pad+bw]=body
    composite(out,canvas,rect_points(x,y,bw+pad*2,bh+pad*2,angle),opacity)


def tap(out,x,y,t,start):
    p=(t-start)/.30
    if not 0<=p<=1:return
    overlay=out.copy();radius=round(9+24*(1-(1-p)**3))
    cv2.circle(overlay,(round(x),round(y)),radius,(202,8,193),2,cv2.LINE_AA)
    cv2.circle(overlay,(round(x),round(y)),4,(202,8,193),-1,cv2.LINE_AA)
    cv2.addWeighted(overlay,.72*(1-p),out,1-.72*(1-p),0,out)


def frame(t):
    t=min(max(0,t),DURATION)
    cupid=CUPID[int(t*30)%81]
    reveal=ramp(t,1.17,1.82)
    out=(cupid*(1-reveal)+PAPER*reveal).astype(np.uint8)
    enter=pop(t,1.24,2.02)
    opening=ramp(t,3.55,4.23)
    conversation=ramp(t,6.03,6.86)

    # A source-inspired photo stack, with a short 100ms stagger and bounded spring.
    for idx,key in enumerate(['memory-3','memory-2']):
        p=pop(t,1.33+idx*.10,2.03+idx*.10)
        if p>0:
            cx=mix(580,385+idx*45,p)
            cy=mix(1100,388-idx*32,p)
            w=mix(280,410,p);a=mix(0,10+idx*5,p)
            # The stack opens into the selected photo instead of a scene slide.
            cx=mix(cx,570+idx*100,opening);cy=mix(cy,410,opening)
            sprite(out,key,cx,cy,w*(1-.23*opening),a+16*opening,opacity=(1-opening)*clamp(p))

    # Invite elements stay separate and readable, then leave before the next UI enters.
    invite_exit=ramp(t,3.35,3.86)
    if invite_exit<1:
        p=pop(t,1.83,2.40)
        sprite(out,'invite-hearts',845+30*(1-p),300+70*(1-p),400,angle=-2*(1-p),opacity=clamp(p)*(1-invite_exit))
        p=pop(t,2.02,2.58)
        sprite(out,'together',840,492+38*(1-p),425,opacity=clamp(p)*(1-invite_exit))
        p=pop(t,2.13,2.70)
        sprite(out,'invite',840,600+45*(1-p),435,opacity=clamp(p)*(1-invite_exit))
        tap(out,844,600,t,3.13)

    # The same selected memory carries through to reactions and comments.
    if enter>0:
        x=mix(580,302,enter);y=mix(1110,468,enter)
        pw=mix(380,478,enter);ph=pw*166/154;angle=mix(-14,-7,enter)
        x=mix(x,580,opening);y=mix(y,346,opening)
        pw=mix(pw,934,opening);ph=mix(ph,524,opening);angle=mix(angle,0,opening)
        x=mix(x,286,conversation);y=mix(y,434,conversation)
        pw=mix(pw,436,conversation);ph=mix(ph,470,conversation);angle=mix(angle,-5,conversation)
        framed_photo(out,x,y,pw,ph,angle,frame=mix(1-opening,1,conversation),opacity=clamp(enter))

    # Real source action row. The picker and selected heart are native screenshot crops.
    actions=pop(t,3.98,4.54)*(1-ramp(t,6.13,6.59))
    if actions>0:
        sprite(out,'actions',580,677+36*(1-clamp(actions)),910,opacity=clamp(actions))
        picked=pop(t,5.22,5.55)
        if picked>0:
            sprite(out,'selected-heart',170,674,88*mix(.85,1,picked),opacity=clamp(picked))
    menu_in=pop(t,4.54,4.94);menu_out=ramp(t,5.27,5.60)
    if menu_in>0 and menu_out<1:
        sprite(out,'reactions',436,574+24*(1-menu_in),638*mix(.94,1,menu_in),angle=-2*(1-menu_in),opacity=clamp(menu_in)*(1-menu_out))
    tap(out,170,675,t,4.40)
    tap(out,653,568,t,5.12)
    tap(out,296,675,t,5.90)

    # One photo, two contributors. Crops retain native Gilroy text and avatars.
    title=pop(t,6.43,7.02)
    if title>0:
        sprite(out,'comments-title',822,213+30*(1-title),447,opacity=clamp(title))
    for idx,name in enumerate(['alex','jamie']):
        p=pop(t,6.58+idx*.22,7.22+idx*.22)
        if p>0:
            x=808+70*(1-p);y=(389 if idx==0 else 625)+35*(1-p)
            # Deliberate tiny paper rotation, not an Agents-style camera flight.
            sprite(out,name,x,y,610 if idx==0 else 635,angle=(-1.4 if idx==0 else 1.3)*p,opacity=clamp(p))

    # Native Cupid closes the loop as a soft iris originating at the photo.
    # The original 2.7s Lottie cycle divides the 10.8s film exactly.
    close=ramp(t,9.48,10.25)
    if close>0:
        yy,xx=np.ogrid[:H,:W]
        radius=1500*close;distance=np.sqrt((xx-285)**2+(yy-435)**2)
        mask=np.clip((radius-distance+5)/10,0,1)[:,:,None]
        out=(out*(1-mask)+cupid*mask).astype(np.uint8)
    return out


TIMES=[0,.65,1.25,1.55,1.85,2.30,2.85,3.50,3.85,4.25,4.72,5.15,5.48,6.10,6.50,6.95,7.50,8.65,9.65,10.05,10.78]
def stills():
    sheet=Image.new('RGB',(350*4,284*math.ceil(len(TIMES)/4)),(237,231,237))
    draw=ImageDraw.Draw(sheet)
    for i,t in enumerate(TIMES):
        im=Image.fromarray(frame(t));im.save(OUT/f'frame-{t:05.2f}.jpg',quality=95)
        small=im.resize((350,263),Image.Resampling.LANCZOS)
        sheet.paste(small,((i%4)*350,(i//4)*284))
        draw.text(((i%4)*350+8,(i//4)*284+266),f'{t:.2f}s',fill=(30,23,30))
    sheet.save(OUT/'contact-sheet.jpg',quality=95)
    Image.fromarray(frame(7.60)).save(OUT/'case-albums.jpg',quality=96)
    Image.fromarray(frame(7.60)).resize((350,263),Image.Resampling.LANCZOS).save(OUT/'poster-at-card-size.png')


def main():
    stills()
    (OUT/'source-hashes.json').write_text(json.dumps(SOURCES,indent=2)+'\n')
    if '--stills' in sys.argv:
        print(OUT/'contact-sheet.jpg');return
    video=OUT/'case-albums.mp4'
    writer=ff.write_frames(str(video),(W,H),fps=FPS,codec='libx264',pix_fmt_in='rgb24',pix_fmt_out='yuv420p',quality=None,
        output_params=['-crf','18','-preset','slow','-movflags','+faststart','-an'],macro_block_size=2)
    writer.send(None)
    for i in range(round(DURATION*FPS)):
        writer.send(frame(i/FPS))
        if i%120==0:print(f'Rendered {i}/{round(DURATION*FPS)}',flush=True)
    writer.close()
    reader=ff.read_frames(str(video));metadata=next(reader);decoded=0;previous=None;deltas=[]
    for data in reader:
        im=np.frombuffer(data,dtype=np.uint8).reshape(H,W,3)
        if previous is not None:deltas.append(float(np.mean(np.abs(im.astype(np.float32)-previous))))
        if decoded==0:first=im.copy()
        previous=im.astype(np.float32);last=im.copy();decoded+=1
    payload=video.read_bytes()
    validation={
        'dimensions':metadata['size'],'fps':metadata['fps'],'duration':metadata['duration'],
        'decoded_frames':decoded,'expected_frames':round(DURATION*FPS),'codec':metadata['codec'],
        'audio':metadata.get('audio_codec',None),'faststart':payload.find(b'moov')<payload.find(b'mdat'),
        'bytes':len(payload),'sha256':hashlib.sha256(payload).hexdigest(),
        'source_loop_mean_difference':float(np.mean(np.abs(frame(0).astype(float)-frame(DURATION-1/FPS).astype(float)))),
        'decoded_loop_mean_difference':float(np.mean(np.abs(first.astype(float)-last.astype(float)))),
        'largest_adjacent_frame_difference':max(deltas),'poster_time':7.60,
        'content':'Native Cupid, original invitation control, same approved photo, native reaction picker and native fixture comments. No generated before/after or production result claim.',
    }
    (OUT/'validation.json').write_text(json.dumps(validation,indent=2)+'\n')
    print(json.dumps(validation,indent=2))


if __name__=='__main__':main()
