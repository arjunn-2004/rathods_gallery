'use client'

import { type PointerEvent, type ReactNode, useRef } from 'react'
import { gsap } from '@/lib/gsap'
import { useReducedMotion } from '@/hooks/use-reduced-motion'
import { cn } from '@/lib/utils'

type MagneticLinkProps = {
  href: string
  children: ReactNode
  variant?: 'primary' | 'outline'
  external?: boolean
  className?: string
}

export function MagneticLink({ href, children, variant = 'outline', external = false, className }: MagneticLinkProps) {
  const linkRef = useRef<HTMLAnchorElement>(null)
  const reduced = useReducedMotion()

  const handlePointerMove = (event: PointerEvent<HTMLAnchorElement>) => {
    const link = linkRef.current
    if (reduced || event.pointerType !== 'mouse' || !link) return
    const rect = link.getBoundingClientRect()
    gsap.to(link, {
      x: (event.clientX - (rect.left + rect.width / 2)) * 0.07,
      y: (event.clientY - (rect.top + rect.height / 2)) * 0.12,
      duration: 0.4,
      ease: 'power3.out',
    })
  }

  const handlePointerLeave = () => {
    if (linkRef.current) {
      gsap.to(linkRef.current, { x: 0, y: 0, duration: 0.35, ease: 'power2.out' })
    }
  }

  return (
    <a
      ref={linkRef}
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={cn(
        'inline-flex min-h-12 items-center justify-center gap-2 px-5 text-xs font-semibold tracking-[0.1em] uppercase transition-colors duration-300',
        variant === 'primary'
          ? 'bg-gold text-black hover:bg-gold-light'
          : 'border border-gold/60 text-ivory hover:border-gold-light hover:text-gold-light',
        className,
      )}
    >
      {children}
    </a>
  )
}

