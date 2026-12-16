import type { CSSProperties } from 'react'

type SectionHeadingProps = {
  label: string
  subtitle?: string
  id?: string
  as?: 'h2' | 'h3'
  className?: string
}

/** The section name appears twice visually, but is read only once by assistive technology. */
export function SectionHeading({ label, subtitle, id, as: Heading = 'h2', className = '' }: SectionHeadingProps) {
  const word = label.toUpperCase()
  // Wide glyphs such as W need a little more space than narrow ones such as I.
  const widthUnits: Record<string, number> = { W: .8, M: .7, I: .24, J: .43, T: .43, L: .43, ' ': .24 }
  const width = [...word].reduce((total, letter) => total + (widthUnits[letter] ?? .53), 0)
  const size = `${108 / width}cqw`
  return (
    <div className={`chapter-heading min-w-0 ${className}`} style={{ '--chapter-bg-size': size } as CSSProperties}>
      <div className="chapter-stack">
        <span className="chapter-backdrop" aria-hidden="true">{word}</span>
        <Heading id={id} className="chapter-name">{label}</Heading>
      </div>
      {subtitle && <p className="chapter-subtitle">{subtitle}</p>}
    </div>
  )
}
