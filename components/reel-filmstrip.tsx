import type { WorkItem } from '@/lib/portfolio'
import { WorkTile } from './work-tile'

type ReelFilmstripProps = {
  items: WorkItem[]
  onOpen: (item: WorkItem) => void
}

export function ReelFilmstrip({ items, onOpen }: ReelFilmstripProps) {
  return (
    <div className="mt-16">
      <div className="flex items-end justify-between gap-6">
        <h3 className="font-display text-4xl leading-none text-ivory uppercase md:text-5xl">Reels</h3>
        <p className="hidden text-xs tracking-[0.25em] text-ivory/50 uppercase md:block">Swipe to browse · 9:16</p>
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

