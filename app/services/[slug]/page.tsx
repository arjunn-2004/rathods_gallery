import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { SERVICES } from '@/lib/services'
import { SITE } from '@/lib/site'
import { WORK_ITEMS } from '@/lib/portfolio'
import { buildWhatsAppUrl } from '@/lib/whatsapp'
import { ServiceLinks } from '@/components/services'
import { ServiceGallery } from '@/components/service-gallery'
import { WhatsAppButton } from '@/components/whatsapp-button'

type ServicePageProps = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return SERVICES.map(service => ({ slug: service.id }))
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params
  const service = SERVICES.find(item => item.id === slug)
  if (!service) notFound()
  const url = `/services/${service.id}`
  const title = `${service.title} | ${SITE.name}`
  return {
    title,
    description: service.description,
    alternates: { canonical: url },
    openGraph: { title, description: service.description, url, images: [service.image] },
    twitter: { card: 'summary_large_image', title, description: service.description, images: [service.image] },
  }
}

export default async function ServicePage({ params }: ServicePageProps) {
  const { slug } = await params
  const service = SERVICES.find(item => item.id === slug)
  if (!service) notFound()
  const items = WORK_ITEMS.filter(item =>
    item.categories.includes(service.category) &&
    (service.category !== 'photography' || item.kind === 'photo') &&
    (service.category !== 'videography' || item.orientation !== 'vertical')
  )
  const booking = buildWhatsAppUrl(`Hello Rathod's Gallery, I'd like to enquire about ${service.title.toLowerCase()}.`)

  return (
    <>
      <header className="border-b border-ivory/15 bg-black">
        <nav aria-label="Service navigation" className="mx-auto flex h-[68px] max-w-[1560px] items-center justify-between gap-4 px-6 sm:px-10 lg:px-16">
          <Link href="/" className="font-display text-xl tracking-wide text-ivory uppercase sm:text-2xl">
            Rathod&apos;s <span className="text-gold">Gallery</span>
          </Link>
          <Link href="/#services" className="flex min-h-11 shrink-0 items-center gap-2 text-sm text-ivory/80 transition-colors hover:text-gold-light">
            <ArrowLeft className="size-4" aria-hidden="true" />
            All services
          </Link>
        </nav>
      </header>
      <main>
        <section className="section-pad bg-ink">
          <div className="section-inner grid items-center gap-8 lg:grid-cols-[1fr_1fr] lg:gap-16">
            <div className="min-w-0">
              <h1 className="font-display text-[clamp(3.1rem,8.8vw,7.2rem)] leading-[.94] tracking-wide text-ivory uppercase">{service.title}</h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-ivory/75 md:text-lg">{service.description}</p>
              <a href={booking} target="_blank" rel="noopener noreferrer" className="mt-7 inline-flex min-h-12 items-center justify-center gap-4 bg-gold px-6 py-3 text-sm font-semibold text-black transition-colors hover:bg-gold-light">
                Book this service <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            </div>
            <figure className="min-w-0">
              <div className="relative aspect-[16/10] overflow-hidden bg-black">
                <Image src={service.image} alt={service.alt} fill sizes="(min-width: 1024px) 46vw, 90vw" className="object-cover object-center" priority />
              </div>
              <figcaption className="mt-2 text-xs text-ivory/55">Sample image</figcaption>
            </figure>
          </div>
        </section>
        {items.length > 0 && (
          <section aria-labelledby="examples-heading" className="section-pad bg-black">
            <div className="section-inner">
              <h2 id="examples-heading" className="section-heading mb-7">Selected work</h2>
              <ServiceGallery items={items} />
            </div>
          </section>
        )}
        <section aria-labelledby="other-services-heading" className="section-pad bg-ink">
          <div className="section-inner">
            <h2 id="other-services-heading" className="section-heading mb-7">Explore other services</h2>
            <ServiceLinks services={SERVICES.filter(item => item.id !== slug)} />
          </div>
        </section>
      </main>
      <footer className="border-t border-ivory/15 bg-black px-6 pt-8 pb-24 sm:px-10 lg:px-16">
        <div className="section-inner flex flex-wrap items-baseline justify-between gap-4 text-xs text-ivory/60">
          <Link href="/#services" className="hover:text-gold-light">Back to all services</Link>
          <p>© {new Date().getFullYear()} {SITE.name}</p>
        </div>
      </footer>
      <WhatsAppButton />
    </>
  )
}
