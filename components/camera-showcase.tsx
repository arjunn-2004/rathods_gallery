'use client'

import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from '@/lib/gsap'
import { useReducedMotion } from '@/hooks/use-reduced-motion'
import { CAMERA } from '@/lib/equipment'
import { CurvedPhotoGallery } from './curved-photo-gallery'
import { EquipmentViewer } from './equipment-viewer'

export function CameraShowcase() {
  const rootRef = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()

  useGSAP(
    () => {
      if (reduced || !rootRef.current) return
      const trigger = { trigger: rootRef.current, start: 'top 70%' }

      gsap.from('[data-camera-body]', { y: 120, opacity: 0, duration: 1.8, ease: 'power3.out', scrollTrigger: trigger })
      gsap.from('[data-camera-name]', {
        x: 60,
        opacity: 0,
        duration: 1.2,
        delay: 0.9,
        ease: 'power3.out',
        scrollTrigger: trigger,
      })
      gsap.to('[data-camera-body]', {
        yPercent: -6,
        ease: 'none',
        scrollTrigger: { trigger: rootRef.current, start: 'top bottom', end: 'bottom top', scrub: true },
      })
    },
    { scope: rootRef, dependencies: [reduced] },
  )

  return (
    <div ref={rootRef} className="px-5 pt-28 md:px-12 md:pt-36">
      <div className="mx-auto max-w-6xl">
        <div className="relative isolate">
          <p
            aria-hidden="true"
            className="pointer-events-none absolute -top-[4vw] -left-[1vw] -z-10 font-display text-[min(22vw,40svh)] leading-none text-ivory/[0.06] uppercase select-none md:text-[min(30vw,40svh)] md:text-ivory/[0.035]"
          >
            Equipment
          </p>
          <h3 className="sr-only">Camera</h3>
          <p className="eyebrow">Camera</p>
        </div>
        <div className="relative mt-10 aspect-[4/5] md:aspect-[16/9]">
          <CurvedPhotoGallery />

          <div
            data-camera-body
            className="absolute inset-x-[2%] top-[24%] bottom-0 z-10 md:inset-x-[14%] md:top-[24%]"
          >
            <EquipmentViewer
              model={CAMERA.model}
              image={CAMERA.image}
              alt={CAMERA.alt}
              sizes="(min-width: 768px) 60vw, 94vw"
              priority
            />
          </div>

          <p
            data-camera-name
            className="absolute right-[2%] bottom-[6%] z-20 font-script text-[clamp(3.75rem,12vw,9rem)] leading-none text-gold-light md:top-[56%] md:bottom-auto md:right-[1%]"
          >
            Sony M3
          </p>
        </div>
      </div>
    </div>
  )
}
