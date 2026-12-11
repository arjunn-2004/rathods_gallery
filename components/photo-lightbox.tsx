'use client'

import Image from 'next/image'
import { useEffect, useRef } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import type { WorkItem } from '@/lib/portfolio'

type PhotoLightboxProps = {
  photos: WorkItem[]
  index: number | null
  onIndexChange: (index: number | null) => void
}

const CONTROL_CLASS =
  'inline-flex size-12 shrink-0 items-center justify-center border border-ivory/20 text-ivory transition-colors hover:border-gold-light hover:text-gold-light'

export function PhotoLightbox({ photos, index, onIndexChange }: PhotoLightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const isOpen = index !== null
  const current = index !== null ? photos[index] : undefined
  const count = photos.length

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (isOpen && !dialog.open) dialog.showModal()
    if (!isOpen && dialog.open) dialog.close()
  }, [isOpen])

  const step = (delta: number) => {
    if (index === null || count === 0) return
    onIndexChange((index + delta + count) % count)
  }

  return (
    <dialog
      ref={dialogRef}
      aria-label="Photograph viewer"
      onClose={() => onIndexChange(null)}
      onKeyDown={(event) => {
        if (event.key === 'ArrowRight') step(1)
        if (event.key === 'ArrowLeft') step(-1)
      }}
      className="m-0 h-svh max-h-none w-screen max-w-none bg-transparent p-0 text-ivory backdrop:bg-black/95"
    >
      {current && index !== null && (
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between gap-6 px-5 py-4 md:px-10">
            <p className="text-xs tracking-[0.25em] text-ivory/60 uppercase">
              {index + 1} / {count} · {current.title}
              {current.status === 'sample' && <span className="ml-3 text-gold-light">Sample</span>}
            </p>
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label="Close photograph viewer"
              className={CONTROL_CLASS}
            >
              <X aria-hidden="true" className="size-6" />
            </button>
          </div>

          <div className="relative min-h-0 flex-1 px-4 md:px-24">
            <Image
              key={current.id}
              src={current.image}
              alt={current.alt}
              fill
              sizes="100vw"
              className="object-contain"
            />
          </div>

          <div className="flex items-center justify-between gap-4 px-5 py-6 md:px-10">
            <button type="button" onClick={() => step(-1)} aria-label="Previous photograph" className={CONTROL_CLASS}>
              <ChevronLeft aria-hidden="true" className="size-6" />
            </button>
            <p className="text-center font-display text-2xl uppercase md:text-3xl">{current.title}</p>
            <button type="button" onClick={() => step(1)} aria-label="Next photograph" className={CONTROL_CLASS}>
              <ChevronRight aria-hidden="true" className="size-6" />
            </button>
          </div>
        </div>
      )}
    </dialog>
  )
}
