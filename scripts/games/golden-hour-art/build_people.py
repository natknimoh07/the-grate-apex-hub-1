"""Builds the people of Golden Hour from the public-domain (CC0) MakeHuman base mesh, skins, hair and clothes.

    python -m venv v && v/bin/pip install bpy numpy pillow
    MH=<makehuman checkout>/makehuman/data  MHD=<makehuman-data npm package>/public/data \
        v/bin/python build_people.py [person ...]

Writes games/golden-hour/assets/people/<person>.glb (mesh, 21-bone skeleton, five face shapes, no materials)
and the pictures next to it. scripts/ward/figure.gd puts the materials on and moves the bones.
"""
import json, os, re, sys, tempfile
import numpy as np
from PIL import Image, ImageFilter
import bpy
from mathutils import Matrix, Vector

MH, MHD = os.environ['MH'], os.environ['MHD']
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../../games/golden-hour/assets/people')
os.makedirs(OUT, exist_ok=True)

# age is 0 (young adult) to 1 (old); weight and muscle -1 to 1; tall -1 to 1
PEOPLE = {
    'amoah': dict(height=1.72, sex='male', age=.8, weight=-.25, tall=.1, skin='old_african_male', hair=None, grey=.75, brow='eyebrow004',
                  cloth='male_casualsuit06', top='gown', legs='gown', shoes=None, shape={'head/head-age-incr': .3, 'cheek/l-cheek-volume-decr': .4, 'cheek/r-cheek-volume-decr': .4}),
    'kwame': dict(height=1.75, sex='male', age=.45, weight=.45, tall=.2, skin='middleage_african_male', hair=None, grey=.12, brow='eyebrow006',
                  cloth='male_casualsuit06', top=(158, 48, 44), legs='jeans', shoes='shoes01', shape={'nose/nose-scale-horiz-incr': .4, 'chin/chin-width-incr': .4}),
    'esi': dict(height=1.63, sex='female', age=.05, weight=-.1, tall=0, skin='young_african_female', hair='ponytail01', grey=0, brow='eyebrow010',
                cloth='female_casualsuit01', top=(62, 104, 176), legs='jeans', shoes='shoes05', shape={'mouth/mouth-scale-horiz-incr': .2}),
    'yaw': dict(height=1.77, sex='male', age=0, weight=-.35, tall=.3, skin='young_african_male', hair=None, grey=0, brow='eyebrow006',
                cloth='male_casualsuit06', top=(84, 128, 78), legs='jeans', shoes='shoes06', shape={'head/head-oval': .5}),
    'rebecca': dict(height=1.65, sex='female', age=.42, weight=.35, tall=.1, skin='middleage_african_female', hair='bun', grey=.05, brow='eyebrow010',
                    cloth='female_elegantsuit01', top='uniform', legs='uniform', shoes='shoes03', shape={'head/head-round': .4}),
}

# ------------------------------------------------------------------ MakeHuman files

def load_base():
    v, vt, faces, group = [], [], {}, ''
    for line in open(f'{MH}/3dobjs/base.obj'):
        p = line.split()
        if not p: continue
        if p[0] == 'v': v.append([float(x) for x in p[1:4]])
        elif p[0] == 'vt': vt.append([float(x) for x in p[1:3]])
        elif p[0] == 'g': group = p[1]
        elif p[0] == 'f': faces.setdefault(group, []).append([tuple(int(i) - 1 for i in c.split('/')[:2]) for c in p[1:]])
    return np.array(v), np.array(vt), faces

BASE, BASE_UV, BASE_FACES = load_base()

def target(name):
    d = np.zeros_like(BASE)
    for line in open(f'{MH}/targets/{name}.target'):
        if line.startswith('#') or not line.strip(): continue
        p = line.split(); d[int(p[0])] = [float(x) for x in p[1:4]]
    return d

def proxy(kind, name):
    d = json.load(open(f'{MHD}/proxies/{kind}/{name}/{name}.json'))
    f, faces, uvs, i = d['faces'], [], np.array(d['uvs'][0]).reshape(-1, 2), 0
    while i < len(f):
        n = 4 if f[i] & 1 else 3
        assert f[i] in (10, 11), f[i]
        faces.append(list(zip(f[i+1:i+1+n], f[i+2+n:i+2+2*n]))); i += 2 + 2 * n
    return dict(ref=np.array(d['ref_vIdxs']), w=np.array(d['weights']), off=np.array(d['offsets']), faces=faces, uv=uvs,
                hide=np.array(d['metadata']['deleteVerts'], bool), dir=f'{MHD}/proxies/{kind}/{name}/textures')

def fit(p, body):
    return (body[p['ref']] * p['w'][..., None]).sum(1) + p['off']

# ------------------------------------------------------------------ skeleton: MakeHuman's 163 bones gathered into 21

RIG = json.load(open(f'{MH}/rigs/default.mhskel'))
WEIGHTS = json.load(open(f'{MH}/rigs/default_weights.mhw'))['weights']
BONES = ['hips', 'spine', 'chest', 'neck', 'head'] + [f'{b}_{s}' for s in 'lr' for b in ('clav', 'upper', 'fore', 'hand', 'thigh', 'shin', 'foot', 'toes')]
PARENT = {'hips': None, 'spine': 'hips', 'chest': 'spine', 'neck': 'chest', 'head': 'neck'}
for s in 'lr':
    PARENT.update({f'clav_{s}': 'chest', f'upper_{s}': f'clav_{s}', f'fore_{s}': f'upper_{s}', f'hand_{s}': f'fore_{s}',
                   f'thigh_{s}': 'hips', f'shin_{s}': f'thigh_{s}', f'foot_{s}': f'shin_{s}', f'toes_{s}': f'foot_{s}'})

def gather(name):
    s = '_' + name[-1].lower() if name.endswith(('.L', '.R')) else ''
    n = name.split('.')[0]
    for pat, b in [('root|pelvis|spine05', 'hips'), ('spine04|spine03', 'spine'), ('spine02|spine01|breast', 'chest'), ('clavicle|shoulder01', 'clav'),
                   ('upperarm', 'upper'), ('lowerarm', 'fore'), ('wrist|metacarpal|finger', 'hand'), ('upperleg', 'thigh'), ('lowerleg', 'shin'),
                   ('foot', 'foot'), ('toe', 'toes'), ('neck', 'neck')]:
        if re.match(pat, n): return b + (s if b in ('clav', 'upper', 'fore', 'hand', 'thigh', 'shin', 'foot', 'toes') else '')
    return 'head'

def joint(body, name, end='head'):
    return body[RIG['joints'][RIG['bones'][name][end]]].mean(0)

SKIN = np.zeros((len(BASE), len(BONES)))
for name, pairs in WEIGHTS.items():
    b = BONES.index(gather(name))
    for i, w in pairs: SKIN[i, b] += w
SKIN /= np.maximum(SKIN.sum(1, keepdims=True), 1e-6)

def curl_fingers(body, amount=22):
    """The rest pose has flat, spread hands: close them a little, as a relaxed hand is."""
    out = body.copy()
    for S in 'LR':
        for f in range(1, 6):
            chain = [f'finger{f}-{k}.{S}' for k in (1, 2, 3)]
            m = np.eye(4)
            across = joint(out, f'finger5-1.{S}') - joint(out, f'finger2-1.{S}')
            for k, bone in enumerate(chain):
                a, b = joint(body, bone), joint(body, bone, 'tail')
                axis = across / np.linalg.norm(across)
                ang = np.radians(amount * (.45 if f == 1 else 1)) * (1 if S == 'L' else -1)
                r = np.array(Matrix.Translation(a) @ Matrix.Rotation(ang, 4, Vector(axis)) @ Matrix.Translation(-a))
                m = m @ r
                below = chain[k:k+1]
                for name in below:
                    for i, w in WEIGHTS.get(name, []):
                        out[i] += w * ((m @ np.append(body[i], 1))[:3] - body[i])
    return out

# ------------------------------------------------------------------ pictures

def noise(n, size, seed=1, octaves=(1, 2, 4)):
    r = np.random.default_rng(seed); a = np.zeros((size, size))
    for o in octaves:
        k = max(2, n * o); im = Image.fromarray((r.random((k, k)) * 255).astype('uint8')).resize((size, size), Image.BICUBIC)
        a += np.asarray(im) / 255. / o
    a -= a.mean(); return a / (np.abs(a).max() + 1e-6)

def normal_map(h, strength):
    gy, gx = np.gradient(h); n = np.dstack([-gx * strength, gy * strength, np.ones_like(h)])
    n /= np.linalg.norm(n, axis=2, keepdims=True); return Image.fromarray(((n * .5 + .5) * 255).astype('uint8'))

def save(im, name, q=84):
    im.save(f'{OUT}/{name}.webp', quality=q, method=6)

def skin_picture(pid, c):
    d = f"{MHD}/skins/{c['skin']}/textures"
    im = Image.open(f'{d}/{os.listdir(d)[0]}').convert('RGB').resize((1024, 1024), Image.LANCZOS).filter(ImageFilter.UnsharpMask(2.2, 90, 2))
    a = np.asarray(im).astype(float)
    a = (a * .78 + a.mean(2, keepdims=True) * .22) * .95      # the source skins are rather orange
    lum = a.mean(2)
    # hair painted on the scalp: the dark part of the head's own area
    x = np.linspace(0, 1, 1024)[None, :]
    yy = np.linspace(0, 1, 1024)[:, None]
    face = np.clip((((x - .895) / .115) ** 2 + ((yy - .51) / .125) ** 2 - .8) / .4, 0, 1)   # 0 on the face: stubble stays dark
    scalp = face * np.clip((74 - np.asarray(im.filter(ImageFilter.GaussianBlur(3))).mean(2)) / 26, 0, 1) * (x > .62) * (x < .925)
    fine = noise(256, 1024, 5, (1, 2))
    if c['grey']:
        g = np.clip(c['grey'] * (1 + .5 * noise(90, 1024, 3, (1, 2, 3))), 0, 1)[..., None] * scalp[..., None]
        grey = (92 + 95 * np.clip(.5 + fine * .9, 0, 1))[..., None] * np.array([1, .985, .96])
        a = a * (1 - g) + grey * g
    a *= (1 + .035 * fine * (1 - scalp))[..., None]                  # pores and tone, so close-ups are not smooth plastic
    a *= (1 + .3 * noise(170, 1024, 9, (1, 2)) * scalp)[..., None]   # short curls
    save(Image.fromarray(np.clip(a, 0, 255).astype('uint8')), f'{pid}_skin', 86)
    h = .5 * fine * (1 - scalp) + 5 * noise(170, 1024, 9, (1, 2)) * scalp + .05 * np.asarray(Image.fromarray(lum.astype('uint8')).filter(ImageFilter.GaussianBlur(1)))
    save(normal_map(h, .55).resize((512, 512), Image.LANCZOS), f'{pid}_skin_n', 80)

def cloth_picture(pid, c, p):
    n = c['cloth']; S = 512
    src = Image.open(f"{p['dir']}/{n}_diffuse.png").convert('RGB')
    ao = np.asarray(Image.open(f"{p['dir']}/{n}_ao.png").convert('L').resize((S, S))) / 255.
    ao = np.clip(.35 + .65 * ao, 0, 1)
    y, x = np.mgrid[0:S, 0:S] / S
    weave = 1 + .02 * np.sign(np.sin(x * S * np.pi * .5) * np.sin(y * S * np.pi * .5)) + .05 * noise(40, S, 4)
    a = np.asarray(src).astype(float)
    top = (y < .42) | ((x > .72) & (y > .5)) if n == 'female_casualsuit01' else (y < .42)
    def flat(col): return np.ones((S, S, 3)) * np.array(col)
    def look(k, mask):
        if k == 'jeans': return a * 1.02
        if k == 'gown':   # hospital gown: pale blue cotton with a small print
            g = flat((176, 204, 219)); dots = ((x * 44) % 1 - .5) ** 2 + ((y * 44 + (np.floor(x * 44) % 2) * .5) % 1 - .5) ** 2 < .03
            g[dots] = (92, 134, 168); return g
        if k == 'uniform': return flat((226, 231, 236))
        return flat(k)
    if n == 'female_elegantsuit01': out = look('uniform', None)
    else: out = np.where(top[..., None], look(c['top'], top), look(c['legs'], ~top))
    out = out * weave[..., None] * ao[..., None]
    save(Image.fromarray(np.clip(out, 0, 255).astype('uint8')), f'{pid}_cloth', 84)
    save(Image.open(f"{p['dir']}/{n}_normal.png").convert('RGB').resize((S, S)), f'{n}_n', 84)

def shared_pictures():
    p = f'{MHD}/proxies'
    a = np.asarray(Image.open(f'{p}/eyes/HighPolyEyes/textures/brown_eye.png').convert('RGB').resize((256, 256), Image.LANCZOS)).astype(float)
    iris = np.clip((a[..., :1] - a[..., 2:] - 34) / 30, 0, 1); dark = a.max(2, keepdims=True) * np.array([.62, .36, .22])   # deep brown, not red
    Image.fromarray(np.clip((a * (1 - iris) + dark * iris) * .93, 0, 255).astype('uint8')).save(f'{OUT}/eye.webp', quality=88)
    for h, f in [('ponytail01', 'ponytail01_diffuse')]:
        im = Image.open(f'{p}/hair/{h}/textures/{f}.png').convert('RGBA'); a = np.asarray(im).astype(float)
        a[..., :3] = a[..., :3].mean(2, keepdims=True) * np.array([.42, .36, .33]) + 10   # black hair
        Image.fromarray(np.clip(a, 0, 255).astype('uint8')).save(f'{OUT}/{h}.webp', quality=84)
    for s in ['shoes01', 'shoes03', 'shoes05', 'shoes06']:
        Image.open(f'{p}/clothes/{s}/textures/{s}_diffuse.png').convert('RGB').resize((256, 256), Image.LANCZOS).save(f'{OUT}/{s}.webp', quality=82)
    # eyebrows and lashes share one small picture, side by side with the teeth
    for b in sorted({c['brow'] for c in PEOPLE.values()}):
        im = Image.open(f'{p}/eyebrows/{b}/textures/{b}.png').convert('RGBA').resize((256, 256), Image.LANCZOS)
        a = np.asarray(im).copy(); a[..., :3] = (22, 17, 15); Image.fromarray(a).save(f'{OUT}/{b}.webp', quality=84)
    a = np.asarray(Image.open(f'{p}/eyelashes/eyelashes02/textures/eyelashes02.png').convert('RGBA').resize((256, 256), Image.LANCZOS)).copy()
    a[..., :3] = 12; Image.fromarray(a).save(f'{OUT}/lashes.webp', quality=84)

# ------------------------------------------------------------------ one person

SHAPES = {   # what figure.gd mixes: blink, talk/gasp, smile, worry, pain
    'blink': [('eye-left-closure', 1), ('eye-right-closure', 1)],
    'open': [('mouth-open', .75)],
    'smile': [('mouth-corner-puller', .8), ('mouth-upward-retraction', .15)],
    'worry': [('eyebrows-left-inner-up', .8), ('eyebrows-right-inner-up', .8), ('mouth-depression', .5)],
    'pain': [('eyebrows-left-down', .9), ('eyebrows-right-down', .9), ('eye-left-slit', .7), ('eye-right-slit', .7), ('mouth-retraction', .6), ('nose-compression', .5)],
}

def body_of(c):
    sex, a = c['sex'], c['age']; body = BASE.copy()
    for age, k in (('young', 1 - a), ('old', a)):
        if k <= 0: continue
        body += k * target(f'macrodetails/african-{sex}-{age}')
        w = c['weight']; t = 'maxweight' if w > 0 else 'minweight'
        body += k * (1 - abs(w)) * target(f'macrodetails/universal-{sex}-{age}-averagemuscle-averageweight')
        if w: body += k * abs(w) * target(f'macrodetails/universal-{sex}-{age}-averagemuscle-{t}')
        h = c['tall']
        if h: body += k * abs(h) * target(f"macrodetails/height/{sex}-{age}-averagemuscle-averageweight-{'max' if h > 0 else 'min'}height")
    for name, k in c['shape'].items(): body += k * target(name)
    return curl_fingers(body)

def mesh(name, verts, faces, uvs, skin, shapes, arm, keep_ratio=1.0, smooth=True):
    """faces: [[(vertex, uv), ...]]; only the vertices the faces use are kept."""
    used = sorted({v for f in faces for v, _ in f}); at = {v: i for i, v in enumerate(used)}
    me = bpy.data.meshes.new(name)
    me.from_pydata([tuple(x) for x in verts[used]], [], [[at[v] for v, _ in f] for f in faces])
    uv = me.uv_layers.new(name='UVMap')
    k = 0
    for f in faces:
        for _, t in f: uv.data[k].uv = uvs[t]; k += 1
    ob = bpy.data.objects.new(name, me); bpy.context.collection.objects.link(ob)
    for b in BONES: ob.vertex_groups.new(name=b)
    for i, v in enumerate(used):
        top = np.argsort(skin[v])[-4:]
        for b in top:
            if skin[v, b] > .004: ob.vertex_groups[BONES[b]].add([i], float(skin[v, b]), 'REPLACE')
    if smooth: me.shade_smooth()
    if keep_ratio < 1:
        m = ob.modifiers.new('d', 'DECIMATE'); m.ratio = keep_ratio; m.use_collapse_triangulate = True
        bpy.context.view_layer.objects.active = ob
        for o in bpy.context.selected_objects: o.select_set(False)
        ob.select_set(True); bpy.ops.object.modifier_apply(modifier='d')
    if shapes:
        ob.shape_key_add(name='Basis')
        # simplifying the mesh moved and renumbered its points: each takes the shape of the nearest original one
        now = np.array([v.co for v in me.vertices]); near = np.array([np.argmin(((verts[used] - p) ** 2).sum(1)) for p in now]) if keep_ratio < 1 else np.arange(len(used))
        for s, d in shapes.items():
            if np.abs(d[used]).max() < 1e-4: continue
            sk = ob.shape_key_add(name=s)
            moved = now + d[used][near]
            sk.data.foreach_set('co', moved.astype('f').ravel())
    ob.data.materials.append(bpy.data.materials.get(name) or bpy.data.materials.new(name))
    ob.parent = arm; ob.modifiers.new('a', 'ARMATURE').object = arm
    return ob

INFO = {}
K = .1   # MakeHuman decimetres to metres, times what makes this person their own height
UP = lambda v: np.stack([v[..., 0], -v[..., 2], v[..., 1]], -1) * K   # Y up -> Blender's Z up

def landmarks(body, ends):
    """Points figure.gd needs, in metres with Y up and the face towards +Z."""
    vs = body[sorted({v for f in BASE_FACES['body'] for v, _ in f})] * K
    eyes = np.array([(RIG_J(body, 'eye.L') + RIG_J(body, 'eye.R')) / 2 * K])[0]
    def front(y, x=0., r=.012, sign=1):
        near = vs[(abs(vs[:, 1] - y) < r) & (abs(vs[:, 0] - x) < r * 1.5)]
        return near[np.argmax(near[:, 2] * sign)]
    sh = ends['upper_l'][0][1] * K; hip = ends['thigh_l'][0][1] * K
    out = dict(eyes=eyes, forehead=front(eyes[1] + .045), mouth=front(eyes[1] - .068), chin=front(eyes[1] - .105), chest=front(sh - .09), belly=front(hip + .16),
               back=front(sh - .12, .06, .02, -1), seat=front(hip - .02, .08, .02, -1), crown=vs[np.argmax(vs[:, 1])])
    for S in 'LR':
        across = RIG_J(body, f'finger2-1.{S}') - RIG_J(body, f'finger5-1.{S}')
        along = RIG_J(body, f'finger3-1.{S}') - RIG_J(body, f'wrist.{S}')
        n = np.cross(across, along) * (-1 if S == 'L' else 1); n /= np.linalg.norm(n)
        thumb = RIG_J(body, f'finger1-3.{S}') - RIG_J(body, f'finger3-1.{S}')
        out[f'palm_{S.lower()}'] = n
        out[f'finger_{S.lower()}'] = RIG['joints'] and joint(body, f'finger2-3.{S}') * K
    return {k: [round(float(x), 4) for x in v] for k, v in out.items()}

RIG_J = joint

def build(pid):
    global K
    c = PEOPLE[pid]
    bpy.ops.wm.read_factory_settings(use_empty=True)
    body = body_of(c)
    ground = body[[v for f in BASE_FACES['body'] for v, _ in f]][:, 1].min()
    body[:, 1] -= ground
    K = c['height'] / body[[v for f in BASE_FACES['body'] for v, _ in f]][:, 1].max()
    # skeleton
    J = lambda n, e='head': joint(body, n, e)
    ends = {'hips': (J('spine05'), J('spine04')), 'spine': (J('spine04'), J('spine02')), 'chest': (J('spine02'), J('neck01')), 'neck': (J('neck01'), J('head')), 'head': (J('head'), J('head', 'tail'))}
    for S in 'LR':
        s = S.lower()
        ends.update({f'clav_{s}': (J(f'clavicle.{S}'), J(f'upperarm01.{S}')), f'upper_{s}': (J(f'upperarm01.{S}'), J(f'lowerarm01.{S}')), f'fore_{s}': (J(f'lowerarm01.{S}'), J(f'wrist.{S}')),
                     f'hand_{s}': (J(f'wrist.{S}'), J(f'finger3-1.{S}')), f'thigh_{s}': (J(f'upperleg01.{S}'), J(f'lowerleg01.{S}')), f'shin_{s}': (J(f'lowerleg01.{S}'), J(f'foot.{S}')),
                     f'foot_{s}': (J(f'foot.{S}'), J(f'toe2-1.{S}')), f'toes_{s}': (J(f'toe2-1.{S}'), J(f'toe2-1.{S}', 'tail'))})
    arm = bpy.data.objects.new('Rig', bpy.data.armatures.new('Rig')); bpy.context.collection.objects.link(arm)
    bpy.context.view_layer.objects.active = arm; bpy.ops.object.mode_set(mode='EDIT')
    for b in BONES:
        e = arm.data.edit_bones.new(b); e.head, e.tail = [Vector(UP(np.array(p))) for p in ends[b]]; e.roll = 0
        if PARENT[b]: e.parent = arm.data.edit_bones[PARENT[b]]
    bpy.ops.object.mode_set(mode='OBJECT')
    # shapes, on the whole base mesh; everything worn on the face follows
    moved = {}
    for s, parts in SHAPES.items():
        moved[s] = sum(k * target(f'expression/units/african/{t}') for t, k in parts)
    # a breath in: the ribs and belly move forward and out
    c0 = np.array([0, joint(body, 'spine02')[1], 0])
    def breath(v):
        y = (v[:, 1] - c0[1]) * K; k = np.exp(-((y - .02) / .17) ** 2) * np.clip(1 - (abs(v[:, 0]) * K / .19) ** 4, 0, 1)
        front = np.clip((v[:, 2] - joint(body, 'spine02')[2]) * K / .10 + .5, 0, 1)
        return np.stack([np.sign(v[:, 0]) * k * .15 * np.minimum(abs(v[:, 0]) * K / .12, 1), k * .1 * front, k * front], 1) * .018 / K
    def wear(kind, name, part, ratio=1.0, shapes=False, cut=None):
        p = proxy(kind, name); v = fit(p, body)
        if pid == 'rebecca' and part == 'cloth':   # the skirt comes down to just below the knee
            hip, knee = joint(body, 'upperleg01.L')[1], joint(body, 'lowerleg01.L')[1]
            low = v[:, 1] < hip; k = (hip - v[:, 1]) / (hip - v[:, 1].min())
            v[low, 1] = hip - (k * (hip - knee + .45))[low]; v[low, 0] *= (1 + .10 * k)[low]; v[low, 2] *= (1 + .22 * k)[low]
        sk = (SKIN[p['ref']] * np.clip(p['w'], 0, None)[..., None]).sum(1); sk /= np.maximum(sk.sum(1, keepdims=True), 1e-6)
        faces = [f for f in p['faces'] if cut is None or cut(v[[i for i, _ in f]].mean(0), p['uv'][[t for _, t in f]].mean(0), sk[[i for i, _ in f]].mean(0))]
        d = {s: UP(fit(p, body + m) - v) for s, m in moved.items()} if shapes else ({'breath': UP(breath(v))} if part == 'cloth' else None)
        mesh(part, UP(v), faces, p['uv'], sk, d, arm, ratio); return p
    hidden = np.zeros(len(BASE), bool)
    # sleeves of the uniform stop above the elbow (bare below the elbows)
    elbow = min(abs(ends['fore_l'][0][0]), abs(ends['fore_r'][0][0]))
    fore = [BONES.index('fore_l'), BONES.index('fore_r'), BONES.index('hand_l'), BONES.index('hand_r')]
    cut = (lambda v, uv, sk: sk[fore].sum() < .3) if pid == 'rebecca' else None
    p = wear('clothes', c['cloth'], 'cloth', .6, cut=cut)
    hide = p['hide'].copy()
    if cut is not None: hide &= ~(SKIN[:, fore].sum(1) > .12)
    hidden |= hide
    cloth_picture(pid, c, p)
    if c['shoes']: hidden |= wear('clothes', c['shoes'], 'shoes', .45)['hide']
    faces = [f for f in BASE_FACES['body'] if not all(hidden[v] for v, _ in f)]
    headb = [BONES.index('head'), BONES.index('neck')]
    is_head = lambda f: SKIN[[v for v, _ in f]][:, headb[0]].mean() > .02
    d = {s: UP(m) for s, m in moved.items()}
    mesh('skin', UP(body), [f for f in faces if is_head(f)], BASE_UV, SKIN, d, arm)
    mesh('skin_body', UP(body), [f for f in faces if not is_head(f)], BASE_UV, SKIN, None, arm, .55)
    INFO[pid] = landmarks(body, ends)
    wear('eyes', 'HighPolyEyes', 'eyes', .5, cut=lambda v, uv, sk: not (uv[0] > .84 and uv[1] < .16))   # without the clear outer layer
    wear('eyebrows', c['brow'], 'brows', shapes=True)
    wear('eyelashes', 'eyelashes02', 'lashes', shapes=True)
    wear('teeth', 'Teeth_Base', 'teeth', .16)
    if c['hair'] == 'ponytail01': wear('hair', c['hair'], 'hair', .6)
    if pid == 'rebecca': cap_and_bun(body, ends, arm)
    skin_picture(pid, c)
    tris = sum(sum(len(p.vertices) - 2 for p in o.data.polygons) for o in bpy.data.objects if o.type == 'MESH')
    bpy.ops.export_scene.gltf(filepath=f'{OUT}/{pid}.glb', export_format='GLB', export_materials='PLACEHOLDER', export_animations=False, export_yup=True,
                              export_morph_normal=False, export_skins=True, export_def_bones=False, export_all_influences=False)
    print('>', pid, 'height %.2f' % (UP(body)[[v for f in BASE_FACES['body'] for v, _ in f]][:, 2].max()), 'triangles', tris, os.path.getsize(f'{OUT}/{pid}.glb') // 1024, 'KB')

def cap_and_bun(body, ends, arm):
    """Sister Rebecca's bun and her white cap, shaped to her own head."""
    import bmesh
    head = UP(body[[i for i in {v for f in BASE_FACES['body'] for v, _ in f} if SKIN[i, BONES.index('head')] > .9]])
    top, back = head[:, 2].max(), head[:, 1].max(); mid = head[head[:, 2] > top - .1]
    cy = (mid[:, 1].min() + mid[:, 1].max()) / 2
    def rigid(name, bm, uvscale=6):
        me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free()
        uv = me.uv_layers.new(name='UVMap')
        for l in me.loops: v = me.vertices[l.vertex_index].co; uv.data[l.index].uv = ((v.x + v.y) * uvscale, v.z * uvscale)
        ob = bpy.data.objects.new(name, me); bpy.context.collection.objects.link(ob); me.shade_smooth()
        g = ob.vertex_groups.new(name='head'); g.add(range(len(me.vertices)), 1, 'REPLACE')
        me.materials.append(bpy.data.materials.new(name)); ob.parent = arm; ob.modifiers.new('a', 'ARMATURE').object = arm
    bm = bmesh.new(); bmesh.ops.create_uvsphere(bm, u_segments=20, v_segments=12, radius=1)
    for v in bm.verts:
        r = 1 + .05 * np.sin(np.arctan2(v.co.x, v.co.z) * 5 + v.co.y * 4)
        v.co = Vector((v.co.x * .046 * r, back + .012 + v.co.y * .036, top - .085 + v.co.z * .043 * r))
    rigid('bun', bm)
    bm = bmesh.new(); n = 24; rings = []
    for z, w, d, y in [(-.022, .062, .040, .016), (.004, .070, .043, .018), (.024, .066, .038, .024), (.029, .054, .028, .028)]:
        ring = []
        for i in range(n):
            t = 2 * np.pi * i / n; e = .55
            ring.append(bm.verts.new((np.sign(np.cos(t)) * abs(np.cos(t)) ** e * w, cy - .01 + y + np.sign(np.sin(t)) * abs(np.sin(t)) ** e * d, top - .014 + z + .010 * (np.sin(t) < 0))))
        rings.append(ring)
    for a, b in zip(rings, rings[1:]):
        for i in range(n): bm.faces.new((a[i], a[(i + 1) % n], b[(i + 1) % n], b[i]))
    bm.faces.new(rings[-1]); rigid('cap', bm)

if __name__ == '__main__':
    who = sys.argv[1:] or list(PEOPLE)
    if len(who) == len(PEOPLE) or 'shared' in who: shared_pictures()
    for pid in who:
        if pid != 'shared': build(pid)
    import fcntl
    lock = open(f'{tempfile.gettempdir()}/golden-hour-people.lock', 'w'); fcntl.flock(lock, fcntl.LOCK_EX)   # several may be built at once
    path = f'{OUT}/people.json'; old = json.load(open(path)) if os.path.exists(path) else {}
    json.dump({**old, **INFO}, open(path, 'w'), indent=1)
