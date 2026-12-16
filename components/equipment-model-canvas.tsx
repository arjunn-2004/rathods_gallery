'use client'

import { Canvas, useFrame } from '@react-three/fiber'
import { Environment, Lightformer, useGLTF } from '@react-three/drei'
import { Suspense, useEffect, useMemo, useRef, type RefObject } from 'react'
import { Box3, type Group, MathUtils, Vector3 } from 'three'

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

function Model({ src, motion, onReady }: ModelProps) {
  const { scene } = useGLTF(src)
  const object = useRef<Group>(null)
  const working = useRef({ yaw: motion.current.yaw, pitch: motion.current.pitch })

  const { model, center, scale } = useMemo(() => {
    const model = scene.clone(true)
    const bounds = new Box3().setFromObject(model)
    const size = bounds.getSize(new Vector3())
    const center = bounds.getCenter(new Vector3()).multiplyScalar(-1)
    const longest = Math.max(size.x,size.y,size.z)
    return { model, center, scale: longest > 0 ? 2.15 / longest : 1 }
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
      camera={{ position: [0, .5, 4.65], fov: 34 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}
      fallback={null}
      className="!absolute inset-0 size-full"
    >
      <ambientLight intensity={.75}/>
      <hemisphereLight args={['#e7e9eb','#27201a',1.15]} />
      <directionalLight position={[3, 4, 5]} color="#fff3dc" intensity={3.0} />
      <directionalLight position={[-4, 1, 2]} color="#d0e1ff" intensity={1.5} />
      <directionalLight position={[0, 3, -4]} color="#efbf71" intensity={3.25} />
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
