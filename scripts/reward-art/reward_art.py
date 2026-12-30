# The reward pictures (streak freezes, boosts, coins, quests), modelled and rendered in Blender.
# How to run it and what each name is: README.md beside this file.
import bpy,sys,math,os,numpy as np,random
from mathutils import Vector
from skimage import measure
from scipy.ndimage import distance_transform_edt,gaussian_filter
from matplotlib.path import Path as MP
FONT=os.environ.get('RFONT')
LOGO=os.path.join(os.path.dirname(os.path.realpath(__file__)),'..','..','assets','images','')
def bez(s):
    t=s.replace('C',' C ').replace('M',' M ').replace('Z','').replace('L',' L ').split();i=0;pts=[];cmd=None
    while i<len(t):
        if t[i] in 'MCL': cmd=t[i];i+=1;continue
        if cmd in 'ML': pts.append((float(t[i]),float(t[i+1])));i+=2
        else:
            v=[float(x) for x in t[i:i+6]];i+=6;p0=np.array(pts[-1]);a,b,c=[np.array(v[k:k+2]) for k in(0,2,4)]
            for u in np.linspace(0,1,24)[1:]: pts.append(tuple((1-u)**3*p0+3*(1-u)**2*u*a+3*(1-u)*u*u*b+u**3*c))
    return np.array(pts)
OUT=bez('M53 4 C57 23 88 40 88 72 C88 96 71 112 50 112 C29 112 12 96 12 72 C12 56 22 46 27 31 C31 43 38 49 43 44 C39 31 43 15 53 4Z')
INN=bez('M51 56 C56 67 68 74 68 89 C68 101 60 108 50 108 C40 108 32 101 32 89 C32 76 45 69 51 56Z')
def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True);s=bpy.context.scene
    s.render.engine='CYCLES';c=s.cycles;c.device='CPU';c.samples=int(os.environ.get('SPP','96'));c.use_denoising=True
    c.max_bounces=14;c.transmission_bounces=12;c.transparent_max_bounces=16;c.film_transparent_glass=True;c.sample_clamp_indirect=4
    s.render.film_transparent=True;R=int(os.environ.get('RES','512'));s.render.resolution_x=R;s.render.resolution_y=R
    s.view_settings.view_transform='Khronos PBR Neutral';s.view_settings.look='None';s.view_settings.exposure=float(os.environ.get('EXPO','.08'))
    w=bpy.data.worlds.new('w');s.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=(.8,.88,1,1);w.node_tree.nodes['Background'].inputs[1].default_value=.55
    def area(loc,size,e,col,sy=None):
        l=bpy.data.lights.new('a','AREA');l.size=size;l.energy=e;l.color=col
        if sy:l.shape='RECTANGLE';l.size_y=sy
        o=bpy.data.objects.new('a',l);s.collection.objects.link(o);o.location=loc
        o.rotation_euler=(Vector((0,0,0))-Vector(loc)).to_track_quat('-Z','Y').to_euler()
    area((-3.6,-3.4,2.6),.9,210,(1,.97,.93),4.5);area((4.2,-2.2,1.0),.5,95,(.72,.85,1),4.5);area((0,-2.5,5),3,150,(1,1,1));area((1.8,4,3.2),3,330,(.8,.9,1));area((-3,3.2,.5),1.2,120,(1,.86,.7),4)
    cam=bpy.data.cameras.new('c');cam.lens=85;o=bpy.data.objects.new('c',cam);s.collection.objects.link(o);o.location=(.85,-7.7,1.6)
    o.rotation_euler=(Vector((0,0,0))-o.location).to_track_quat('-Z','Y').to_euler();s.camera=o
def mat(name,col=(1,1,1),rough=.35,metal=0,trans=0,emit=None,es=0,coat=0,sss=0,alpha=1,ior=1.45):
    m=bpy.data.materials.new(name);m.use_nodes=True;b=m.node_tree.nodes['Principled BSDF'];I=b.inputs
    I['Base Color'].default_value=(*col,1);I['Roughness'].default_value=rough;I['Metallic'].default_value=metal;I['Transmission Weight'].default_value=trans;I['IOR'].default_value=ior
    I['Coat Weight'].default_value=coat;I['Coat Roughness'].default_value=.08;I['Subsurface Weight'].default_value=sss;I['Subsurface Scale'].default_value=.15;I['Alpha'].default_value=alpha
    if emit: I['Emission Color'].default_value=(*emit,1);I['Emission Strength'].default_value=es
    return m
def lin(h):
    h=h.lstrip('#');return tuple(((int(h[i:i+2],16)/255+.055)/1.055)**2.4 if int(h[i:i+2],16)>10 else int(h[i:i+2],16)/3294 for i in(0,2,4))
def obj(name,v,f,m,smooth=True):
    me=bpy.data.meshes.new(name);me.from_pydata([tuple(map(float,x)) for x in v],[],[tuple(map(int,x)) for x in f]);me.update()
    o=bpy.data.objects.new(name,me);bpy.context.scene.collection.objects.link(o);me.materials.append(m)
    if smooth:
        for p in me.polygons:p.use_smooth=True
    return o
def inflate(poly,H,R,m,name='i',n=150,flip=True,soft=1.2):
    lo=poly.min(0)-4;hi=poly.max(0)+4;st=max(hi-lo)/n;xs=np.arange(lo[0],hi[0],st);ys=np.arange(lo[1],hi[1],st)
    X,Y=np.meshgrid(xs,ys,indexing='ij');ins=MP(poly).contains_points(np.c_[X.ravel(),Y.ravel()]).reshape(X.shape)
    d=(distance_transform_edt(ins)-distance_transform_edt(~ins))*st;d=gaussian_filter(d,soft)
    zs=np.linspace(-H*1.15,H*1.15,56);q=np.clip(1-d/R,0,None)**2
    F=q[:,:,None]+(zs[None,None,:]/H)**2-1
    v,f,_,_=measure.marching_cubes(F,0);v=np.c_[xs[0]+v[:,0]*st,ys[0]+v[:,1]*st,zs[0]+v[:,2]*(zs[1]-zs[0])]
    return obj(name,np.c_[v[:,0],v[:,2],-v[:,1] if flip else v[:,1]],f,m)
def gradmat(name,stops,z0,z1,emit=.35,rough=.22,grey=False,cut=None):
    m=mat(name,rough=rough,coat=.7,sss=.12);nt=m.node_tree;b=nt.nodes['Principled BSDF'];tc=nt.nodes.new('ShaderNodeNewGeometry');sp=nt.nodes.new('ShaderNodeSeparateXYZ');mr=nt.nodes.new('ShaderNodeMapRange');cr=nt.nodes.new('ShaderNodeValToRGB')
    mr.inputs[1].default_value=z0;mr.inputs[2].default_value=z1;nt.links.new(tc.outputs['Position'],sp.inputs[0]);nt.links.new(sp.outputs[2],mr.inputs[0]);nt.links.new(mr.outputs[0],cr.inputs[0])
    e=cr.color_ramp.elements
    while len(e)<len(stops):e.new(.5)
    for k,(p,c) in enumerate(stops):e[k].position=p;e[k].color=(*lin(c),1)
    nt.links.new(cr.outputs[0],b.inputs['Base Color']);nt.links.new(cr.outputs[0],b.inputs['Emission Color']);b.inputs['Emission Strength'].default_value=emit
    return m
def sdf(poly,x,y,sc=4):
    from scipy.ndimage import map_coordinates
    g=np.arange(-20,140,1/sc);X,Y=np.meshgrid(g,g,indexing='ij');ins=MP(poly).contains_points(np.c_[X.ravel(),Y.ravel()]).reshape(X.shape)
    d=(distance_transform_edt(ins)-distance_transform_edt(~ins))/sc;return map_coordinates(d,[(x+20)*sc,(y+20)*sc],order=1)
def ramp(nt,stops,src):
    cr=nt.nodes.new('ShaderNodeValToRGB');cr.color_ramp.interpolation='EASE';e=cr.color_ramp.elements
    while len(e)<len(stops):e.new(.5)
    for k,(p,c) in enumerate(stops):e[k].position=p;e[k].color=(*lin(c),1)
    nt.links.new(src,cr.inputs[0]);return cr.outputs[0]
def flame(cx,cz,s,mode='lit',y=0,emit=.55):
    k=s/108;m=mat('fire',rough=.24,coat=.6,sss=.3);nt=m.node_tree;b=nt.nodes['Principled BSDF'];b.inputs['Subsurface Radius'].default_value=(1,.35,.1)
    o=inflate(OUT,17,20,m,n=230,soft=2.6);sm=o.modifiers.new('s','SMOOTH');sm.factor=.5;sm.iterations=6;v=np.array([p.co for p in o.data.vertices]);x,yy=v[:,0],-v[:,2]
    di=sdf(INN,x,yy);do=np.clip(sdf(OUT,x,yy),0,20);front=1/(1+np.exp(np.clip(v[:,1],-14,14)/2.5))
    heat=.06+.34*(do/20)**.8+.62*front/(1+np.exp(-(di+2.5)/3.2))+.1*np.clip((60-yy)/60,0,1)
    a=o.data.attributes.new('heat','FLOAT','POINT');a.data.foreach_set('value',np.clip(heat,0,1).astype('f4'))
    at=nt.nodes.new('ShaderNodeAttribute');at.attribute_name='heat';h=at.outputs['Fac']
    c=ramp(nt,[(0,'#E23A00'),(.2,'#F45A00'),(.42,'#FF8A00'),(.62,'#FFB400'),(.82,'#FFE14D'),(1,'#FFFBE0')],h)
    st=nt.nodes.new('ShaderNodeMapRange');st.inputs[3].default_value=emit*.35;st.inputs[4].default_value=emit*1.6;nt.links.new(h,st.inputs[0]);es=st.outputs[0]
    if mode=='half':
        g=ramp(nt,[(0,'#3E475C'),(.35,'#6F7A92'),(1,'#A7B0C2')],h);geo=nt.nodes.new('ShaderNodeNewGeometry');sp=nt.nodes.new('ShaderNodeSeparateXYZ');nt.links.new(geo.outputs['Position'],sp.inputs[0])
        no=nt.nodes.new('ShaderNodeTexNoise');no.inputs['Scale'].default_value=2.2;ad=nt.nodes.new('ShaderNodeMath');ad.operation='MULTIPLY_ADD';ad.inputs[1].default_value=.5;nt.links.new(no.outputs[0],ad.inputs[0]);nt.links.new(sp.outputs[2],ad.inputs[2])
        mr=nt.nodes.new('ShaderNodeMapRange');mr.inputs[1].default_value=cz+.34;mr.inputs[2].default_value=cz+.5;nt.links.new(ad.outputs[0],mr.inputs[0])
        mx=nt.nodes.new('ShaderNodeMix');mx.data_type='RGBA';nt.links.new(mr.outputs[0],mx.inputs[0]);nt.links.new(c,mx.inputs[6]);nt.links.new(g,mx.inputs[7]);c=mx.outputs[2]
        mu=nt.nodes.new('ShaderNodeMapRange');mu.inputs[3].default_value=1;mu.inputs[4].default_value=.05;nt.links.new(mr.outputs[0],mu.inputs[0]);pr=nt.nodes.new('ShaderNodeMath');pr.operation='MULTIPLY';nt.links.new(mu.outputs[0],pr.inputs[0]);nt.links.new(es,pr.inputs[1]);es=pr.outputs[0]
    nt.links.new(c,b.inputs['Base Color']);nt.links.new(c,b.inputs['Emission Color']);nt.links.new(es,b.inputs['Emission Strength'])
    o.scale=(k,k,k);o.location=(cx-50*k,y,cz+58*k)
    l=bpy.data.lights.new('fl','POINT');l.energy=9*s;l.color=(1,.5,.16);l.shadow_soft_size=.3;p=bpy.data.objects.new('fl',l);bpy.context.scene.collection.objects.link(p);p.location=(cx,y-.8,cz-.1*s)
    return o,o
def lathe(prof,m,name='l',n=128,jag=None):
    v=[];f=[]
    for j,(r,z) in enumerate(prof):
        for i in range(n):
            a=2*math.pi*i/n;zz=z
            if jag and z>jag[0]: zz=jag[0]+(z-jag[0])*jag[1](a)
            v.append((r*math.cos(a),r*math.sin(a),zz))
    for j in range(len(prof)-1):
        for i in range(n):f.append((j*n+i,j*n+(i+1)%n,(j+1)*n+(i+1)%n,(j+1)*n+i))
    return obj(name,v,f,m)
def bevel(o,w=.03,s=4):
    b=o.modifiers.new('b','BEVEL');b.width=w;b.segments=s;b.limit_method='ANGLE'
    for p in o.data.polygons:p.use_smooth=True
    return o
def cube(loc,sc,m,rot=(0,0,0),w=.03):
    bpy.ops.mesh.primitive_cube_add(size=1,location=loc,rotation=rot);o=bpy.context.object;o.scale=sc;bpy.ops.object.transform_apply(location=False,rotation=False);o.data.materials.append(m);return bevel(o,w)
def tube(pts,r,m,cyc=False,poly=False):
    c=bpy.data.curves.new('t','CURVE');c.dimensions='3D';c.bevel_depth=r;c.bevel_resolution=8;c.use_fill_caps=True
    s=c.splines.new('POLY' if poly else 'BEZIER')
    if poly:
        s.points.add(len(pts)-1)
        for p,q in zip(s.points,pts):p.co=(*q,1)
    else:
        s.bezier_points.add(len(pts)-1)
        for p,q in zip(s.bezier_points,pts):p.co=q;p.handle_left_type=p.handle_right_type='AUTO'
    s.use_cyclic_u=cyc;o=bpy.data.objects.new('t',c);bpy.context.scene.collection.objects.link(o);c.materials.append(m);return o
def text(t,loc,size,m,rot=(math.pi/2,0,0),ex=.012):
    c=bpy.data.curves.new('x','FONT');c.body=t;c.size=size;c.align_x='CENTER';c.align_y='CENTER';c.extrude=ex;c.bevel_depth=.004
    if FONT:c.font=bpy.data.fonts.load(FONT)
    o=bpy.data.objects.new('x',c);bpy.context.scene.collection.objects.link(o);o.location=loc;o.rotation_euler=rot;c.materials.append(m);return o
def ice(loc,r,m,seed):
    random.seed(seed);bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=2,radius=r,location=loc);o=bpy.context.object
    for v in o.data.vertices:v.co*=random.uniform(.78,1.1)
    o.rotation_euler=[random.uniform(0,3) for _ in range(3)];o.data.materials.append(m);d=o.modifiers.new('d','DECIMATE');d.ratio=.45;return o
def clear(name,col,lo=.06,hi=.85,es=.25,ex=.45):
    m=mat(name,col,.06,coat=1,emit=col,es=es);nt=m.node_tree;lw=nt.nodes.new('ShaderNodeLayerWeight');lw.inputs[0].default_value=ex;mr=nt.nodes.new('ShaderNodeMapRange');mr.inputs[3].default_value=lo;mr.inputs[4].default_value=hi
    nt.links.new(lw.outputs['Facing'],mr.inputs[0]);nt.links.new(mr.outputs[0],nt.nodes['Principled BSDF'].inputs['Alpha']);return m
ICE=lambda:mat('ice',(.5,.83,1),.15,coat=1,sss=.3,emit=(.35,.72,1),es=.18)
def frost(m,scale=9,amt=.35):
    nt=m.node_tree;n=nt.nodes.new('ShaderNodeTexNoise');n.inputs['Scale'].default_value=scale;n.inputs['Detail'].default_value=8;b=nt.nodes.new('ShaderNodeBump');b.inputs['Strength'].default_value=amt;b.inputs['Distance'].default_value=.02
    nt.links.new(n.outputs[0],b.inputs['Height']);nt.links.new(b.outputs[0],nt.nodes['Principled BSDF'].inputs['Normal']);return m
def vial(mode):
    R=.56;t=.045;bot=-1.18;top=.72
    def shell(r,b):
        p=[(0.001,b)]+[(r*math.sin(a)**.75,b+.34-.34*math.cos(a)) for a in np.linspace(.12,math.pi/2,16)];return p
    empty=mode=='empty';used=mode=='used'
    g=clear('glass',(.2,.6,1) if not empty else (.55,.62,.74),.05 if not empty else .1,.8 if not empty else .6)
    jag=None;T=top
    if used:
        T=.12;hs=[.95,.2,.7,.1,.85,.3,1,.15,.6,.25];jag=(-.45,lambda a:.35+.75*np.interp((a/(2*math.pi)*10)%10,range(11),hs+hs[:1]))
    outer=shell(R,bot)+[(R,z) for z in np.linspace(bot+.4,T,24)];inner=shell(R-t,bot+t)+[(R-t,z) for z in np.linspace(bot+.4,T,24)]
    if used:inner=[(R-t*.5,T)]
    lathe(outer+inner[::-1],g,jag=jag)
    if not used:
        cm=mat('cap',lin('#1766D6') if not empty else lin('#9AA5B8'),.3,coat=.6)
        n=144;v=[];f=[];prof=[(.0,.64),(.66,.64),(.7,.68),(.7,1.02),(.66,1.08),(0,1.08)]
        for r,z in prof:
            for i in range(n):
                a=2*math.pi*i/n;rr=r*(1+(.022*max(-1,min(1,2.2*math.cos(a*24))) if r>.69 else 0));v.append((rr*math.cos(a),rr*math.sin(a),z))
        for j in range(5):
            for i in range(n):f.append((j*n+i,j*n+(i+1)%n,(j+1)*n+(i+1)%n,(j+1)*n+i))
        bevel(obj('cap',v,f,cm),.015,3)
        lathe([(.585,.55),(.62,.56),(.62,.64),(.585,.65)],cm)
    im=frost(ICE())
    if mode!='empty':
        for k,(x,y,z,r) in enumerate([(-.26,-.12,-.9,.2),(.22,-.18,-.92,.2),(0,.2,-.88,.24),(.02,-.24,-1,.17),(-.18,.18,-.7,.17),(.27,.12,-.7,.16),(-.34,-.04,-.66,.11),(.33,-.1,-.7,.11)]):ice((x,y,z),r,im,k)
        # frost band low on the glass
        fm=mat('fr',(.85,.95,1),.6,alpha=.2);lathe([(R+.004,z) for z in np.linspace(-.86,-.42,8)],fm,jag=(-.7,lambda a:.7+.5*math.sin(a*5)+.25*math.sin(a*11)))
    wm=mat('print',(1,1,1) if not empty else lin('#8D98AC'),.5)
    if not used:
        for j,z in enumerate(np.linspace(-.72,.3,9)):
            w=.17 if j%2==0 else .1;a=np.linspace(math.radians(-38),math.radians(-38)+w/.56,8)
            tube([((R+.006)*math.cos(q),(R+.006)*math.sin(q),z) for q in a],.011,wm,poly=True)
    lathe([(R-t-.002,T-.004),(R-t/2,T+.02),(R+.004,T-.004)],g) if used is False else None
    if mode=='full':flame(0,-.1,1.1,emit=.75)
    if used:
        sg=mat('sg',(.35,.74,1),.08,alpha=.8,coat=1,emit=(.3,.7,1),es=.25);flame(0,.42,1.4,emit=.6);random.seed(4)
        for k,(x,z,s) in enumerate([(-.95,.35,.17),(.95,.5,.18),(-.82,-.15,.11),(.9,-.05,.12),(-.62,.85,.1),(.68,1.0,.09)]):
            a=random.uniform(0,6);T3=[(s*1.35*q*math.cos(a+w),0,s*1.35*q*math.sin(a+w)) for w,q in((0,1.15),(2.3,.8),(3.9,1))];o=obj('sh',[(p[0],-.035,p[2]) for p in T3]+[(p[0],.035,p[2]) for p in T3],[(0,1,2),(5,4,3),(0,3,4,1),(1,4,5,2),(2,5,3,0)],sg,False);o.location=(x,-.1,z);o.rotation_euler=(.35,0,random.uniform(-.7,.7));bevel(o,.012,2)
    if empty:
        tm=mat('gh',lin('#AEB8C9'),.5,alpha=.75);k=1.05/108;p=OUT[::1];tube([((x-50)*k,-.05,-.12-(y-58)*k) for x,y in p],.022,tm,cyc=True,poly=True)
def rr(W,H,r,n=14):
    p=[]
    for cx,cy,a0 in[(W-r,r,-90),(W-r,H-r,0),(r,H-r,90),(r,r,180)]:
        for a in np.linspace(a0,a0+90,n):p.append((cx+r*math.cos(math.radians(a)),cy+r*math.sin(math.radians(a))))
    return np.array(p)
def plate(poly,th,m,hole=None):
    c=bpy.data.curves.new('p','CURVE');c.dimensions='2D';c.fill_mode='BOTH';c.extrude=th;c.bevel_depth=th*.8
    for q in [poly]+([hole] if hole is not None else []):
        sp=c.splines.new('POLY');sp.points.add(len(q)-1);sp.use_cyclic_u=True
        for a,b in zip(sp.points,q):a.co=(b[0],b[1],0,1)
    o=bpy.data.objects.new('p',c);bpy.context.scene.collection.objects.link(o);c.materials.append(m);return o
def drip(label,c1,c2,level):
    W,H=72,92;k=1.72/92;film=clear('film',(.74,.86,1),.02,.6,.08)
    def place(o,y=0,rot=False):
        o.scale=(k,k,k);o.location=(-W/2*k,y,1.02)
        if rot:o.rotation_euler=(-math.pi/2,0,0)
        return o
    seam=mat('seam',(.8,.9,1),.18,coat=1,alpha=.62,emit=(.6,.78,1),es=.12);th=np.linspace(0,2*math.pi,24,endpoint=False)
    place(plate(rr(W,H,9),.35,seam,np.c_[W/2+7*np.cos(th),7+3.2*np.sin(th)]),rot=True)
    P=rr(W-10,H-20,13)+[5,15];o=place(inflate(P,15,24,film,n=150))
    top=20+(1-level)*62;xs=P[:,0];c=P.mean(0);L=(P-c)*.95+c;wv=lambda x:top+1.1*math.sin(x/7)
    q=[];n=len(L)
    for i in range(n):
        a,b=L[i],L[(i+1)%n]
        for u in np.linspace(0,1,14,endpoint=False):q.append(a+(b-a)*u)
    L=np.array([(x,max(y,wv(x))) for x,y in q])
    lm=gradmat('liq',[(0,c2),(1,c1)],-.75,.75,.28,.1);place(inflate(L,13,22,lm,n=150,soft=.9))
    steel=mat('st',(.78,.8,.84),.18,1);col=mat('col',lin(c2),.25,coat=.8)
    tube([(0,0,.84),(.0,-.08,.9),(0,-.05,1.12),(.13,0,1.22),(.12,0,1.4),(-.03,0,1.46),(-.14,0,1.36)],.034,steel)
    # printed scale
    wm=mat('pr',(1,1,1),.5,emit=(1,1,1),es=.15)
    for j in range(7):
        z=.52-j*.155;w=.15 if j%2==0 else .09;cube((.56-w/2,-.215,z),(w,.012,.02),wm,w=.004)
    # ports, chamber and drop
    lathe([(0,-.8),(.075,-.8),(.075,-.6),(0,-.6)],col).location=(-.26,0,0);lathe([(0,-.88),(.05,-.88),(.05,-.78),(0,-.78)],mat('pc',(.92,.95,1),.3,coat=.5)).location=(-.26,0,0)
    lathe([(0,-.84),(.1,-.84),(.1,-.6),(0,-.6)],col);lathe([(.001,-1.16),(.06,-1.15),(.125,-1.08),(.125,-.84),(0,-.84)],clear('ch',lin(c1),.2,.85,.2))
    lathe([(.001,-1.13),(.06,-1.12),(.105,-1.07),(.105,-1.0),(0,-1.0)],lm)
    dm=mat('dr',lin(c1),.06,coat=1,emit=lin(c1),es=.3);t=bez('M10 0 C14 8 17 11 17 15 C17 19 14 21 10 21 C6 21 3 19 3 15 C3 11 6 8 10 0Z');o=inflate(t,6,7,dm,n=60,soft=.6);k2=.0125;o.scale=(k2,)*3;o.location=(-10*k2,0,-1.2)
    lb=mat('lab',(1,1,1),.4);pl=plate(rr(44,28,4),.5,lb);pl.scale=(k,k,k);pl.rotation_euler=(math.pi/2,0,0);pl.location=(-24*k-.04,-.31,-.26);text(label,(-.08,-.335,.0),.42 if len(label)<3 else .3,mat('ink',lin('#0A1F5C'),.35))
    y=mat('bolt',lin('#FFC400'),.14,coat=1,emit=lin('#FFB800'),es=.3);B=np.array([(12,0),(0,20),(9,20),(4,38),(22,14),(12.500,14),(19,0)],float);B=np.array([p for i in range(7) for p in np.linspace(B[i],B[(i+1)%7],10,endpoint=False)])
    o=inflate(B,5,5.5,y,n=110,soft=1);q=.74/38;o.scale=(q,q,q);o.location=(.5,-.42,1.12);o.rotation_euler=(0,.14,.1)
def logo_polys(which):
    im=bpy.data.images.load(LOGO+'grateapex-mark-'+which+'.png');w,h=im.size
    a=np.array(im.pixels[:],dtype='f4').reshape(h,w,4)[:,:,3];a=np.pad(gaussian_filter(a,.7),4);out=[]
    for c in measure.find_contours(a,.5):
        ar=abs(np.dot(c[:,0],np.roll(c[:,1],1))-np.dot(c[:,1],np.roll(c[:,0],1)))/2
        if ar<60:continue
        c=measure.approximate_polygon(c,.35)[:-1];out.append(np.c_[c[:,1]-4,c[:,0]-4])
    return out,w,h
def mark(m1,m2,width,z,th):
    r=[]
    for which,m,dz in(('letters',m1,0),('gold',m2,th*.5)):
        P,w,h=logo_polys(which);c=bpy.data.curves.new('mk','CURVE');c.dimensions='2D';c.fill_mode='BOTH';k=width/w;c.extrude=th;c.bevel_depth=th*.45;c.bevel_resolution=3
        for q in P:
            sp=c.splines.new('POLY');sp.points.add(len(q)-1);sp.use_cyclic_u=True
            for a,b in zip(sp.points,q):a.co=((b[0]-w/2)*k,(b[1]-h/2)*k,0,1)
        o=bpy.data.objects.new('mk',c);bpy.context.scene.collection.objects.link(o);c.materials.append(m);o.location=(0,0,z+dz);r.append(o)
    return r
def coin(loc,rot,r=.3,small=False):
    g=mat('gold',lin('#FFC21A'),.24,1);face=frost(mat('face',lin('#FFB000'),.38,.85),60,.12);hi=mat('hi',lin('#FFF0A8'),.16,.35,coat=1,emit=lin('#FFD84A'),es=.25);nv=mat('nv',lin('#0A1F5C'),.28,coat=.9)
    e=bpy.data.objects.new('e',None);bpy.context.scene.collection.objects.link(e)
    prof=[(0,-.07),(.9,-.07),(.96,-.055),(1.0,-.035),(1.0,.035),(.96,.055),(.9,.075),(.86,.07),(.835,.035),(0,.035)];n=720;v=[];f=[]
    for q,z in prof:
        for i in range(n):
            a=2*math.pi*i/n;rr=q*(1+(.006*math.sin(a*72) if q==1.0 else 0));v.append((r*rr*math.cos(a),r*rr*math.sin(a),r*1.35*z))
    for jx in range(len(prof)-1):
        for i in range(n):f.append((jx*n+i,jx*n+(i+1)%n,(jx+1)*n+(i+1)%n,(jx+1)*n+i))
    b=obj('coin',v,f,g);b.data.materials.append(face)
    for p in list(b.data.polygons)[-n:]:p.material_index=1
    b.parent=e
    # a ring of beads inside the rim, as on a minted coin
    for i in range(0 if small else 44):
        a=2*math.pi*i/44;bpy.ops.mesh.primitive_uv_sphere_add(segments=10,ring_count=6,radius=r*.019,location=(r*.775*math.cos(a),r*.775*math.sin(a),r*.05));o=bpy.context.object;o.data.materials.append(g);o.parent=e
        for p in o.data.polygons:p.use_smooth=True
    for o in mark(nv,hi,r*(1.42 if small else 1.2),r*.062,r*(.036 if small else .028)):o.parent=e;o.location.y-=r*.01
    e.location=loc;e.rotation_euler=rot;return e
def bag(open_):
    le=frost(mat('lea',lin('#1B43C4'),.36,coat=.35),38,.32);dk=frost(mat('dk',lin('#0B1F63'),.4,coat=.3),38,.3);br=mat('br',lin('#F4AE17'),.16,1)
    def body(z0,z1,wx0,wy0,wx1,wy1,m,n=20):
        v=[];f=[];N=80
        for j in range(n+1):
            u=j/n;b=.05*math.sin(math.pi*u);wx=wx0+(wx1-wx0)*u+b;wy=wy0+(wy1-wy0)*u+b*1.6;z=z0+(z1-z0)*u
            for i in range(N):
                a=2*math.pi*i/N;c,s=math.cos(a),math.sin(a);p=.32;v.append((wx*math.copysign(abs(c)**p,c),wy*math.copysign(abs(s)**p,s),z))
        for j in range(n):
            for i in range(N):f.append((j*N+i,j*N+(i+1)%N,(j+1)*N+(i+1)%N,(j+1)*N+i))
        f.append(tuple(range(N))[::-1]);
        if not open_ or m is dk:f.append(tuple(n*N+i for i in range(N)))
        return bevel(obj('b',v,f,m),.04,4)
    body(-1.0,.18,1.08,.5,.98,.42,le);cube((0,0,-.98),(2.2,1.06,.1),dk,w=.05)
    if not open_:
        body(.18,.62,.98,.42,.84,.1,le);cube((0,0,.64),(1.76,.2,.09),br,w=.03);cube((0,-.13,.6),(.26,.1,.2),br,w=.03)
        tube([(-.42,0,.66),(-.4,0,.98),(-.2,0,1.12),(.2,0,1.12),(.4,0,.98),(.42,0,.66)],.06,dk)
        for x in(-.42,.42):lathe([(0,0),(.09,0),(.09,.06),(0,.06)],br).location=(x,0,.68)
    else:
        for sgn in(-1,1):
            tube([(-.96,sgn*.1,.2),(-.9,sgn*.42,.24),(0,sgn*.48,.26),(.9,sgn*.42,.24),(.96,sgn*.1,.2)],.05,br)
        body(-.2,-.02,.9,.36,.9,.36,dk)
        random.seed(2)
        for x,y,z,rx,rz,r in[(-.6,.05,.2,1.0,.4,.3),(.58,.05,.22,1.1,-.5,.3),(-.05,.12,.3,1.0,0,.32),(-.33,-.08,.42,1.2,.25,.3),(.32,-.05,.45,1.15,-.25,.3),(0,-.08,.7,1.3,.1,.34),(.62,-.18,.12,.9,-.2,.27),(-.66,-.18,.12,.9,.3,.27)]:coin((x,y,z),(rx,.12*x,rz),r)
        tube([(-.42,.44,.3),(-.4,.62,.8),(0,.68,.98),(.4,.62,.8),(.42,.44,.3)],.055,dk)
    th=mat('th',lin('#FFD98A'),.6)
    for z,w in((-.84,.98),(.06,.92)):
        for x in np.arange(-w,w+.01,.085):
            if abs(abs(x)-.7)<.13:continue
            o=tube([(x-.022,-.565 if z<-.5 else -.5,z),(x+.022,-.565 if z<-.5 else -.5,z)],.011,th,poly=True)
    for x in(-.7,.7):cube((x,-.535,-.12),(.2,.07,.72),dk,(-.09,0,0),.03);cube((x,-.6,-.3),(.27,.05,.22),br,(-.09,0,0),.03);cube((x,-.625,-.3),(.13,.04,.09),dk,(-.09,0,0),.015)
    d=lathe([(0,0),(.32,0),(.34,.03),(.32,.06),(0,.06)],mat('w',(1,1,1),.3,coat=.6));d.location=(0,-.51,-.42);d.rotation_euler=(math.pi/2,0,0);flame(0,-.42,.46,y=-.6,emit=.3)
def revive():
    flame(0,.05,2.15,'half',emit=.5);g=mat('ecg',lin('#0FC77F'),.2,coat=.8,emit=lin('#0FC77F'),es=.55)
    P=[(-1.3,-.28),(-.62,-.28),(-.47,-.08),(-.32,-.28),(-.2,-.28),(-.03,.55),(.18,-.8),(.34,-.28),(.6,-.28),(.74,-.06),(.88,-.28),(1.3,-.28)]
    for a,b in zip(P,P[1:]):tube([(a[0],-.55,a[1]),(b[0],-.55,b[1])],.062,g,poly=True)
    for a in P:
        bpy.ops.mesh.primitive_uv_sphere_add(radius=.062,location=(a[0],-.55,a[1]));o=bpy.context.object;o.data.materials.append(g)
        for q in o.data.polygons:q.use_smooth=True
# The coin as a button's picture: larger logo, no beads, brighter, so it reads at 28 pixels.
def small_coin():
    bpy.context.scene.view_settings.exposure+=.42;coin((0,0,0),(math.pi/2-.06,0,-.05),1.22,small=True)
S={'freeze':lambda:vial('full'),'freeze-empty':lambda:vial('empty'),'freeze-used':lambda:vial('used'),'boost-15':lambda:drip('×1.5','#5FE0A4','#0C8F59',.94),'boost-2':lambda:drip('×2','#6CB2FF','#1757D0',.94),'boost-25':lambda:drip('×2.5','#C598FF','#6A2FC8',.94),'boost-3':lambda:drip('×3','#FF9A72','#D42A14',.94),'bag':lambda:bag(False),'bag-open':lambda:bag(True),'revive':revive,'coin':small_coin,'coins':lambda:[coin((-.62,.25,-.42),(math.pi/2-.2,-.12,.35),.72),coin((.66,.2,-.4),(math.pi/2-.2,.14,-.4),.72),coin((0,-.3,.12),(math.pi/2-.14,0,-.08),.88)],'streak':lambda:flame(0,0,2.35,emit=.5)}
def render(pictures,names):
    os.makedirs('out',exist_ok=True)
    for n in names:
        reset();pictures[n]();bpy.context.scene.render.filepath=os.path.abspath(f'out/{n}.png');bpy.ops.render.render(write_still=True)
if __name__=='__main__':render(S,sys.argv[1:])
