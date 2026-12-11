'use client'

import Image from 'next/image'
import { useState } from 'react'
import { SERVICES } from '@/lib/services'
import { cn } from '@/lib/utils'
import { SectionHeading } from './section-heading'

export function Services() {
  const [activeIndex, setActiveIndex] = useState(0)
  const active = SERVICES[activeIndex]

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative overflow-hidden bg-ink px-5 py-28 md:px-12 md:py-40"
    >
      <div className="mx-auto grid max-w-[1600px] gap-12 md:grid-cols-12 md:gap-x-10">
        <div className="order-2 md:order-1 md:col-span-7">
          <SectionHeading
            id="services-heading"
            eyebrow="Services"
            title="What we"
            accent="capture."
            watermark="Services"
          />

          <ol className="mt-12 border-t border-ivory/10">
            {SERVICES.map((service, index) => {
              const isActive = index === activeIndex
              return (
                <li key={service.id} className="border-b border-ivory/10">
                  <button
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveIndex(index)}
                    onMouseEnter={() => setActiveIndex(index)}
                    onFocus={() => setActiveIndex(index)}
                    className="group flex w-full items-baseline gap-5 py-6 text-left md:gap-8 md:py-8"
                  >
                    <span
                      className={cn(
                        'shrink-0 font-display text-[clamp(2.25rem,5vw,4.5rem)] leading-none transition-colors duration-500',
                        isActive ? 'text-gold' : 'text-ivory/25 group-hover:text-ivory/50',
                      )}
                    >
                      {service.number}
                    </span>
                    <span className="flex min-w-0 flex-col gap-2">
                      <span
                        className={cn(
                          'font-display text-[clamp(2rem,4.2vw,3.75rem)] leading-none uppercase transition-colors duration-500',
                          isActive ? 'text-ivory' : 'text-ivory/60 group-hover:text-ivory',
                        )}
                      >
                        {service.title}
                      </span>
                      <span className="max-w-md text-sm leading-relaxed text-ivory/60">{service.description}</span>
                    </span>
                  </button>
                </li>
              )
            })}
          </ol>
        </div>

        <div className="order-1 md:order-2 md:col-span-5 md:sticky md:top-32 md:self-start">
          <div className="relative aspect-[4/5] overflow-hidden bg-black">
            {SERVICES.map((service, index) => (
              <Image
                key={service.id}
                src={service.image}
                alt={index === activeIndex ? service.alt : ''}
                fill
                sizes="(min-width: 768px) 40vw, 100vw"
                className={cn(
                  'object-cover transition-opacity duration-1000 ease-(--ease-cinematic)',
                  index === activeIndex ? 'opacity-100' : 'opacity-0',
                )}
              />
            ))}
          </div>
          <p className="mt-4 text-xs tracking-[0.2em] text-ivory/50 uppercase">
            {active.title} · <span className="text-gold-light">Sample image</span>
          </p>
        </div>
      </div>
    </section>
  )
}
