'use client'

import { Canvas } from '@react-three/fiber'
import { Center, ContactShadows, OrbitControls, useGLTF } from '@react-three/drei'
import { Suspense, useEffect, useMemo, useRef, useState } from 'react'

const IDLE_RESUME_MS = 2500

function Model({ src }: { src: string }) {
  const { scene } = useGLTF(src)
  const model = useMemo(() => scene.clone(), [scene])
  return (
    <Center>
      <primitive object={model} />
    </Center>
  )
}

export function EquipmentModelCanvas({ src }: { src: string }) {
  const [interacting, setInteracting] = useState(false)
  const resumeTimer = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(resumeTimer.current), [])

  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0.4, 3.4], fov: 30 }}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.3} />
      <directionalLight position={[3, 4, 4]} intensity={2.2} color="#fff3d6" />
      <spotLight position={[-4, 3, -2]} angle={0.5} penumbra={1} intensity={6} color="#f5d78e" />
      <Suspense fallback={null}>
        <Model src={src} />
      </Suspense>
      <ContactShadows position={[0, -1.1, 0]} opacity={0.6} blur={2.6} scale={6} />
      <OrbitControls
        enablePan={false}
        enableDamping
        dampingFactor={0.08}
        minDistance={1.8}
        maxDistance={5}
        autoRotate={!interacting}
        autoRotateSpeed={0.6}
        onStart={() => {
          window.clearTimeout(resumeTimer.current)
          setInteracting(true)
        }}
        onEnd={() => {
          resumeTimer.current = window.setTimeout(() => setInteracting(false), IDLE_RESUME_MS)
        }}
      />
    </Canvas>
  )
}
