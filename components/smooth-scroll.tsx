'use client'

import Lenis from 'lenis'
import { useEffect } from 'react'
import { gsap, ScrollTrigger } from '@/lib/gsap'
import { useReducedMotion } from '@/hooks/use-reduced-motion'

export function SmoothScroll() {
  const reduced = useReducedMotion()

  useEffect(() => {
    if (reduced) return

    const lenis = new Lenis({ lerp: 0.09, smoothWheel: true })
    const handleScroll = () => ScrollTrigger.update()
    const handleTick = (time: number) => lenis.raf(time * 1000)

    lenis.on('scroll', handleScroll)
    gsap.ticker.add(handleTick)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(handleTick)
      lenis.destroy()
    }
  }, [reduced])

  return null
}
