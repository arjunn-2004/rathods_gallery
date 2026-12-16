'use client'

import { useMemo, useState } from 'react'
import { WORK_FILTERS, WORK_ITEMS, type WorkCategory, type WorkItem } from '@/lib/portfolio'
import { cn } from '@/lib/utils'
import { PhotoLightbox } from './photo-lightbox'
import { ReelFilmstrip } from './reel-filmstrip'
import { VideoLightbox } from './video-lightbox'
import { WorkTile } from './work-tile'
import { SectionBackdrop } from './section-backdrop'

const order = ['under-the-archway', 'profile-in-gold', 'golden-vows', 'stage-motion', 'dusk-shoreline', 'opening-reel', 'chiaroscuro', 'stage-light', 'light-trails', 'opening-frame']

export function PortfolioGallery() {
  const [filter, setFilter] = useState<WorkCategory>('all')
  const [photoIndex, setPhotoIndex] = useState<number | null>(null)
  const [videoItem, setVideoItem] = useState<WorkItem | null>(null)
  const items = useMemo(() => WORK_ITEMS.filter(item => filter === 'all' || item.categories.includes(filter))
    .sort((a,b) => (order.indexOf(a.id) < 0 ? order.length : order.indexOf(a.id)) - (order.indexOf(b.id) < 0 ? order.length : order.indexOf(b.id))), [filter])
  const gridItems = items.filter(item => item.orientation !== 'vertical')
  const reelItems = items.filter(item => item.orientation === 'vertical')
  const photoItems = items.filter(item => item.kind === 'photo')
  function open(item: WorkItem) {
    if (item.kind === 'video') setVideoItem(item)
    else {
      const index = photoItems.findIndex(photo => photo.id === item.id)
      if (index >= 0) setPhotoIndex(index)
    }
  }

  return (
    <section id="work" aria-labelledby="work-heading" className="section-pad bg-black">
      <div className="section-inner">
        <header className="section-title-wrap flex flex-col gap-5 border-b border-ivory/15 pb-7 md:flex-row md:items-end md:justify-between">
          <SectionBackdrop label="WORK" />
          <div>
            <p className="eyebrow mb-4">Selected work</p>
            <h2 id="work-heading" className="section-heading"><span className="block">Every frame</span><span className="block text-gold-metal">tells a story.</span></h2>
          </div>
          {WORK_ITEMS.some(item => item.status === 'sample') && <p className="max-w-sm text-sm leading-relaxed text-ivory/60">Sample images and films are shown for illustration until real client work is added.</p>}
        </header>
        <div role="group" aria-label="Filter work by category" className="mt-6 flex gap-2 overflow-x-auto pb-3">
          {WORK_FILTERS.map(option => (
            <button key={option.value} type="button" aria-pressed={filter === option.value}
              onClick={() => {setPhotoIndex(null); setVideoItem(null); setFilter(option.value)}}
              className={cn('min-h-11 shrink-0 border px-4 text-xs font-semibold transition-colors', filter === option.value ? 'border-gold bg-gold text-black' : 'border-ivory/20 text-ivory/75 hover:border-gold-light hover:text-ivory')}>
              {option.label}
            </button>
          ))}
        </div>
        {gridItems.length > 0 && (
          <ul key={filter} className="gallery-enter mt-5 grid grid-cols-1 gap-x-5 gap-y-8 sm:grid-cols-2 xl:grid-cols-3">
            {gridItems.map((item,index) => {
              const featured = filter === 'all' && index === 0
              return <li key={item.id} className={cn('min-w-0', featured && 'sm:col-span-2')}>
                <WorkTile item={item} onOpen={open} featured={featured} />
              </li>
            })}
          </ul>
        )}
        {reelItems.length > 0 && <ReelFilmstrip items={reelItems} onOpen={open} />}
      </div>
      <PhotoLightbox photos={photoItems} index={photoIndex} onIndexChange={setPhotoIndex} />
      <VideoLightbox item={videoItem} onClose={() => setVideoItem(null)} />
    </section>
  )
}
