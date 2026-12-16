"""Original, simplified 3D equipment visualizations. Blender 4.x, no external assets.
Run: blender -b -t 4 --python scripts/generate-equipment-models.py
These are visual approximations, not OEM CAD or dimensionally accurate replicas.
"""
import bpy
import math
import os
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
BLACK=material('Graphite anodized finish',(.038,.044,.052),.72,.34)
MID=material('Brushed dark alloy',(.085,.095,.11),.70,.34)
RUBBER=material('Textured rubber',(.024,.026,.030),.12,.78)
TRIM=material('Machined edge',(.18,.19,.2),.85,.27)
GOLD=material('Warm accent',(.53,.31,.11),.8,.37)
GLASS=material('Coated optical glass',(.012,.055,.075),.75,.17)
GLASS2=material('Optical reflection',(.025,.115,.105),.71,.20)
SCREEN=material('Dark display glass',(.018,.04,.062),.35,.23)
WHITE=material('Engraved marks',(.60,.65,.63),.1,.6)
RED=material('Record button',(.45,.021,.014),.45,.35)
def finish(o, m, bevel=0, smooth=False):
    o.data.materials.append(m)
    if bevel:
        mod=o.modifiers.new('Soft machined edges','BEVEL'); mod.width=bevel; mod.segments=2
        mod=o.modifiers.new('Weighted normals','WEIGHTED_NORMAL'); mod.keep_sharp=True; mod.weight=40
    if smooth:
        for p in o.data.polygons: p.use_smooth=True
    return o

def box(name, loc, dims, mat=BLACK, bevel=.04, rot=None):
    bpy.ops.mesh.primitive_cube_add(size=1,location=loc)
    o=bpy.context.object; o.name=name; o.dimensions=dims
    if rot: o.rotation_euler=rot
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    return finish(o,mat,min(bevel,min(dims)/3),False)

def cyl(name, loc, radius, depth, mat=BLACK, axis='z', bevel=.012, vertices=36):
    bpy.ops.mesh.primitive_cylinder_add(vertices=vertices,radius=radius,depth=depth,location=loc)
    o=bpy.context.object; o.name=name
    if axis=='y': o.rotation_euler[0]=math.pi/2
    elif axis=='x': o.rotation_euler[1]=math.pi/2
    return finish(o,mat,min(bevel,depth/3),True)

def ring(name, loc, radius, thickness, mat=TRIM, axis='z'):
    bpy.ops.mesh.primitive_torus_add(location=loc,major_segments=40,minor_segments=8,major_radius=radius,minor_radius=thickness)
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

def knurl(name, center, radius, width, axis='z', count=36):
    # Separate inset ribs catch rim light without heavy textures.
    x,y,z=center
    for i in range(count):
        a=2*math.pi*i/count
        if axis=='z':
            loc=(x+radius*math.cos(a),y+radius*math.sin(a),z)
            box(name,loc,(.026,.022,width),RUBBER,0,(0,0,a))
        elif axis=='y':
            loc=(x+radius*math.cos(a),y,z+radius*math.sin(a))
            box(name,loc,(.026,width,.022),RUBBER,0,(0,-a,0))

def lens_barrel(name, origin, radius, length, axis='z', focal=None):
    x,y,z=origin
    def pos(t): return (x,y-t,z) if axis=='y' else (x,y,z+t)
    c=lambda label,t,r,d,m=BLACK: cyl(name+' '+label,pos(t),r,d,m,axis)
    c('mount',.10*length,radius*.87,.2*length,TRIM)
    c('main barrel',.49*length,radius*.95,.76*length,BLACK)
    c('focus collar',.47*length,radius*1.015,.34*length,RUBBER)
    knurl(name+' focus texture',pos(.47*length),radius*1.015,.30*length,axis,42)
    c('front housing',.83*length,radius*.99,.27*length,MID)
    c('lip',.98*length,radius*1.025,.085*length,BLACK)
    # dark inset face with colored optical element and engraved concentric rings
    c('inner face',1.025*length,radius*.82,.026,BLACK)
    ring(name+' thin machined lip',pos(1.033*length),radius*.81,.012,TRIM,axis)
    c('coated front glass',1.045*length,radius*.68,.025,GLASS)
    c('center glass',1.057*length,radius*.53,.013,GLASS2)
    ring(name+' optical rim',pos(1.055*length),radius*.69,.009,MID,axis)
    ring(name+' accent ring',pos(.23*length),radius*.96,.009,GOLD,axis)
    if axis=='z':
        # Rear element visible when tilted; focal-length badge at the side.
        c('rear mount detail',-.004,radius*.61,.028,TRIM)
        c('rear optic',-.020,radius*.44,.018,GLASS)
        if focal:
            box(name+' badge',(x,y-radius*.974,z+.20*length),(.45,.045,.17),MID,.025)
            text(name+' focal label',str(focal)+' mm',(x,y-radius*1.012,z+.16*length),.10)
            box(name+' focus switch',(x+radius*.60,y-radius*.77,z+.22*length),(.13,.07,.22),BLACK,.02,(0,0,.38))

def make_camera():
    reset()
    # Mirrorless body, sculpted hand grip, viewfinder hump and fitted lens.
    box('Main camera body',(0,0,0),(2.15,.75,1.30),BLACK,.10)
    box('Top alloy plate',(0,0,.61),(2.13,.70,.18),MID,.035)
    box('Ergonomic front grip',(-.82,-.25,-.02),(.57,.71,1.24),RUBBER,.14)
    box('Grip contour',(-.86,-.55,-.05),(.43,.24,.95),RUBBER,.12)
    box('Viewfinder pyramid',(0.02,-.02,.80),(.77,.64,.39),BLACK,.10)
    box('Eyepiece',(0.02,.385,.76),(.52,.20,.30),RUBBER,.07)
    box('Viewfinder glass',(0.02,.49,.77),(.33,.035,.19),GLASS,.025)
    box('Hot shoe',(0.02,-.09,1.01),(.37,.32,.075),TRIM,.01)
    box('Hot shoe inset',(0.02,-.09,1.05),(.22,.22,.035),BLACK,.01)
    cyl('Mode dial',(.76,.03,.76),.23,.12,MID)
    knurl('Mode dial grip',(.76,.03,.76),.231,.083,'z',30)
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
    text('Model engraving','A7 III',(.79,-.43,.32),.09)
    box('Side terminal cover',(1.08,0,-.03),(.06,.40,.70),RUBBER,.018)
    box('Battery seam',(-.79,.01,-.66),(.41,.44,.035),MID,.014)
    for xx in (-.94,.93): box('Strap eyelet',(xx,.14,.58),(.10,.21,.14),TRIM,.025)
    export('sony-m3')

def make_lens(focal,r,l):
    reset()
    lens_barrel(f'{focal} mm lens',(0,0,-l/2),r,l,'z',focal)
    # A different aperture dial and collar width for each body.
    cyl('Rear aperture collar',(0,0,-l*.31),r*.99,.12*l,MID)
    knurl('Aperture ridges',(0,0,-l*.31),r*.995,.09*l,'z',32)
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
    print('Wrote',name,flush=True)

make_camera()
make_lens(35,.59,1.28)
make_lens(50,.52,1.10)
make_lens(85,.64,1.93)
make_gimbal()
