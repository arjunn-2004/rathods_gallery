'use client'

import { useState } from 'react'
import type { WorkItem } from '@/lib/portfolio'
import { WorkTile } from './work-tile'
import { PhotoLightbox } from './photo-lightbox'
import { VideoLightbox } from './video-lightbox'

export function ServiceGallery({ items }: { items: WorkItem[] }) {
  const [photoIndex, setPhotoIndex] = useState<number | null>(null)
  const [videoItem, setVideoItem] = useState<WorkItem | null>(null)
  const photos = items.filter(item => item.kind === 'photo')
  const landscape = items.filter(item => item.orientation !== 'vertical')
  const vertical = items.filter(item => item.orientation === 'vertical')
  function open(item: WorkItem) {
    if (item.kind === 'video') setVideoItem(item)
    else setPhotoIndex(photos.findIndex(photo => photo.id === item.id))
  }
  return (
    <>
      {landscape.length > 0 && (
        <ul className="grid gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {landscape.map(item => (
            <li key={item.id}><WorkTile item={item} onOpen={open} /></li>
          ))}
        </ul>
      )}
      {vertical.length > 0 && (
        <ul className={`grid grid-cols-2 gap-x-4 gap-y-6 sm:gap-x-5 md:grid-cols-3 lg:grid-cols-4 ${landscape.length ? 'mt-8' : ''}`}>
          {vertical.map(item => (
            <li key={item.id}><WorkTile item={item} onOpen={open} /></li>
          ))}
        </ul>
      )}
      <PhotoLightbox photos={photos} index={photoIndex} onIndexChange={setPhotoIndex} />
      <VideoLightbox item={videoItem} onClose={() => setVideoItem(null)} />
    </>
  )
}
