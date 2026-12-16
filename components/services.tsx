import Link from 'next/link'
import { ArrowUpRight, CalendarDays, Camera, Clapperboard, Heart, Smartphone } from 'lucide-react'
import { SERVICES, type Service } from '@/lib/services'
import { SectionHeading } from './section-backdrop'

const SERVICE_ICONS = {
  photography: Camera,
  videography: Clapperboard,
  weddings: Heart,
  reels: Smartphone,
  events: CalendarDays,
}

export function ServiceLinks({ services = SERVICES }: { services?: Service[] }) {
  return (
    <ul className="divide-y divide-ivory/15 border-y border-ivory/15">
      {services.map(service => {
        const Icon = SERVICE_ICONS[service.category]
        return (
          <li key={service.id}>
            <Link
              href={`/services/${service.id}`}
              aria-label={`View ${service.title} samples`}
              className="group grid w-full grid-cols-[1.65rem_2.1rem_minmax(0,1fr)_1.25rem] items-start gap-x-2.5 py-6 transition-colors hover:bg-ivory/[.025] focus-visible:bg-ivory/[.025] sm:grid-cols-[3.5rem_5rem_minmax(0,1fr)_2.5rem] sm:gap-x-5 sm:py-8 lg:grid-cols-[5rem_8rem_minmax(0,1fr)_3rem] lg:gap-x-8 lg:py-10"
            >
              <span aria-hidden="true" className="pt-1 text-xs font-medium tabular-nums text-gold-light sm:text-sm">
                ({service.number})
              </span>
              <Icon aria-hidden="true" strokeWidth={1.35} className="mt-0.5 size-8 text-gold-light transition-transform duration-300 group-hover:scale-110 sm:size-11 lg:size-13" />
              <span className="min-w-0">
                <span className="block font-display text-[clamp(1.35rem,3vw,2.4rem)] leading-none uppercase tracking-wide text-ivory transition-colors group-hover:text-gold-light group-focus-visible:text-gold-light">
                  {service.title}
                </span>
                <span className="mt-2 block max-w-xl text-[.83rem] leading-relaxed text-ivory/65 sm:text-base">
                  {service.description}
                </span>
              </span>
              <ArrowUpRight className="mt-1 size-5 justify-self-end text-gold-light transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 sm:size-6" aria-hidden="true" />
            </Link>
          </li>
        )
      })}
    </ul>
  )
}

export function Services() {
  return (
    <section id="services" aria-labelledby="services-heading" className="section-pad bg-ink">
      <div className="section-inner">
        <header className="mb-8">
          <SectionHeading label="Services" subtitle="What we capture." id="services-heading" />
        </header>
        <ServiceLinks />
      </div>
    </section>
  )
}
