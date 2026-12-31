# The Apex High Yield picture: a stack of exam papers on a dark desk, one question marked with a highlighter,
# and a stopwatch. Our own work, modelled and rendered in Blender. How to run it: README.md beside this file.
import math, os, random, sys

import bpy
from PIL import Image, ImageDraw, ImageFont

sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'battle-art'))
ASKED, sys.argv = sys.argv[1:], sys.argv[:1] + ['none']  # the kit renders what it is asked for: nothing here
os.environ['KIT_ONLY'] = '1'
from battle_art import OUT, aim, bevel, box, camera, lathe, light, lin, link, mat, mesh, reset, rough_noise, sky  # noqa: E402

FONTS = '/usr/share/fonts/truetype/liberation/LiberationSerif-'
W, H = 1240, 1754  # A4

QUESTIONS = [
    ('Which nerve supplies the diaphragm?', ['Vagus nerve', 'Phrenic nerve', 'Long thoracic nerve', 'Intercostal nerve'], 1),
    ('Which valve lies between the left atrium and the left ventricle?', ['Tricuspid valve', 'Aortic valve', 'Mitral valve', 'Pulmonary valve'], 2),
    ('Which hormone lowers blood glucose?', ['Glucagon', 'Cortisol', 'Adrenaline', 'Insulin'], 3),
    ('Which cells line the alveoli and make surfactant?', ['Type I pneumocytes', 'Type II pneumocytes', 'Goblet cells', 'Club cells'], 1),
    ('Which vitamin is needed to make collagen?', ['Vitamin C', 'Vitamin D', 'Vitamin K', 'Vitamin A'], 0),
]


def paper(path):
    im = Image.new('RGB', (W, H), '#FBFAF5')
    d = ImageDraw.Draw(im)
    f = lambda n, s: ImageFont.truetype(f'{FONTS}{n}.ttf', s)
    d.text((W / 2, 108), 'EXAMINATION PAPER', font=f('Bold', 62), fill='#14161F', anchor='mm')
    d.text((W / 2, 176), 'Section A.  Choose the one best answer.', font=f('Italic', 36), fill='#2B2E3A', anchor='mm')
    d.line((96, 226, W - 96, 226), fill='#14161F', width=4)
    y = 278
    for n, (q, options, right) in enumerate(QUESTIONS, 1):
        if n == 1:  # the high-yield one
            d.rounded_rectangle((84, y - 12, 96 + d.textlength(f'{n}.  {q}', font=f('Bold', 46)) + 16, y + 60), 10, fill='#FFD21F')
        d.text((96, y), f'{n}.  {q}', font=f('Bold', 46 if n == 1 else 39), fill='#101218')
        y += 80 if n == 1 else 64
        for i, option in enumerate(options):
            if n == 1 and i == right:
                d.ellipse((138, y - 3, 190, y + 49), outline='#1C45C9', width=6)
            d.text((150, y), 'ABCD'[i], font=f('Bold', 37), fill='#101218')
            d.text((212, y), option, font=f('Regular', 37), fill='#1C1F29')
            y += 51
        y += 34
    im.save(path)


def dial(path):
    im = Image.new('RGB', (900, 900), '#FCFBF7')
    d = ImageDraw.Draw(im)
    for i in range(60):
        a = math.radians(i * 6)
        r = 330 if i % 5 == 0 else 366
        d.line([(450 + k * math.sin(a), 450 - k * math.cos(a)) for k in (r, 404)], fill='#14161F', width=12 if i % 5 == 0 else 5)
    font = ImageFont.truetype(f'{FONTS}Bold.ttf', 84)
    for i in range(1, 13):
        a = math.radians(i * 30)
        d.text((450 + 270 * math.sin(a), 450 - 270 * math.cos(a)), str(i * 5), font=font, fill='#14161F', anchor='mm')
    d.pieslice((190, 190, 710, 710), -90, -90 + 66, fill='#FFDf6B')
    im.save(path)


def pictured(path, rough=.62):
    m = mat((1, 1, 1), rough)
    nt = m.node_tree
    t = nt.nodes.new('ShaderNodeTexImage')
    t.image = bpy.data.images.load(os.path.abspath(path))
    nt.links.new(t.outputs[0], nt.nodes['Principled BSDF'].inputs['Base Color'])
    return m


def sheet(w, h, z, m, turn=0., at=(0, 0), curl=0.):
    """A sheet of paper lying flat, its near right corner lifted a little by `curl`."""
    n = 28
    v, f, uv = [], [], []
    c, s = math.cos(turn), math.sin(turn)
    for j in range(n + 1):
        for i in range(n + 1):
            a, b = i / n, j / n
            x, y = (a - .5) * w, (b - .5) * h
            lift = curl * max(0, a - b - .45) ** 2 * 2.6
            v.append((at[0] + x * c - y * s, at[1] + x * s + y * c, z + lift))
            uv.append((a, b))
    for j in range(n):
        for i in range(n):
            k = j * (n + 1) + i
            f.append((k, k + 1, k + n + 2, k + n + 1))
    o = mesh(v, f, m, True)
    layer = o.data.uv_layers.new()
    for loop in o.data.loops:
        layer.data[loop.index].uv = uv[loop.vertex_index]
    return o


def tube(prof, m, loc, rot):
    o = lathe(prof, m)
    o.location, o.rotation_euler = loc, rot
    return o


def scene(w, h, cam):
    s = reset(w, h, False, 'Khronos PBR Neutral')  # keeps the marker's yellow yellow
    sky(lin('#16265E'), .16)
    random.seed(3)
    paper(f'{OUT}/_paper.png')
    dial(f'{OUT}/_dial.png')
    desk = rough_noise(mat(lin('#081336'), coat=.35), 3.2, .22, .42, .05)
    mesh([(-40, -40, 0), (40, -40, 0), (40, 40, 0), (-40, 40, 0)], [(0, 1, 2, 3)], desk)
    white, cover = mat(lin('#F1EEE4'), .7), mat(lin('#1D4FD8'), .45, coat=.25)
    PW, PH = 4.2, 5.94
    z = 0.
    # The stack: booklets with blue covers, none quite straight.
    for k in range(7):
        turn, at = random.uniform(-.13, .13), (random.uniform(-.13, .13), random.uniform(-.12, .12))
        thick = random.uniform(.12, .2)
        box((*at, z + .012), (PW + .04, PH + .04, .02), cover, (0, 0, turn))
        z += .024
        leaves = int(thick / .02)
        for i in range(leaves):
            box((at[0] + random.uniform(-.012, .012), at[1] + random.uniform(-.012, .012), z + .01), (PW, PH, .017), white, (0, 0, turn + random.uniform(-.004, .004)))
            z += .02
    top = .05
    for i in range(3):
        sheet(PW, PH, z + .012 + i * .012, white, top + random.uniform(-.02, .02), curl=.25)
    z += .055
    sheet(PW, PH, z, pictured(f'{OUT}/_paper.png'), top, curl=1.1)

    # The highlighter, lying across the page under the marked question.
    yellow, ink = mat(lin('#FFC400'), .28, coat=.7), mat(lin('#F2D800'), .5, emit=lin('#FFDD00'), es=.35)
    black = mat(lin('#10131C'), .35, coat=.4)
    rot = (0, math.radians(90), math.radians(146))
    at = (2.0, 1.36, z + .24)
    tube([(0, -1.35), (.17, -1.33), (.2, -1.25), (.215, -.4), (.215, .7), (.2, .8), (0, .8)], yellow, at, rot)
    tube([(.2, .8), (.17, .86), (.15, 1.0), (.1, 1.12), (0, 1.12)], black, at, rot)
    tube([(.075, 1.1), (.07, 1.24), (.03, 1.32), (0, 1.32)], ink, at, rot)
    tube([(.221, -.95), (.221, .35)], black, at, rot)

    # The stopwatch, propped on the edge of the stack.
    steel, rim = rough_noise(mat(lin('#D5DBE6'), .18, 1), 2, .1, .26), mat(lin('#FFB81C'), .2, 1, coat=.4)
    parts = [
        lathe([(0, -.2), (.98, -.2), (1.1, -.1), (1.12, .05), (1.06, .17), (.98, .2), (.96, .12), (.95, .06)], steel, n=120),
        lathe([(.95, .1), (.985, .16), (1.0, .2), (1.03, .18)], rim, n=120),
        lathe([(.0, 0), (.13, 0), (.13, .22), (.0, .22)], steel), lathe([(0, 0), (.2, 0), (.22, .03), (.22, .15), (.2, .18), (0, .18)], rim),
        lathe([(0, 0), (.1, 0), (.1, .12), (0, .12)], steel),
        lathe([(0, .1), (.07, .1), (.07, .15), (0, .15)], rim),
    ]
    parts[2].rotation_euler = parts[3].rotation_euler = (-math.pi / 2, 0, 0)
    parts[2].location, parts[3].location = (0, 1.08, 0), (0, 1.27, 0)
    parts[4].rotation_euler, parts[4].location = (-math.pi / 2, 0, -.7), (.78, .86, 0)
    round_ = [(.97 * math.cos(math.radians(a)), .97 * math.sin(math.radians(a))) for a in range(0, 360, 4)]
    face = mesh([(x, y, .07) for x, y in round_], [tuple(range(90))], pictured(f'{OUT}/_dial.png', .4))
    layer = face.data.uv_layers.new()
    for loop in face.data.loops:
        x, y = round_[loop.vertex_index]
        layer.data[loop.index].uv = (.5 + x / 1.94, .5 + y / 1.94)
    hand = box((.29 * .92, .29 * .4, .1), (.72, .045, .02), mat(lin('#D7263D'), .3, coat=.5), (0, 0, math.radians(24)))
    root = link(bpy.data.objects.new('watch', None))
    for p in parts + [face, hand]:
        p.parent = root
    root.location, root.rotation_euler = (2.95, -1.75, .46), (math.radians(20), math.radians(-13), math.radians(-14))

    # Warm lamp from the upper left, cool light from behind, so the marked line is the brightest thing.
    lamp = light('AREA', (-3.6, 3.4, 6.2), (.1, .9, z), 780, lin('#FFF3DF'), 1.3)
    light('SPOT', (-1.6, 2.6, 7), (-.4, 1.85, z), 900, lin('#FFD98A'), .3, angle=26, blend=.8)
    back = light('AREA', (6.5, 5.5, 4), (0, 0, .5), 420, lin('#4F86FF'), 3.5)
    back.visible_glossy = lamp.visible_glossy = False  # no bright squares mirrored in the desk
    light('AREA', (5, -6, 3.6), (1.6, -1, .6), 130, lin('#BFD3FF'), 3)
    s.view_settings.exposure = -.32
    cam(z)


MAKE = {
    'papers-wide': (1800, 760, lambda z: camera((-1.5, -9.4, 7.6), (-2.2, .35, z - .1), 40)),
    'papers-tall': (1000, 1000, lambda z: camera((-.7, -7.6, 7.4), (.12, -1.35, z - .2), 41, -.12)),
}
os.makedirs(OUT, exist_ok=True)
for name in ASKED or MAKE:
    scene(*MAKE[name])
    bpy.context.scene.render.filepath = os.path.abspath(f'{OUT}/{name}.png')
    bpy.ops.render.render(write_still=True)
