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
  const reduced = useReducedMotion()
  useGSAP(() => {
    if (reduced || !sectionRef.current) return
    gsap.fromTo(titleRef.current, { xPercent: -2 }, { xPercent: 2, ease: 'none', scrollTrigger: { trigger: sectionRef.current, start: 'top bottom', end: 'bottom top', scrub: true } })
  }, { scope: sectionRef, dependencies: [reduced], revertOnUpdate: true })
  return (
    <div ref={sectionRef} aria-labelledby="gimbal-heading" className="section-pad bg-black pt-0">
      <div className="section-inner relative isolate flex min-h-[360px] flex-col items-center justify-center overflow-hidden border border-ivory/10 px-4 py-9 sm:min-h-[540px]">
        <h3 id="gimbal-heading" className="eyebrow relative z-10">Stabilizer</h3>
        <p ref={titleRef} aria-hidden="true" className="pointer-events-none absolute top-1/2 left-0 z-0 w-full -translate-y-1/2 text-center font-display text-[clamp(4rem,16vw,13rem)] leading-none whitespace-nowrap uppercase text-gold-metal select-none">RS 3 MINI</p>
        <div className="relative z-10 h-[clamp(250px,48vw,520px)] w-[min(100%,680px)] gimbal-product">
          <EquipmentViewer model={GIMBAL.model} image={GIMBAL.image} alt={GIMBAL.alt} sizes="(min-width: 768px) 680px, 94vw" />
        </div>
        <p className="relative z-10 text-sm font-medium text-ivory/80">RS 3 Mini · Smooth, cinematic movement</p>
      </div>
    </div>
  )
}
