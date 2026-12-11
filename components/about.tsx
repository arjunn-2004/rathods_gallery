'use client'

import Image from 'next/image'
import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { useReducedMotion } from '@/hooks/use-reduced-motion'
import { revealElements } from '@/lib/motion'
import { SectionHeading } from './section-heading'
import { OWNER_PORTRAIT, PHOTO_BEHIND_THE_SCENES } from '@/lib/portfolio'

export function About() {
  const sectionRef = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()

  useGSAP(
    () => {
      if (reduced) return
      revealElements(sectionRef.current)
    },
    { scope: sectionRef, dependencies: [reduced] },
  )

  return (
    <section
      ref={sectionRef}
      id="about"
      aria-labelledby="about-heading"
      className="relative overflow-hidden bg-ink px-5 py-28 md:px-12 md:py-44"
    >
      <div className="mx-auto grid max-w-[1600px] gap-14 md:grid-cols-12 md:gap-x-10">
        <div data-reveal className="relative aspect-[4/5] overflow-hidden bg-black md:col-span-5 md:col-start-1">
          <Image
            src={OWNER_PORTRAIT.image}
            alt={OWNER_PORTRAIT.alt}
            fill
            sizes="(min-width: 768px) 35vw, 100vw"
            className="object-cover"
          />
          <p className="absolute bottom-4 left-4 bg-black/70 px-3 py-1 text-[0.65rem] tracking-[0.2em] text-gold-light uppercase">
            Placeholder portrait
          </p>
        </div>

        <div className="flex flex-col justify-center md:col-span-6 md:col-start-7">
          <SectionHeading
            id="about-heading"
            eyebrow="About"
            title="Behind the"
            accent="lens."
            watermark="About"
          />
          <p className="mt-10 max-w-xl text-lg leading-relaxed text-ivory/75">
            At Rathod&apos;s Gallery, we believe every moment has a story worth telling. Through photography,
            cinematic filmmaking and creative storytelling, we capture genuine emotions and transform them into
            memories that last.
          </p>
        </div>

        <div data-reveal className="relative aspect-[3/2] overflow-hidden bg-black md:-mt-24 md:col-span-6 md:col-start-2">
          <Image
            src={PHOTO_BEHIND_THE_SCENES.image}
            alt={PHOTO_BEHIND_THE_SCENES.alt}
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
          <p className="absolute bottom-4 left-4 bg-black/70 px-3 py-1 text-[0.65rem] tracking-[0.2em] text-gold-light uppercase">
            Sample behind-the-scenes
          </p>
        </div>
      </div>
    </section>
  )
}
