import type { WorkItem } from '@/lib/portfolio'
import { WorkTile } from './work-tile'

type ReelFilmstripProps = {
  items: WorkItem[]
  onOpen: (item: WorkItem) => void
}

export function ReelFilmstrip({ items, onOpen }: ReelFilmstripProps) {
  return (
    <div className="mt-28">
      <div className="flex items-end justify-between gap-6">
        <h3 className="font-display text-5xl leading-none text-ivory uppercase md:text-7xl">Reels</h3>
        <p className="hidden text-xs tracking-[0.25em] text-ivory/50 uppercase md:block">Vertical 9:16 · Swipe to browse</p>
      </div>
      <ul
        aria-label="Instagram reels"
        className="mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto overscroll-x-contain pb-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {items.map((item) => (
          <li key={item.id} className="w-[62vw] shrink-0 snap-start md:w-[18vw]">
            <WorkTile item={item} onOpen={onOpen} />
          </li>
        ))}
      </ul>
    </div>
  )
}
