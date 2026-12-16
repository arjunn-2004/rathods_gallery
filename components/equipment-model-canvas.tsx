'use client'

import { Canvas, useFrame } from '@react-three/fiber'
import { Environment, Lightformer } from '@react-three/drei'
import { Suspense, use, useEffect, useMemo, useRef, type RefObject } from 'react'
import { Box3, DataTexture, type Group, MathUtils, Mesh, MeshStandardMaterial, RepeatWrapping, RGBAFormat, Vector3 } from 'three'
import { GLTFLoader, type GLTF } from 'three/examples/jsm/loaders/GLTFLoader.js'

export type ModelMotion = {
  yaw: number
  pitch: number
  autoRotate: boolean
}

type ModelProps = {
  src: string
  motion: RefObject<ModelMotion>
  onReady: () => void
}

// Bundled, gzip-compressed GLBs load directly from our own site; no CDN or
// third-party decoder is required. Cache one promise per model across views.
const pending = new Map<string, Promise<GLTF>>()
function getModel(src: string) {
  let promise = pending.get(src)
  if (!promise) {
    promise = fetch(src).then(async response => {
      if (!response.ok) throw new Error('Equipment model failed to load')
      let bytes = await response.arrayBuffer()
      const magic = new Uint8Array(bytes, 0, Math.min(bytes.byteLength, 2))
      if (magic[0] === 31 && magic[1] === 139) {
        const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))
        bytes = await new Response(stream).arrayBuffer()
      }
      return new GLTFLoader().parseAsync(bytes, '')
    })
    pending.set(src, promise)
  }
  return promise
}

// Small, local normal texture adds the fine moulded rubber grain at glancing
// angles without shipping a large image or artificially brightening the body.
const grainSize = 96
let gripGrain: DataTexture | undefined
function rubberGrain() {
  if (gripGrain) return gripGrain
  const pixels = new Uint8Array(grainSize*grainSize*4)
  const sample = (x: number,y: number) => {
    const r = Math.sin((x%grainSize+grainSize)%grainSize*43.791 + (y%grainSize+grainSize)%grainSize*91.365)*43758.5453
    return r-Math.floor(r)
  }
  for (let y=0; y<grainSize; y++) for (let x=0; x<grainSize; x++) {
    const at=(y*grainSize+x)*4
    pixels[at]=Math.round(128+(sample(x+1,y)-sample(x-1,y))*30)
    pixels[at+1]=Math.round(128+(sample(x,y+1)-sample(x,y-1))*30)
    pixels[at+2]=255; pixels[at+3]=255
  }
  gripGrain=new DataTexture(pixels,grainSize,grainSize,RGBAFormat)
  gripGrain.wrapS=gripGrain.wrapT=RepeatWrapping
  gripGrain.repeat.set(4,4); gripGrain.needsUpdate=true
  return gripGrain
}

function Model({ src, motion, onReady }: ModelProps) {
  const { scene } = use(getModel(src))
  const object = useRef<Group>(null)
  const working = useRef({ yaw: motion.current.yaw, pitch: motion.current.pitch })

  const { model, center, scale } = useMemo(() => {
    const model = scene.clone(true)
    const materials = new Map<MeshStandardMaterial, MeshStandardMaterial>()
    model.traverse(child => {
      if (!(child instanceof Mesh) || !(child.material instanceof MeshStandardMaterial)) return
      const existing=child.material
      let material=materials.get(existing)
      if(!material){
        material=existing.clone()
        material.envMapIntensity=existing.name.includes('glass') || existing.name.includes('Optical') ? 1.55 : .86
        if(existing.name.includes('rubber') && child.geometry.attributes.uv){
          material.normalMap=rubberGrain()
          material.normalScale.set(.42,.42)
        }
        materials.set(existing,material)
      }
      child.material=material
    })
    const bounds = new Box3().setFromObject(model)
    const size = bounds.getSize(new Vector3())
    const center = bounds.getCenter(new Vector3()).multiplyScalar(-1)
    const longest = Math.max(size.x,size.y,size.z)
    return { model, center, scale: longest > 0 ? 2.26 / longest : 1 }
  }, [scene])

  useEffect(() => { onReady() }, [onReady])
  useFrame((_, delta) => {
    const group = object.current
    if (!group) return
    const dt = Math.min(delta, .06)
    if (motion.current.autoRotate) {
      motion.current.yaw += dt * .28
    }
    working.current.yaw = MathUtils.damp(working.current.yaw, motion.current.yaw, 13, dt)
    working.current.pitch = MathUtils.damp(working.current.pitch, motion.current.pitch, 13, dt)
    group.rotation.set(working.current.pitch, working.current.yaw, 0)
  })

  return (
    <group ref={object} rotation={[motion.current.pitch,motion.current.yaw,0]}>
      <group scale={scale}>
        <primitive object={model} position={center} />
      </group>
    </group>
  )
}

export function EquipmentModelCanvas({ src, motion, onReady }: ModelProps) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, .64, 4.65], fov: 34 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}
      fallback={null}
      className="!absolute inset-0 size-full"
    >
      <ambientLight intensity={.42}/>
      <hemisphereLight args={['#e7e9eb','#27201a',.78]} />
      <directionalLight position={[3, 4, 5]} color="#fff3dc" intensity={2.5} />
      <directionalLight position={[-4, 1, 2]} color="#d0e1ff" intensity={1.2} />
      <directionalLight position={[0, 3, -4]} color="#efbf71" intensity={2.15} />
      <Environment resolution={128} frames={1}>
        <Lightformer form="rect" intensity={3} color="#fff5e6" position={[2,3,4]} scale={[3,5,1]} rotation={[0,Math.PI/6,0]} />
        <Lightformer form="rect" intensity={2.1} color="#d8e7ff" position={[-3,1,2]} scale={[2,4,1]} rotation={[0,-Math.PI/3,0]} />
        <Lightformer form="rect" intensity={4} color="#edc47c" position={[1,2,-4]} scale={[3,4,1]} rotation={[0,Math.PI,0]} />
        <Lightformer form="rect" intensity={1.2} color="#ffffff" position={[0,4,0]} scale={[5,2,1]} rotation={[Math.PI/2,0,0]} />
      </Environment>
      <Suspense fallback={null}>
        <Model src={src} motion={motion} onReady={onReady} />
      </Suspense>
    </Canvas>
  )
}
