import { SITE } from '@/lib/site'

const FOOTER_LINKS = [
  { href: '#work', label: 'Work' },
  { href: '#services', label: 'Services' },
  { href: '#equipment', label: 'Equipment' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
]

export function Footer() {
  return (
    <footer className="border-t border-ivory/15 bg-black px-6 pt-10 pb-24 sm:px-10 lg:px-16">
      <div className="section-inner">
        <nav aria-label="Footer" className="flex flex-wrap gap-x-8 gap-y-4">
          {FOOTER_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs font-semibold tracking-[0.22em] text-ivory/70 uppercase hover:text-gold-light"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <p
          aria-hidden="true"
          className="mt-10 font-display text-[clamp(2.5rem,8.5vw,8rem)] leading-none text-gold-light uppercase select-none"
        >
          Rathod&apos;s Gallery
        </p>

        <div className="mt-10 flex flex-col gap-3 text-xs tracking-[0.15em] text-ivory/50 md:flex-row md:justify-between">
          <p>
            &copy; {new Date().getFullYear()} {SITE.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

