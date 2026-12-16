'use client'

import { type ReactNode, useCallback, useRef, useState } from 'react'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from '@/lib/gsap'
import { useReducedMotion } from '@/hooks/use-reduced-motion'
import { ArrowDown } from 'lucide-react'

const W = 1600
const H = 900

function aperturePoints(radius: number, rotation: number) {
  return Array.from({ length: 6 }, (_, i) => {
    const a = (rotation + i * 60 - 90) * Math.PI / 180
    return `${(800 + Math.cos(a) * radius).toFixed(1)},${(450 + Math.sin(a) * radius).toFixed(1)}`
  }).join(' ')
}

export function ShutterIntro({ children, onComplete }: { children: ReactNode; onComplete: () => void }) {
  const reduced = useReducedMotion()
  const wrapper = useRef<HTMLDivElement>(null)
  const completed = useRef(false)
  const [progress, setProgress] = useState(0)
  const [done, setDone] = useState(false)

  const complete = useCallback(() => {
    if (completed.current) return
    completed.current = true
    setDone(true)
    onComplete()
  }, [onComplete])

  useGSAP(() => {
    if (reduced || !wrapper.current) return
    const trigger = ScrollTrigger.create({
      trigger: wrapper.current,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: ({ progress: p }) => {
        if (completed.current) return
        setProgress(p)
        if (p >= 0.92) complete()
      },
    })
    if (trigger.progress >= 0.92) complete()
  }, { scope: wrapper, dependencies: [reduced, complete], revertOnUpdate: true })

  function enter() {
    complete()
    const el = wrapper.current
    if (el && !reduced) {
      const top = el.getBoundingClientRect().top + window.scrollY + el.offsetHeight - window.innerHeight
      window.scrollTo({ top, behavior: 'smooth' })
    }
  }

  const amount = Math.min(1, progress / 0.86)
  const radius = 25 + 1300 * (1 - Math.pow(1 - amount, 2))
  const points = aperturePoints(radius, 24 * amount)
  const show = !done && !reduced

  return (
    <div id="home" ref={wrapper} className="relative" style={{ height: reduced ? '100svh' : '148svh' }}>
      <div className="sticky top-0 h-svh min-h-[500px] w-full overflow-hidden">
        <div className="h-full" inert={show}>{children}</div>
        {show && (
          <div className="absolute inset-0 z-20">
            <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full" aria-hidden="true">
              <defs>
                <mask id="gallery-iris-mask" maskUnits="userSpaceOnUse" x="0" y="0" width={W} height={H}>
                  <rect width={W} height={H} fill="white" />
                  <polygon points={points} fill="black" />
                </mask>
              </defs>
              <rect width={W} height={H} fill="#030303" mask="url(#gallery-iris-mask)" />
              <polygon points={points} fill="none" stroke="#d4af37" opacity="0.6" strokeWidth="1.25" vectorEffect="non-scaling-stroke" />
            </svg>
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-5 text-center" style={{ opacity: Math.max(0, 1 - progress / 0.32), transform: `scale(${1 + amount * 0.08})` }}>
              <p className="font-display text-[clamp(3.6rem,13vw,11.5rem)] leading-[0.94] tracking-[-0.02em] uppercase">
                <span className="brand-mask block">Rathod&apos;s</span>
                <span className="text-gold-metal block">Gallery</span>
              </p>
              <p className="mt-6 text-xs font-semibold tracking-[0.25em] text-ivory/65 uppercase">Photography &amp; film</p>
            </div>
            <div className="absolute inset-x-0 bottom-10 flex justify-center">
              <button type="button" onClick={enter} className="inline-flex min-h-12 items-center gap-3 border border-gold/65 bg-black/60 px-6 text-xs font-semibold tracking-[0.16em] text-gold-light uppercase hover:bg-gold hover:text-black">
                Enter gallery <ArrowDown className="size-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
