# The twelve monthly badges (2026-12-30, drawn again the same day: the owner found the first ones ugly,
# "the brain doesn't look like a brain"). Each is a real organ standing out of a gold-edged medal. The
# organs are the atlas's own 3D models (Z-Anatomy, CC BY-SA: credit them wherever the badges are shown),
# taken out by organs.mjs; DNA, blood cells and the neuron are built here. See README.md.
#   ORGANS=<folder organs.mjs wrote> python badges.py [01 02 … empty]
import json, math, os, random, re, sys
import numpy as np
import bpy
import bmesh  # only there once bpy is loaded
from mathutils import Euler, Matrix, Vector
from reward_art import lin, mat, obj, reset, tube

ORGANS = os.environ.get('ORGANS', '')

# ── The medal ────────────────────────────────────────────────────────

def hexagon(size, corner, n=40):
    """A hexagon with round corners, point up: its points and the way out from each."""
    points, outs = [], []
    for k in range(6):
        mid = math.pi / 2 + k * math.pi / 3
        centre = (size - corner / math.cos(math.pi / 6)) * np.array([math.cos(mid), math.sin(mid)])
        for a in np.linspace(mid - math.pi / 6, mid + math.pi / 6, n):
            out = np.array([math.cos(a), math.sin(a)])
            points.append(centre + corner * out); outs.append(out)
    return np.array(points), np.array(outs)

def band(size, corner, profile, m, cap=False):
    """The hexagon's edge swept along `profile`: (how far in, how far towards the viewer)."""
    points, outs = hexagon(size, corner)
    n = len(points)
    v = [(x, -near, z) for inward, near in profile for x, z in points - outs * inward]
    f = [(j * n + i, j * n + (i + 1) % n, (j + 1) * n + (i + 1) % n, (j + 1) * n + i) for j in range(len(profile) - 1) for i in range(n)]
    if cap: f.append(tuple((len(profile) - 1) * n + i for i in range(n)))
    return obj('band', v, f, m)

def curve(*knots, n=14):
    """A smooth run through a few profile points."""
    out = []
    for (x0, y0, x1, y1, x2, y2) in knots:
        for u in np.linspace(0, 1, n): out.append(((1 - u) ** 2 * x0 + 2 * u * (1 - u) * x1 + u * u * x2, (1 - u) ** 2 * y0 + 2 * u * (1 - u) * y1 + u * u * y2))
    return out

def face(light, deep):
    """The coloured floor: light behind the organ, deeper towards the edge and the bottom."""
    m = mat('face', lin(light), .42, coat=.35)
    nt = m.node_tree; b = nt.nodes['Principled BSDF']
    where = nt.nodes.new('ShaderNodeNewGeometry')
    away = nt.nodes.new('ShaderNodeVectorMath'); away.operation = 'DISTANCE'; away.inputs[1].default_value = (-.1, 0, .32)
    scale = nt.nodes.new('ShaderNodeMapRange'); scale.inputs[1].default_value = .1; scale.inputs[2].default_value = 1.55
    ramp = nt.nodes.new('ShaderNodeValToRGB'); e = ramp.color_ramp.elements
    e[0].color = (*lin(light), 1); e[1].color = (*lin(deep), 1)
    nt.links.new(where.outputs['Position'], away.inputs[0]); nt.links.new(away.outputs['Value'], scale.inputs[0])
    nt.links.new(scale.outputs[0], ramp.inputs[0]); nt.links.new(ramp.outputs[0], b.inputs['Base Color']); nt.links.new(ramp.outputs[0], b.inputs['Emission Color'])
    b.inputs['Emission Strength'].default_value = .22
    return m

def medal(light, deep, grey=False):
    gold = mat('gold', lin('#FFBE24' if not grey else '#A9B5CA'), .24, .72, coat=.9, emit=lin('#FF9A05' if not grey else '#8FA0BD'), es=.2)
    dark = mat('dark', lin(deep), .3, coat=.8)
    # A full round gold edge, one step of the month's colour, then the sunken floor.
    band(1.32, .4, [(.08, -.24)] + curve((0, -.16, -.01, .13, .11, .15), (.11, .15, .23, .15, .235, -.02)), gold)
    band(1.1, .27, curve((0, .0, .005, .07, .045, .07), (.045, .07, .09, .07, .1, -.08)), dark)
    points, _ = hexagon(1.03, .22)
    obj('floor', [(x, .075, z) for x, z in points], [tuple(range(len(points)))], face(light, deep), smooth=False)

# ── The organs ───────────────────────────────────────────────────────

def flesh(colour, shade, rough=.3, coat=.55, near=.09, sss=.1):
    """A soft surface whose folds and joins are darker, so a brain's grooves can be seen when small."""
    m = mat('flesh', lin(colour), rough, coat=coat, sss=sss)
    nt = m.node_tree; b = nt.nodes['Principled BSDF']
    ao = nt.nodes.new('ShaderNodeAmbientOcclusion'); ao.inputs['Distance'].default_value = near; ao.samples = 8; ao.only_local = True
    ramp = nt.nodes.new('ShaderNodeValToRGB'); e = ramp.color_ramp.elements
    e[0].position = .3; e[0].color = (*lin(shade), 1); e[1].position = .85; e[1].color = (*lin(colour), 1)
    nt.links.new(ao.outputs['AO'], ramp.inputs[0]); nt.links.new(ramp.outputs[0], b.inputs['Base Color'])
    nt.links.new(ramp.outputs[0], b.inputs['Emission Color']); b.inputs['Emission Strength'].default_value = .1
    return m

def organ(name, colours, turn=(0, 0, 0), size=1.95, at=(0, 0), near=.42, smooth=1, cut=None, close=None):
    """An atlas organ: `colours` is a list of (parts, material); parts matching none are left out."""
    parts = json.load(open(f'{ORGANS}/{name}.json')); data = open(f'{ORGANS}/{name}.bin', 'rb').read()
    found = []
    for part in parts:
        m = next((m for pattern, m in colours if re.search(pattern, part['name'])), None)
        if m is None: continue
        p = np.frombuffer(data, '<f4', part['pointCount'], part['points']).reshape(-1, 3)
        f = np.frombuffer(data, '<u4', part['indexCount'], part['indices']).reshape(-1, 3)
        if cut:  # only this stretch of the body's height (metres): long vessels end in a clean stump
            inside = (p[:, 1] > cut[0]) & (p[:, 1] < cut[1]); f = f[inside[f].any(1)]
            if not len(f): continue
            p = p.copy(); p[:, 1] = p[:, 1].clip(*cut)  # a straight end, not torn triangles
            used, f = np.unique(f, return_inverse=True); p = p[used]; f = f.reshape(-1, 3)
        found.append((m, np.c_[p[:, 0], -p[:, 2], p[:, 1]], f, part['name']))
    r = np.array(Euler([math.radians(a) for a in turn]).to_matrix())
    centre = np.concatenate([p for _, p, _, _ in found]); centre = (centre.min(0) + centre.max(0)) / 2
    spun = [(m, (p - centre) @ r.T, f, n) for m, p, f, n in found]
    every = np.concatenate([p for _, p, _, _ in spun]); low, high = every.min(0), every.max(0)
    k = size / max(high[0] - low[0], high[2] - low[2]); mid = (low + high) / 2
    for m, p, f, n in spun:
        q = (p - mid) * k; q[:, 0] += at[0]; q[:, 2] += at[1]; q[:, 1] -= near
        o = obj(n, q, f, m)
        if close and re.search(close, n):  # the atlas leaves a window in some hollow organs
            b = bmesh.new(); b.from_mesh(o.data); bmesh.ops.remove_doubles(b, verts=b.verts, dist=.0015)
            bmesh.ops.holes_fill(b, edges=[e for e in b.edges if e.is_boundary], sides=0); bmesh.ops.triangulate(b, faces=[q for q in b.faces if len(q.verts) > 4])
            bmesh.ops.recalc_face_normals(b, faces=b.faces); b.to_mesh(o.data); b.free()
            for q in o.data.polygons: q.use_smooth = True
        w = o.modifiers.new('w', 'WELD'); w.merge_threshold = .0015
        if smooth: s = o.modifiers.new('s', 'SUBSURF'); s.levels = s.render_levels = smooth

BONE = ('#FFF3D6', '#B98A4E')
RED, BLUE = ('#E5343A', '#8E0F1C'), ('#3E74E8', '#173A9E')

def heart():
    muscle = flesh('#E23A3F', '#8C0E1C')
    organ('heart', [(r'^(rv|left)$', muscle), ('^ra$', flesh('#D22F45', '#7A0C22')), (r'Aorta|^arch|brachiocephalicTrunk|Carotid|leftSubclavian|rightSubclavian', flesh(*RED)), (r'svc|ivc|pulmonaryTrunk|Pulmonary', flesh(*BLUE))], turn=(0, 0, 14), size=2.1, cut=(1.205, 1.44))
def lungs():
    lobe = flesh('#F7867F', '#B23246', near=.12)
    organ('lungs', [(r'(rightUpper|rightLower|leftUpper)', lobe), (r'(rightMiddle|leftLower)', flesh('#FB9C90', '#B23246', near=.12)), ('trachea', flesh('#F4F0E4', '#8FA6B8'))], size=1.8)
    # The atlas's windpipe stops above the lungs: the two main airways are ours.
    airway = flesh('#F4F0E4', '#8FA6B8')
    tube([(-.05, -.42, .34), (-.055, -.42, .2), (-.15, -.42, .06), (-.34, -.4, -.06)], .068, airway)
    tube([(-.05, -.42, .34), (-.045, -.42, .2), (.07, -.42, .08), (.3, -.4, -.02)], .06, airway)
def kidneys():
    organ('kidneys', [('Kidney', flesh('#C4412F', '#6E1512')), ('suprarenals', flesh('#FFC857', '#B47A12')), ('aorta|renalArtery', flesh(*RED)), ('ivc|RenalVein', flesh(*BLUE)), ('pelvis|ureter', flesh('#FFD98A', '#C78B2B'))], cut=(1.05, 1.205), size=1.85)
def brain():
    pink = flesh('#F79AA5', '#A83258', near=.075)
    organ('brain', [('frontal|parietal|temporal|occipital|Sulcus|Occipital|insula', pink), ('cerebellum', flesh('#E8788C', '#8E2349', near=.05)), ('midbrain|pons|medulla', flesh('#FFC9BE', '#B4576A'))], turn=(0, 0, -90), smooth=0)
def spine(): organ('spine', [('disc', flesh('#5CC6E8', '#1C6E96')), ('.', flesh(*BONE))], turn=(0, 0, 48), size=2.1, cut=(.925, 1.19))
def gut():
    organ('gut', [('liver', flesh('#A63A32', '#5C1318')), ('gallbladder', flesh('#49B36B', '#17683A')), ('stomach|oesophagus', flesh('#F58F86', '#A9334A')), ('jejunum|duodenum', flesh('#FFB59E', '#C2503F')), ('caecum|ascending|transverse|descending|sigmoid|appendix', flesh('#F2777B', '#9E2B45')), ('spleen', flesh('#8E3B73', '#4B1740')), ('pancreas', flesh('#FFD07A', '#B97A21'))], size=2.1, close='stomach')
def ribs(): organ('thorax', [('cartilages', flesh('#8FD3EC', '#2C7DA6')), ('.', flesh(*BONE))], size=2.0, turn=(0, 0, 14))
def skull(): organ('skull', [('teeth', flesh('#FFFFFF', '#B9A27A')), ('.', flesh(*BONE, near=.14))], turn=(0, 0, 24), size=1.8, near=.5)
def hand(): organ('hand', [('.', flesh(*BONE))], turn=(180, 0, 0), size=2.2)

# ── Built here ───────────────────────────────────────────────────────

def dna():
    turns, high, r = 1.3, .92, .38
    a, b = flesh('#FF5F8A', '#A3123F'), flesh('#3FC7F4', '#0D5F9A')
    bars = [flesh(c, s) for c, s in (('#FFD23F', '#C98A00'), ('#5BE08A', '#128A45'), ('#FF9A3D', '#BF5200'), ('#B58CFF', '#5B2BC4'))]
    tilt = Matrix.Rotation(math.radians(-24), 3, 'Y')
    def at(u, side): return tilt @ Vector((r * math.cos(u * turns * 2 * math.pi + side), -.42 + r * math.sin(u * turns * 2 * math.pi + side) * .8, (u - .5) * 2 * high))
    for side, m in ((0, a), (math.pi, b)): tube([at(u, side) for u in np.linspace(0, 1, 90)], .098, m, poly=True)
    for i, u in enumerate(np.linspace(.05, .95, 13)):
        p, q = at(u, 0), at(u, math.pi); mid = (p + q) / 2
        tube([p, mid], .05, bars[i % 4], poly=True); tube([mid, q], .05, bars[(i + 1) % 4], poly=True)

def cells():
    m = flesh('#E8323C', '#8A0A1C', rough=.42, coat=.25, near=.3)
    n = 96
    prof = [(x, .5 * math.sqrt(max(0, 1 - x * x)) * (.12 + 1.9 * x * x - 1.25 * x ** 4)) for x in np.sin(np.linspace(.02, math.pi / 2, 44))]
    ring = prof + [(x, -z) for x, z in reversed(prof[:-1])]
    for x, z, near, size, turn in ((-.42, .44, .3, .5, (.62, .5, 0)), (.46, .34, .42, .46, (1.0, -.75, .2)), (-.02, -.4, .62, .56, (.72, .12, 0)), (-.68, -.34, .2, .34, (1.5, .9, 0)), (.7, -.42, .24, .36, (.5, -.6, 0)), (.08, .86, .22, .28, (1.3, .2, 0))):
        v = [(q * math.cos(2 * math.pi * i / n), q * math.sin(2 * math.pi * i / n), h) for q, h in ring for i in range(n)]
        f = [(j * n + i, j * n + (i + 1) % n, (j + 1) * n + (i + 1) % n, (j + 1) * n + i) for j in range(len(ring) - 1) for i in range(n)]
        f += [tuple(range(n))[::-1], tuple((len(ring) - 1) * n + i for i in range(n))]
        o = obj('cell', v, f, m); o.scale = (size,) * 3; o.location = (x, -near, z); o.rotation_euler = turn

def neuron():
    body = flesh('#FFD45C', '#D0780A', near=.2)
    sheath = flesh('#8FE3FF', '#1F7FC0')
    random.seed(5)
    ball = bpy.data.metaballs.new('n'); ball.resolution = ball.render_resolution = .022; ball.threshold = .6
    holder = bpy.data.objects.new('n', ball); bpy.context.scene.collection.objects.link(holder); ball.materials.append(body)
    def blob(p, r): e = ball.elements.new(); e.co = p; e.radius = r
    heart_of = Vector((-.32, -.42, .3)); blob(heart_of, .56)
    def branch(start, angle, length, r, depth):
        p = Vector(start); steps = max(4, int(length / .035))
        for i in range(steps):
            angle += random.uniform(-.09, .09); p = p + Vector((math.cos(angle), random.uniform(-.1, .1) * .3, math.sin(angle))) * (length / steps)
            blob(p, r * (1 - .45 * i / steps))
        if depth:
            for turn in (-.5, .5): branch(p, angle + turn, length * .62, r * .62, depth - 1)
    for deg in (62, 112, 158, 204, 252, 14): branch(heart_of + Vector((math.cos(math.radians(deg)), 0, math.sin(math.radians(deg)))) * .2, math.radians(deg), .34, .17, 2 if deg not in (14,) else 1)
    path = [Vector((-.32 + .3 * u + .95 * u * u, -.42, .3 - 1.5 * u + .42 * u * u)) for u in np.linspace(.1, 1, 60)]
    tube(path, .045, body, poly=True)
    for k in range(4): tube(path[12 + k * 11:21 + k * 11], .098, sheath, poly=True)
    for deg in (-85, -45, -5, 35): branch(path[-1], math.radians(deg), .2, .1, 0)
    bpy.ops.mesh.primitive_uv_sphere_add(segments=48, ring_count=24, radius=.13, location=(-.36, -.66, .32)); bpy.context.object.data.materials.append(flesh('#FF7A45', '#B33A10')); bpy.ops.object.shade_smooth()
    whole = Matrix.Translation((.07, 0, .02)) @ Matrix.Diagonal((.9, 1, .9, 1))
    for o in bpy.context.scene.objects:
        if o.type in ('META', 'CURVE') or o == bpy.context.object: o.matrix_world = whole @ o.matrix_world

def lock():
    steel, plate = mat('s', lin('#DDE4F0'), .25, .7, coat=.5), mat('p', lin('#8D9BB5'), .4, coat=.5)
    arch = [(.27 * math.cos(a), -.3, .16 + .3 * math.sin(a)) for a in np.linspace(0, math.pi, 40)]
    tube([(.27, -.3, -.1)] + arch + [(-.27, -.3, -.1)], .07, steel, poly=True)
    from reward_art import cube
    cube((0, -.3, -.28), (.86, .34, .68), plate, w=.12)
    key = mat('k', lin('#3D4963'), .5)
    bpy.ops.mesh.primitive_cylinder_add(radius=.085, depth=.06, location=(0, -.48, -.22), rotation=(math.pi / 2, 0, 0)); bpy.context.object.data.materials.append(key)
    cube((0, -.48, -.35), (.07, .06, .2), key, w=.02)

# Light and deep colours of the floor, chosen so the organ stands out from it.
BADGES = {
    '01': (dna, '#7C6BFF', '#2B1A9E'), '02': (heart, '#8FD8FF', '#1B63C9'), '03': (lungs, '#4FD8D2', '#0A6C80'),
    '04': (cells, '#A9ECF5', '#177C9E'), '05': (kidneys, '#A7E8A0', '#1C8A52'), '06': (brain, '#6C8BFF', '#1E2C9C'),
    '07': (hand, '#FF9A66', '#C2352B'), '08': (gut, '#7FE0C2', '#0E7F78'), '09': (ribs, '#C08BFF', '#5420A8'),
    '10': (skull, '#FF7A45', '#7A1F5C'), '11': (spine, '#5E7BA8', '#14264D'), '12': (neuron, '#4C5FD9', '#131A5E'),
    'empty': (lock, '#E3E9F4', '#AAB6CB'),
}

if __name__ == '__main__':
    os.makedirs('out', exist_ok=True)
    for name in sys.argv[1:] or BADGES:
        draw, light, deep = BADGES[name]
        reset(); medal(light, deep, grey=name == 'empty'); draw()
        bpy.context.scene.render.filepath = os.path.abspath(f'out/badge-{name}.png'); bpy.ops.render.render(write_still=True)
        print('made', name, flush=True)
