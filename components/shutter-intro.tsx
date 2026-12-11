'use client'

import { type ReactNode, useCallback, useRef, useState } from 'react'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from '@/lib/gsap'
import { useReducedMotion } from '@/hooks/use-reduced-motion'

const VIEWBOX = { width: 1600, height: 900 }
const CENTER = { x: 800, y: 450 }
const BLADE_COUNT = 6
const MIN_RADIUS = 28
const MAX_RADIUS = 1320
const FULLY_OPEN_AT = 0.85
const COMPLETE_AT = 0.98
const TITLE_FADE_END = 0.28
const CUE_FADE_END = 0.12

type ShutterIntroProps = {
  children: ReactNode
  onComplete: () => void
}

function clamp01(value: number) {
  return Math.min(1, Math.max(0, value))
}

function easeInOutCubic(t: number) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
}

/* The opening is a six-blade iris: the hole's vertices rotate slightly as it widens. */
function aperturePoints(radius: number, rotationDeg: number) {
  return Array.from({ length: BLADE_COUNT }, (_, index) => {
    const angle = ((rotationDeg + (index * 360) / BLADE_COUNT - 90) * Math.PI) / 180
    const x = CENTER.x + Math.cos(angle) * radius
    const y = CENTER.y + Math.sin(angle) * radius
    return `${x.toFixed(1)},${y.toFixed(1)}`
  }).join(' ')
}

export function ShutterIntro({ children, onComplete }: ShutterIntroProps) {
  const reduced = useReducedMotion()
  const wrapperRef = useRef<HTMLDivElement>(null)
  const completedRef = useRef(false)
  const [progress, setProgress] = useState(0)
  const [done, setDone] = useState(false)

  const complete = useCallback(() => {
    if (completedRef.current) return
    completedRef.current = true
    setProgress(1)
    setDone(true)
    onComplete()
  }, [onComplete])

  useGSAP(
    () => {
      const wrapper = wrapperRef.current
      if (reduced || !wrapper) return

      ScrollTrigger.create({
        trigger: wrapper,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.6,
        onUpdate: ({ progress: scrollProgress }) => {
          if (completedRef.current) return
          setProgress(scrollProgress)
          if (scrollProgress >= COMPLETE_AT) complete()
        },
      })
    },
    { scope: wrapperRef, dependencies: [reduced, complete] },
  )

  const skip = () => {
    if (reduced) {
      complete()
      return
    }
    const wrapper = wrapperRef.current
    if (!wrapper) return
    const target = wrapper.getBoundingClientRect().top + window.scrollY + wrapper.offsetHeight - window.innerHeight
    window.scrollTo({ top: target, behavior: 'smooth' })
  }

  const open = reduced ? (done ? 1 : 0) : progress
  const openAmount = easeInOutCubic(clamp01(open / FULLY_OPEN_AT))
  const radius = MIN_RADIUS + (MAX_RADIUS - MIN_RADIUS) * openAmount
  const points = aperturePoints(radius, openAmount * 24)
  const titleOpacity = 1 - clamp01(open / TITLE_FADE_END)
  const titleScale = 1 + openAmount * 0.3
  const cueOpacity = 1 - clamp01(open / CUE_FADE_END)

  return (
    <div ref={wrapperRef} className="relative" style={{ height: reduced ? '100svh' : '300svh' }}>
      <div className="sticky top-0 h-svh w-full overflow-hidden">
        {children}

        {!done && (
          <div className="absolute inset-0 z-20">
            <svg
              viewBox={`0 0 ${VIEWBOX.width} ${VIEWBOX.height}`}
              preserveAspectRatio="xMidYMid slice"
              className="absolute inset-0 size-full"
              aria-hidden="true"
              focusable="false"
            >
              <defs>
                <mask
                  id="shutter-aperture"
                  maskUnits="userSpaceOnUse"
                  x="0"
                  y="0"
                  width={VIEWBOX.width}
                  height={VIEWBOX.height}
                >
                  <rect width={VIEWBOX.width} height={VIEWBOX.height} fill="#fff" />
                  <polygon points={points} fill="#000" />
                </mask>
              </defs>
              <rect width={VIEWBOX.width} height={VIEWBOX.height} fill="#000" mask="url(#shutter-aperture)" />
              <polygon
                points={points}
                fill="none"
                stroke="rgb(245 215 142 / 0.45)"
                strokeWidth={1.5}
                vectorEffect="non-scaling-stroke"
              />
            </svg>

            <div
              className="absolute inset-0 flex items-center justify-center px-4"
              style={{ opacity: titleOpacity, transform: `scale(${titleScale})` }}
            >
              <p className="pointer-events-none text-center font-display leading-[0.82] uppercase select-none">
                <span className="brand-mask block text-[min(21vw,30svh)] md:text-[min(19vw,28svh)]">RATHOD&apos;S</span>
                <span className="brand-mask block text-[min(21vw,30svh)] md:text-[min(19vw,28svh)]">GALLERY</span>
              </p>
            </div>

            {!reduced && (
              <div
                className="absolute inset-x-0 bottom-10 flex flex-col items-center gap-4"
                style={{ opacity: cueOpacity }}
              >
                <span className="text-[0.65rem] font-semibold tracking-[0.35em] text-ivory/70 uppercase">
                  Scroll to explore
                </span>
                <span className="scroll-line block h-14 w-px bg-gold-light" aria-hidden="true" />
              </div>
            )}

            <div className="absolute bottom-6 left-5 md:left-12">
              <button
                type="button"
                onClick={reduced ? complete : skip}
                className="min-h-11 px-4 text-xs font-semibold tracking-[0.25em] text-ivory/80 uppercase underline-offset-8 hover:text-gold-light hover:underline"
              >
                {reduced ? 'Enter the gallery' : 'Skip intro'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
