import type { ReactNode } from 'react'

type SectionHeadingProps = {
  label: string
  subtitle?: ReactNode
  id?: string
  as?: 'h2' | 'h3'
  className?: string
}

/** Minimal chapter title, with a quieter descriptive line underneath. */
export function SectionHeading({ label, subtitle, id, as: Heading = 'h2', className = '' }: SectionHeadingProps) {
  return (
    <div className={`chapter-heading min-w-0 ${className}`}>
      <Heading id={id} className="chapter-name">{label}</Heading>
      {subtitle && <p className="chapter-subtitle">{subtitle}</p>}
    </div>
  )
}
