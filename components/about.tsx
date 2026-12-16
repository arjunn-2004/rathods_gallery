import Image from 'next/image'
import { PHOTO_BEHIND_THE_SCENES } from '@/lib/portfolio'
import { SITE } from '@/lib/site'
import { SectionBackdrop } from './section-backdrop'

export function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="section-pad bg-ink">
      <div className="section-inner grid items-center gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
        <div>
          <div className="section-title-wrap flex flex-col justify-center">
            <SectionBackdrop label="ABOUT" />
            <p className="eyebrow mb-4">About Rathod&apos;s Gallery</p>
          <h2 id="about-heading" className="section-heading">Behind <span className="text-gold-metal">the lens.</span></h2>
          </div>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-ivory/75 md:text-lg">
            Every moment has a story worth telling. We capture genuine emotions through photography, filmmaking and creative storytelling, so you can revisit them long after the day ends.
          </p>
          <a href={SITE.ownerInstagram} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-gold-light underline-offset-4 hover:underline">Meet the photographer <span aria-hidden="true">↗</span></a>
        </div>
        <figure>
          <div className="relative aspect-[3/2] overflow-hidden border border-ivory/10">
            <Image src={PHOTO_BEHIND_THE_SCENES.image} alt={PHOTO_BEHIND_THE_SCENES.alt} fill sizes="(min-width: 1024px) 45vw, 95vw" className="object-cover" />
          </div>
          <figcaption className="mt-3 text-xs text-ivory/50">Illustrative behind-the-scenes image</figcaption>
        </figure>
      </div>
    </section>
  )
}
