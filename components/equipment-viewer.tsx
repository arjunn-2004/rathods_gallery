'use client'

import dynamic from 'next/dynamic'
import Image from 'next/image'
import { Component, type ReactNode, useState } from 'react'
import useSWR from 'swr'
import { RotateCcw } from 'lucide-react'
import { cn } from '@/lib/utils'

const EquipmentModelCanvas = dynamic(
  () => import('./equipment-model-canvas').then((module) => module.EquipmentModelCanvas),
  { ssr: false },
)

type EquipmentViewerProps = {
  model: string
  image: string
  alt: string
  sizes: string
  priority?: boolean
  className?: string
}

async function modelExists(url: string) {
  try {
    const response = await fetch(url, { method: 'HEAD' })
    return response.ok && !response.headers.get('content-type')?.includes('text/html')
  } catch {
    return false
  }
}

class ModelErrorBoundary extends Component<{ fallback: ReactNode; children: ReactNode }, { failed: boolean }> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children
  }
}

/*
 * Renders a GLB model with drag-to-rotate, zoom and idle auto-rotation when the file exists in
 * public/models/. Otherwise it shows the static product photograph, so no fake 360° is claimed.
 */
export function EquipmentViewer({ model, image, alt, sizes, priority = false, className }: EquipmentViewerProps) {
  const { data: hasModel } = useSWR(model, modelExists, {
    revalidateOnFocus: false,
    revalidateOnReconnect: false,
    shouldRetryOnError: false,
  })
  const [resetKey, setResetKey] = useState(0)

  const staticImage = (
    <Image src={image} alt={alt} fill sizes={sizes} priority={priority} className="object-contain" />
  )

  if (!hasModel) {
    return <div className={cn('relative h-full w-full', className)}>{staticImage}</div>
  }

  return (
    <div className={cn('relative h-full w-full', className)}>
      <div className="absolute inset-0" onPointerDown={(event) => event.stopPropagation()}>
        <ModelErrorBoundary fallback={staticImage}>
          <EquipmentModelCanvas key={resetKey} src={model} />
        </ModelErrorBoundary>
      </div>
      <p className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 text-[0.65rem] font-semibold tracking-[0.3em] whitespace-nowrap text-ivory/60 uppercase">
        Drag to explore 360°
      </p>
      <button
        type="button"
        onClick={() => setResetKey((key) => key + 1)}
        className="absolute right-0 bottom-0 inline-flex min-h-11 items-center gap-2 px-3 text-[0.65rem] font-semibold tracking-[0.25em] text-ivory/70 uppercase hover:text-gold-light"
      >
        <RotateCcw aria-hidden="true" className="size-4" />
        Reset view
      </button>
    </div>
  )
}

