"""Models the ward of Golden Hour, lays the blanket over Mr Amoah as real cloth, and works out how the light
falls (Cycles) into one picture the game multiplies in, so phones get soft real light without computing it.

    PATIENT=patient.obj  v/bin/python build_ward.py [--size 2048] [--samples 256] [--view out.png]

patient.obj comes from export_pose.gd. Everything here is our own work. Positions are the game's own:
metres, x right, y up, z towards the nurse. Writes games/golden-hour/assets/ward/.
"""
import json, math, os, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
import bpy, bmesh
from mathutils import Vector, Matrix

ARG = lambda n, d: type(d)(sys.argv[sys.argv.index(n) + 1]) if n in sys.argv else d
SIZE, SAMPLES, VIEW = ARG('--size', 1024), ARG('--samples', 32), ARG('--view', '')
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../../games/golden-hour/assets/ward')
os.makedirs(OUT, exist_ok=True)
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
RNG = np.random.default_rng(4)

# name: (colour, pattern, metres one pattern covers, roughness, shine)
MATS = {
    'floor': ('#ffffff', 'terrazzo', 1.2, .32, .5), 'wall': ('#efe9d8', 'plaster', 1.5, .9, .2), 'dado': ('#a9cbbb', 'plaster', 1.5, .45, .4),
    'line': ('#3f7f6b', '', 1, .5, .4), 'skirting': ('#6d7f78', '', 1, .5, .4), 'ceiling': ('#f3f1ea', '', 1, .95, .1), 'lamp': ('#ffffff', '', 1, 1, 0),
    'white': ('#eef0ef', '', 1, .4, .5), 'cream': ('#e9e2cf', '', 1, .42, .5), 'blue': ('#4d7fa6', '', 1, .45, .5), 'steel': ('#aeb6bb', '', 1, .28, .9),
    'chrome': ('#c9d0d4', '', 1, .16, 1.), 'dark': ('#23292e', '', 1, .5, .4), 'rubber': ('#33383c', '', 1, .8, .2), 'wood': ('#a9774a', 'wood', .7, .5, .4),
    'sheet': ('#f1f3f2', 'linen', .12, .95, .15), 'blanket': ('#3f6d9c', 'knit', .16, 1, .1), 'blanket2': ('#7f9f7a', 'knit', .16, 1, .1), 'drape': ('#c9d8c4', 'linen', .12, .95, .1),
    'mattress': ('#dfe7ea', 'linen', .12, .8, .2), 'tile': ('#f4f6f5', 'tiles', .45, .18, .6), 'ceramic': ('#fbfbf9', '', 1, .12, .7), 'red': ('#c23b34', '', 1, .45, .5),
    'yellow': ('#edbd27', '', 1, .42, .5), 'green': ('#3a8f63', '', 1, .5, .4), 'cork': ('#b98d5d', 'plaster', .3, .95, .1), 'paper': ('#f7f4ea', '', 1, .9, .1),
    'paper2': ('#f3dc8c', '', 1, .9, .1), 'paper3': ('#bfdcec', '', 1, .9, .1), 'water': ('#cfe6ee', '', 1, .1, .7), 'seat': ('#3c6f8f', '', 1, .5, .4), 'door': ('#7fa79a', '', 1, .5, .4),
    'skin': ('#6b4630', '', 1, .6, .4), 'gown': ('#c3dbe8', '', 1, .9, .1),
    'glass': ('#d8ebee', '', 1, .08, .8), 'screen': ('#ffffff', '', 1, .3, .4), 'outside': ('#ffffff', '', 1, 1, 0), 'curtain': ('#7fb0b4', 'linen', .12, .95, .1), 'fluid': ('#eaf3f3', '', 1, .1, .8),
}
UNBAKED = {'glass', 'screen', 'outside', 'curtain', 'fluid', 'lamp'}
lin = lambda h: tuple(((int(h[i:i + 2], 16) / 255 + .055) / 1.055) ** 2.4 if int(h[i:i + 2], 16) > 10 else int(h[i:i + 2], 16) / 3294. for i in (1, 3, 5)) + (1,)
AVERAGE = {'floor': '#cfc9b8'}   # what light bouncing off a patterned surface looks like

def material(name):
    m = bpy.data.materials.get(name)
    if m: return m
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; nt.nodes.clear()
    out = nt.nodes.new('ShaderNodeOutputMaterial'); c = lin(AVERAGE.get(name, MATS[name][0]))
    if name == 'lamp': s = nt.nodes.new('ShaderNodeEmission'); s.inputs[1].default_value = 1
    else: s = nt.nodes.new('ShaderNodeBsdfDiffuse')
    s.inputs[0].default_value = c
    nt.links.new(s.outputs[0], out.inputs[0]); return m

# ------------------------------------------------------------------ shapes, all in game coordinates

GROUP = 'room'; OBJECTS = []; DENSITY = 1.0
G2B = Matrix(((1, 0, 0, 0), (0, 0, -1, 0), (0, 1, 0, 0), (0, 0, 0, 1)))

def put(bm, mat, m=Matrix(), smooth=True, density=None, sharp=35, face='solid'):
    """face: which way is outside. 'solid' for closed shapes, 'out' for a band round something, a direction for a sheet, None to keep."""
    me = bpy.data.meshes.new(mat); bm.normal_update()
    if face and bm.faces and not getattr(put, 'keep', False):
        if face == 'solid': turned = bm.calc_volume(signed=True) < 0
        else:
            mid = sum((f.calc_center_median() for f in bm.faces), Vector()) / len(bm.faces)
            turned = sum(f.normal.dot(f.calc_center_median() - mid if face == 'out' else Vector(face)) * f.calc_area() for f in bm.faces) < 0
        if turned: bmesh.ops.reverse_faces(bm, faces=bm.faces)
    bm.transform(G2B @ m)
    bm.to_mesh(me); bm.free()
    ob = bpy.data.objects.new(f'{GROUP}-{mat}', me); bpy.context.collection.objects.link(ob); me.materials.append(material(mat))
    if smooth: me.shade_smooth(); me.set_sharp_from_angle(angle=math.radians(sharp))
    ob['group'], ob['mat'], ob['density'] = GROUP, mat, density or DENSITY
    scale = MATS[mat][2]; uv = me.uv_layers.new(name='UVMap')
    for p in me.polygons:   # patterns are laid on in metres, from whichever side the surface faces
        n = p.normal; ax = max(range(3), key=lambda i: abs(n[i]))
        for l in p.loop_indices:
            v = me.vertices[me.loops[l].vertex_index].co; a, b = [(v.y, v.z), (v.x, v.z), (v.x, v.y)][ax]; uv.data[l].uv = (a / scale, b / scale)
    OBJECTS.append(ob); return ob

def T(x, y, z): return Matrix.Translation((x, y, z))
def R(axis, deg): return Matrix.Rotation(math.radians(deg), 4, axis)

def box(mat, size, at, bevel=.006, seg=2, m=Matrix(), **k):
    bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1); bmesh.ops.scale(bm, vec=size, verts=bm.verts)
    if bevel: bmesh.ops.bevel(bm, geom=bm.edges[:], offset=min(bevel, min(size) * .49), segments=seg, affect='EDGES', profile=.5)
    return put(bm, mat, m @ T(*at), **k)

def cyl(mat, r, h, at, r2=None, seg=16, m=Matrix(), axis='Y', bevel=0, **k):
    bm = bmesh.new(); bmesh.ops.create_cone(bm, cap_ends=True, segments=seg, radius1=r, radius2=r if r2 is None else r2, depth=h)
    if bevel: bmesh.ops.bevel(bm, geom=[e for e in bm.edges if e.calc_face_angle(0) > 1], offset=bevel, segments=2, affect='EDGES')
    turn = {'Y': R('X', -90), 'Z': Matrix(), 'X': R('Y', 90)}[axis]
    return put(bm, mat, m @ T(*at) @ turn, **k)

def tube(mat, pts, r, seg=8, m=Matrix(), smooth_path=0, **k):
    p = [Vector(x) for x in pts]
    for _ in range(smooth_path): p = [p[0]] + [q for a, b in zip(p, p[1:]) for q in (a.lerp(b, .25), a.lerp(b, .75))] + [p[-1]]
    bm = bmesh.new(); rings = []; side = None
    for i, a in enumerate(p):
        d = ((p[min(i + 1, len(p) - 1)] - a).normalized() + (a - p[max(i - 1, 0)]).normalized()).normalized()
        side = (side - d * side.dot(d)).normalized() if side else d.cross(Vector((0, 1, 0)) if abs(d.y) < .9 else Vector((1, 0, 0))).normalized()
        up = d.cross(side)
        rings.append([bm.verts.new(a + (side * math.cos(2 * math.pi * j / seg) + up * math.sin(2 * math.pi * j / seg)) * r) for j in range(seg)])
    for a, b in zip(rings, rings[1:]):
        for j in range(seg): bm.faces.new((a[j], a[(j + 1) % seg], b[(j + 1) % seg], b[j]))
    bm.faces.new(rings[0]); bm.faces.new(rings[-1]); return put(bm, mat, m, sharp=60, **k)

def lathe(mat, prof, at, seg=20, m=Matrix(), **k):
    bm = bmesh.new(); vs = [bm.verts.new((r, y, 0)) for r, y in prof]; es = [bm.edges.new(e) for e in zip(vs, vs[1:])]
    bmesh.ops.spin(bm, geom=vs + es, angle=2 * math.pi, steps=seg, axis=(0, 1, 0), cent=(0, 0, 0)); bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=.0004)
    return put(bm, mat, m @ T(*at), **k)

def surface(mat, P, m=Matrix(), face=(0, 1, 0), **k):
    """P: rows x columns x 3."""
    bm = bmesh.new(); v = [[bm.verts.new(p) for p in row] for row in P]
    for a, b in zip(v, v[1:]):
        for i in range(len(a) - 1): bm.faces.new((a[i], b[i], b[i + 1], a[i + 1]))
    return put(bm, mat, m, sharp=80, face=face, **k)

def panel(mat, a, b, c, d, **k):
    """A one-sided flat sheet; it is seen from the side where a, b, c, d run anticlockwise."""
    bm = bmesh.new(); bm.faces.new([bm.verts.new(p) for p in (a, b, c, d)]); put.keep = True
    ob = put(bm, mat, smooth=False, **k); put.keep = False; return ob

def text(mat, s, size, at, m=Matrix(), align='CENTER'):
    cu = bpy.data.curves.new('t', 'FONT'); cu.body = s; cu.size = size; cu.align_x = align; cu.align_y = 'CENTER'; cu.resolution_u = 2; cu.extrude = 0
    o = bpy.data.objects.new('t', cu); bpy.context.collection.objects.link(o); bpy.context.view_layer.update()
    me = bpy.data.meshes.new_from_object(o.evaluated_get(bpy.context.evaluated_depsgraph_get())); bpy.data.objects.remove(o)
    bm = bmesh.new(); bm.from_mesh(me); put.keep = True; ob = put(bm, mat, m @ T(*at), smooth=False); put.keep = False; return ob

def wobble(x, z, seed, sizes=(.5, .23, .11), amp=(1, .5, .25)):
    r = np.random.default_rng(seed); out = 0
    for s, a in zip(sizes, amp):
        for _ in range(3):
            t = r.random() * 6.28; out = out + a / 3 * np.sin((x * np.cos(t) + z * np.sin(t)) / s * 6.28 + r.random() * 6.28)
    return out

# ------------------------------------------------------------------ the room

X0, X1, Z0, Z1, TOP = -5.2, 5.2, -3.0, 6.8, 3.25
WIN = [(-4.55, -3.05, 1.12, 2.55), (-1.15, .75, 1.12, 2.55)]   # x from, x to, y from, y to

def wall_back():
    xs = sorted({X0, X1, *[w[0] for w in WIN], *[w[1] for w in WIN]})
    for a, b in zip(xs, xs[1:]):
        w = next((w for w in WIN if w[0] == a), None)
        for y0, y1, mat in [(0, 1.0, 'dado'), (1.0, 1.04, 'line'), (1.04, TOP, 'wall')]:
            for lo, hi in ([(y0, min(y1, w[2])), (max(y0, w[3]), y1)] if w else [(y0, y1)]):
                if hi > lo: panel(mat, (a, lo, Z0), (b, lo, Z0), (b, hi, Z0), (a, hi, Z0), density=.8)
    for x0, x1, y0, y1 in WIN:
        d = Z0 - .16
        panel('wall', (x0, y0, d), (x0, y0, Z0), (x0, y1, Z0), (x0, y1, d)); panel('wall', (x1, y0, Z0), (x1, y0, d), (x1, y1, d), (x1, y1, Z0))
        panel('wall', (x0, y1, Z0), (x1, y1, Z0), (x1, y1, d), (x0, y1, d)); box('cream', (x1 - x0 + .12, .04, .24), ((x0 + x1) / 2, y0 - .01, Z0 - .04), .01)
        mid = (x0 + x1) / 2
        for x in (x0 + .02, mid, x1 - .02): box('white', (.045, y1 - y0, .05), (x, (y0 + y1) / 2, Z0 - .1), .004)
        for y in (y0 + .03, y1 - .02): box('white', (x1 - x0, .045, .05), (mid, y, Z0 - .1), .004)
        n = 11   # louvre blades, as in most wards here
        for k in range(n):
            for a, b in ((x0 + .045, mid - .025), (mid + .025, x1 - .045)): box('glass', (b - a, .004, .11), ((a + b) / 2, y0 + .1 + k * (y1 - y0 - .16) / (n - 1), Z0 - .1), 0, m=Matrix())
        # drapes tied back at each side
        tube('steel', [(x0 - .15, y1 + .1, Z0 + .07), (x1 + .15, y1 + .1, Z0 + .07)], .011)
        for side, xw in ((-1, x0), (1, x1)):
            H = np.linspace(0, 1, 16)[:, None]; U = np.linspace(0, 1, 44)[None, :]
            gather = .20 + .10 * np.abs(H - .62) ** .8 * 1.6
            X = xw + side * .10 - side * U * gather * 1.25; Y = y1 + .11 - H * (y1 - y0 + .28)
            surface('drape', np.dstack([X + 0 * H, Y + 0 * U, Z0 + .07 + .022 * np.sin(U * 6.28 * 6.5) * (.6 + .5 * H) + 0 * H]), density=.7, face=(0, 0, 1))

def wall_side(x, flip):
    for y0, y1, mat in [(0, 1.0, 'dado'), (1.0, 1.04, 'line'), (1.04, TOP, 'wall')]:
        a, b = (x, y0, Z1), (x, y0, Z0); c, d = (x, y1, Z0), (x, y1, Z1)
        panel(mat, *((a, b, c, d) if flip else (b, a, d, c)), density=.6)
    s = 1 if flip else -1
    box('skirting', (.02, .1, Z1 - Z0), (x + s * .01, .05, (Z0 + Z1) / 2), .004)

panel('floor', (X0, 0, Z1), (X1, 0, Z1), (X1, 0, Z0), (X0, 0, Z0), density=1.25)
panel('ceiling', (X0, TOP, Z0), (X1, TOP, Z0), (X1, TOP, Z1), (X0, TOP, Z1), density=.35)
for l, u in zip(panel('outside', (-9, -.8, Z0 - 2.2), (6, -.8, Z0 - 2.2), (6, 5.2, Z0 - 2.2), (-9, 5.2, Z0 - 2.2)).data.uv_layers[0].data, ((0, 0), (1, 0), (1, 1), (0, 1))): l.uv = u
wall_back(); wall_side(X0, True); wall_side(X1, False)
panel('dado', (X1, 0, Z1), (X0, 0, Z1), (X0, 1, Z1), (X1, 1, Z1), density=.3); panel('wall', (X1, 1, Z1), (X0, 1, Z1), (X0, TOP, Z1), (X1, TOP, Z1), density=.3)
box('skirting', (X1 - X0, .1, .02), (0, .05, Z0 + .01), .004)
LAMPS = [(x, z) for x in (-3.3, 0, 3.3) for z in (-1.0, 2.0, 5.0)]
for x, z in LAMPS:
    panel('lamp', (x - .6, TOP - .012, z - .15), (x + .6, TOP - .012, z - .15), (x + .6, TOP - .012, z + .15), (x - .6, TOP - .012, z + .15))
    for dz in (-.165, .165): box('white', (1.24, .03, .02), (x, TOP - .012, z + dz), .003, density=.3)

# door on the right
box('white', (.05, 2.14, 1.3), (X1 - .02, 1.07, .2), .008)
for z in (-.10, .50):
    box('door', (.05, 2.04, .585), (X1 - .045, 1.03, z), .006); box('steel', (.008, .30, .10), (X1 - .073, 1.05, z + (.2 if z < .2 else -.2)), .003); box('steel', (.006, .22, .56), (X1 - .073, .14, z), .002)
    cyl('dark', .13, .012, (X1 - .07, 1.55, z), axis='X', seg=24)
box('green', (.02, .16, .5), (X1 - .02, 2.3, .2), .004); text('white', 'EXIT', .11, (0, 0, 0), T(X1 - .033, 2.3, .2) @ R('Y', -90))

# above the sink: tiles, poster; notice board; clock
SX, SZ = 3.2, -2.62
box('tile', (1.5, .75, .015), (SX, 1.12, Z0 + .008), .003)
box('ceramic', (.62, .16, .46), (SX, .84, SZ - .1), .05, 4, density=2)
def basin():
    U, V = np.linspace(0, 6.283, 29)[None, :], np.linspace(0, 1, 8)[:, None]
    r = 1 - V ** 2 * .75; surface('ceramic', np.dstack([SX + .24 * r * np.cos(U), .924 - .10 * np.sin(V * 1.57) + 0 * U, SZ - .07 + .165 * r * np.sin(U)]), density=2)
basin(); cyl('chrome', .022, .006, (SX, .829, SZ - .07)); box('ceramic', (.16, .74, .16), (SX, .39, SZ - .17), .05, 3)
for dx in (-.13, .13):   # elbow taps
    cyl('chrome', .02, .05, (SX + dx, .945, SZ - .27)); tube('chrome', [(SX + dx, .97, SZ - .27), (SX + dx, .985, SZ - .2), (SX + dx * 1.25, .995, SZ - .06)], .009)
tube('chrome', [(SX, .92, SZ - .27), (SX, 1.10, SZ - .27), (SX, 1.17, SZ - .22), (SX, 1.16, SZ - .13), (SX, 1.10, SZ - .10)], .013, smooth_path=2, density=2)
box('white', (.12, .22, .10), (SX - .47, 1.32, Z0 + .06), .02, 3); box('blue', (.07, .03, .03), (SX - .47, 1.22, Z0 + .12), .008); tube('chrome', [(SX - .47, 1.19, Z0 + .1), (SX - .47, 1.17, Z0 + .16), (SX - .47, 1.10, Z0 + .22)], .008)
box('white', (.27, .36, .12), (SX + .50, 1.40, Z0 + .07), .02, 3); box('paper', (.2, .07, .012), (SX + .50, 1.20, Z0 + .07), .001)
lathe('yellow', [(0, 0), (.15, 0), (.17, .5), (.175, .52), (.16, .56), (0, .58)], (SX + .75, 0, Z0 + .28))
box('paper3', (.62, .46, .012), (SX, 1.90, Z0 + .01), .002); box('blue', (.62, .11, .014), (SX, 2.075, Z0 + .011), .002)
text('white', 'WASH YOUR HANDS', .058, (SX, 2.075, Z0 + .0195)); 
for i, s in enumerate(['1  Before touching a patient', '2  Before a clean procedure', '3  After body fluid risk', '4  After touching a patient', '5  After touching surroundings']): text('dark', s, .035, (SX - .27, 1.96 - i * .058, Z0 + .0175), align='LEFT')
box('wood', (.98, .68, .025), (1.48, 1.72, Z0 + .015), .006); box('cork', (.9, .6, .01), (1.48, 1.72, Z0 + .026), .001)
for mat, x, y, w, h, tilt in [('paper', 1.2, 1.80, .21, .29, 2), ('paper2', 1.46, 1.84, .2, .16, -3), ('paper3', 1.72, 1.78, .22, .30, 1), ('paper', 1.45, 1.60, .28, .2, 1.5), ('paper2', 1.20, 1.54, .16, .12, -2)]:
    M = T(x, y, Z0 + .034) @ R('Z', tilt); box(mat, (w, h, .002), (0, 0, 0), 0, m=M); cyl('red', .008, .008, (0, h / 2 - .02, .004), axis='Z', seg=8, m=M)
    for k in range(int(h / .035) - 2): box('steel', (w * (.7 if k % 3 else .5), .006, .001), (0, h / 2 - .06 - k * .032, .002), 0, m=M)
box('green', (.9, .1, .012), (1.48, 2.13, Z0 + .01), .004); text('white', 'WARD NOTICES', .06, (1.48, 2.13, Z0 + .0175))
cyl('white', .17, .035, (2.35, 2.35, Z0 + .02), axis='Z', seg=32, bevel=.006); cyl('paper', .15, .002, (2.35, 2.35, Z0 + .039), axis='Z', seg=32)
for k in range(12): box('dark', (.008, .022, .001), (0, .13, 0), 0, m=T(2.35, 2.35, Z0 + .041) @ R('Z', 30 * k))
box('dark', (.010, .085, .001), (0, .036, 0), 0, m=T(2.35, 2.35, Z0 + .042) @ R('Z', -120)); box('dark', (.007, .125, .001), (0, .055, 0), 0, m=T(2.35, 2.35, Z0 + .043))   # 4 pm

# medicine cupboard and a low cabinet between the board and the sink
box('white', (.9, .86, .42), (1.48, .45, Z0 + .22), .01); box('steel', (.94, .03, .46), (1.48, .895, Z0 + .23), .006)
for dx in (-.225, .225): box('cream', (.42, .76, .015), (1.48 + dx, .46, Z0 + .435), .006); box('chrome', (.012, .12, .02), (1.48 + dx * .15, .6, Z0 + .452), .004)
for i, (mat, w, h) in enumerate([('blue', .12, .11), ('paper', .2, .08), ('green', .1, .14), ('paper3', .16, .1)]): box(mat, (w, h, .13), (1.18 + i * .19, .91 + h / 2, Z0 + .2), .004)

# service rail behind the bed: sockets, oxygen, and the monitor on its arm
box('cream', (1.35, .16, .06), (-2.05, 1.42, Z0 + .03), .012)
for x in (-2.55, -2.38, -1.72): box('white', (.085, .085, .012), (x, 1.42, Z0 + .064), .006); [box('dark', (.007, .016, .002), (x + a, 1.42 + b, Z0 + .071), 0) for a, b in ((0, .016), (-.013, -.012), (.013, -.012))]
cyl('green', .022, .03, (-2.12, 1.42, Z0 + .07), axis='Z'); cyl('glass', .016, .14, (-2.12, 1.53, Z0 + .11)); cyl('steel', .02, .05, (-2.12, 1.44, Z0 + .11)); lathe('water', [(0, 0), (.035, 0), (.035, .1), (.02, .12), (0, .12)], (-2.12, 1.29, Z0 + .11))
def monitor():
    M = T(-1.95, 1.93, Z0 + .30) @ R('Y', 24) @ R('X', 6)
    tube('steel', [(-1.95, 1.93, Z0), (-1.95, 1.93, Z0 + .24)], .03); box('cream', (.40, .32, .13), (0, 0, 0), .025, 3, m=M, density=2); box('dark', (.35, .24, .01), (0, .02, .063), .006, m=M)
    bm = bmesh.new(); f = bm.faces.new([bm.verts.new(p) for p in ((-.165, -.09, .0695), (.165, -.09, .0695), (.165, .13, .0695), (-.165, .13, .0695))]); put.keep = True
    ob = put(bm, 'screen', M, smooth=False); put.keep = False
    for l, u in zip(ob.data.uv_layers[0].data, ((0, 0), (1, 0), (1, 1), (0, 1))): l.uv = u
    for i in range(5): cyl('white' if i else 'green', .009, .008, (-.12 + i * .055, -.125, .066), axis='Z', m=M, seg=10)
    tube('dark', [(-1.99, 1.78, Z0 + .3), (-2.0, 1.55, Z0 + .22), (-1.9, 1.25, Z0 + .16), (-1.86, 1.35, Z0 + .07)], .006, 6, smooth_path=2)
monitor()

# ------------------------------------------------------------------ beds

L, W, DECK = 2.05, .95, .85

def castor(x, z, m, r=.055):
    cyl('rubber', r, .03, (x, r, z), axis='Z', seg=16, m=m); box('steel', (.03, .07, .045), (x, r * 1.75, z), .006, m=m)

def bed(m, blanket, main=False):
    """Local: head at -x, foot at +x, middle at the origin."""
    global DENSITY
    DENSITY = 1.9 if main else .9
    for x in (-.86, .86):
        box('steel', (.05, .05, .78), (x, .20, 0), .008, m=m); [castor(x, z, m) for z in (-.38, .38)]
    for z in (-.3, .3): box('steel', (1.72, .045, .045), (0, .22, z), .006, m=m)
    for x in (-.55, .55): tube('steel', [(x - .16, .24, -.26), (x + .14, .60, -.26)], .018, m=m); tube('steel', [(x - .16, .24, .26), (x + .14, .60, .26)], .018, m=m); tube('steel', [(x + .14, .60, -.26), (x + .14, .60, .26)], .015, m=m)
    box('steel', (2.02, .05, .90), (0, .625, 0), .01, m=m)
    for x, h, y in ((-1.07, .62, .82), (1.07, .44, .74)):   # moulded head and foot boards
        box('cream', (.045, h, .94), (x, y, 0), .02, 3, m=m); box('blue', (.05, h * .5, .62), (x, y + .02, 0), .012, 2, m=m); box('cream', (.052, h * .16, .30), (x, y + h * .33, 0), .02, 3, m=m)
    for z in (-.40, .40): tube('steel', [(-1.07, .62, z), (-1.07, .2, z)], .02, m=m); tube('steel', [(1.07, .62, z), (1.07, .2, z)], .02, m=m)
    # mattress in its sheet, a little rumpled
    nu, nv = 50, 26; U, V = np.meshgrid(np.linspace(-1, 1, nu), np.linspace(-1, 1, nv))
    e = 14; edge = (np.abs(U) ** e + np.abs(V) ** e); top = DECK - .035 * np.clip(edge, 0, 1) ** 1.5 + .0035 * wobble(U, V * .5, 7)
    if main: top = top - .012 * np.exp(-((U * L / 2 + .25) / .7) ** 2 - (V * W / 2 / .3) ** 2)
    surface('sheet', np.dstack([U * L / 2 * .995, top, V * W / 2 * .995]), m)
    t = np.linspace(0, 6.2832, 97); cx, cz = np.sign(np.cos(t)) * np.abs(np.cos(t)) ** .14 * L / 2, np.sign(np.sin(t)) * np.abs(np.sin(t)) ** .14 * W / 2
    rows = [(DECK - .028, .985), (DECK - .05, 1.0), (DECK - .10, 1.004), (DECK - .16, 1.0), (DECK - .19, .985)]
    surface('sheet', np.array([np.stack([cx * s + .004 * np.sin(t * 40 + i), np.full_like(t, y), cz * s + .004 * np.cos(t * 33 + i * 2)], 1) for i, (y, s) in enumerate(rows)]), m, face='out')
    # rails: up on the far side, folded down on the nurse's side
    for z, y in ((-.52, .80), (.52, .44)):
        for x0 in ((-.62, .30) if main else (-.15,)):
            w = .72; tube('chrome', [(x0 - w / 2 + .05, y, z), (x0 - w / 2, y + .05, z), (x0 - w / 2, y + .24, z), (x0 - w / 2 + .05, y + .29, z), (x0 + w / 2 - .05, y + .29, z), (x0 + w / 2, y + .24, z), (x0 + w / 2, y + .05, z), (x0 + w / 2 - .05, y, z), (x0 - w / 2 + .05, y, z)], .013, m=m)
            for k in (1, 2): tube('chrome', [(x0 - w / 2, y + .29 * k / 3, z), (x0 + w / 2, y + .29 * k / 3, z)], .008, 6, m=m)
            for dx in (-.2, .2): box('steel', (.03, max(.06, abs(y - .62) + .04), .015), (x0 + dx, (y + .62) / 2, z * .985), .004, m=m)
    tube('chrome', [(1.10, .50, -.2), (1.16, .50, -.2), (1.16, .43, -.2), (1.21, .43, -.2)], .009, m=m)   # the winding handle
    if not main:   # a made bed: blanket tucked in, pillow plumped
        U, V = np.meshgrid(np.linspace(-.42, 1.02, 46), np.linspace(-1, 1, 40)); s = np.abs(V) * .66
        zz = np.where(s < .455, s, .455 + (.03 * np.tanh((s - .455) * 30))) * np.sign(V); yy = DECK + .014 - np.where(s < .455, .03 * (s / .455) ** 14, .03 + (s - .455) * .95) + .004 * wobble(U, V * .6, 12)
        surface(blanket, np.dstack([U, yy, zz]), m)
        n = U[:, :6]; surface('sheet', np.dstack([n - .02, yy[:, :6] + .008, zz[:, :6] * 1.012]), m)
        pillow(m, None)
    DENSITY = 1

def pillow(m, under):
    nu, nv = 40, 44; U, V = np.meshgrid(np.linspace(-1, 1, nu), np.linspace(-1, 1, nv)); k = np.clip(1 - np.abs(U) ** 3.2, 0, 1) ** .55 * np.clip(1 - np.abs(V) ** 3.6, 0, 1) ** .55
    X, Z = -.80 + U * .20 * (1 - .06 * V ** 2), V * .33 * (1 - .06 * U ** 2); top = DECK + .02 + .115 * k + .004 * wobble(X, Z, 31) * k; low = DECK + .02 - .022 * k
    if under is not None:   # dented where his head and neck rest
        rest = under(X, Z); top = np.minimum(top, np.maximum(rest - .002, low + .02)); s = top.copy()
        for _ in range(3): s[1:-1, 1:-1] = (s[1:-1, 1:-1] * 2 + s[:-2, 1:-1] + s[2:, 1:-1] + s[1:-1, :-2] + s[1:-1, 2:]) / 6
        top = np.minimum(s, np.maximum(rest - .001, low + .02))
    surface('sheet', np.dstack([X, top, Z]), m, density=2.4 if under is not None else 1); surface('sheet', np.dstack([X, low, Z]), m, density=.6, face=(0, -1, 0))

def read_patient(path):
    parts, name = {}, ''; base = 0; count = 0
    for line in open(path):
        p = line.split()
        if p[0] == 'o': name = p[1]; parts[name] = ([], []); base = count
        elif p[0] == 'v': parts[name][0].append([float(x) for x in p[1:]]); count += 1
        else: parts[name][1].append([int(x) - 1 - base for x in p[1:]])
    return parts
PATIENT = read_patient(os.environ['PATIENT'])
def patient_mesh(names, mat):
    global GROUP
    old, GROUP = GROUP, 'patient'
    for n in names:
        v, f = PATIENT[n]; bm = bmesh.new(); vs = [bm.verts.new(p) for p in v]
        for t in f:
            try: bm.faces.new([vs[i] for i in t])
            except ValueError: pass
        put.keep = True; put(bm, mat); put.keep = False
    GROUP = old
patient_mesh(['skin', 'skin_body'], 'skin'); patient_mesh(['cloth'], 'gown')
head = np.array(PATIENT['skin'][0])
def under_head(X, Z):
    """The lowest point of his head and neck above each spot on the pillow."""
    out = np.full(X.shape, 9.)
    for i in np.ndindex(X.shape):
        d = (head[:, 0] - X[i]) ** 2 + (head[:, 2] - Z[i]) ** 2; near = d < .022 ** 2
        if near.any(): out[i] = head[near, 1].min()
        elif d.min() < .07 ** 2: out[i] = head[np.argmin(d), 1] + (math.sqrt(d.min()) - .022) * .8
    return out

bed(Matrix(), 'blanket', True); pillow(Matrix(), under_head)
bed(T(-3.85, 0, -1.86) @ R('Y', -90), 'blanket2'); bed(T(3.98, 0, 2.35) @ R('Y', 180), 'blanket2')
box('dark', (.012, .30, .22), (1.105, .78, .22), .003); box('paper', (.004, .25, .18), (1.113, .77, .22), 0); box('chrome', (.012, .025, .08), (1.115, .915, .22), .003)   # his chart

def drape_blanket():
    """The blanket falls on him as cloth."""
    from mathutils.bvhtree import BVHTree
    arms = [i for i, p in enumerate(PATIENT['skin_body'][0])]
    # what it falls on: his body below the waist, and the mattress
    v, f = PATIENT['cloth']; v2, f2 = PATIENT['skin_body']; keep = [t for t in f2 if min(v2[i][0] for i in t) > .55]
    allv = np.array(v + v2); allf = f + [[i + len(v) for i in t] for t in keep]
    me = bpy.data.meshes.new('body'); me.from_pydata([G2B @ Vector(p) for p in allv], [], allf); body = bpy.data.objects.new('body', me); bpy.context.collection.objects.link(body)
    bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1); bmesh.ops.scale(bm, vec=(L + .02, .24, W + .01), verts=bm.verts); bmesh.ops.bevel(bm, geom=bm.edges[:], offset=.03, segments=3, affect='EDGES'); bm.transform(G2B @ T(0, DECK - .122, 0)); me = bpy.data.meshes.new('bedblock'); bm.to_mesh(me); bm.free()
    block = bpy.data.objects.new('bedblock', me); bpy.context.collection.objects.link(block)
    for o in (body, block):
        c = o.modifiers.new('c', 'COLLISION'); o.collision.thickness_outer = .012; o.collision.cloth_friction = 12
    nx, nz = 74, 104; xs, zs = np.linspace(.13, 1.02, nx), np.linspace(-.72, .72, nz); bm = bmesh.new()
    grid = [[bm.verts.new(G2B @ Vector((x, 1.17 + .012 * math.sin(z * 9 + x * 5), z))) for x in xs] for z in zs]
    for a, b in zip(grid, grid[1:]):
        for i in range(nx - 1): bm.faces.new((a[i], b[i], b[i + 1], a[i + 1]))
    me = bpy.data.meshes.new('cloth'); bm.to_mesh(me); bm.free(); ob = bpy.data.objects.new('cloth', me); bpy.context.collection.objects.link(ob)
    c = ob.modifiers.new('cloth', 'CLOTH'); s = c.settings; s.quality = 6; s.mass = .35; s.tension_stiffness = 18; s.compression_stiffness = 18; s.shear_stiffness = 8; s.bending_stiffness = .9; s.air_damping = 2.5
    c.collision_settings.distance_min = .006; c.collision_settings.use_self_collision = False; c.point_cache.frame_end = 70
    for fr in range(1, 71): scene.frame_set(fr)
    ev = ob.evaluated_get(bpy.context.evaluated_depsgraph_get()); P = np.array([v.co for v in ev.data.vertices]).reshape(nz, nx, 3); P = np.dstack([P[..., 0], P[..., 2], -P[..., 1]])
    print('blanket lies between', P.reshape(-1, 3).min(0).round(3), P.reshape(-1, 3).max(0).round(3))
    for o in (body, block, ob): bpy.data.objects.remove(o)
    scene.frame_set(1)
    P[..., 1] += .004
    surface('blanket', P[::1, ::1], density=1.9)
    # the top sheet folded back over the blanket's edge
    n = np.zeros_like(P); n[..., 1] = 1; gz = np.gradient(P, axis=0); gx = np.gradient(P, axis=1); nn = np.cross(gz, gx); nn /= np.linalg.norm(nn, axis=2, keepdims=True); nn *= np.sign(nn[..., 1:2] + 1e-6) * -1 if nn[..., 1].mean() < 0 else 1
    F = (P + nn * .009)[:, :11].copy(); lip = P[:, :1].copy(); lip[..., 0] -= .008; surface('sheet', np.concatenate([P[:, :1] - nn[:, :1] * .004, lip, F], 1), density=1.9)
drape_blanket()

# ------------------------------------------------------------------ around the bed

def locker(m):
    box('wood', (.48, .70, .44), (0, .45, 0), .008, m=m); box('cream', (.52, .03, .48), (0, .815, 0), .01, m=m)
    box('cream', (.43, .15, .015), (0, .70, .225), .006, m=m); box('cream', (.43, .44, .015), (0, .37, .225), .006, m=m); box('chrome', (.1, .012, .02), (0, .70, .24), .004, m=m); box('chrome', (.012, .1, .02), (.17, .45, .24), .004, m=m)
    [castor(x, z, m, .03) for x in (-.2, .2) for z in (-.17, .17)]
DENSITY = 1.5; locker(T(-1.8, 0, .8)); DENSITY = .8; locker(T(-3.0, 0, -2.55)); DENSITY = 1.5
lathe('water', [(0, .005), (.05, .005), (.056, .12), (.05, .15)], (-1.9, .83, .74)); lathe('glass', [(0, 0), (.055, 0), (.062, .13), (.054, .17), (.058, .2)], (-1.9, .83, .74)); tube('glass', [(-1.84, .99, .74), (-1.80, .97, .74), (-1.805, .90, .74), (-1.845, .88, .74)], .006)
lathe('white', [(.031, .003), (0, .003), (0, 0), (.028, 0), (.036, .1), (.033, .1), (.026, .006)], (-1.74, .83, .88)); box('paper3', (.22, .07, .11), (-1.68, .866, .68), .006); box('paper', (.09, .05, .03), (-1.68, .915, .68), .012)

def drip():
    x, z = -1.45, .65
    for k in range(5): a = k * 72 * math.pi / 180 + .3; e = (x + .27 * math.cos(a), .065, z + .27 * math.sin(a)); tube('steel', [(x, .10, z), e], .014); cyl('rubber', .025, .02, (e[0], .025, e[2]), axis='Z', seg=10)
    tube('chrome', [(x, .09, z), (x, 2.02, z)], .013, 12)
    for s in (-1, 1): tube('chrome', [(x, 2.02, z), (x + s * .10, 2.04, z), (x + s * .125, 2.0, z), (x + s * .15, 2.03, z)], .006, smooth_path=1)
    U, V = np.meshgrid(np.linspace(0, 6.2832, 25), np.linspace(0, 1, 12)); prof = np.interp(V, [0, .06, .2, .9, 1], [.3, .85, 1, 1, .25])   # the bag of saline
    surface('fluid', np.dstack([x + .125 + .062 * prof * np.cos(U), 1.98 - V * .27, z + .024 * prof ** .6 * np.sin(U)])); box('blue', (.07, .035, .002), (x + .125, 1.88, z + .025), 0); box('paper', (.075, .06, .0015), (x + .125, 1.83, z + .0245), 0)
    cyl('glass', .011, .07, (x + .125, 1.64, z)); tube('water', [(x + .125, 1.71, z), (x + .125, 1.60, z), (x + .12, 1.30, z + .03), (x + .03, 1.12, z + .03), (x - .05, 1.22, z + .02), (x, 1.33, z + .02), (x + .05, 1.22, z + .02), (x + .01, 1.10, z + .02), (x - .02, 1.2, z + .02)], .0035, 6, smooth_path=3); box('white', (.03, .05, .03), (x, 1.30, z + .012), .006)
drip()

def chair(m, mat='seat'):
    U, V = np.meshgrid(np.linspace(-1, 1, 19), np.linspace(0, 1, 26)); s = V * .92   # seat from front lip up the back, one moulded shell
    zz = np.interp(s, [0, .04, .44, .56, .92], [.31, .30, -.10, -.155, -.225]); yy = np.interp(s, [0, .04, .44, .56, .92], [.385, .412, .405, .49, .84])
    for a in (zz, yy):
        for _ in range(2): a[1:-1] = (a[:-2] + a[1:-1] * 2 + a[2:]) / 4
    w = .225 * np.interp(s, [0, .1, .5, .92], [.93, 1, .98, .82]); X = U * w; back = np.clip((s - .5) / .2, 0, 1)
    yy = yy + .018 * U ** 4 * (1 - back) - .05 * np.abs(U) ** 6 * (s > .86); zz = zz + .035 * U ** 2 * back
    P = np.dstack([X, yy, zz]); surface(mat, P, m, face=(0, 1, 1)); Q = P.copy(); Q[..., 1] -= .012 * (1 - back); Q[..., 2] -= .012 * back; surface(mat, Q, m, face=(0, -1, -1))
    for x in (-.19, .19): tube('chrome', [(x * 1.1, .008, .27), (x, .39, .2), (x, .39, -.08), (x * 1.1, .008, -.2)], .011, m=m); [cyl('rubber', .015, .02, (x * 1.1, .01, z), seg=8, m=m) for z in (.27, -.2)]
    tube('chrome', [(-.19, .388, .12), (.19, .388, .12)], .009, m=m)
DENSITY = 1; chair(T(-2.55, 0, -2.45) @ R('Y', 25)); chair(T(4.7, 0, -1.6) @ R('Y', -90)); chair(T(4.7, 0, -2.2) @ R('Y', -90))

# the curtain's rail
tube('steel', [(2, 2.42, -1.55), (2, 2.42, 1.45)], .014); [tube('steel', [(2, 2.42, z), (2, TOP, z)], .008) for z in (-1.5, 0, 1.4)]

# ------------------------------------------------------------------ things only some shifts have (shown and hidden by the game)

GROUP = 'trolley'; DENSITY = 2; M = T(1.5, 0, 1.45)
for y in (.30, .90):
    box('steel', (.70, .012, .46), (0, y, 0), .004, m=M)
    for z in (-.23, .23): tube('chrome', [(-.34, y + .05, z), (.34, y + .05, z)], .006, m=M)
    for x in (-.35, .35): tube('chrome', [(x, y + .05, -.22), (x, y + .05, .22)], .006, m=M)
for x in (-.34, .34):
    for z in (-.22, .22): tube('chrome', [(x, .09, z), (x, .98, z)], .012, m=M); castor(x, z, M, .04)
box('steel', (.30, .02, .22), (-.15, .918, .02), .008, m=M); box('sheet', (.27, .012, .19), (-.15, .932, .02), .004, m=M)
lathe('chrome', [(0, .002), (.045, .002), (.06, .035), (.064, .035), (.05, 0), (0, 0)], (-.20, .94, .05), m=M @ T(-.2, 0, 0) @ Matrix.Scale(1.5, 4, (1, 0, 0)) @ T(.2, 0, 0))
for i in range(3): box('paper', (.07, .008, .05), (-.08, .942 + i * .009, -.03), .001, m=M @ T(0, 0, .002 * i))
cyl('glass', .008, .09, (-.06, .948, .07), axis='X', m=M); cyl('white', .009, .012, (-.012, .948, .07), axis='X', m=M); cyl('white', .003, .05, (-.13, .948, .07), axis='X', m=M)
box('blue', (.22, .09, .12), (.19, .953, -.12), .004, m=M); box('paper', (.10, .002, .05), (.19, .999, -.12), 0, m=M); box('white', (.06, .03, .03), (.19, 1.01, -.12), .012, m=M)
lathe('white', [(0, 0), (.032, 0), (.032, .11), (.012, .13), (.012, .15), (0, .15)], (.14, .906, .10), m=M); lathe('green', [(0, 0), (.026, 0), (.026, .08), (.014, .09), (.014, .11), (0, .11)], (.22, .906, .12), m=M); lathe('wood', [(0, 0), (.022, 0), (.022, .06), (.016, .065), (.016, .08), (0, .08)], (.29, .906, .06), m=M)
for i in range(3): box('sheet', (.30, .035, .24), (-.14, .33 + i * .036, 0), .014, 3, m=M)
box('paper3', (.2, .14, .2), (.18, .377, 0), .005, m=M)
GROUP = 'sharps'; M = T(1.95, 0, 1.2)
for k in range(4): a = k * math.pi / 2 + .785; tube('steel', [(0, .06, 0), (.16 * math.cos(a), .03, .16 * math.sin(a))], .01, m=M)
tube('steel', [(0, .05, 0), (0, .44, 0)], .014, m=M); box('steel', (.24, .012, .20), (0, .446, 0), .004, m=M)
box('yellow', (.20, .22, .16), (0, .563, 0), .018, 3, m=M); box('red', (.212, .045, .172), (0, .688, 0), .014, 2, m=M); box('dark', (.09, .006, .05), (0, .7115, 0), .002, m=M); box('paper', (.15, .08, .002), (0, .57, .081), 0, m=M); text('red', 'SHARPS', .036, (0, .57, .0835), M)
for g, x in (('chair_a', 0), ('chair_b', 1.4)): GROUP = g; chair(T(x, 0, 1.9), 'seat')

# moving things, lit by the game itself: the curtain (drawn full width: the game slides it) and the ceiling fan
GROUP = 'curtain'
U, V = np.meshgrid(np.linspace(0, 1, 230), np.linspace(0, 1, 9)); fold = .042 * np.sin(U * 6.2832 * 15 + 1.1 * np.sin(U * 17) + .7 * np.sin(U * 41)) * (.6 + .5 * V) * (1 + .3 * np.sin(U * 23)) + .012 * np.sin(U * 40 + V * 3)
surface('curtain', np.dstack([fold, 2.36 - V * 2.08, -1.4 + 2.8 * U + .006 * np.sin(V * 5 + U * 60)]))
GROUP = 'fan'
cyl('cream', .09, .12, (0, -.02, 0), seg=20, bevel=.02); cyl('cream', .012, .42, (0, .2, 0), seg=10)
for k in range(3): surface('cream', np.array([[(a * math.cos(k * 2.0944) - b * math.sin(k * 2.0944), -.05 + b * .16, a * math.sin(k * 2.0944) + b * math.cos(k * 2.0944)) for b in np.linspace(-.065, .065, 4) * (1 if a > .2 else .5)] for a in np.linspace(.08, .62, 8)]))

# ------------------------------------------------------------------ light

def area(at, size, power, colour, rot):
    l = bpy.data.lights.new('a', 'AREA'); l.shape = 'RECTANGLE'; l.size, l.size_y = size; l.energy = power; l.color = colour; o = bpy.data.objects.new('a', l); bpy.context.collection.objects.link(o)
    o.matrix_world = G2B @ T(*at) @ rot; return o
for x, z in LAMPS: area((x, TOP - .03, z), (1.2, .3), 20, (1, .97, .90), R('X', -90))
for x0, x1, y0, y1 in WIN: area(((x0 + x1) / 2, (y0 + y1) / 2, Z0 - .17), (x1 - x0, y1 - y0), 95 * (x1 - x0), (.86, .94, 1), R('Y', 180))
sun = bpy.data.lights.new('sun', 'SUN'); sun.energy = 13; sun.color = (1, .80, .55); sun.angle = .02; so = bpy.data.objects.new('sun', sun); bpy.context.collection.objects.link(so)
so.rotation_mode = 'QUATERNION'; so.rotation_quaternion = (G2B.to_3x3() @ Vector((.42, -.52, 1.0))).to_track_quat('-Z', 'Y')   # late afternoon through the louvres
world = bpy.data.worlds.new('w'); scene.world = world; world.use_nodes = True; world.node_tree.nodes['Background'].inputs[1].default_value = 0

scene.render.engine = 'CYCLES'; scene.cycles.device = 'CPU'; scene.cycles.max_bounces = 6; scene.cycles.diffuse_bounces = 5; scene.cycles.sample_clamp_indirect = 3
MOVING = ('curtain', 'fan'); STATIC = [o for o in OBJECTS if o['group'] == 'room' and o['mat'] not in UNBAKED]; EXTRA = [o for o in OBJECTS if o['group'] not in ('room', 'patient') + MOVING and o['mat'] not in UNBAKED]
for o in OBJECTS:
    if o['mat'] in UNBAKED: o.hide_render = True

if VIEW:
    if 'SUNONLY' in os.environ:
        for o in bpy.data.objects:
            if o.type == 'LIGHT' and o.data.type == 'AREA': o.hide_render = True
    cam = bpy.data.objects.new('c', bpy.data.cameras.new('c')); bpy.context.collection.objects.link(cam); scene.camera = cam; cam.data.sensor_fit = 'VERTICAL'; cam.data.angle = math.radians(50)
    a, b = [Vector(p) for p in json.loads(os.environ.get('CAM', '[[0.9,2.4,5.0],[0.5,1.1,0.0]]'))]; cam.location = G2B @ a; cam.rotation_euler = (G2B.to_3x3() @ (b - a)).to_track_quat('-Z', 'Y').to_euler()
    scene.render.resolution_x, scene.render.resolution_y = 960, 640; scene.cycles.samples = 40; scene.cycles.use_denoising = True; scene.view_settings.view_transform = 'AgX'; scene.render.filepath = VIEW; bpy.ops.render.render(write_still=True); sys.exit()

OBJECTS_LEFT = lambda: [o for o in bpy.data.objects if o.type == 'MESH' and 'mat' in o.keys()]
def lightmap_uvs(obs):
    for o in bpy.context.selected_objects: o.select_set(False)
    for o in obs: uv = o.data.uv_layers.new(name='UV2'); o.data.uv_layers.active = uv; o.select_set(True)
    bpy.context.view_layer.objects.active = obs[0]
    bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.select_all(action='SELECT')
    bpy.ops.uv.smart_project(angle_limit=math.radians(60), island_margin=0, area_weight=0, correct_aspect=False, scale_to_bounds=False)
    bpy.ops.uv.average_islands_scale(); bpy.ops.object.mode_set(mode='OBJECT')
    for o in obs:
        if o['density'] == 1: continue
        d = o.data.uv_layers['UV2'].data; a = np.empty(len(d) * 2, 'f'); d.foreach_get('uv', a); d.foreach_set('uv', a * o['density'])

def join_groups(obs):
    """One mesh per group and material: fewer things to light, and fewer for the game to draw."""
    groups, out = {}, []
    for o in obs: groups.setdefault((o['group'], o['mat']), []).append(o)
    for (g, mat), some in groups.items():
        for o in bpy.context.selected_objects: o.select_set(False)
        for o in some: o.hide_render = False; o.select_set(True)
        bpy.context.view_layer.objects.active = some[0]
        if len(some) > 1: bpy.ops.object.join()
        o = bpy.context.view_layer.objects.active; o.name = o.data.name = f'{g}-{mat}'; out.append(o)
    return out

# cloth was made finer than a phone needs: thin it out before the light is worked out
for o in STATIC + EXTRA:
    n = sum(len(p.vertices) - 2 for p in o.data.polygons); most = 6500 if o['mat'] == 'blanket' else 2200
    if n > most:
        d = o.modifiers.new('thin', 'DECIMATE'); d.ratio = most / n; bpy.context.view_layer.objects.active = o; bpy.ops.object.modifier_apply(modifier='thin')
lightmap_uvs(STATIC + EXTRA); STATIC = join_groups(STATIC); EXTRA = join_groups(EXTRA)
MOVES = join_groups([o for o in OBJECTS_LEFT() if o['group'] in MOVING or (o['group'] != 'patient' and o['mat'] in UNBAKED)])
for o in MOVES: o.hide_render = True
for o in bpy.context.selected_objects: o.select_set(False)
for o in STATIC + EXTRA: o.data.uv_layers.active = o.data.uv_layers['UV2']; o.select_set(True)
bpy.context.view_layer.objects.active = STATIC[0]
bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.select_all(action='SELECT'); bpy.ops.uv.pack_islands(rotate=True, scale=True, margin_method='ADD', margin=1.5 / SIZE); bpy.ops.object.mode_set(mode='OBJECT')
print('packed', flush=True)
img = bpy.data.images.new('light', SIZE, SIZE, float_buffer=True, alpha=True); img.colorspace_settings.name = 'Non-Color'
for m in bpy.data.materials:
    n = m.node_tree.nodes.new('ShaderNodeTexImage'); n.image = img; m.node_tree.nodes.active = n
scene.cycles.samples = SAMPLES
def bake(obs, hidden, clear):
    for o in EXTRA: o.hide_render = hidden
    for o in bpy.context.selected_objects: o.select_set(False)
    for o in obs: o.select_set(True)
    bpy.context.view_layer.objects.active = obs[0]
    bpy.ops.object.bake(type='DIFFUSE', pass_filter={'DIRECT', 'INDIRECT'}, margin=0, use_clear=clear)
bake(STATIC, True, True); print('room lit', flush=True); bake(EXTRA, False, False)
a = np.array(img.pixels[:], 'f').reshape(SIZE, SIZE, 4)[::-1]; np.save(os.path.join(os.environ.get('TMPDIR', '/tmp'), 'light.npy'), a.astype('f2'))
exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'ward_pictures.py')).read())
light_picture(a, OUT)   # LD_LIBRARY_PATH must hold libtbb (pip install oidn tbb)

# ------------------------------------------------------------------ out to the game: one mesh per group and material

for o in [o for o in OBJECTS_LEFT() if o['group'] == 'patient']: bpy.data.objects.remove(o)
done = OBJECTS_LEFT(); tris = sum(len(p.vertices) - 2 for o in done for p in o.data.polygons)
bpy.ops.export_scene.gltf(filepath=f'{OUT}/ward.glb', export_format='GLB', export_materials='PLACEHOLDER', export_animations=False, export_yup=True, export_lights=False, export_cameras=False)
json.dump({k: dict(color=v[0], pattern=v[1], rough=v[3], shine=v[4]) for k, v in MATS.items() if k not in ('skin', 'gown')}, open(f'{OUT}/materials.json', 'w'), indent=0)
patterns(OUT); print('> ward triangles', tris, 'meshes', len(done), os.path.getsize(f'{OUT}/ward.glb') // 1024, 'KB')
