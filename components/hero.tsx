'use client'

import Image from 'next/image'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { BOOKING_MESSAGE, buildWhatsAppUrl } from '@/lib/whatsapp'
import { SITE } from '@/lib/site'
import { MagneticLink } from './magnetic-link'

const HERO_POSTER = '/images/portfolio/hero-cinematic.jpg'

export function Hero({ ready }: { ready: boolean }) {
  return (
    <section aria-labelledby="hero-heading" className="relative h-full w-full overflow-hidden bg-black">
      <Image
        src={HERO_POSTER}
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover object-[64%_center] md:object-center"
      />
      <div className="hero-scrim absolute inset-0" />
      <div className="relative mx-auto flex h-full max-w-[1560px] flex-col justify-end px-6 pb-[clamp(4.75rem,10vh,8rem)] pt-24 sm:px-10 lg:px-16">
        <div className={ready ? 'hero-enter' : ''}>
          <p className="eyebrow mb-5">Photography &amp; cinematography</p>
          <h1 id="hero-heading" className="max-w-[16ch] font-display text-[clamp(2.85rem,7.35vw,7.8rem)] leading-[0.98] tracking-[-0.015em] text-ivory uppercase">
            Moments that<br />
            <span className="text-gold-light">stay with you.</span>
          </h1>
          <p className="mt-5 max-w-md text-[clamp(0.95rem,1.5vw,1.15rem)] leading-relaxed text-ivory/85">
            Capturing honest emotions and turning them into photographs and films worth returning to.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <MagneticLink href="#work" variant="primary">
              Explore the work <ArrowDown className="size-4" aria-hidden="true" />
            </MagneticLink>
            <MagneticLink href={buildWhatsAppUrl(BOOKING_MESSAGE)} external>
              Book a shoot <ArrowUpRight className="size-4" aria-hidden="true" />
            </MagneticLink>
          </div>
        </div>
        <a href={SITE.brandInstagram} target="_blank" rel="noopener noreferrer" className="absolute right-6 bottom-7 hidden text-xs font-semibold text-ivory/70 hover:text-gold-light sm:block lg:right-16">
          {SITE.brandHandle} <span aria-hidden="true">↗</span>
        </a>
      </div>
    </section>
  )
}
