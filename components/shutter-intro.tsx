'use client'

import { type ReactNode, useCallback, useId, useRef, useState, useEffect } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from '@/lib/gsap'
import { useReducedMotion } from '@/hooks/use-reduced-motion'

const BLADES = 8
const SWEEP = Math.PI * 2 / BLADES
const DEFAULT_SIZE = { width: 1600, height: 900 }
type Point = { x: number; y: number }

function polar(cx: number, cy: number, r: number, a: number): Point {
  return { x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) }
}
const p = (point: Point) => `${point.x.toFixed(2)} ${point.y.toFixed(2)}`

/*
 * Eight individually drawn, curved iris leaves. Shared seam curves keep the
 * outside of the shutter closed. The inner tips and inset Bézier edge form a
 * rotating, petal-shaped opening; there is no circular mask or separate hole.
 */
function bladeGeometry(cx: number, cy: number, inner: number, outer: number, i: number, turn: number) {
  function seam(index: number) {
    const a = index * SWEEP - Math.PI / 2
    const r1 = inner + (outer - inner) * .27
    const r2 = inner + (outer - inner) * .66
    return {
      tip: polar(cx,cy,inner,a + turn),
      control1: polar(cx,cy,r1,a + turn - .32),
      control2: polar(cx,cy,r2,a + .10),
      end: polar(cx,cy,outer,a + .53),
      a,
    }
  }
  const start = seam(i), next = seam(i + 1)
  /* The unequal control radii give the inner edges a distinctive curved
     shutter-blade profile, including an actual point between adjacent leaves. */
  const inner1 = polar(cx,cy,inner * .48,next.a + turn - SWEEP * .12)
  const inner2 = polar(cx,cy,inner * .80,start.a + turn + SWEEP * .25)
  return {
    path: `M ${p(start.tip)} C ${p(start.control1)} ${p(start.control2)} ${p(start.end)} A ${outer} ${outer} 0 0 1 ${p(next.end)} C ${p(next.control2)} ${p(next.control1)} ${p(next.tip)} C ${p(inner1)} ${p(inner2)} ${p(start.tip)} Z`,
    seam: `M ${p(start.tip)} C ${p(start.control1)} ${p(start.control2)} ${p(start.end)}`,
    edge: `M ${p(next.tip)} C ${p(inner1)} ${p(inner2)} ${p(start.tip)}`,
    angle: start.a + turn + SWEEP * .5,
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
  const amount = progress * progress * (3 - 2 * progress)
  const inner = diagonal * 1.75 * amount
  const outer = diagonal * 2.8
  const initialTurn = -.72
  const turn = initialTurn + amount * 1.06
  const font = Math.min(width * .19, height * .19, 178)
  const blades = Array.from({length:BLADES},(_,i)=>bladeGeometry(cx,cy,inner,outer,i,turn))
  const closedBlades = Array.from({length:BLADES},(_,i)=>bladeGeometry(cx,cy,0,outer,i,initialTurn))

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
                <g id={`${id}-letters`} className="font-display" fontSize={font} textAnchor="middle" dominantBaseline="central" letterSpacing={-font*.025}>
                  <text x={cx} y={cy-font*.48}>RATHOD&apos;S</text>
                  <text x={cx} y={cy+font*.48}>GALLERY</text>
                </g>
                {blades.map((blade,i)=>(
                  <clipPath key={i} id={`${id}-clip-${i}`} clipPathUnits="userSpaceOnUse">
                    <path d={blade.path} />
                  </clipPath>
                ))}
                {closedBlades.map((blade,i)=>(
                  <clipPath key={i} id={`${id}-letter-fragment-${i}`} clipPathUnits="userSpaceOnUse">
                    <path d={blade.path} />
                  </clipPath>
                ))}
                {blades.map((_,i)=>(
                  <linearGradient key={i} id={`${id}-blade-${i}`} gradientUnits="userSpaceOnUse"
                    x1={cx} y1={cy} x2={cx+Math.cos(i*SWEEP-1)*diagonal} y2={cy+Math.sin(i*SWEEP-1)*diagonal}>
                    <stop offset="0" stopColor="#24292d"/>
                    <stop offset=".37" stopColor="#151819"/>
                    <stop offset=".80" stopColor="#080a0b"/>
                    <stop offset="1" stopColor="#020303"/>
                  </linearGradient>
                ))}
              </defs>
              {/* One clipped wordmark copy per leaf, at the exact same position when closed.
                  As that leaf retreats its individual lettering fragment travels with it. */}
              {blades.map((blade,i)=>{
                const move = inner * 1.02
                const tx = Math.cos(blade.angle)*move
                const ty = Math.sin(blade.angle)*move
                const rotate = (turn-initialTurn)*180/Math.PI
                return (
                  <g key={i}>
                    <g clipPath={`url(#${id}-clip-${i})`}>
                      <path d={blade.path} fill={`url(#${id}-blade-${i})`}/>
                      <g transform={`translate(${tx} ${ty}) rotate(${rotate} ${cx} ${cy})`}>
                        <g clipPath={`url(#${id}-letter-fragment-${i})`}>
                          <use href={`#${id}-letters`} fill={`url(#${id}-gold)`}/>
                          <use href={`#${id}-letters`} fill={`url(#${id}-shine)`}/>
                        </g>
                      </g>
                    </g>
                  </g>
                )
              })}
              {/* These thin metallic seams follow the real contours, including through
                  the wordmark; the background is visible only where the leaves separate. */}
              {blades.map((blade,i)=>(
                <g key={i} fill="none" strokeLinejoin="round">
                  <path d={blade.seam} stroke="#010203" strokeWidth="2.5" />
                  <path d={blade.seam} stroke="#657078" strokeOpacity=".22" strokeWidth=".7" />
                  <path d={blade.edge} stroke="#080909" strokeWidth="1.8" />
                  <path d={blade.edge} stroke="#a18b56" strokeOpacity=".28" strokeWidth=".65" />
                </g>
              ))}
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
