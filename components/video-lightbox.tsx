'use client'

import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'
import type { WorkItem } from '@/lib/portfolio'
import { cn } from '@/lib/utils'

type VideoLightboxProps = {
  item: WorkItem | null
  onClose: () => void
}

export function VideoLightbox({ item, onClose }: VideoLightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const isOpen = item !== null

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (isOpen && !dialog.open) dialog.showModal()
    if (!isOpen && dialog.open) dialog.close()
  }, [isOpen])

  return (
    <dialog
      ref={dialogRef}
      aria-label="Video player"
      onClose={onClose}
      className="m-0 h-svh max-h-none w-screen max-w-none bg-transparent p-0 text-ivory backdrop:bg-black/95"
    >
      {item?.video && (
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between gap-6 px-5 py-4 md:px-10">
            <p className="text-xs tracking-[0.25em] text-ivory/60 uppercase">
              {item.title}
              {item.status === 'sample' && <span className="ml-3 text-gold-light">Sample footage</span>}
            </p>
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label="Close video player"
              className="inline-flex size-12 items-center justify-center border border-ivory/20 text-ivory transition-colors hover:border-gold-light hover:text-gold-light"
            >
              <X aria-hidden="true" className="size-6" />
            </button>
          </div>
          <div className="flex min-h-0 flex-1 items-center justify-center p-4 md:p-10">
            <video
              key={item.id}
              src={item.video}
              poster={item.image}
              controls
              autoPlay
              playsInline
              preload="metadata"
              aria-label={item.title}
              className={cn(
                'max-h-full',
                item.orientation === 'vertical' ? 'aspect-[9/16] h-full' : 'aspect-video w-full max-w-6xl',
              )}
            />
          </div>
        </div>
      )}
    </dialog>
  )
}
