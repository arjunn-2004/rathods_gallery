import type { WorkItem } from '@/lib/portfolio'
import { WorkTile } from './work-tile'
import { SectionHeading } from './section-backdrop'

type ReelFilmstripProps = {
  items: WorkItem[]
  onOpen: (item: WorkItem) => void
}

export function ReelFilmstrip({ items, onOpen }: ReelFilmstripProps) {
  return (
    <div className="mt-16">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <SectionHeading label="Reels" subtitle={["Made for the", "vertical frame."]} as="h3" className="max-w-2xl flex-1" />
        <p className="text-xs tracking-[0.15em] text-ivory/50 uppercase">Swipe to browse · 9:16</p>
      </div>
      <ul
        aria-label="Instagram reels"
        className="mt-6 flex snap-x snap-mandatory gap-5 overflow-x-auto overscroll-x-contain pb-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {items.map((item) => (
          <li key={item.id} className="w-[65vw] shrink-0 snap-start md:w-[min(28vw,280px)]">
            <WorkTile item={item} onOpen={onOpen} />
          </li>
        ))}
      </ul>
    </div>
  )
}

