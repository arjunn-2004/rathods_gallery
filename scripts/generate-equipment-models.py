"""Original, detailed 3D equipment visualizations. Blender 4.x, no external assets.
Run: blender -b -t 4 --python scripts/generate-equipment-models.py
These are visual approximations, not OEM CAD or dimensionally accurate replicas.
"""
import bpy
import math
import os
import gzip
from mathutils import Vector

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
OUT = os.path.join(ROOT, 'public', 'models')
os.makedirs(OUT, exist_ok=True)

def material(name, color, metallic=0, roughness=.5):
    m=bpy.data.materials.new(name); m.diffuse_color=(*color,1)
    m.use_nodes=True
    p=m.node_tree.nodes.get('Principled BSDF')
    p.inputs['Base Color'].default_value=(*color,1)
    p.inputs['Metallic'].default_value=metallic
    p.inputs['Roughness'].default_value=roughness
    return m

def reset():
    bpy.ops.object.select_all(action='SELECT'); bpy.ops.object.delete(use_global=False)
    for mesh in list(bpy.data.meshes):
        if not mesh.users: bpy.data.meshes.remove(mesh)

# A charcoal anodized finish, grip rubber, brushed alloy and tinted coated glass.
BLACK=material('Graphite anodized finish',(.025,.027,.030),.42,.4)
MID=material('Brushed dark alloy',(.048,.051,.055),.65,.30)
RUBBER=material('Textured rubber',(.018,.019,.021),.04,.86)
TRIM=material('Machined edge',(.16,.17,.18),.86,.25)
GOLD=material('Warm accent',(.53,.31,.11),.8,.37)
GLASS=material('Coated optical glass',(.014,.035,.044),.55,.09)
GLASS.node_tree.nodes.get('Principled BSDF').inputs['Coat Weight'].default_value=.85
GLASS.node_tree.nodes.get('Principled BSDF').inputs['Coat Roughness'].default_value=.06
GLASS2=material('Optical reflection',(.014,.036,.031),.52,.12)
SCREEN=material('Dark display glass',(.007,.017,.024),.28,.13)
WHITE=material('Engraved marks',(.60,.65,.63),.1,.6)
RED=material('Record button',(.45,.021,.014),.45,.35)
def finish(o, m, bevel=0, smooth=False):
    o.data.materials.append(m)
    if bevel:
        mod=o.modifiers.new('Soft machined edges','BEVEL'); mod.width=bevel; mod.segments=6 if bevel>.035 else 3; mod.harden_normals=True
        mod=o.modifiers.new('Weighted normals','WEIGHTED_NORMAL'); mod.keep_sharp=True; mod.weight=40
    if smooth or bevel:
        for p in o.data.polygons: p.use_smooth=True
    return o

def box(name, loc, dims, mat=BLACK, bevel=.04, rot=None):
    bpy.ops.mesh.primitive_cube_add(size=1,location=loc)
    o=bpy.context.object; o.name=name; o.dimensions=dims
    if rot: o.rotation_euler=rot
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    return finish(o,mat,min(bevel,min(dims)/3),False)

def cyl(name, loc, radius, depth, mat=BLACK, axis='z', bevel=.012, vertices=64):
    bpy.ops.mesh.primitive_cylinder_add(vertices=vertices,radius=radius,depth=depth,location=loc)
    o=bpy.context.object; o.name=name
    if axis=='y': o.rotation_euler[0]=math.pi/2
    elif axis=='x': o.rotation_euler[1]=math.pi/2
    return finish(o,mat,min(bevel,depth/3),True)

def ring(name, loc, radius, thickness, mat=TRIM, axis='z'):
    bpy.ops.mesh.primitive_torus_add(location=loc,major_segments=64,minor_segments=8,major_radius=radius,minor_radius=thickness)
    o=bpy.context.object; o.name=name
    if axis=='y': o.rotation_euler[0]=math.pi/2
    elif axis=='x': o.rotation_euler[1]=math.pi/2
    return finish(o,mat,0,True)

def text(name, content, loc, size, mat=WHITE, rot=(math.pi/2,0,0)):
    bpy.ops.object.text_add(location=loc,rotation=rot)
    o=bpy.context.object; o.name=name; o.data.body=content; o.data.align_x='CENTER'
    o.data.size=size; o.data.extrude=.0002
    bpy.ops.object.convert(target='MESH'); o=bpy.context.object
    return finish(o,mat)

def lathe(name,center,profile,mat=BLACK,axis='z',n=80):
    x,y,z=center
    verts=[]
    for r,t in profile:
        for i in range(n):
            a=2*math.pi*i/n
            v=(r*math.cos(a),r*math.sin(a),t)
            verts.append((x+v[0],y-v[2],z+v[1]) if axis=='y' else (x+v[0],y+v[1],z+v[2]))
    faces=[]
    for j in range(len(profile)-1):
        for i in range(n):
            faces.append((j*n+i,j*n+(i+1)%n,(j+1)*n+(i+1)%n,(j+1)*n+i))
    mesh=bpy.data.meshes.new(name); mesh.from_pydata(verts,[],faces); mesh.update()
    o=bpy.data.objects.new(name,mesh); bpy.context.collection.objects.link(o)
    return finish(o,mat,0,True)

def knurl(name, center, radius, width, axis='z', count=72):
    # Continuous fine fluted rubber, not coarse boxes.
    x,y,z=center; n=count*3
    verts=[]
    for t,s in [(-width/2,.976),(-width*.45,1),(width*.45,1),(width/2,.976)]:
        for i in range(n):
            a=i*2*math.pi/n
            r=radius*s*(.979 if i%3==0 else 1.01)
            v=(r*math.cos(a),r*math.sin(a),t)
            verts.append((x+v[0],y-v[2],z+v[1]) if axis=='y' else (x+v[0],y+v[1],z+v[2]))
    faces=[]
    for j in range(3):
        for i in range(n): faces.append((j*n+i,j*n+(i+1)%n,(j+1)*n+(i+1)%n,(j+1)*n+i))
    mesh=bpy.data.meshes.new(name); mesh.from_pydata(verts,[],faces); mesh.update()
    o=bpy.data.objects.new(name,mesh); bpy.context.collection.objects.link(o); finish(o,RUBBER,0,False)

def screw(name,loc,axis='z',r=.026):
    cyl(name,loc,r,.012,TRIM,axis,.002,24)
    x,y,z=loc
    if axis=='z':
        box('Recess slot',(x,y,z+.006),(r*1.46,.008,.003),BLACK,0)
        box('Recess slot',(x,y,z+.006),(.008,r*1.46,.003),BLACK,0)
    elif axis=='y':
        box('Recess slot',(x,y-.006,z),(r*1.46,.003,.008),BLACK,0)
        box('Recess slot',(x,y-.006,z),(.008,.003,r*1.46),BLACK,0)

def convex_glass(name, center, radius, depth, axis='z'):
    # Curved optical surface with a dark glass finish, multiple concentric reflections.
    profile=[(radius*math.sin(math.pi/2*j/16),depth*math.cos(math.pi/2*j/16)) for j in range(17)]
    lathe(name,center,list(reversed(profile)),GLASS,axis,96)

def profile_body(name, loc, radius, length, axis, mat):
    return lathe(name,loc,[(radius*.84,0),(radius*.94,length*.035),(radius*.94,length*.14),(radius,length*.20),(radius,length*.73),(radius*.985,length*.88),(radius*.96,length)],mat,axis,80)

def lens_barrel(name, origin, radius, length, axis='z', focal=None):
    x,y,z=origin
    def pos(t): return (x,y-t,z) if axis=='y' else (x,y,z+t)
    c=lambda label,t,r,d,m=BLACK: cyl(name+' '+label,pos(t),r,d,m,axis)
    c('silver rear bayonet',.045*length,radius*.84,.09*length,TRIM)
    profile_body(name+' shaped barrel',pos(.08*length),radius*.97,.88*length,axis,BLACK)
    c('lower collar',.19*length,radius*.975,.13*length,MID)
    c('focus collar',.49*length,radius*1.014,.37*length,RUBBER)
    knurl(name+' fine focusing ribs',pos(.49*length),radius*1.025,.345*length,axis,72)
    c('focus ring shoulder',.31*length,radius*1.02,.022*length,MID)
    c('focus ring shoulder',.68*length,radius*1.02,.022*length,MID)
    c('front housing',.79*length,radius*.987,.19*length,BLACK)
    # Machined front rim and recessed convex coated optical glass.
    lathe(name+' front stepped baffle',pos(.87*length),[
        (radius*.97,0),(radius*1.02,.02*length),(radius*1.025,.105*length),
        (radius*.99,.13*length),(radius*.89,.13*length),(radius*.87,.09*length),
        (radius*.80,.09*length),(radius*.78,.045*length),(radius*.69,.015*length),
        (radius*.68,0)],BLACK,axis,96)
    ring(name+' fine front edge',pos(.995*length),radius*.99,.005,TRIM,axis)
    for j in range(4):
        ring('Inner filter thread',pos((.965-j*.013)*length),radius*(.857-j*.014),.004,MID,axis)
    c('dark optical backing',.878*length,radius*.73,.035*length,GLASS2)
    convex_glass(name+' curved coated glass',pos(.904*length),radius*.735,.072*length,axis)
    ring(name+' glass seat',pos(.906*length),radius*.74,.006,BLACK,axis)
    ring(name+' thin collar seal',pos(.21*length),radius*.97,.004,TRIM,axis)
    if axis=='z':
        c('rear element seat',-.004,radius*.65,.028,BLACK)
        convex_glass('rear glass',pos(-.018),radius*.44,.015,axis)
        for j in range(3):
            a=j*2*math.pi/3
            box('bayonet lug',(x+radius*.78*math.cos(a),y+radius*.78*math.sin(a),z-.008),(radius*.25,.075,.027),TRIM,.008,(0,0,a))
        for j in range(8):
            a=-.75+j*.15
            box('Electronic contacts',(x+radius*.71*math.cos(a),y+radius*.71*math.sin(a),z-.014),(.036,.032,.015),GOLD,.003,(0,0,a))
        if focal:
            text(name+' focal label',str(focal)+' mm',(x,y-radius*.99,z+.18*length),.115)
            text('Lens side branding','SONY',(x,y-radius*.99,z+.73*length),.077)
            text('Lens specification','FE  1.8 / '+str(focal),(x,y-radius*1.005,z+.075*length),.063)
            box(name+' AF/MF switch panel',(x+radius*.60,y-radius*.78,z+.22*length),(.16,.060,.24),MID,.022,(0,0,.60))
            box('AF/MF selector',(x+radius*.615,y-radius*.813,z+.26*length),(.084,.05,.085),RUBBER,.014,(0,0,.60))
            text('Front lens label','SONY  FE '+str(focal)+'mm',(x,y-radius*.87,z+length*.998),.050,WHITE,(0,0,0))
            text('Front lens aperture','1:1.8',(x,y+radius*.855,z+length*.998),.049,WHITE,(0,0,math.pi))
            box('Mount alignment dot',(x,y-radius*.982,z+.105*length),(.036,.012,.031),RED,.008)


def make_camera():
    reset()
    # Mirrorless body, sculpted hand grip, viewfinder hump and fitted lens.
    box('Main camera body',(0,0,0),(2.15,.75,1.30),BLACK,.095)
    box('Rear shell seam',(0,.325,-.01),(2.09,.075,1.24),MID,.075)
    box('Front face shell',(0,-.32,0),(2.06,.12,1.18),BLACK,.075)
    box('Top alloy plate',(0,0,.61),(2.13,.70,.15),BLACK,.055)
    box('Ergonomic front grip',(-.82,-.25,-.02),(.57,.71,1.24),RUBBER,.18)
    box('Grip contour',(-.86,-.55,-.05),(.43,.24,.95),RUBBER,.14)
    box('Rear thumb rest',(.92,.43,.37),(.27,.14,.43),RUBBER,.065)
    box('Lower handgrip panel',(-.82,-.58,-.35),(.37,.14,.39),RUBBER,.045)
    box('Viewfinder pyramid',(0.02,-.02,.80),(.77,.64,.39),BLACK,.10)
    box('Eyepiece',(0.02,.385,.76),(.52,.20,.30),RUBBER,.07)
    box('Viewfinder glass',(0.02,.49,.77),(.33,.035,.19),GLASS,.025)
    box('Hot shoe',(0.02,-.09,1.01),(.37,.32,.075),TRIM,.01)
    box('Hot shoe inset',(0.02,-.09,1.05),(.22,.22,.035),BLACK,.01)
    cyl('Mode dial',(.76,.03,.76),.23,.12,MID)
    knurl('Mode dial grip',(.76,.03,.76),.231,.083,'z',48)
    cyl('Exposure dial',(.69,.23,.69),.13,.055,BLACK)
    for i,ch in enumerate(['P','A','S','M','1','2','AUTO']):
        a=2*math.pi*i/7; text('Mode mark',ch,(.76+.147*math.cos(a),.03+.147*math.sin(a),.826),.041,WHITE,(0,0,a-math.pi/2))
    for i in range(24):
        a=2*math.pi*i/24; box('Dial tick',(.69+.112*math.cos(a),.23+.112*math.sin(a),.722),(.013,.006,.004),WHITE,0,(0,0,a))
    cyl('Shutter release',(-.82,-.28,.71),.15,.08,TRIM)
    cyl('Shutter button',(-.82,-.28,.77),.09,.045,BLACK)
    cyl('Control dial',(-.74,.12,.73),.12,.07,MID)
    box('LCD screen',(.00,.405,-.10),(1.40,.045,.81),TRIM,.035)
    box('LCD glass',(.00,.44,-.10),(1.31,.035,.72),SCREEN,.025)
    cyl('Rear control wheel',(.84,.455,-.15),.19,.055,MID,'y')
    cyl('Rear center button',(.84,.49,-.15),.08,.025,BLACK,'y')
    for i,(xx,zz,rr) in enumerate([(.82,.37,.07),(.98,.25,.058),(.84,.13,.063),(.80,-.48,.065),(-.85,.33,.065),(-.85,.09,.05)]):
        cyl('Rear button '+str(i),(xx,.42,zz),rr,.045,BLACK,'y',.007,24)
    cyl('Front mounting flange',(.27,-.40,-.03),.60,.10,TRIM,'y')
    lens_barrel('Camera prime lens',(.27,-.46,-.03),.54,.88,'y')
    box('AF illuminator',(.89,-.418,.46),(.12,.031,.075),SCREEN,.01)
    text('Model engraving','α7 III',(.84,-.435,.32),.075)
    text('Camera brand','SONY',(.02,-.364,.80),.13)
    text('Rear screen logo','SONY',(0,.473,-.54),.072,WHITE,(math.pi/2,0,math.pi))
    text('Body label','Full-frame',(.79,-.437,.215),.040)
    text('Lens mount label','E-mount',(.27,-.469,.54),.05)
    ring('Orange lens mount index',(.27,-.452,-.03),.594,.008,RED,'y')
    cyl('Lens release button',(.92,-.41,-.12),.075,.07,BLACK,'y')
    cyl('Front AF sensor',(-.43,-.423,.39),.055,.024,SCREEN,'y')
    for i,(xx,zz,label) in enumerate([(-.87,.40,'MENU'),(.68,.49,'AF-ON'),(.93,.48,'AEL'),(.78,.20,'Fn'),(.81,-.40,'DISP'),(.80,-.57,'PLAY')]):
        text('Rear control mark',label,(xx,.452,zz),.037,WHITE,(math.pi/2,0,math.pi))
    for xx in [-.64,.64]:
        screw('Front face screw',(xx,-.394,-.51),'y',.021)
    for xx in [-.88,.86]:
        screw('Base screw',(xx,.18,-.656),'z',.025)
    for i in range(9):
        box('Mic port',(.38+i*.038,-.07,.706),(.014,.052,.009),RUBBER,.002)
    box('Rear card door',(1.06,.13,-.08),(.05,.38,.76),BLACK,.022)
    
    box('Side terminal cover',(1.08,0,-.03),(.06,.40,.70),RUBBER,.018)
    box('Battery seam',(-.79,.01,-.66),(.41,.44,.035),MID,.014)
    for xx in (-.94,.93): box('Strap eyelet',(xx,.14,.58),(.10,.21,.14),TRIM,.025)
    export('sony-m3')

def make_lens(focal,r,l):
    reset()
    lens_barrel(f'{focal} mm lens',(0,0,-l/2),r,l,'z',focal)
    # A different aperture dial and collar width for each body.
    cyl('Rear aperture collar',(0,0,-l*.31),r*.99,.12*l,MID)
    knurl('Aperture ridges',(0,0,-l*.31),r*.995,.09*l,'z',64)
    export(f'sony-{focal}mm')

def make_gimbal():
    reset()
    # Sculpted grip with integrated control panel, yaw/roll/tilt motors and open arms.
    box('Grip core',(0,0,-1.12),(.48,.43,1.25),BLACK,.13)
    box('Grip rubber overmould',(0,.07,-1.18),(.44,.33,1.10),RUBBER,.12)
    box('Control housing',(0,-.14,-.61),(.57,.38,.57),MID,.10)
    box('Display bezel',(0,-.346,-.46),(.34,.047,.21),BLACK,.035)
    box('Display',(0,-.374,-.46),(.285,.027,.155),SCREEN,.022)
    cyl('Joystick',(-.11,-.36,-.70),.072,.08,RUBBER,'y')
    cyl('Record button',(.12,-.36,-.70),.061,.07,RED,'y')
    cyl('Mode button',(0,-.36,-.89),.047,.05,MID,'y')
    box('Rear trigger',(0,.245,-.59),(.20,.10,.23),RUBBER,.055)
    cyl('Focus wheel',(-.273,-.04,-.78),.13,.075,MID,'x')
    cyl('Grip bottom ring',(0,0,-1.77),.27,.095,MID)
    cyl('Threaded base',(0,0,-1.83),.104,.026,TRIM)
    box('Upper stem',(0,0,-.34),(.36,.33,.43),BLACK,.07)
    # Pan motor (vertical axis), offset horizontal arm, roll motor (front/back axis).
    cyl('Pan motor',(0,0,-.065),.30,.24,MID)
    ring('Pan motor seam',(0,0,.03),.296,.012,TRIM)
    box('Pan arm',(0.37,0,.14),(.83,.28,.17),BLACK,.07)
    box('Rising roll arm',(.75,0,.40),(.18,.29,.63),BLACK,.06)
    cyl('Roll motor',(.75,0,.77),.25,.27,MID,'y')
    ring('Roll housing seam',(.75,-.142,.77),.215,.014,TRIM,'y')
    cyl('Roll motor cap',(.75,-.16,.77),.085,.045,BLACK,'y')
    # Upper arm sweeps toward the far side, retaining a clear opening around the mount.
    box('Roll arm upper bridge',(.39,.19,.93),(.80,.20,.15),BLACK,.05)
    box('Tilt arm vertical',(-.06,.19,1.17),(.15,.20,.60),BLACK,.055)
    cyl('Tilt motor',(-.10,.19,1.46),.235,.26,MID,'x')
    ring('Tilt motor ring',(-.244,.19,1.46),.21,.012,TRIM,'x')
    box('Tilt bracket',(.22,.16,1.36),(.54,.19,.12),BLACK,.04)
    box('Mount brace',(.43,.13,1.13),(.14,.20,.46),BLACK,.045)
    box('Quick release rail',(.12,.05,.97),(.63,.63,.11),MID,.025)
    box('Mount plate',(.12,.05,1.06),(.50,.45,.08),RUBBER,.02)
    cyl('Mount screw',(.12,.05,1.11),.065,.036,TRIM)
    box('Plate locking lever',(.45,.05,1.00),(.12,.35,.09),RED,.025)
    for xx,yy,zz in [(0,0,.035),(.75,-.157,.77),(-.25,.19,1.46)]:
        # small gold witness marks
        if zz<.1: box('Pan witness mark',(xx,yy-.301,zz),(.038,.015,.045),GOLD,.004)
        elif xx>0: box('Roll witness mark',(xx+.13,yy,zz),(.045,.018,.032),GOLD,.005)
        else: box('Tilt witness mark',(xx,yy,zz+.125),(.018,.045,.032),GOLD,.005)
    # Engraved scale, motor fasteners, axis locks and ergonomic handle detail.
    text('Stabilizer branding','RS 3 MINI',(0,-.222,-1.45),.082)
    text('DJI mark','DJI',(0,-.387,-.98),.073)
    text('Screen graphic','PF',(0,-.391,-.477),.075,WHITE)
    text('Screen battery','▰  100%',(0,-.391,-.421),.031,WHITE)
    text('Mode label','M',(0,-.391,-.901),.042)
    box('USB-C port',(-.24,-.05,-1.10),(.016,.16,.075),MID,.006)
    box('USB-C inset',(-.252,-.05,-1.10),(.010,.112,.036),BLACK,.006)
    ring('Wheel detail',(-.314,-.04,-.78),.105,.007,TRIM,'x')
    for j in range(16):
        box('Rail scale tick',(-.10+j*.038,-.266,.99),(.009,.006,.033 if j%5==0 else .019),WHITE,0)
    for j in range(8):
        a=j*2*math.pi/8
        screw('Roll motor fastener',(.75+.185*math.cos(a),-.177,.77+.185*math.sin(a)),'y',.022)
        screw('Pan housing fastener',(.23*math.cos(a),.23*math.sin(a),.063),'z',.018)
    box('Roll axis lock',(.68,-.193,.91),(.10,.09,.055),RED,.018)
    box('Tilt axis lock',(-.11,-.015,1.19),(.09,.08,.055),RED,.018)
    box('Quick release plate track',(.13,.05,1.113),(.24,.42,.015),MID,.009)
    box('Rail center slot',(.13,.05,1.125),(.055,.29,.012),BLACK,.012)
    for j in [-.12,.12]:
        screw('Plate mounting screw',(.12,j+0.05,1.138),'z',.025)
    text('Roll arm label','RONIN',(.73,-.152,.38),.078)
    for j in range(9):
        box('Grip contour groove',(0,.239,-1.54+j*.085),(.26,.008,.012),BLACK,.003)
    export('rs3-mini')

def export(name):
    # Apply modifiers, group by material for efficient realtime rendering.
    bpy.ops.object.select_all(action='SELECT')
    for o in list(bpy.context.selected_objects):
        bpy.context.view_layer.objects.active=o
        if o.type=='MESH':
            for m in list(o.modifiers):
                try: bpy.ops.object.modifier_apply(modifier=m.name)
                except Exception: pass
    # Join each material group (mesh data retains all front/back features).
    groups={}
    for o in list(bpy.context.scene.objects):
        if o.type=='MESH': groups.setdefault(o.data.materials[0].name,[]).append(o)
    for objects in groups.values():
        bpy.ops.object.select_all(action='DESELECT')
        for o in objects: o.select_set(True)
        bpy.context.view_layer.objects.active=objects[0]
        bpy.ops.object.join()
    bpy.ops.object.select_all(action='SELECT')
    bpy.ops.export_scene.gltf(filepath=os.path.join(OUT,name+'.glb'),export_format='GLB',use_selection=True,export_yup=True,export_materials='EXPORT',export_lights=False,export_cameras=False,export_extras=False)
    glb=os.path.join(OUT,name+'.glb')
    with open(glb,'rb') as source, gzip.GzipFile(glb+'.gz','wb',compresslevel=9,mtime=0) as target:
        target.write(source.read())
    print('Wrote',name,flush=True)

make_camera()
make_lens(35,.59,1.28)
make_lens(50,.52,1.10)
make_lens(85,.64,1.93)
make_gimbal()
