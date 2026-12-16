'use client'

import dynamic from 'next/dynamic'
import Image from 'next/image'
import { Component, type ReactNode, useCallback, useEffect, useRef, useState, type PointerEvent, type KeyboardEvent } from 'react'
import { RotateCcw, RotateCw, Pause, Play } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useReducedMotion } from '@/hooks/use-reduced-motion'
import type { ModelMotion } from './equipment-model-canvas'

const EquipmentModelCanvas = dynamic(
  () => import('./equipment-model-canvas').then(module => module.EquipmentModelCanvas),
  { ssr: false },
)
const INITIAL_YAW = -.35
const INITIAL_PITCH = -.05

type EquipmentViewerProps = {
  model: string
  image: string
  alt: string
  sizes: string
  priority?: boolean
  className?: string
}

class ModelErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  render() { return this.state.failed ? null : this.props.children }
}

export function EquipmentViewer({ model, image, alt, sizes, priority = false, className }: EquipmentViewerProps) {
  const reduced = useReducedMotion()
  const root = useRef<HTMLDivElement>(null)
  const motion = useRef<ModelMotion>({ yaw: INITIAL_YAW, pitch: INITIAL_PITCH, autoRotate: !reduced })
  const pointer = useRef<{id: number; x: number; y: number} | null>(null)
  const [near, setNear] = useState(false)
  const [ready, setReady] = useState(false)
  const [spinning, setSpinning] = useState(!reduced)
  const [dragging,setDragging] = useState(false)

  useEffect(() => {
    const el = root.current
    if (!el) return
    const observer = new IntersectionObserver(([entry]) => {
      setNear(entry.isIntersecting)
      if (!entry.isIntersecting) setReady(false)
    }, {rootMargin:'160px 0px',threshold:0})
    observer.observe(el)
    return () => observer.disconnect()
  }, [])
  useEffect(() => {
    if (reduced) {
      motion.current.autoRotate = false
      setSpinning(false)
    }
  }, [reduced])

  const loaded = useCallback(() => setReady(true), [])
  function stopSpin() { motion.current.autoRotate = false; setSpinning(false) }
  function rotate(delta: number) { stopSpin(); motion.current.yaw += delta }
  function toggleSpin() {
    const next = !motion.current.autoRotate
    motion.current.autoRotate = next
    setSpinning(next)
  }
  function reset() {
    stopSpin()
    // Reset via shortest angular path, even after several complete turns.
    motion.current.yaw = INITIAL_YAW + Math.round((motion.current.yaw-INITIAL_YAW)/(Math.PI*2))*Math.PI*2
    motion.current.pitch = INITIAL_PITCH
  }
  function begin(event: PointerEvent<HTMLDivElement>) {
    if (!ready || event.button !== 0) return
    event.stopPropagation()
    event.currentTarget.setPointerCapture(event.pointerId)
    pointer.current = {id:event.pointerId,x:event.clientX,y:event.clientY}
    stopSpin(); setDragging(true)
  }
  function move(event: PointerEvent<HTMLDivElement>) {
    const previous = pointer.current
    if (!previous || event.pointerId !== previous.id) return
    event.stopPropagation()
    motion.current.yaw += (event.clientX-previous.x)*.014
    // Touch vertical gestures retain native page scrolling. Mouse drag can tilt.
    if (event.pointerType === 'mouse') motion.current.pitch = Math.max(-.7,Math.min(.7,motion.current.pitch+(event.clientY-previous.y)*.008))
    pointer.current = {id:event.pointerId,x:event.clientX,y:event.clientY}
  }
  function end(event: PointerEvent<HTMLDivElement>) {
    if (pointer.current?.id !== event.pointerId) return
    event.stopPropagation()
    pointer.current = null
    setDragging(false)
    if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId)
  }
  function keyboard(event: KeyboardEvent<HTMLDivElement>) {
    if (!ready) return
    if (['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home'].includes(event.key)) {
      event.stopPropagation(); event.preventDefault()
      if (event.key === 'ArrowLeft') rotate(-Math.PI/8)
      if (event.key === 'ArrowRight') rotate(Math.PI/8)
      if (event.key === 'Home') reset()
      if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
        stopSpin()
        const direction = event.key === 'ArrowUp' ? -.16 : .16
        motion.current.pitch = Math.max(-.7,Math.min(.7,motion.current.pitch+direction))
      }
    }
  }

  const iconButton = 'grid size-10 shrink-0 place-items-center rounded-full text-ivory/85 transition-colors hover:bg-gold-light/15 hover:text-gold-light focus-visible:outline-offset-[-2px]'
  return (
    <div ref={root} className={cn('relative h-full w-full',className)}>
      <div
        role={ready ? 'group' : undefined}
        aria-label={ready ? `Interactive 360-degree view: ${alt}. Use arrow keys to rotate.` : undefined}
        tabIndex={ready ? 0 : undefined}
        className={cn('absolute inset-x-0 top-0 bottom-12 select-none touch-pan-y outline-none focus-visible:outline-offset-[-3px]',ready && (dragging?'cursor-grabbing':'cursor-grab'))}
        onPointerDown={begin} onPointerMove={move} onPointerUp={end} onPointerCancel={end} onLostPointerCapture={end}
        onKeyDown={keyboard}
      >
        <Image src={image} alt={ready?'':alt} fill sizes={sizes} priority={priority} className={cn('object-contain transition-opacity duration-300 pointer-events-none',ready?'opacity-0':'opacity-100')} />
        {near && (
          <div className="pointer-events-none absolute inset-0">
            <ModelErrorBoundary key={model}>
              <EquipmentModelCanvas src={model} motion={motion} onReady={loaded} />
            </ModelErrorBoundary>
          </div>
        )}
      </div>
      {ready && (
        <div onPointerDown={event=>event.stopPropagation()} onPointerUp={event=>event.stopPropagation()} onKeyDown={event=>event.stopPropagation()} className="absolute bottom-1 left-1/2 z-20 flex -translate-x-1/2 items-center gap-0 rounded-full border border-gold-light/25 bg-black/85 px-1 text-xs backdrop-blur-sm">
          <button type="button" onClick={()=>rotate(-Math.PI/4)} className={iconButton} aria-label="Rotate equipment left"><RotateCcw className="size-4" aria-hidden="true" /></button>
          <button type="button" onClick={toggleSpin} className={iconButton} aria-label={spinning?'Pause automatic rotation':'Play automatic rotation'}>{spinning?<Pause className="size-4" aria-hidden="true" />:<Play className="size-4" aria-hidden="true" />}</button>
          <button type="button" onClick={()=>rotate(Math.PI/4)} className={iconButton} aria-label="Rotate equipment right"><RotateCw className="size-4" aria-hidden="true" /></button>
          <button type="button" onClick={reset} className="mr-2 ml-1 text-[.65rem] font-semibold tracking-wide text-gold-light hover:text-ivory" aria-label="Reset equipment rotation">360°</button>
        </div>
      )}
    </div>
  )
}
