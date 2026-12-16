import type { CSSProperties } from 'react'

/** Oversized, low-contrast typography behind a real, readable section heading. */
export function SectionBackdrop({ label }: { label: string }) {
  return (
    <div className="section-backdrop" aria-hidden="true">
      <span style={{ '--section-backdrop-size': `${194 / label.length}cqw` } as CSSProperties}>
        {label}
      </span>
    </div>
  )
}
