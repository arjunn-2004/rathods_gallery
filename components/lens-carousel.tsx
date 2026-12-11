'use client'

import Image from 'next/image'
import { type KeyboardEvent, type PointerEvent, useCallback, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { LENSES } from '@/lib/equipment'
import { cn } from '@/lib/utils'
import { EquipmentViewer } from './equipment-viewer'

const SWIPE_THRESHOLD_PX = 60

/* Shortest signed distance from the active slide, so a three-item loop wraps cleanly. */
function signedOffset(index: number, active: number, count: number) {
  let offset = index - active
  if (offset > count / 2) offset -= count
  if (offset < -count / 2) offset += count
  return offset
}

export function LensCarousel() {
  const [active, setActive] = useState(0)
  const dragStartX = useRef<number | null>(null)
  const count = LENSES.length
  const lens = LENSES[active]

  const step = useCallback((delta: number) => {
    setActive((current) => (current + delta + count) % count)
  }, [count])

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    dragStartX.current = event.clientX
  }

  const handlePointerUp = (event: PointerEvent<HTMLDivElement>) => {
    const startX = dragStartX.current
    dragStartX.current = null
    if (startX === null) return
    const distance = event.clientX - startX
    if (Math.abs(distance) >= SWIPE_THRESHOLD_PX) step(distance < 0 ? 1 : -1)
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault()
      step(1)
    }
    if (event.key === 'ArrowLeft') {
      event.preventDefault()
      step(-1)
    }
  }

  return (
    <div className="px-5 py-28 md:px-12 md:py-40">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow">Lenses</p>
            <h3 className="mt-4 font-display text-[clamp(2.75rem,7vw,6rem)] leading-none text-ivory uppercase">
              Three focal lengths
            </h3>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-ivory/55">
            Swipe, drag or use the arrow keys to move between lenses.
          </p>
        </div>

        <div
          role="group"
          aria-roledescription="carousel"
          aria-label="Sony lenses"
          tabIndex={0}
          onKeyDown={handleKeyDown}
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          onPointerCancel={() => (dragStartX.current = null)}
          className="relative mt-12 h-[min(92vw,470px)] touch-pan-y overflow-hidden outline-none select-none focus-visible:outline-offset-[-4px] md:h-[520px]"
        >
          {LENSES.map((item, index) => {
            const offset = signedOffset(index, active, count)
            const isActive = offset === 0
            return (
              <div
                key={item.id}
                role="group"
                aria-roledescription="slide"
                aria-label={`${index + 1} of ${count}: ${item.name}`}
                aria-hidden={!isActive}
                className="absolute top-1/2 left-1/2 size-[min(74vw,420px)] transition-[translate,scale,opacity] duration-[900ms] ease-(--ease-cinematic)"
                style={{
                  translate: `calc(-50% + ${offset * 105}%) -50%`,
                  scale: isActive ? 1 : 0.7,
                  opacity: isActive ? 1 : Math.abs(offset) === 1 ? 0.3 : 0,
                  zIndex: isActive ? 2 : 1,
                }}
              >
                {isActive ? (
                  <EquipmentViewer
                    model={item.model}
                    image={item.image}
                    alt={item.alt}
                    sizes="(min-width: 768px) 420px, 74vw"
                    priority
                  />
                ) : (
                  <Image src={item.image} alt="" fill sizes="(min-width: 768px) 420px, 74vw" className="object-contain" />
                )}
              </div>
            )
          })}
        </div>

        <div className="mt-8 text-center" aria-live="polite">
          <h4 className="font-display text-[clamp(2.5rem,8vw,6.5rem)] leading-none text-ivory uppercase">
            {lens.name}
          </h4>
          {lens.description && (
            <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-ivory/65 md:text-base">
              {lens.description}
            </p>
          )}
        </div>

        <div className="mt-10 flex items-center justify-center gap-6">
          <button
            type="button"
            onClick={() => step(-1)}
            aria-label="Previous lens"
            className="inline-flex size-12 items-center justify-center border border-ivory/20 text-ivory hover:border-gold-light hover:text-gold-light"
          >
            <ChevronLeft aria-hidden="true" className="size-5" />
          </button>

          <div className="flex items-center gap-1">
            {LENSES.map((item, index) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActive(index)}
                aria-label={`Show ${item.name}`}
                aria-current={index === active ? 'true' : undefined}
                className="flex h-11 w-9 items-center"
              >
                <span
                  className={cn(
                    'block h-0.5 w-full transition-colors duration-500',
                    index === active ? 'bg-gold' : 'bg-ivory/25 hover:bg-ivory/50',
                  )}
                />
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => step(1)}
            aria-label="Next lens"
            className="inline-flex size-12 items-center justify-center border border-ivory/20 text-ivory hover:border-gold-light hover:text-gold-light"
          >
            <ChevronRight aria-hidden="true" className="size-5" />
          </button>
        </div>
      </div>
    </div>
  )
}
