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
    <footer className="bg-black px-5 pt-20 pb-10 md:px-12">
      <div className="mx-auto max-w-[1600px]">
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
          className="mt-16 font-display text-[11.6vw] leading-[0.8] whitespace-nowrap text-ivory uppercase select-none"
        >
          Rathod&apos;s Gallery
        </p>

        <div className="mt-10 flex flex-col gap-3 pr-20 text-xs tracking-[0.15em] text-ivory/50 md:flex-row md:justify-between md:pr-24">
          <p>
            &copy; {new Date().getFullYear()} {SITE.name}. All rights reserved.
          </p>
          <p>Placeholder media is shown until client work is added.</p>
        </div>
      </div>
    </footer>
  )
}
