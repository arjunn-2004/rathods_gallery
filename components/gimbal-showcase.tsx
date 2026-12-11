'use client'

import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from '@/lib/gsap'
import { useReducedMotion } from '@/hooks/use-reduced-motion'
import { GIMBAL } from '@/lib/equipment'
import { EquipmentViewer } from './equipment-viewer'

export function GimbalShowcase() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLParagraphElement>(null)
  const productRef = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()

  useGSAP(
    () => {
      if (reduced || !sectionRef.current) return
      const scrollRange = {
        trigger: sectionRef.current,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
      }

      gsap.fromTo(titleRef.current, { xPercent: -14 }, { xPercent: 8, ease: 'none', scrollTrigger: scrollRange })
      gsap.fromTo(
        productRef.current,
        { yPercent: 16, rotate: -4, scale: 0.92 },
        { yPercent: -4, rotate: 0, scale: 1, ease: 'none', scrollTrigger: scrollRange },
      )
    },
    { scope: sectionRef, dependencies: [reduced] },
  )

  return (
    <div
      ref={sectionRef}
      aria-labelledby="gimbal-heading"
      className="relative isolate flex min-h-svh flex-col items-center justify-center overflow-hidden bg-black py-28"
    >
      <h3 id="gimbal-heading" className="sr-only">
        RS 3 Mini gimbal
      </h3>
      <p
        ref={titleRef}
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-0 -z-10 w-full -translate-y-1/2 text-center font-display text-[24vw] leading-none whitespace-nowrap uppercase text-gold-metal select-none md:text-[25vw]"
      >
        RS3 MINI
      </p>

      <div
        ref={productRef}
        className="relative z-10 h-[min(96vw,720px)] w-[min(96vw,720px)] md:h-[min(56vw,760px)] md:w-[min(56vw,760px)]"
      >
        <EquipmentViewer
          model={GIMBAL.model}
          image={GIMBAL.image}
          alt={GIMBAL.alt}
          sizes="(min-width: 768px) 56vw, 88vw"
        />
      </div>

      <p className="relative z-10 mt-6 px-6 text-center text-sm tracking-[0.35em] text-ivory/80 uppercase">
        Every movement. Cinematic.
      </p>
    </div>
  )
}
