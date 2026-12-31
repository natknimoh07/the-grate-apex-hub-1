# Cuts the empty edge off each render, keeps it square, and saves it small for the app.
#   python export.py <renders folder> <public/images/rewards> [name ...]
import sys
from pathlib import Path
from PIL import Image

src, dest = Path(sys.argv[1]), Path(sys.argv[2])
names = sys.argv[3:] or [p.stem for p in sorted(src.glob('*.png'))]
dest.mkdir(parents=True, exist_ok=True)
# Pictures of one kind keep one scale, so a full and an empty vial are the same size side by side.
KINDS = [['freeze', 'freeze-empty'], ['boost-15', 'boost-2', 'boost-25', 'boost-3'], [f'badge-{n:02}' for n in range(1, 13)] + ['badge-empty']]

def box(name):
    alpha = Image.open(src / f'{name}.png').convert('RGBA').split()[3].point(lambda a: 255 if a > 8 else 0)
    return alpha.getbbox()

for name in names:
    kind = next((k for k in KINDS if name in k), [name])
    boxes = [box(n) for n in kind if (src / f'{n}.png').exists()]
    left, top, right, bottom = min(b[0] for b in boxes), min(b[1] for b in boxes), max(b[2] for b in boxes), max(b[3] for b in boxes)
    side = int(max(right - left, bottom - top) * 1.04)
    x, y = (left + right - side) // 2, (top + bottom - side) // 2
    size = 192 if name == 'coin' else 360 if name.startswith('badge') else 480  # the coin is only ever shown small
    picture = Image.open(src / f'{name}.png').convert('RGBA').crop((x, y, x + side, y + side)).resize((size, size), Image.LANCZOS)
    out = dest / f'{name}-v1.webp'
    picture.save(out, quality=86, alpha_quality=90, method=6)
    print(out.name, out.stat().st_size // 1024, 'KB')
