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
            className="group flex min-h-14 w-full items-center justify-between gap-5 px-1 py-3.5 transition-colors hover:bg-ivory/[.035] focus-visible:bg-ivory/[.035] md:py-4"
          >
            <span className="font-display text-[clamp(1.5rem,3vw,2.4rem)] leading-none uppercase tracking-wide text-ivory transition-colors group-hover:text-gold-light group-focus-visible:text-gold-light">
              {service.title}
            </span>
            <ArrowUpRight className="size-5 shrink-0 text-gold-light transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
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
          <SectionHeading label="Services" subtitle="What we capture." id="services-heading" />
        </header>
        <ServiceLinks />
      </div>
    </section>
  )
}
