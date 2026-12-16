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
      <Heading id={id} className="chapter-name">{label}</Heading>
      {subtitle && (
        <p className="chapter-subtitle">
          <span className="text-ivory">{subtitle[0]} </span>
          <span className="text-gold-metal">{subtitle[1]}</span>
        </p>
      )}
    </div>
  )
}
