'use client'

import Image from 'next/image'
import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from '@/lib/gsap'
import { useReducedMotion } from '@/hooks/use-reduced-motion'
import { BOOKING_MESSAGE, buildWhatsAppUrl } from '@/lib/whatsapp'
import { MagneticLink } from './magnetic-link'

const HERO_POSTER = '/images/portfolio/hero-cinematic.jpg'
const HERO_VIDEO = '/videos/showreel-01.mp4'

type HeroProps = {
  ready: boolean
}

export function Hero({ ready }: HeroProps) {
  const reduced = useReducedMotion()
  const sectionRef = useRef<HTMLElement>(null)
  const mediaRef = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      if (reduced) return
      const lines = sectionRef.current?.querySelectorAll<HTMLElement>('[data-hero-line]') ?? []
      const fades = sectionRef.current?.querySelectorAll<HTMLElement>('[data-hero-fade]') ?? []
      gsap.set(lines, { yPercent: 110 })
      gsap.set(fades, { opacity: 0, y: 24 })

      if (mediaRef.current) {
        gsap.fromTo(
          mediaRef.current,
          { yPercent: -4 },
          {
            yPercent: 8,
            ease: 'none',
            scrollTrigger: { trigger: sectionRef.current, start: 'top top', end: 'bottom top', scrub: true },
          },
        )
      }
    },
    { scope: sectionRef, dependencies: [reduced] },
  )

  useGSAP(
    () => {
      if (!ready || reduced) return
      const root = sectionRef.current
      if (!root) return
      gsap.to(root.querySelectorAll('[data-hero-line]'), {
        yPercent: 0,
        duration: 1.5,
        ease: 'power4.out',
        stagger: 0.16,
      })
      gsap.to(root.querySelectorAll('[data-hero-fade]'), {
        opacity: 1,
        y: 0,
        duration: 1.2,
        delay: 0.7,
        stagger: 0.12,
        ease: 'power3.out',
      })
    },
    { scope: sectionRef, dependencies: [ready, reduced] },
  )

  return (
    <section id="home" ref={sectionRef} aria-label="Introduction" className="relative h-full w-full overflow-hidden bg-black">
      <div ref={mediaRef} className="absolute -inset-y-[8%] inset-x-0">
        <Image
          src={HERO_POSTER}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        {!reduced && (
          <video
            src={HERO_VIDEO}
            poster={HERO_POSTER}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden="true"
            className="absolute inset-0 size-full object-cover"
          />
        )}
      </div>

      <div className="absolute inset-0 bg-[linear-gradient(to_top,rgb(0_0_0/0.92)_0%,rgb(0_0_0/0.45)_48%,rgb(0_0_0/0.3)_100%)]" />

      <div className="relative flex h-full flex-col justify-end px-5 pt-28 pb-24 md:px-12 md:pb-28">
        <h1 className="max-w-[1500px] font-display text-[min(14vw,17svh)] leading-[0.86] text-ivory uppercase md:text-[min(10vw,15svh,11rem)]">
          <span className="block overflow-hidden pb-[0.04em]">
            <span data-hero-line className="block">
              We don&apos;t just capture.
            </span>
          </span>
          <span className="block overflow-hidden pb-[0.04em]">
            <span data-hero-line className="block">
              We create memories.
            </span>
          </span>
        </h1>

        <div className="mt-10 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <p data-hero-fade className="max-w-md text-base leading-relaxed text-ivory/75 md:text-lg">
            Turning fleeting moments into timeless visual stories through photography and cinematography.
          </p>
          <div data-hero-fade className="flex flex-wrap gap-3">
            <MagneticLink href="#work" variant="primary">
              Explore My Work
            </MagneticLink>
            <MagneticLink href={buildWhatsAppUrl(BOOKING_MESSAGE)} external>
              Book a Shoot
            </MagneticLink>
          </div>
        </div>
      </div>

      <a
        href="#work"
        data-hero-fade
        className="absolute right-5 bottom-8 hidden flex-col items-center gap-3 text-[0.65rem] font-semibold tracking-[0.3em] text-ivory/70 uppercase md:right-12 md:flex"
      >
        <span>Scroll</span>
        <span className="scroll-line block h-12 w-px bg-gold-light" aria-hidden="true" />
      </a>
    </section>
  )
}
