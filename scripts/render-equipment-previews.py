"""Create transparent studio fallback images from the local equipment models."""
import bpy, os, math
from mathutils import Vector
ROOT=os.path.abspath(os.path.join(os.path.dirname(__file__),'..'))
OUT=os.path.join(ROOT,'public','images','equipment')
def aim(obj, target): obj.rotation_euler=(Vector(target)-obj.location).to_track_quat('-Z','Y').to_euler()
def light(name,loc,power,size,color,target):
    data=bpy.data.lights.new(name,'AREA'); data.energy=power; data.shape='DISK';data.size=size;data.color=color
    obj=bpy.data.objects.new(name,data);bpy.context.collection.objects.link(obj);obj.location=loc;aim(obj,target)
for name in ['sony-m3','sony-35mm','sony-50mm','sony-85mm','rs3-mini']:
    bpy.ops.object.select_all(action='SELECT');bpy.ops.object.delete(use_global=False)
    bpy.ops.import_scene.gltf(filepath=os.path.join(ROOT,'public','models',name+'.glb'))
    objs=[o for o in bpy.context.scene.objects if o.type=='MESH']
    pts=[o.matrix_world @ Vector(c) for o in objs for c in o.bound_box]
    lo=Vector(tuple(min(x[i] for x in pts) for i in range(3)));hi=Vector(tuple(max(x[i] for x in pts) for i in range(3)))
    center=(lo+hi)*.5; longest=max(hi-lo)
    view=Vector((.33,-1,.28 if name in ['sony-m3','rs3-mini'] else .52)).normalized()
    camera_data=bpy.data.cameras.new('Product camera');camera_data.type='ORTHO'; camera_data.ortho_scale=longest*1.22
    cam=bpy.data.objects.new('Product camera',camera_data);bpy.context.collection.objects.link(cam);cam.location=center+view*longest*4;aim(cam,center)
    scene=bpy.context.scene;scene.camera=cam
    light('Large warm softbox',center+Vector((2,-3,4))*longest,longest**2*135, longest*2.8,(1,.87,.72),center)
    light('Frontal fill',center+Vector((-3,-2,1.5))*longest,longest**2*82,longest*2.3,(.80,.88,1),center)
    light('Rear rim',center+Vector((1.2,2,2.5))*longest,longest**2*180,longest*1.8,(1,.78,.48),center)
    light('Overhead strip',center+Vector((0,-.1,3))*longest,longest**2*150,longest*1.5,(.94,.97,1),center)
    light('Lens reflection',center+Vector((-.2,-3.1,1.1))*longest,longest**2*60,longest*.8,(.92,.97,1),center)
    scene.world.color=(.23,.23,.23);scene.render.film_transparent=True
    scene.render.engine='CYCLES';scene.cycles.samples=28;scene.cycles.use_denoising=False
    scene.render.resolution_x=512;scene.render.resolution_y=512;scene.render.resolution_percentage=100
    scene.render.image_settings.file_format='PNG';scene.render.image_settings.color_mode='RGBA'
    scene.render.filepath=os.path.join(OUT,name+'-render.png')
    bpy.ops.render.render(write_still=True)
    print('Rendered',name,flush=True)
