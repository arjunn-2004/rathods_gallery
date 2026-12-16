import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { SERVICES, type Service } from '@/lib/services'
import { SectionHeading } from './section-backdrop'

export function ServiceLinks({ services = SERVICES }: { services?: Service[] }) {
  return (
    <ul className="divide-y divide-ivory/15 border-y border-ivory/15">
      {services.map(service => (
          <li key={service.id}>
            <Link
              href={`/services/${service.id}`}
              aria-label={`View ${service.title} samples`}
              className="service-row group grid w-full grid-cols-[2.1rem_minmax(0,1fr)_1.25rem] items-start gap-x-3 py-6 sm:grid-cols-[3.25rem_minmax(0,1fr)_2.5rem] sm:gap-x-5 sm:py-8 lg:grid-cols-[4rem_minmax(0,1fr)_3rem] lg:py-10"
            >
              <span aria-hidden="true" className="service-row-number font-shutter text-[clamp(1.45rem,3.1vw,2.7rem)] leading-none tabular-nums">
                {service.number}
              </span>
              <span className="min-w-0">
                <span className="service-row-title font-display text-[clamp(1.35rem,3vw,2.4rem)] leading-none uppercase tracking-wide">
                  {service.title}
                </span>
                <span className="mt-2 block max-w-xl text-[.83rem] leading-relaxed text-ivory/65 sm:text-base">
                  {service.description}
                </span>
              </span>
              <ArrowUpRight className="mt-1 size-5 justify-self-end text-gold-light transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 sm:size-6" aria-hidden="true" />
            </Link>
          </li>
      ))}
    </ul>
  )
}

export function Services() {
  return (
    <section id="services" aria-labelledby="services-heading" className="section-pad bg-ink">
      <div className="section-inner">
        <header className="mb-8">
          <SectionHeading label="Services" subtitle={<><span className="text-ivory">What we </span><span className="text-gold-metal">capture.</span></>} id="services-heading" />
        </header>
        <ServiceLinks />
      </div>
    </section>
  )
}
