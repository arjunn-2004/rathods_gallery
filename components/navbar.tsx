'use client'

import { useEffect, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { BOOKING_MESSAGE, buildWhatsAppUrl } from '@/lib/whatsapp'
import { MagneticLink } from './magnetic-link'

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'work', label: 'Work' },
  { id: 'services', label: 'Services' },
  { id: 'equipment', label: 'Equipment' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
] as const

const BOOKING_HREF = buildWhatsAppUrl(BOOKING_MESSAGE)

type NavbarProps = {
  visible: boolean
}

export function Navbar({ visible }: NavbarProps) {
  const [activeId, setActiveId] = useState<string>('home')
  const [menuOpen, setMenuOpen] = useState(false)
  const firstMenuLinkRef = useRef<HTMLAnchorElement>(null)

  useEffect(() => {
    const sections = NAV_ITEMS.map(({ id }) => document.getElementById(id)).filter(
      (section): section is HTMLElement => section !== null,
    )
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    firstMenuLinkRef.current?.focus()

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [menuOpen])

  return (
    <>
      <header
        inert={!visible}
        className={cn(
          'fixed inset-x-0 top-0 z-40 border-b border-ivory/10 bg-black/80 backdrop-blur-xl transition-[opacity,transform] duration-700 ease-(--ease-cinematic)',
          visible ? 'translate-y-0 opacity-100' : 'pointer-events-none -translate-y-full opacity-0',
        )}
      >
        <nav
          aria-label="Primary"
          className="mx-auto grid h-[68px] max-w-[1560px] grid-cols-[1fr_auto] items-center gap-6 px-5 lg:grid-cols-[1fr_auto_1fr] sm:px-10 lg:px-16"
        >
          <a href="#home" className="font-display text-xl tracking-wide sm:text-2xl text-ivory uppercase">
            Rathod&apos;s <span className="text-gold">Gallery</span>
          </a>

          <ul className="hidden items-center gap-5 xl:gap-7 lg:flex">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={activeId === item.id ? 'true' : undefined}
                  className={cn(
                    'text-xs font-semibold tracking-[0.12em] uppercase transition-colors hover:text-gold-light',
                    activeId === item.id ? 'text-gold' : 'text-ivory/75',
                  )}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center justify-end gap-3">
            <div className="hidden lg:block">
              <MagneticLink href={BOOKING_HREF} external>
                Book a Shoot
              </MagneticLink>
            </div>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label="Open menu"
              className="inline-flex size-11 items-center justify-center text-ivory lg:hidden"
            >
              <Menu aria-hidden="true" className="size-6" />
            </button>
          </div>
        </nav>
      </header>

      <div
        id="mobile-menu"
        aria-hidden={!menuOpen}
        className={cn(
          'fixed inset-0 z-50 flex flex-col bg-black px-5 pt-22 pb-8 overflow-y-auto transition-[opacity,visibility] duration-500 lg:hidden',
          menuOpen ? 'visible opacity-100' : 'invisible opacity-0',
        )}
      >
        <button
          type="button"
          onClick={() => setMenuOpen(false)}
          aria-label="Close menu"
          className="absolute top-5 right-5 inline-flex size-11 items-center justify-center text-ivory"
        >
          <X aria-hidden="true" className="size-7" />
        </button>

        <ul className="flex flex-col">
          {NAV_ITEMS.map((item, index) => (
            <li key={item.id} className="overflow-hidden">
              <a
                ref={index === 0 ? firstMenuLinkRef : undefined}
                href={`#${item.id}`}
                onClick={() => setMenuOpen(false)}
                style={{ transitionDelay: menuOpen ? `${120 + index * 70}ms` : '0ms' }}
                className={cn(
                  'block font-display text-[clamp(2.5rem,10vw,4rem)] leading-[1.12] uppercase transition-[transform,opacity,color] duration-700 ease-(--ease-cinematic)',
                  menuOpen ? 'translate-y-0 opacity-100' : 'translate-y-[110%] opacity-0',
                  activeId === item.id ? 'text-gold' : 'text-ivory',
                )}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <MagneticLink href={BOOKING_HREF} external variant="primary" className="mt-auto w-full">
          Book a Shoot
        </MagneticLink>
      </div>
    </>
  )
}

