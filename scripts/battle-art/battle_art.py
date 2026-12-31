# The XP battle pictures: the arena, the VS emblem, the battle tier shields and the winner's cup, modelled and
# rendered in Blender. Our own work. How to run it: README.md beside this file.
import bpy, sys, math, os, random
import numpy as np
from mathutils import Vector

FONT = os.environ.get('RFONT')
SPP, SCALE = int(os.environ.get('SPP', '64')), float(os.environ.get('SCALE', '1'))
OUT = os.environ.get('OUTDIR', 'out')


def lin(h):
    h = h.lstrip('#')
    return tuple(((int(h[i:i + 2], 16) / 255 + .055) / 1.055) ** 2.4 if int(h[i:i + 2], 16) > 10 else int(h[i:i + 2], 16) / 3294 for i in (0, 2, 4))


BLUE, RED, GOLD = lin('#1767FF'), lin('#FF2440'), lin('#FDB50A')


def reset(w, h, transparent, view='AgX'):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    s = bpy.context.scene
    s.render.engine = 'CYCLES'
    c = s.cycles
    c.device, c.samples, c.use_denoising = 'CPU', SPP, True
    c.max_bounces, c.volume_bounces, c.sample_clamp_indirect, c.sample_clamp_direct = 8, 0, 4, 0
    s.render.film_transparent = transparent
    s.render.resolution_x, s.render.resolution_y = int(w * SCALE), int(h * SCALE)
    s.view_settings.view_transform = view
    s.world = bpy.data.worlds.new('w')
    s.world.use_nodes = True
    return s


def link(o):
    bpy.context.scene.collection.objects.link(o)
    return o


def sky(col, strength):
    b = bpy.context.scene.world.node_tree.nodes['Background'].inputs
    b[0].default_value, b[1].default_value = (*col, 1), strength


def mat(col=(1, 1, 1), rough=.35, metal=0., emit=None, es=0., coat=0.):
    m = bpy.data.materials.new('m')
    m.use_nodes = True
    i = m.node_tree.nodes['Principled BSDF'].inputs
    i['Base Color'].default_value = (*col, 1)
    i['Roughness'].default_value, i['Metallic'].default_value, i['Coat Weight'].default_value = rough, metal, coat
    if emit:
        i['Emission Color'].default_value, i['Emission Strength'].default_value = (*emit, 1), es
    return m


def rough_noise(m, scale, lo, hi, bump=0., depth=.02):
    nt = m.node_tree
    b = nt.nodes['Principled BSDF']
    n = nt.nodes.new('ShaderNodeTexNoise')
    n.inputs['Scale'].default_value, n.inputs['Detail'].default_value = scale, 2.5 if bump > .1 else 6
    r = nt.nodes.new('ShaderNodeMapRange')
    r.inputs[1].default_value, r.inputs[2].default_value, r.inputs[3].default_value, r.inputs[4].default_value = .3, .7, lo, hi
    nt.links.new(n.outputs[0], r.inputs[0])
    nt.links.new(r.outputs[0], b.inputs['Roughness'])
    if bump:
        p = nt.nodes.new('ShaderNodeBump')
        p.inputs['Strength'].default_value = bump
        p.inputs['Distance'].default_value = depth
        nt.links.new(n.outputs[0], p.inputs['Height'])
        nt.links.new(p.outputs[0], b.inputs['Normal'])
    return m


def aim(o, at):
    o.rotation_euler = (Vector(at) - o.location).to_track_quat('-Z', 'Y').to_euler()
    return o


def light(kind, loc, at, energy, col, size=1., size_y=None, angle=None, blend=.4):
    l = bpy.data.lights.new('l', kind)
    l.energy, l.color = energy, col
    if kind == 'AREA':
        l.size = size
        if size_y:
            l.shape, l.size_y = 'RECTANGLE', size_y
    else:
        l.shadow_soft_size = size
    if kind == 'SPOT':
        l.spot_size, l.spot_blend = math.radians(angle), blend
    o = link(bpy.data.objects.new('l', l))
    o.location = loc
    return aim(o, at)


def camera(loc, at, lens, shift_y=0.):
    c = bpy.data.cameras.new('c')
    c.lens, c.shift_y, c.sensor_fit = lens, shift_y, 'HORIZONTAL'
    o = link(bpy.data.objects.new('c', c))
    o.location = loc
    bpy.context.scene.camera = aim(o, at)
    return c


def mesh(v, f, m, smooth=False):
    me = bpy.data.meshes.new('m')
    me.from_pydata([tuple(map(float, p)) for p in v], [], [tuple(map(int, q)) for q in f])
    me.update()
    me.materials.append(m)
    for p in me.polygons:
        p.use_smooth = smooth
    return link(bpy.data.objects.new('m', me))


def lathe(prof, m, a0=0., a1=360., n=160, smooth=True):
    full = abs(a1 - a0) >= 360
    k = n if full else n + 1
    v = [(r * math.cos(a), r * math.sin(a), z) for r, z in prof for a in [math.radians(a0 + (a1 - a0) * i / n) for i in range(k)]]
    f = [(j * k + i, j * k + (i + 1) % k, (j + 1) * k + (i + 1) % k, (j + 1) * k + i) for j in range(len(prof) - 1) for i in range(n)]
    return mesh(v, f, m, smooth)


def bevel(o, w, s=3):
    b = o.modifiers.new('b', 'BEVEL')
    b.width, b.segments, b.limit_method = w, s, 'ANGLE'
    return o


def box(loc, dims, m, rot=(0, 0, 0), w=0.):
    bpy.ops.mesh.primitive_cube_add(size=1, location=loc, rotation=rot)
    o = bpy.context.object
    o.scale = dims
    bpy.ops.object.transform_apply(location=False, rotation=False)
    o.data.materials.append(m)
    return bevel(o, w) if w else o


def haze(density, dims, at):
    m = bpy.data.materials.new('haze')
    m.use_nodes = True
    nt = m.node_tree
    nt.nodes.clear()
    out, vol = nt.nodes.new('ShaderNodeOutputMaterial'), nt.nodes.new('ShaderNodeVolumeScatter')
    vol.inputs['Density'].default_value, vol.inputs['Anisotropy'].default_value = density, .45
    nt.links.new(vol.outputs[0], out.inputs['Volume'])
    return box(at, dims, m)


# ── The arena: a black glass stage split into a blue and a red corner, in a packed stadium at night ──
def arena(wide):
    s = reset(*((1600, 1000) if wide else (900, 1600)), False)
    sky(lin('#0A1030'), .05)
    random.seed(7)
    glass = rough_noise(mat(lin('#070A16'), coat=1), 5, .06, .24, .04)
    steel, dark = mat(lin('#3A4258'), .3, 1), mat(lin('#0B0F1E'), .5, .3)
    floor = rough_noise(mat(lin('#05070F'), coat=.6), 2.2, .1, .42, .05)
    mesh([(-60, -40, -.62), (60, -40, -.62), (60, 60, -.62), (-60, 60, -.62)], [(0, 1, 2, 3)], floor)
    # The stage: two steps, with lit rims that change colour at the halfway line.
    lathe([(0, 0), (4.6, 0), (4.68, -.05), (4.68, -.26), (5.6, -.27), (5.68, -.32), (5.68, -.62)], glass)
    for r, z, t in ((4.69, -.13, .045), (5.69, -.45, .05), (3.9, .006, .02), (2.1, .006, .03)):
        for a0, col in ((90.3, BLUE), (-89.7, RED)):
            ring = [(r + t * math.cos(q), z + t * math.sin(q)) for q in np.linspace(0, 2 * math.pi, 9)] if z < 0 else [(r - t * 1.6, z), (r + t * 1.6, z)]
            lathe(ring, mat(col, emit=col, es=16 if z < 0 else 9), a0, a0 + 179.4, 120)
    # The centre mark in gold.
    lathe([(.98, .008), (1.12, .008)], mat(GOLD, emit=GOLD, es=9))
    lathe([(0, .008), (.12, .008)], mat(GOLD, emit=GOLD, es=9))
    # The stands: curved tiers and a crowd holding up lights.
    crowd = {c: ([], []) for c in ('b', 'r', 'w')}
    for tier in range(15):
        r, z = 14 + tier * 1.15, .3 + tier * .78
        lathe([(r, z - .8), (r, z), (r + 1.15, z)], dark, 8, 172, 90, False)
        if tier in (0, 5, 10):
            for a0, col in ((90, BLUE), (8, RED)):
                lathe([(r - .03, z - .05), (r - .03, z + .05)], mat(col, emit=col, es=7), a0, a0 + 82, 60)
        for _ in range(300):
            a = math.radians(random.uniform(9, 171))
            p = Vector(((r + random.uniform(.1, 1)) * math.cos(a), (r + random.uniform(.1, 1)) * math.sin(a), z + random.uniform(.25, .75)))
            q = random.uniform(.018, .05) * (1 if random.random() < .9 else 1.9)
            key = 'w' if random.random() < .3 else ('b' if p.x < random.uniform(-3, 3) else 'r')
            v, f = crowd[key]
            n = len(v)
            v += [p + Vector(d) * q for d in ((1, 0, 0), (-1, 0, 0), (0, 1, 0), (0, -1, 0), (0, 0, 1), (0, 0, -1))]
            f += [(n + a, n + b, n + c) for a, b, c in ((0, 2, 4), (2, 1, 4), (1, 3, 4), (3, 0, 4), (2, 0, 5), (1, 2, 5), (3, 1, 5), (0, 3, 5))]
    for key, col, es in (('b', lin('#6FA5FF'), 13), ('r', lin('#FF8090'), 13), ('w', lin('#FFF0D0'), 20)):
        mesh(*crowd[key], mat(col, emit=col, es=es))
    # Lighting towers at the edge of the stage, and the ring of lamps above it.
    for side, col in ((-1, BLUE), (1, RED)):
        for k, (x, y) in enumerate(((6.6, 3.6), (7.9, .4), (5.0, 6.6))):
            x *= side
            h = 5.4 + k * .5
            for dx in (-.17, .17):
                for dy in (-.17, .17):
                    box((x + dx, y + dy, h / 2 - .6), (.05, .05, h), steel)
            for j in range(int(h / .42)):
                box((x, y - .17, j * .42 - .4), (.5, .03, .03), steel, (0, .75 if j % 2 else -.75, 0))
            box((x, y - .1, h - .5), (1.25, .2, .8), dark, w=.03)
            for i in range(3):
                for j in range(2):
                    bpy.ops.mesh.primitive_uv_sphere_add(radius=.15, location=(x - .38 + i * .38, y - .24, h - .7 + j * .38))
                    bpy.context.object.data.materials.append(mat(col, emit=tuple(.55 + .45 * c for c in col), es=42))
            light('SPOT', (x, y - .3, h - .45), (-side * 1.2, -1.2, 0), 15000, tuple(.12 + .88 * c for c in col), .12, angle=17)
    lathe([(4.2, 8.55), (4.5, 8.55), (4.5, 8.85), (4.2, 8.85), (4.2, 8.55)], steel)
    for i in range(16):
        a = math.radians(i * 22.5 + 11)
        x, y = 4.35 * math.cos(a), 4.35 * math.sin(a)
        col = BLUE if x < 0 else RED
        bpy.ops.mesh.primitive_uv_sphere_add(radius=.13, location=(x, y, 8.45))
        bpy.context.object.data.materials.append(mat(col, emit=tuple(.5 + .5 * c for c in col), es=26))
        if i % 2 == 0:
            light('SPOT', (x, y, 8.4), (x * .42, y * .42, 0), 6500, tuple(.12 + .88 * c for c in col), .08, angle=11, blend=.3)
    # One gold shaft straight down on the halfway line.
    light('SPOT', (0, 1.4, 13), (0, 1.0, 0), 26000, lin('#FFD98A'), .1, angle=12, blend=.6)
    light('AREA', (-9, -6, 5), (0, 0, 0), 260, BLUE, 5)
    light('AREA', (9, -6, 5), (0, 0, 0), 260, RED, 5)
    haze(.03, (44, 40, 20), (0, 12, 9.3))
    s.view_settings.look = 'AgX - Punchy'
    s.view_settings.exposure = .15
    if wide:
        camera((0, -13.2, 2.5), (0, 3, 3.1), 27)
    else:
        camera((0, -13.6, 3.3), (0, 3, 2.75), 33)


def studio(warm=True):
    """A dark studio with long soft lamps, so metal gets bright edges and deep blacks."""
    # Dark below, a bright band at the horizon, soft light above: what makes metal look like metal.
    w = bpy.context.scene.world.node_tree
    geo, sep, ramp = w.nodes.new('ShaderNodeTexCoord'), w.nodes.new('ShaderNodeSeparateXYZ'), w.nodes.new('ShaderNodeValToRGB')
    w.links.new(geo.outputs['Generated'], sep.inputs[0])
    half = w.nodes.new('ShaderNodeMapRange')
    half.inputs[1].default_value = -1
    w.links.new(sep.outputs[2], half.inputs[0])
    w.links.new(half.outputs[0], ramp.inputs[0])
    top = (1, .93, .82) if warm else (.82, .92, 1)
    stops = [(0, (.01, .012, .03)), (.4, (.03, .03, .05)), (.485, tuple(.32 * c for c in top)), (.53, top), (.6, tuple(.3 * c for c in top)), (1, tuple(.5 * c for c in top))]
    e = ramp.color_ramp.elements
    while len(e) < len(stops):
        e.new(.5)
    for k, (at, col) in enumerate(stops):
        e[k].position, e[k].color = at, (*col, 1)
    w.links.new(ramp.outputs[0], w.nodes['Background'].inputs[0])
    w.nodes['Background'].inputs[1].default_value = 1.05
    bpy.context.scene.view_settings.view_transform = 'Khronos PBR Neutral'
    light('AREA', (-4, -4, 5), (0, 0, 0), 300, (1, .97, .92), 1.2, 5)
    light('AREA', (4.6, -2.6, 1.5), (0, 0, 0), 230, (.75, .86, 1), .7, 5)
    light('AREA', (0, -3, 6), (0, 0, 0), 170, (1, 1, 1), 4)
    light('AREA', (2.4, 4, 3), (0, 0, 0), 420, (1, .85, .6) if warm else (.7, .82, 1), 3)
    light('AREA', (0, -6, -4), (0, 0, 0), 90, (.6, .75, 1), 4)


def text(t, size, m, loc=(0, 0, 0), extrude=.16, bev=.045, shear=0.):
    c = bpy.data.curves.new('x', 'FONT')
    c.body, c.size, c.align_x, c.align_y, c.extrude, c.bevel_depth, c.bevel_resolution, c.shear = t, size, 'CENTER', 'CENTER', extrude, bev, 4, shear
    if FONT:
        c.font = bpy.data.fonts.load(FONT)
    c.materials.append(m)
    o = link(bpy.data.objects.new('x', c))
    o.location, o.rotation_euler = loc, (math.pi / 2, 0, 0)
    return o


def plate(poly, th, m, y=0., bev=.03, hole=None):
    c = bpy.data.curves.new('p', 'CURVE')
    c.dimensions, c.fill_mode, c.extrude, c.bevel_depth, c.bevel_resolution = '2D', 'BOTH', th, bev, 4
    for q in [poly] + ([hole] if hole is not None else []):
        sp = c.splines.new('POLY')
        sp.points.add(len(q) - 1)
        sp.use_cyclic_u = True
        for a, b in zip(sp.points, q):
            a.co = (b[0], b[1], 0, 1)
    c.materials.append(m)
    o = link(bpy.data.objects.new('p', c))
    o.location, o.rotation_euler = (0, y, 0), (math.pi / 2, 0, 0)
    return o


# ── VS: brushed gold letters, a lightning bolt between them ──
def vs():
    s = reset(720, 560, True)
    studio()
    gold = rough_noise(mat(lin('#FFB81C'), .2, 1, coat=.4), 1.1, .12, .26, .55, .35)
    edge = mat(lin('#7A3E00'), .3, 1)
    for t, x, z in (('V', -.98, .16), ('S', 1.0, -.16)):
        text(t, 2.75, gold, (x, 0, z), .2, .05, .16)
        text(t, 2.75, edge, (x, .2, z), .2, .1, .16)
    bolt = np.array([(.34, 1.75), (-.42, .1), (.02, .1), (-.36, -1.75), (.5, .36), (.05, .36), (.62, 1.75)])
    plate(bolt, .1, mat((1, 1, 1), emit=lin('#BFE0FF'), es=5.5), -.34, .03)
    plate(bolt * 1.07 + np.array([-.01, .0]), .08, mat(lin('#0B1E5B'), .25, .8), -.16, .05)
    light('POINT', (0, -1.1, 0), (0, 0, 0), 60, lin('#9CCBFF'), .5)
    s.view_settings.exposure = .1
    camera((.5, -9.6, .7), (0, 0, 0), 64)


# ── Battle tiers: one shield, richer metal and more of it as the tiers go up ──
TIERS = {
    'bronze': ('#B5652B', '#5A2C12', 0), 'silver': ('#C9D2DE', '#5C6675', 0), 'gold': ('#FFB520', '#8A5200', 1),
    'platinum': ('#BFE3E6', '#2F6A78', 2), 'diamond': ('#8CC8FF', '#1B4FA8', 2), 'apex': ('#FFC02A', '#0C1E66', 3),
}


def shield_outline(k=1.):
    p = []
    for u in np.linspace(0, 1, 14):
        p.append((-1.08 + 1.08 * u, 1.05 + .2 * math.sin(u * math.pi / 2) ** 2))
    right = [(1.08, 1.05)]
    for u in np.linspace(0, 1, 26)[1:]:
        right.append((1.08 * (1 - u ** 2.5), 1.05 - 2.42 * u ** 1.08))
    half = [(-x, y) for x, y in p[::-1]][1:] + right[1:]
    left = [(-x, y) for x, y in right[1:-1]][::-1]
    return np.array(p + half + left) * k


def star(r, k=.46, n=5):
    return np.array([(r * (1 if i % 2 == 0 else k) * math.sin(i * math.pi / n), r * (1 if i % 2 == 0 else k) * math.cos(i * math.pi / n)) for i in range(2 * n)])


def pointed(r, m, y, depth, k=.46):
    """A star with five raised ridges."""
    o = star(r, k)
    v = [(x, y, z) for x, z in o] + [(0, y - depth, 0)]
    return mesh(v, [(i, (i + 1) % 10, 10) for i in range(10)], m)


def wing(side, m, feathers, size):
    for i in range(feathers):
        a = math.radians(16 + i * 17)
        ln = size * (1 - i * .13)
        pts = [(0, -.13), (ln * .55, -.17), (ln, .05), (ln * .8, .16), (0, .15)]
        poly = np.array([(side * (.82 + x * math.cos(a) - y * math.sin(a)), .52 - i * .34 + x * math.sin(a) + y * math.cos(a)) for x, y in pts])
        plate(poly if side > 0 else poly[::-1], .045, m, .16 + i * .05, .035)


def tier(name):
    col, deep, wings = TIERS[name]
    s = reset(520, 520, True)
    studio(name in ('bronze', 'gold', 'apex'))
    metal = rough_noise(mat(lin(col), .22, 1, coat=.3), 1.3, .13, .28, .5, .3)
    face = rough_noise(mat(lin(deep), .3, .85, coat=.8), 9, .2, .38)
    for side in (-1, 1):
        if wings:
            wing(side, metal, 2 + wings, 1.0 + wings * .16)
    plate(shield_outline(), .13, metal, 0, .07, shield_outline(.8))
    plate(shield_outline(.84), .06, face, .02, .02)
    if name in ('platinum', 'diamond', 'apex'):
        gem = {'platinum': '#6FE3E0', 'diamond': '#3FA0FF', 'apex': '#FFD75A'}[name]
        g = mat(lin(gem), .06, .75 if name != 'apex' else 1, emit=lin(gem), es=.12, coat=1)
        if name == 'apex':
            pointed(.86, g, -.1, .3)
        else:
            n = 8 if name == 'diamond' else 6
            ring = lambda r, y, o=0.: [(r * math.sin((i + o) * 2 * math.pi / n), y, r * 1.12 * math.cos((i + o) * 2 * math.pi / n)) for i in range(n)]
            v = ring(.68, -.08) + ring(.36, -.42, .5)
            f = [tuple(range(n, 2 * n))] + [(i, (i + 1) % n, n + i) for i in range(n)] + [((i + 1) % n, n + (i + 1) % n, n + i) for i in range(n)]
            mesh(v, f, g)
            for i in range(n):
                a = (i + .5) * 2 * math.pi / n
                bpy.ops.mesh.primitive_uv_sphere_add(radius=.06, location=(.76 * math.sin(a), -.12, .85 * math.cos(a)))
                bpy.context.object.data.materials.append(metal)
    else:
        pointed(.8, metal, -.08, .24)
    if name == 'apex':
        for i in range(5):  # a crown on top
            x = -.64 + i * .32
            h = .62 if i == 2 else .48 if i in (1, 3) else .42
            plate(np.array([(x - .18, 1.22), (x + .18, 1.22), (x, 1.22 + h)]), .06, metal, -.02, .03)
            bpy.ops.mesh.primitive_uv_sphere_add(radius=.075, location=(x, -.02, 1.27 + h))
            bpy.context.object.data.materials.append(mat(lin('#FF3B55'), .1, .2, coat=1))
        plate(np.array([(-.86, 1.12), (.86, 1.12), (.82, 1.32), (-.82, 1.32)]), .1, metal, -.02, .04)
    s.view_settings.exposure = .15
    camera((.9, -10.5, .9), (0, 0, .28 if name == 'apex' else -.05), 78 if wings else 92)


# ── The winner's cup ──
def cup():
    s = reset(640, 640, True)
    studio()
    gold = rough_noise(mat(lin('#FFB01A'), .15, 1, coat=.5), 1.2, .08, .2, .12, .2)
    base = mat(lin('#0B1C5A'), .2, .2, coat=1)
    prof = [(.0, -.35), (.16, -.33), (.42, -.2), (.7, .1), (.88, .5), (.96, 1.0), (1.0, 1.42), (1.06, 1.5), (1.02, 1.55), (.95, 1.46), (.9, 1.0), (.8, .5), (.6, .15), (.0, -.1)]
    lathe(prof, gold)
    lathe([(.0, -.3), (.17, -.32), (.12, -.5), (.2, -.6), (.12, -.7), (.14, -.95), (.44, -1.1), (.5, -1.16), (.5, -1.24), (0, -1.24)], gold)
    lathe([(0, -1.24), (.66, -1.24), (.7, -1.28), (.74, -1.72), (.7, -1.76), (0, -1.76)], base)
    lathe([(.735, -1.38), (.75, -1.4), (.757, -1.5), (.745, -1.52)], gold)
    for side in (-1, 1):
        c = bpy.data.curves.new('t', 'CURVE')
        c.dimensions, c.bevel_depth, c.bevel_resolution = '3D', .075, 8
        sp = c.splines.new('BEZIER')
        pts = [(.96, 1.25), (1.42, 1.32), (1.55, .8), (1.15, .32), (.76, .22)]
        sp.bezier_points.add(len(pts) - 1)
        for p, (x, z) in zip(sp.bezier_points, pts):
            p.co = (side * x, 0, z)
            p.handle_left_type = p.handle_right_type = 'AUTO'
        c.materials.append(gold)
        link(bpy.data.objects.new('t', c))
    o = pointed(.42, mat(lin('#FFF0C0'), .1, 1, coat=1), 0, .16)
    o.location, o.rotation_euler = (0, -.93, .82), (.13, 0, 0)
    s.view_settings.exposure = .15
    camera((.7, -10, 1.5), (0, 0, -.1), 78)


MAKE = {'arena-tall': lambda: arena(False), 'arena-wide': lambda: arena(True), 'vs': vs, 'cup': cup, **{f'tier-{t}': (lambda t=t: tier(t)) for t in TIERS}}
os.makedirs(OUT, exist_ok=True)
# KIT_ONLY: scripts/high-yield-art/ borrows the building blocks above without rendering these.
for name in [] if os.environ.get('KIT_ONLY') else [a for a in sys.argv[1:] if a in MAKE] or MAKE:
    MAKE[name]()
    bpy.context.scene.render.filepath = os.path.abspath(f'{OUT}/{name}.png')
    bpy.ops.render.render(write_still=True)
