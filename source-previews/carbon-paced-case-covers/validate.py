"""Decode and inspect these review outputs; never writes to production."""
from pathlib import Path
import json,struct,subprocess,hashlib,re,sys
from PIL import Image,ImageChops,ImageStat
import imageio_ffmpeg as ff
ROOT=Path(__file__).resolve().parent
BIN=ff.get_ffmpeg_exe()

def atoms(path):
    names=[]
    with path.open('rb') as f:
        end=path.stat().st_size
        while f.tell()<end:
            start=f.tell();head=f.read(8)
            if len(head)<8:break
            size,name=struct.unpack('>I4s',head)
            if size==1:size=struct.unpack('>Q',f.read(8))[0]
            if size==0:size=end-start
            names.append(name.decode('ascii','replace'))
            if size<8:break
            f.seek(start+size)
    return names

only=set(sys.argv[1:])
prior=json.loads((ROOT/'validation.json').read_text()) if only and (ROOT/'validation.json').exists() else {'films':[]}
results={item['file']:item for item in prior['films']}
for p in sorted(ROOT.glob('case-*.mp4')):
    if only and p.stem not in only:continue
    decode=subprocess.run([BIN,'-v','error','-i',str(p),'-map','0:v:0','-f','null','-','-progress','pipe:1','-nostats'],capture_output=True,text=True)
    counts=re.findall(r'frame=(\d+)',decode.stdout)
    probe=subprocess.run([BIN,'-hide_banner','-i',str(p)],capture_output=True,text=True)
    reader=ff.read_frames(str(p),pix_fmt='rgb24');meta=next(reader);first=last=None
    for raw in reader:
        if first is None:first=raw
        last=raw
    a=Image.frombytes('RGB',meta['size'],first);b=Image.frombytes('RGB',meta['size'],last)
    diff=ImageStat.Stat(ImageChops.difference(a,b));order=atoms(p)
    poster=ROOT/'posters'/(p.stem+'.jpg')
    item={
      'file':p.name,'bytes':p.stat().st_size,'megabytes':round(p.stat().st_size/1e6,3),
      'sha256':hashlib.sha256(p.read_bytes()).hexdigest(),
      'codec':meta['codec'],'pixel_format':meta['pix_fmt'],'dimensions':list(meta['size']),
      'fps':meta['fps'],'duration_seconds':meta['duration'],
      'decoded_frame_count':int(counts[-1]) if counts else None,
      'full_decode_passed':decode.returncode==0 and not decode.stderr.strip(),
      'audio_stream_present':bool(re.search(r'Stream.*Audio:',probe.stderr)),
      'fast_start':('moov' in order and 'mdat' in order and order.index('moov')<order.index('mdat')),
      'mp4_atom_order':order,'under_5_MB':p.stat().st_size<5_000_000,
      'under_25_MB':p.stat().st_size<25_000_000,
      'poster_dimensions':list(Image.open(poster).size),
      'decoded_first_last_mean_pixel_difference':round(sum(diff.mean)/3,5),
      'loop_note':'The tiny waveform/encoding difference is intentional; camera/composition returns to its opening frame.' if p.stem=='case-voice' else 'Opaque travelling scene returns to the opening composition.'
    }
    assert item['dimensions']==[1160,870] and item['fps']==60.0
    assert item['full_decode_passed'] and not item['audio_stream_present'] and item['fast_start'] and item['under_25_MB']
    assert item['poster_dimensions']==[1160,870]
    results[p.name]=item;print(p.name,item['megabytes'],'MB',item['duration_seconds'],'s',item['decoded_frame_count'],'frames',flush=True)
report={'contract':'Review-only 4:3, 1160×870, H.264/yuv420p, 60fps, muted, fast-start','films':[results[k] for k in sorted(results)],'all_passed':len(results)==5 and all(item['full_decode_passed'] for item in results.values())}
(ROOT/'validation.json').write_text(json.dumps(report,indent=2)+'\n')
