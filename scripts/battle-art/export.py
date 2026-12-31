# Turns the rendered PNGs into the web pictures in public/images/battles/.
#   python export.py <folder of renders> <public/images/battles>
# Browsers keep these for a long time: after changing one, raise VERSION here and in battle-stage.tsx.
import os, sys

from PIL import Image

SRC, OUT = sys.argv[1:3]
VERSION = 'v1'
for file in sorted(os.listdir(SRC)):
    name = file[:-4]
    im = Image.open(f'{SRC}/{file}')
    if name.startswith('arena'):
        im = im.convert('RGB')
        quality = 74
    else:  # cut close, so the size on the page is the size of the thing itself
        im = im.convert('RGBA')
        box = im.getchannel('A').point(lambda a: 255 if a > 8 else 0).getbbox()
        side = max(box[2] - box[0], box[3] - box[1]) + 8
        w, h = (box[2] - box[0] + 8, box[3] - box[1] + 8) if name == 'vs' else (side, side)
        cx, cy = (box[0] + box[2]) / 2, (box[1] + box[3]) / 2
        im = im.crop((round(cx - w / 2), round(cy - h / 2), round(cx + w / 2), round(cy + h / 2)))
        most = 420 if name in ('vs', 'cup') else 300
        im.thumbnail((most, most), Image.LANCZOS)
        quality = 84
    path = f'{OUT}/{name}-{VERSION}.webp'
    im.save(path, quality=quality, method=6)
    print(path, im.size, os.path.getsize(path) // 1024, 'KB')
