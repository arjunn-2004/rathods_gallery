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
  const widthUnits: Record<string, number> = { W: .97, M: .88, I: .36, J: .55, T: .65, L: .62, F: .61, S: .69, E: .65, ' ': .26 }
  const width = [...word].reduce((total, letter) => total + (widthUnits[letter] ?? .73), 0)
  const size = `${96 / width}cqw`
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
