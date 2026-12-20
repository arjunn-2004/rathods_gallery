import type { CSSProperties } from 'react'

type SectionHeadingProps = {
  label: string
  subtitle?: readonly [white: string, gold: string]
  id?: string
  as?: 'h2' | 'h3'
  className?: string
}

/** Minimal chapter title, with a quieter descriptive line underneath. */
export function SectionHeading({ label, subtitle, id, as: Heading = 'h2', className = '' }: SectionHeadingProps) {
  return (
    <div className={`chapter-heading min-w-0 ${className}`}>
      <Heading id={id} className="chapter-name">
        <span className="sr-only">{label}</span>
        <span aria-hidden="true" className="chapter-flip-word">
          {Array.from(label).map((letter, index) => (
            <span key={index} className="chapter-flip-slot" style={{ '--flip-delay': `${index * 24}ms` } as CSSProperties}>
              <span className="chapter-flip-letter">
                <span className="chapter-flip-front">{letter === ' ' ? '\u00a0' : letter}</span>
                <span className="chapter-flip-back text-gold-metal">{letter === ' ' ? '\u00a0' : letter}</span>
              </span>
            </span>
          ))}
        </span>
      </Heading>
      {subtitle && (
        <p className="chapter-subtitle">
          <span className="text-ivory">{subtitle[0]} </span>
          <span className="text-gold-metal">{subtitle[1]}</span>
        </p>
      )}
    </div>
  )
}
