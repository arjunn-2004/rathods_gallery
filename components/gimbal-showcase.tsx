'use client'

import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from '@/lib/gsap'
import { useReducedMotion } from '@/hooks/use-reduced-motion'
import { GIMBAL } from '@/lib/equipment'
import { EquipmentViewer } from './equipment-viewer'
import { SectionHeading } from './section-backdrop'

export function GimbalShowcase() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLParagraphElement>(null)
  const reduced = useReducedMotion()
  useGSAP(() => {
    if (reduced || !sectionRef.current) return
    gsap.fromTo(titleRef.current, { xPercent: -6 }, { xPercent: 6, ease: 'none', scrollTrigger: { trigger: sectionRef.current, start: 'top bottom', end: 'bottom top', scrub: true } })
  }, { scope: sectionRef, dependencies: [reduced], revertOnUpdate: true })
  return (
    <div ref={sectionRef} aria-labelledby="gimbal-heading" className="section-pad bg-black pt-0">
      <header className="section-inner">
        <SectionHeading label="Stabilizer" subtitle={["DJI", "RS 3 Mini"]} id="gimbal-heading" as="h3" />
      </header>
      <div className="section-inner relative isolate flex min-h-[360px] flex-col items-center justify-center overflow-hidden px-0 py-9 sm:min-h-[540px]">
        <p ref={titleRef} aria-hidden="true" className="pointer-events-none absolute top-1/2 left-0 z-0 w-full -translate-y-1/2 text-center font-display text-[clamp(3.6rem,15.5vw,13rem)] leading-none whitespace-nowrap uppercase text-gold-metal opacity-80 select-none">RS 3 MINI</p>
        <div className="relative z-10 h-[clamp(380px,58vw,700px)] w-[min(100%,850px)]">
          <EquipmentViewer model={GIMBAL.model} image={GIMBAL.image} alt={GIMBAL.alt} sizes="(min-width: 768px) 680px, 94vw" />
        </div>
      </div>
    </div>
  )
}
