"""Import Micaela's approved Carbon film without cropping or retiming it.

Usage: python scripts/import-carbon-preview.py '/path/to/carbon official.mp4'
Requires Pillow and imageio-ffmpeg in the authoring environment only.
"""
import io
import subprocess
import sys
from pathlib import Path

import imageio_ffmpeg
from PIL import Image

root = Path(__file__).resolve().parents[1]
source = Path(sys.argv[1]) if len(sys.argv) > 1 else root / 'source-assets/carbon-official.mp4'
output = root / 'dist/assets/covers'
ffmpeg = imageio_ffmpeg.get_ffmpeg_exe()

# The supplied film is 1160 x 800 at 60 fps. Add 35px above/below to fit
# the existing 4:3 cards, retaining every source pixel and its original timing.
subprocess.run([
    ffmpeg, '-y', '-i', str(source), '-an',
    '-vf', 'pad=1160:870:0:35:color=0xf3effa',
    '-c:v', 'libx264', '-crf', '18', '-preset', 'slow',
    '-pix_fmt', 'yuv420p', '-movflags', '+faststart',
    str(output / 'case-carbon.mp4'),
], check=True)
frame = subprocess.check_output([
    ffmpeg, '-v', 'error', '-ss', '3', '-i', str(output / 'case-carbon.mp4'),
    '-frames:v', '1', '-f', 'image2pipe', '-vcodec', 'png', '-',
])
Image.open(io.BytesIO(frame)).convert('RGB').save(output / 'case-carbon.jpg', quality=95)
