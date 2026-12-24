"""The ward's small pictures: patterns that repeat, the monitor's screen, the view outside, and the light map. Used by build_ward.py."""
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

EXPOSURE = 1.0
def denoise(rgb):
    """Intel Open Image Denoise (Apache 2.0). Needs `pip install oidn tbb` and tbb's folder on LD_LIBRARY_PATH."""
    import oidn
    n, m = rgb.shape[:2]; src = np.ascontiguousarray(rgb, 'f'); out = np.zeros_like(src)
    dev = oidn.NewDevice(); oidn.CommitDevice(dev); f = oidn.NewFilter(dev, 'RTLightmap')
    oidn.SetSharedFilterImage(f, 'color', src, oidn.FORMAT_FLOAT3, m, n); oidn.SetSharedFilterImage(f, 'output', out, oidn.FORMAT_FLOAT3, m, n)
    oidn.CommitFilter(f); oidn.ExecuteFilter(f); print('denoise:', oidn.GetDeviceError(dev)); oidn.ReleaseFilter(f); oidn.ReleaseDevice(dev)
    return out

def light_picture(a, out):
    """Fills the gaps between pieces, takes the grain out, eases the brightest light, and stores light 0-2 as its 2.2 root."""
    rgb, have = a[..., :3].astype('f'), (a[..., 3:] > .5).astype('f'); rgb *= have; there = have[..., 0] > 0
    def grow(rgb, have):
        V, W = np.zeros_like(rgb), np.zeros_like(have)
        for dy in (-1, 0, 1):
            for dx in (-1, 0, 1):
                g = (2 - abs(dx)) * (2 - abs(dy)); V += g * np.roll(rgb * have, (dy, dx), (0, 1)); W += g * np.roll(have, (dy, dx), (0, 1))
        new = (have == 0) & (W > 0)
        return np.where(new, V / np.maximum(W, 1e-6), rgb), np.where(new, 1, have)
    for _ in range(8): rgb, have = grow(rgb, have)
    rgb = np.where(have > 0, rgb, np.median(rgb[there], 0)).astype('f')
    clean = np.maximum(denoise(rgb), 0)
    clean = 1.55 * (1 - np.exp(-clean * EXPOSURE / 1.55))
    print('light: middle', np.percentile(clean[there], [5, 50, 95, 99.5]).round(2))
    Image.fromarray((np.clip(clean / 2, 0, 1) ** (1 / 2.2) * 255 + .5).astype('uint8')).save(f'{out}/light.webp', quality=92, method=6)

def tile_noise(n, seed, octaves=((8, 1), (16, .5), (32, .25), (64, .12))):
    r = np.random.default_rng(seed); out = np.zeros((n, n))
    for k, amp in octaves:
        g = r.random((k, k)); g = np.pad(g, 4, mode='wrap'); im = Image.fromarray((g * 255).astype('uint8')).resize(((k + 8) * n // k,) * 2, Image.BICUBIC); c = 4 * n // k; out += amp * (np.asarray(im)[c:c + n, c:c + n] / 255. - .5)
    return out / np.abs(out).max()

def patterns(out):
    def save(a, name, n=256, q=86): Image.fromarray(np.clip(a, 0, 255).astype('uint8')).convert('RGB').resize((n, n), Image.LANCZOS).save(f'{out}/{name}.webp', quality=q, method=6)
    N = 1024; r = np.random.default_rng(1)
    # terrazzo floor tiles, 60 cm, four to a picture
    im = Image.new('RGB', (N, N), (203, 197, 181)); d = ImageDraw.Draw(im)
    for _ in range(9000):
        x, y, s = r.random() * N, r.random() * N, r.random() ** 2 * 6 + 1.2; c = [(236, 231, 218), (160, 152, 134), (118, 110, 98), (188, 160, 128), (222, 214, 196), (150, 160, 152)][r.integers(6)]
        pts = [(x + s * np.cos(t) * (.6 + .5 * r.random()), y + s * np.sin(t) * (.6 + .5 * r.random())) for t in np.linspace(0, 5.3, 6)]
        for dx in (-N, 0, N):
            for dy in (-N, 0, N):
                if -9 < x + dx < N + 9 and -9 < y + dy < N + 9: d.polygon([(a + dx, b + dy) for a, b in pts], fill=c)
    a = np.asarray(im).astype(float) * (1 + .05 * tile_noise(N, 3)[..., None])
    for i in range(2):
        for j in range(2): a[i * N // 2:(i + 1) * N // 2, j * N // 2:(j + 1) * N // 2] *= 1 + .035 * (r.random() - .5)
    for k in (0, N // 2):
        for q in range(-2, 2): a[(k + q) % N, :] *= .72; a[:, (k + q) % N] *= .72
    save(a, 'terrazzo', 1024, 82)
    n = 512; y, x = np.mgrid[0:n, 0:n] / n
    save(np.dstack([232 + 14 * tile_noise(n, 5, ((6, 1), (24, .4), (128, .5)))] * 3), 'plaster')
    t = 40; warp, weft = np.sin(x * t * 6.283) , np.sin(y * t * 6.283); over = np.sign(np.sin(x * t * 3.1416) * np.sin(y * t * 3.1416)); save(np.dstack([228 + 14 * np.where(over > 0, np.abs(warp), np.abs(weft)) + 9 * tile_noise(n, 6)] * 3), 'linen')
    w = 12; cell = np.abs(np.sin(x * w * 3.1416)) * np.abs(np.sin((y * w + .5 * (np.floor(x * w) % 2)) * 3.1416)); save(np.dstack([165 + 85 * cell ** .5 + 10 * tile_noise(n, 7, ((64, 1), (128, 1)))] * 3), 'knit')
    g = tile_noise(n, 8, ((4, 1), (8, .5))); rings = np.sin((x * 9 + g * .9) * 6.283) * .5 + .5; fine = np.asarray(Image.fromarray((r.random((8, n)) * 255).astype('uint8')).resize((n, n), Image.BICUBIC)) / 255.; save(np.dstack([205 + 34 * rings + 26 * (fine - .5)] * 3), 'wood')
    a = np.full((n, n), 244.) + 4 * tile_noise(n, 9)
    for k in range(3):
        for q in range(-3, 4): i = (k * n // 3 + q) % n; a[i, :] = 188; a[:, i] = 188
    save(np.dstack([a] * 3), 'tiles')
    # the monitor before the nurse has measured anything: a heart trace, no numbers
    im = Image.new('RGB', (512, 340), (6, 12, 16)); d = ImageDraw.Draw(im)
    def trace(y0, f, c): d.line([(i, y0 - f(i / 512)) for i in range(12, 372)], fill=c, width=4)
    beat = lambda t: 9 * np.exp(-((t % .13 - .03) / .010) ** 2) + 62 * np.exp(-((t % .13 - .058) / .0035) ** 2) - 16 * np.exp(-((t % .13 - .066) / .004) ** 2) + 14 * np.exp(-((t % .13 - .098) / .013) ** 2)
    trace(96, beat, (70, 226, 120)); trace(196, lambda t: 34 * (.5 + .5 * np.sin(t % .13 / .13 * 6.28 - 1.6)) ** 1.6, (86, 196, 240)); trace(292, lambda t: 22 * np.sin(t * 24), (240, 206, 90))
    for i, c in enumerate([(70, 226, 120), (86, 196, 240), (240, 206, 90)]):
        for k in range(3): d.rounded_rectangle((398 + k * 34, 66 + i * 100, 420 + k * 34, 73 + i * 100), 3, fill=c)
        d.line((388, 28 + i * 100, 388, 116 + i * 100), fill=(34, 50, 58), width=2)
    im.save(f'{out}/screen.webp', quality=88)
    # outside: hazy sky, trees and a roof, out of focus
    W = 1024; im = Image.new('RGB', (W, 512)); d = ImageDraw.Draw(im)
    for j in range(512): k = min(1, j / 330); d.line((0, j, W, j), fill=tuple(int(a + (b - a) * k) for a, b in zip((176, 208, 238), (250, 240, 216))))
    def leaves(x0, x1, y, spread, dark, count):
        for _ in range(count):
            cx = x0 + r.random() * (x1 - x0); cy = y + 26 * np.sin(cx / 52) + 16 * np.sin(cx / 19) + (r.random() ** 1.6) * spread; s = 5 + r.random() * 13; g = r.random() * (1 - .5 * (cy - y) / spread)
            d.ellipse((cx - s, cy - s * .8, cx + s, cy + s * .8), fill=tuple(int((a + b * g) * dark) for a, b in ((70, 92), (104, 84), (52, 44))))
    leaves(0, W, 262, 190, 1.12, 1500)
    d.rectangle((640, 250, 960, 460), fill=(226, 210, 186)); d.polygon([(610, 256), (690, 196), (912, 196), (992, 256)], fill=(158, 92, 72))
    for x in (690, 790, 890): d.rectangle((x, 300, x + 46, 366), fill=(92, 104, 110))
    leaves(0, 640, 330, 180, .92, 1100); leaves(900, W, 300, 200, .9, 300); d.rectangle((0, 452, W, 512), fill=(186, 158, 120))
    im.filter(ImageFilter.GaussianBlur(3)).save(f'{out}/outside.webp', quality=82)
