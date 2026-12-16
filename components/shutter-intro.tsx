'use client'

import { type ReactNode, useCallback, useId, useRef, useState, useEffect } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap, ScrollTrigger } from '@/lib/gsap'
import { useReducedMotion } from '@/hooks/use-reduced-motion'

const BLADES = 8
const DEFAULT_SIZE = { width: 1600, height: 900 }
type Point = { x: number; y: number }

function polar(cx: number, cy: number, r: number, a: number): Point {
  return { x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) }
}
const p = (point: Point) => `${point.x.toFixed(2)} ${point.y.toFixed(2)}`

/* Curved overlapping iris blades. Their outer ends are anchored beyond the lens
   housing while their inner edges follow a genuinely circular aperture. */
function bladePath(cx: number, cy: number, inner: number, outer: number, angle: number, turn: number) {
  const sweep = Math.PI * 2 / BLADES
  const a = angle + turn
  const start = polar(cx, cy, inner, a)
  const end = polar(cx, cy, inner, a + sweep)
  const farEnd = polar(cx, cy, outer, angle + sweep + .92)
  const farStart = polar(cx, cy, outer, angle + .92)
  const mid = polar(cx, cy, (inner + outer) * .52, a + sweep + .52)
  const other = polar(cx, cy, (inner + outer) * .52, a + .52)
  return `M ${p(start)} A ${inner} ${inner} 0 0 1 ${p(end)} Q ${p(mid)} ${p(farEnd)} A ${outer} ${outer} 0 0 0 ${p(farStart)} Q ${p(other)} ${p(start)} Z`
}

export function ShutterIntro({ children, onComplete }: { children: ReactNode; onComplete: () => void }) {
  const reduced = useReducedMotion()
  const wrapper = useRef<HTMLDivElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const completed = useRef(false)
  const [progress, setProgress] = useState(0)
  const [done, setDone] = useState(false)
  const [size, setSize] = useState(DEFAULT_SIZE)
  const id = useId().replace(/:/g, '')
  const complete = useCallback(() => {
    if (completed.current) return
    completed.current = true
    setDone(true)
    onComplete()
  }, [onComplete])

  useEffect(() => {
    if (reduced) complete()
  }, [reduced, complete])

  useEffect(() => {
    const el = stage.current
    if (!el) return
    const observer = new ResizeObserver(([entry]) => {
      if (entry.contentRect.width && entry.contentRect.height) {
        setSize({ width: entry.contentRect.width, height: entry.contentRect.height })
      }
    })
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  useGSAP(() => {
    if (reduced || !wrapper.current || completed.current) return
    const driver = { progress: 0 }
    const animation = gsap.to(driver, {
      progress: 1, ease: 'none',
      onUpdate: () => {
        if (completed.current) return
        setProgress(driver.progress)
        if (driver.progress >= .995) complete()
      },
      scrollTrigger: {
        trigger: wrapper.current, start: 'top top', end: 'bottom bottom',
        scrub: .18,
        onLeave: () => complete(),
      },
    })
    if ((animation.scrollTrigger?.progress ?? 0) >= .995) complete()
  }, { scope: wrapper, dependencies: [reduced, complete], revertOnUpdate: true })

  function skip() {
    complete()
    const el = wrapper.current
    if (el && !reduced) {
      const top = el.getBoundingClientRect().top + window.scrollY + el.offsetHeight - window.innerHeight
      window.scrollTo({ top, behavior: 'instant' })
    }
  }

  const show = !done && !reduced
  const { width, height } = size
  const cx = width / 2
  const cy = height / 2
  const diagonal = Math.hypot(cx, cy)
  // Gentle acceleration at the start, then the iris expands beyond all corners.
  const amount = progress * progress * (3 - 2 * progress)
  const hole = Math.max(.01, diagonal * amount * 1.08)
  const diameterPercent = Math.min(101, amount * 108)
  const outer = diagonal * 1.24
  const ringRadius = Math.min(width, height) * .43
  const turn = .38 - amount * .70

  return (
    <div id="home" ref={wrapper} className="relative" style={{ height: reduced ? '100svh' : '175svh' }}>
      <div ref={stage} className="sticky top-0 h-svh min-h-[420px] w-full overflow-hidden">
        <div className="h-full" inert={show}>{children}</div>

        {show && (
          <>
            <div
              className="absolute inset-0 z-30 overflow-hidden bg-[#030404]"
              aria-hidden="true"
              style={{
                maskImage: `radial-gradient(circle farthest-corner at center, transparent ${diameterPercent}%, black ${diameterPercent + .08}%)`,
                WebkitMaskImage: `radial-gradient(circle farthest-corner at center, transparent ${diameterPercent}%, black ${diameterPercent + .08}%)`,
              }}
            >
              <svg viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none" className="absolute inset-0 size-full">
                <defs>
                  <radialGradient id={`${id}-housing`}>
                    <stop offset="0" stopColor="#171b1c" />
                    <stop offset=".67" stopColor="#141719" />
                    <stop offset=".85" stopColor="#08090a" />
                    <stop offset="1" stopColor="#020303" />
                  </radialGradient>
                  <radialGradient id={`${id}-vignette`}>
                    <stop offset=".35" stopColor="#000" stopOpacity="0"/>
                    <stop offset="1" stopColor="#000" stopOpacity=".84"/>
                  </radialGradient>
                  <linearGradient id={`${id}-edge`} x1="0" y1="0" x2="1" y2="1">
                    <stop stopColor="#685a42" stopOpacity=".7"/>
                    <stop offset=".45" stopColor="#252a2a" stopOpacity=".75"/>
                    <stop offset="1" stopColor="#07090a"/>
                  </linearGradient>
                  {Array.from({length: BLADES}, (_,i) => (
                    <linearGradient key={i} id={`${id}-blade-${i}`} gradientTransform={`rotate(${i * 45 + 24},.5,.5)`}>
                      <stop offset="0" stopColor="#0a0c0e" />
                      <stop offset=".45" stopColor="#252a2d" />
                      <stop offset=".52" stopColor="#15191a" />
                      <stop offset="1" stopColor="#080a0b" />
                    </linearGradient>
                  ))}
                </defs>
                <rect width={width} height={height} fill={`url(#${id}-housing)`} />
                {Array.from({ length: BLADES }, (_, i) => (
                  <path key={i}
                    d={bladePath(cx,cy,hole,outer,i * Math.PI * 2 / BLADES - Math.PI/2,turn)}
                    fill={`url(#${id}-blade-${i})`}
                    stroke="#050607" strokeWidth="2.5" strokeLinejoin="round" />
                ))}
                <g opacity={Math.max(0,1 - progress * 1.3)} fill="none" pointerEvents="none">
                  <circle cx={cx} cy={cy} r={ringRadius} stroke={`url(#${id}-edge)`} strokeWidth="2"/>
                  <circle cx={cx} cy={cy} r={ringRadius + 8} stroke="#655236" strokeOpacity=".34" strokeWidth=".8"/>
                  <circle cx={cx} cy={cy} r={ringRadius + 16} stroke="#08090a" strokeWidth="7"/>
                  <circle cx={cx} cy={cy} r={ringRadius + 23} stroke="#6b634e" strokeOpacity=".22" strokeWidth=".7"/>
                  {Array.from({length:72},(_,i) => {
                    const a = i * Math.PI/36
                    const inner = polar(cx,cy,ringRadius + (i % 6 === 0 ? 26 : 29),a)
                    const end = polar(cx,cy,ringRadius + 34,a)
                    return <line key={i} x1={inner.x} y1={inner.y} x2={end.x} y2={end.y} stroke="#baa782" strokeOpacity={i % 6 === 0 ? .30 : .14} strokeWidth=".9"/>
                  })}
                </g>
                <rect width={width} height={height} fill={`url(#${id}-vignette)`} />
              </svg>

              <div className="pointer-events-none absolute inset-0 flex items-center justify-center text-center"
                style={{ transform: `scale(${1 + amount * .17})`, opacity: 1 - Math.max(0,(progress - .48)/.52) }}>
                <p className="shutter-wordmark max-w-[94%] font-display text-[clamp(3rem,12vw,10rem)] leading-[.94] tracking-[-.025em] uppercase">
                  <span className="block">Rathod&apos;s</span>
                  <span className="block">Gallery</span>
                </p>
              </div>
            </div>

            <button type="button" onClick={skip} className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-40 focus:bg-black focus:px-4 focus:py-3 focus:text-gold-light">
              Skip intro
            </button>
          </>
        )}
      </div>
    </div>
  )
}
