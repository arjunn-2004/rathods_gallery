'use client'

import Image from 'next/image'
import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { SERVICES } from '@/lib/services'
import { cn } from '@/lib/utils'
import { SectionBackdrop } from './section-backdrop'

export function Services() {
  const [activeIndex, setActiveIndex] = useState(0)
  const active = SERVICES[activeIndex]
  return (
    <section id="services" aria-labelledby="services-heading" className="section-pad bg-ink">
      <div className="section-inner">
        <header className="section-title-wrap mb-8 flex flex-col justify-center border-b border-ivory/15 pb-7">
          <SectionBackdrop label="SERVICES" />
          <p className="eyebrow mb-4">Services</p>
          <h2 id="services-heading" className="section-heading">What we <span className="text-gold-metal">capture.</span></h2>
        </header>
        <div className="grid items-start gap-8 lg:grid-cols-[1.15fr_.85fr] lg:gap-12">
          <div className="divide-y divide-ivory/15">
            {SERVICES.map((service, index) => {
              const selected = index === activeIndex
              return (
                <div key={service.id}>
                  <button type="button" aria-pressed={selected} onClick={() => setActiveIndex(index)}
                    className="group flex w-full items-center justify-between gap-4 py-5 text-left md:py-7">
                    <span className="min-w-0">
                      <span className={cn('block font-display text-[clamp(1.7rem,3.1vw,3.25rem)] leading-[1.1] uppercase transition-colors', selected ? 'text-gold-light' : 'text-ivory group-hover:text-gold-light')}>{service.title}</span>
                      <span className="mt-2 block max-w-lg text-sm leading-relaxed text-ivory/65">{service.description}</span>
                    </span>
                    <ChevronDown className={cn('size-5 shrink-0 text-gold-light transition-transform', selected && 'rotate-180')} aria-hidden="true"/>
                  </button>
                  {selected && <div className="mb-5 lg:hidden">
                    <div className="relative aspect-[16/10] overflow-hidden border border-ivory/10">
                      <Image src={service.image} alt={service.alt} fill sizes="95vw" className="object-cover object-center"/>
                    </div>
                    <span className="mt-2 block text-xs text-ivory/50">Sample image</span>
                  </div>}
                </div>
              )
            })}
          </div>
          <div className="hidden lg:sticky lg:top-24 lg:block">
            <div className="relative aspect-[4/5] overflow-hidden border border-ivory/10 bg-black">
              {SERVICES.map((service, index) => <Image key={service.id} src={service.image} alt={index === activeIndex ? service.alt : ''} fill sizes="40vw" className={cn('object-cover transition-opacity duration-500', index === activeIndex ? 'opacity-100' : 'opacity-0')} />)}
            </div>
            <p className="mt-3 text-xs font-medium text-ivory/55">{active.title} · Sample image</p>
          </div>
        </div>
      </div>
    </section>
  )
}
