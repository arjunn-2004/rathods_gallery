'use client'

import { useMemo, useRef, useState } from 'react'
import { useGSAP } from '@gsap/react'
import { useReducedMotion } from '@/hooks/use-reduced-motion'
import { parallaxElements, revealElements } from '@/lib/motion'
import { WORK_FILTERS, WORK_ITEMS, type WorkCategory, type WorkItem } from '@/lib/portfolio'
import { cn } from '@/lib/utils'
import { PhotoLightbox } from './photo-lightbox'
import { VideoLightbox } from './video-lightbox'
import { WorkTile } from './work-tile'

export function PortfolioGallery() {
  const sectionRef = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()
  const [filter, setFilter] = useState<WorkCategory>('all')
  const [photoIndex, setPhotoIndex] = useState<number | null>(null)
  const [videoItem, setVideoItem] = useState<WorkItem | null>(null)

  const items = useMemo(
    () => WORK_ITEMS.filter((item) => filter === 'all' || item.categories.includes(filter)),
    [filter],
  )
  const photoItems = items.filter((item) => item.kind === 'photo')

  useGSAP(
    () => {
      if (reduced) return
      revealElements(sectionRef.current)
      parallaxElements(sectionRef.current)
    },
    { scope: sectionRef, dependencies: [filter, reduced] },
  )

  const openPhoto = (item: WorkItem) => {
    const index = photoItems.findIndex((photo) => photo.id === item.id)
    if (index >= 0) setPhotoIndex(index)
  }

  return (
    <section
      ref={sectionRef}
      id="work"
      aria-labelledby="work-heading"
      className="relative isolate overflow-hidden bg-black px-5 py-28 md:px-12 md:py-40"
    >
      <p
        aria-hidden="true"
        className="pointer-events-none absolute -top-[2vw] -left-[1vw] -z-10 font-display text-[38vw] leading-none text-ivory/[0.035] select-none"
      >
        WORK
      </p>

      <div className="mx-auto max-w-[1600px]">
        <header className="max-w-5xl">
          <p className="eyebrow">Selected work</p>
          <h2
            id="work-heading"
            className="mt-6 font-display text-[clamp(3.25rem,10vw,10.5rem)] leading-[0.88] text-ivory uppercase text-balance"
          >
            Every frame <span className="text-gold-metal">tells a story.</span>
          </h2>
          <p className="mt-6 max-w-xl text-sm leading-relaxed text-ivory/60">
            Items marked Sample are placeholder media. They will be replaced with client work.
          </p>
        </header>

        <div role="group" aria-label="Filter work by category" className="mt-12 flex flex-wrap gap-2">
          {WORK_FILTERS.map((option) => (
            <button
              key={option.value}
              type="button"
              aria-pressed={filter === option.value}
              onClick={() => setFilter(option.value)}
              className={cn(
                'min-h-11 border px-4 text-xs font-semibold tracking-[0.2em] uppercase transition-colors duration-300',
                filter === option.value
                  ? 'border-gold bg-gold text-black'
                  : 'border-ivory/20 text-ivory/70 hover:border-gold-light hover:text-ivory',
              )}
            >
              {option.label}
            </button>
          ))}
        </div>

        <ul
          tabIndex={0}
          aria-label="Work gallery, scroll horizontally to see more"
          className="mt-16 -mx-5 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-px-5 px-5 pb-6 md:-mx-12 md:gap-8 md:scroll-px-12 md:px-12"
        >
          {items.map((item) => (
            <li key={item.id} data-reveal className="w-[78vw] shrink-0 snap-start md:w-[38vw] lg:w-[30vw]">
              <WorkTile
                item={item}
                onOpen={(selected) => (selected.kind === 'video' ? setVideoItem(selected) : openPhoto(selected))}
              />
            </li>
          ))}
        </ul>
      </div>

      <PhotoLightbox
        photos={photoItems}
        index={photoIndex}
        onIndexChange={setPhotoIndex}
      />
      <VideoLightbox item={videoItem} onClose={() => setVideoItem(null)} />
    </section>
  )
}
