"""Prepare the original Agents trailer from the same family as approved Carbon.

Preserves the original choreography, framing and timing. Only pads the 1160×800
master to the portfolio's 4:3 card; outputs stay separate until reviewed.
"""
from pathlib import Path
import hashlib, io, json, subprocess, sys
import imageio_ffmpeg as ff
from PIL import Image

root = Path(__file__).resolve().parents[1]
source = Path(sys.argv[1]) if len(sys.argv) > 1 else Path('/Users/micaeladixon/Downloads/trailer-ai-agents.mp4')
out = root / 'source-previews/agents-camera-direction'
out.mkdir(parents=True, exist_ok=True)
probe = ff.read_frames(str(source))
meta = next(probe)
probe.close()
assert meta['size'] == (1160, 800) and meta['fps'] == 60, meta
exe = ff.get_ffmpeg_exe()
video = out / 'case-agents.mp4'
subprocess.run([
    exe, '-v', 'error', '-y', '-i', str(source), '-an',
    '-vf', 'pad=1160:870:0:35:color=0xf3effa',
    '-c:v', 'libx264', '-crf', '18', '-preset', 'slow',
    '-pix_fmt', 'yuv420p', '-movflags', '+faststart', str(video),
], check=True)
frame = subprocess.check_output([
    exe, '-v', 'error', '-ss', '5.75', '-i', str(video),
    '-frames:v', '1', '-f', 'image2pipe', '-vcodec', 'png', '-',
])
Image.open(io.BytesIO(frame)).convert('RGB').save(out / 'case-agents.jpg', quality=95)
reader = ff.read_frames(str(video))
delivery = next(reader)
count = sum(1 for _ in reader)
report = {
    'source': str(source),
    'source_sha256': hashlib.sha256(source.read_bytes()).hexdigest(),
    'delivery_sha256': hashlib.sha256(video.read_bytes()).hexdigest(),
    'dimensions': delivery['size'], 'fps': delivery['fps'],
    'duration': delivery['duration'], 'decoded_frames': count,
    'bytes': video.stat().st_size,
    'preserved': 'Original timing, camera choreography and product states; no cuts or retiming.',
}
(out / 'validation.json').write_text(json.dumps(report, indent=2) + '\n')
print(json.dumps(report, indent=2))
