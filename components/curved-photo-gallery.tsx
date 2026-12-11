'use client'

import Image from 'next/image'
import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from '@/lib/gsap'
import { useReducedMotion } from '@/hooks/use-reduced-motion'
import { WORK_ITEMS, type WorkItem } from '@/lib/portfolio'

const ARC_IDS = [
  'golden-vows',
  'profile-in-gold',
  'stage-light',
  'dusk-shoreline',
  'under-the-archway',
  'light-trails',
  'chiaroscuro',
]

const ARC_FRAMES = ARC_IDS.flatMap((id) => {
  const item = WORK_ITEMS.find((workItem) => workItem.id === id)
  return item ? [item] : []
})

const ARC_SWEEP_RADIANS = Math.PI * 0.39

/* Positions frames on a dome above the camera, from left edge (-1) to right edge (+1). */
/* Rounded so server and browser serialize identical style values during hydration. */
function round2(value: number) {
  return Math.round(value * 100) / 100
}

function arcPosition(index: number, count: number) {
  const t = count === 1 ? 0 : (index / (count - 1)) * 2 - 1
  const angle = t * ARC_SWEEP_RADIANS
  return {
    x: round2(50 + 40 * Math.sin(angle)),
    y: round2(78 - 56 * Math.cos(angle)),
    tiltDeg: round2(t * 10),
  }
}

export function CurvedPhotoGallery() {
  const rootRef = useRef<HTMLUListElement>(null)
  const reduced = useReducedMotion()

  useGSAP(
    () => {
      if (reduced || !rootRef.current) return
      gsap.from('[data-arc-inner]', {
        opacity: 0,
        y: 60,
        scale: 0.86,
        duration: 1.4,
        ease: 'power3.out',
        stagger: 0.14,
        scrollTrigger: { trigger: rootRef.current, start: 'top 75%' },
      })
    },
    { scope: rootRef, dependencies: [reduced] },
  )

  return (
    <ul ref={rootRef} aria-label="Photographs made with this camera" className="pointer-events-none absolute inset-0">
      {ARC_FRAMES.map((item: WorkItem, index) => {
        const position = arcPosition(index, ARC_FRAMES.length)
        return (
          <li
            key={item.id}
            className="absolute aspect-[4/5] w-[27%] md:w-[15%]"
            style={{
              left: `${position.x}%`,
              top: `${position.y}%`,
              translate: '-50% -50%',
              rotate: `${position.tiltDeg}deg`,
              zIndex: 1,
            }}
          >
            <div data-arc-inner className="relative size-full overflow-hidden bg-ink">
              <Image
                src={item.image}
                alt={item.alt}
                fill
                sizes="(min-width: 768px) 15vw, 27vw"
                className="object-cover"
              />
            </div>
          </li>
        )
      })}
    </ul>
  )
}
