'use client'

import { type ReactNode, useCallback, useId, useRef, useState, useEffect } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from '@/lib/gsap'
import { useReducedMotion } from '@/hooks/use-reduced-motion'

const BLADES = 8
const SWEEP = Math.PI * 2 / BLADES
const OPEN_ANGLE = 62
const PIVOT_OFFSET = OPEN_ANGLE * Math.PI / 720
const DEFAULT_SIZE = { width: 1600, height: 900 }
type Point = { x: number; y: number }

function polar(cx: number, cy: number, r: number, a: number): Point {
  return { x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) }
}
const p = (point: Point) => `${point.x.toFixed(2)} ${point.y.toFixed(2)}`

/*
 * Fixed, curved iris leaves. Neighboring leaves share exactly the same
 * Bézier edge at rest. Each rigid leaf swivels about its own hidden hinge
 * outside the frame, like an iris mechanism. The outline, metal surface
 * and printed lettering rotate together without stretching or morphing.
 */
function bladeGeometry(cx: number, cy: number, outer: number, i: number) {
  function seam(index: number) {
    const a = index * SWEEP - Math.PI / 2
    return {
      control1: polar(cx,cy,outer * .27,a - 1.04),
      control2: polar(cx,cy,outer * .66,a + .10),
      end: polar(cx,cy,outer,a + .53),
      a,
    }
  }
  const tip = { x: cx, y: cy }
  const start = seam(i), next = seam(i + 1)
  return {
    path: `M ${p(tip)} C ${p(start.control1)} ${p(start.control2)} ${p(start.end)} A ${outer} ${outer} 0 0 1 ${p(next.end)} C ${p(next.control2)} ${p(next.control1)} ${p(tip)} Z`,
    // The hinge is placed tangentially to this direction so the inner tip
    // sweeps outward in an arc while adjacent leaves separate.
    angle: start.a + .045 + SWEEP * .5,
  }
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

  useEffect(() => { if (reduced) complete() }, [reduced, complete])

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
        if (driver.progress >= .997) complete()
      },
      scrollTrigger: {
        trigger: wrapper.current, start: 'top top', end: 'bottom bottom',
        scrub: .24,
        onLeave: () => complete(),
      },
    })
    if ((animation.scrollTrigger?.progress ?? 0) >= .997) complete()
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
  const cx = width / 2, cy = height / 2
  const diagonal = Math.hypot(cx,cy)
  // A restrained acceleration at the beginning keeps tiny scroll movements
  // from jolting the iris. The leaves gain momentum through the mid-sweep.
  const amount = progress * progress * (2 - progress)
  const outer = diagonal * 2.8
  const font = Math.min(width * .19, height * .19, 178)
  const blades = Array.from({length:BLADES},(_,i)=>bladeGeometry(cx,cy,outer,i))
  const rotation = OPEN_ANGLE * amount
  const separation = Math.min(1, progress * 3)

  return (
    <div id="home" ref={wrapper} className="relative" style={{ height: reduced ? '100svh' : '190svh' }}>
      <div ref={stage} className="sticky top-0 h-svh w-full overflow-hidden">
        <div className="h-full" inert={show}>{children}</div>

        {show && (
          <>
            <svg className="absolute inset-0 z-30 size-full select-none" viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none" aria-hidden="true" data-shutter-progress={progress.toFixed(3)}>
              <defs>
                <linearGradient id={`${id}-gold`} x1="10%" y1="0%" x2="95%" y2="100%">
                  <stop offset="0%" stopColor="#fff1ca" />
                  <stop offset="32%" stopColor="#d9b867" />
                  <stop offset="63%" stopColor="#a77b31" />
                  <stop offset="83%" stopColor="#ebcd82" />
                  <stop offset="100%" stopColor="#a67b35" />
                </linearGradient>
                <linearGradient id={`${id}-shine`} gradientUnits="userSpaceOnUse" x1={cx-font*2.8} y1={cy+font} x2={cx+font*2.8} y2={cy-font}>
                  <stop offset="0" stopColor="#fff6d3" stopOpacity="0" />
                  <stop offset=".35" stopColor="#fff6d3" stopOpacity="0" />
                  <stop offset=".47" stopColor="#fff6d3" stopOpacity=".22" />
                  <stop offset=".5" stopColor="#ffffff" stopOpacity=".98" />
                  <stop offset=".54" stopColor="#ffefbb" stopOpacity=".32" />
                  <stop offset=".65" stopColor="#fff6d3" stopOpacity="0" />
                  <stop offset="1" stopColor="#fff6d3" stopOpacity="0" />
                  <animateTransform attributeName="gradientTransform" type="translate" values={`${-font*6} 0; ${font*6} 0; ${font*6} 0`} keyTimes="0; .57; 1" dur="3.8s" repeatCount="indefinite" />
                </linearGradient>
                <g id={`${id}-letters`} className="font-shutter" fontSize={font} textAnchor="middle" dominantBaseline="central" letterSpacing={-font*.025}>
                  <text x={cx} y={cy-font*.48}>RATHOD&apos;S</text>
                  <text x={cx} y={cy+font*.48}>GALLERY</text>
                </g>
                {blades.map((blade,i)=>(
                  <linearGradient key={i} id={`${id}-metal-${i}`} gradientUnits="userSpaceOnUse"
                    x1={cx} y1={cy} x2={cx+Math.cos(blade.angle)*diagonal} y2={cy+Math.sin(blade.angle)*diagonal}>
                    <stop offset="0%" stopColor="#131516"/>
                    <stop offset="48%" stopColor="#0e1011"/>
                    <stop offset="100%" stopColor="#080909"/>
                  </linearGradient>
                ))}
                {blades.map((blade,i)=>(
                  <clipPath key={i} id={`${id}-clip-${i}`} clipPathUnits="userSpaceOnUse">
                    <path d={blade.path} />
                  </clipPath>
                ))}
              </defs>
              {/* Seal only the subpixel joins at rest. Once scrolling starts
                  there is no covering mask: true gaps expose the hero. */}
              {progress < .001 && <rect width={width} height={height} fill="#080808"/>}
              {blades.map((blade,i)=>{
                // A fixed off-screen pivot creates real circular motion of
                // every point on the blade, including the gold wordmark.
                const pivot = polar(cx, cy, diagonal * 1.12, blade.angle + Math.PI / 2 + PIVOT_OFFSET)
                return (
                  <g key={i} data-shutter-blade={i} transform={`rotate(${rotation.toFixed(3)} ${pivot.x.toFixed(2)} ${pivot.y.toFixed(2)})`}>
                    <path d={blade.path} fill={`url(#${id}-metal-${i})`}/>
                    <g clipPath={`url(#${id}-clip-${i})`}>
                      <use href={`#${id}-letters`} fill={`url(#${id}-gold)`}/>
                      <use href={`#${id}-letters`} fill={`url(#${id}-shine)`}/>
                    </g>
                    <path d={blade.path} fill="none" stroke="#878b8d"
                      strokeWidth={.6} strokeLinejoin="miter" strokeMiterlimit={3}
                      opacity={.075 + .055 * separation}/>
                  </g>
                )
              })}
            </svg>
            <button type="button" onClick={skip} className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-40 focus:bg-black focus:px-4 focus:py-3 focus:text-gold-light">
              Skip intro
            </button>
          </>
        )}
      </div>
    </div>
  )
}
