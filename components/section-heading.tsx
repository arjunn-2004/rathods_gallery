import { cn } from '@/lib/utils'

type SectionHeadingProps = {
  id: string
  eyebrow: string
  title: string
  accent: string
  watermark: string
  className?: string
}

export function SectionHeading({ id, eyebrow, title, accent, watermark, className }: SectionHeadingProps) {
  return (
    <div className={cn('relative isolate', className)}>
      <p
        aria-hidden="true"
        className="pointer-events-none absolute -top-[4vw] -left-[1vw] -z-10 font-display text-[min(30vw,40svh)] leading-none text-ivory/[0.035] uppercase select-none"
      >
        {watermark}
      </p>
      <p className="eyebrow">{eyebrow}</p>
      <h2
        id={id}
        className="mt-6 font-display text-[clamp(3rem,9vw,9rem)] leading-[0.88] text-balance text-ivory uppercase"
      >
        {title} <span className="text-gold-metal">{accent}</span>
      </h2>
    </div>
  )
}
