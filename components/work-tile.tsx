import Image from 'next/image'
import type { WorkItem } from '@/lib/portfolio'
import { cn } from '@/lib/utils'
import { LazyVideo } from './lazy-video'

type WorkTileProps = {
  item: WorkItem
  onOpen: (item: WorkItem) => void
  className?: string
}

const FRAME_CLASS: Record<WorkItem['orientation'], string> = {
  landscape: 'aspect-[4/3]',
  portrait: 'aspect-[4/5]',
  vertical: 'aspect-[9/16]',
}

export function WorkTile({ item, onOpen, className }: WorkTileProps) {
  const isVideo = item.kind === 'video'
  const frameClass = isVideo && item.orientation === 'landscape' ? 'aspect-video' : FRAME_CLASS[item.orientation]

  return (
    <figure className={cn('group flex w-full flex-col', className)}>
      <button
        type="button"
        onClick={() => onOpen(item)}
        aria-label={`${isVideo ? 'Play' : 'Open'} ${item.title}`}
        className="relative block w-full overflow-hidden bg-ink"
      >
        <div className={cn('relative overflow-hidden', frameClass)}>
          <div data-parallax className="absolute inset-x-0 -inset-y-[8%]">
            {isVideo && item.video ? (
              <LazyVideo src={item.video} poster={item.image} className="size-full object-cover" />
            ) : (
              <Image
                src={item.image}
                alt={item.alt}
                fill
                sizes="(min-width: 1024px) 45vw, (min-width: 768px) 60vw, 92vw"
                className="object-cover transition-transform duration-[1400ms] ease-(--ease-cinematic) group-hover:scale-[1.04]"
              />
            )}
          </div>
        </div>
      </button>
      <figcaption className="mt-4 flex items-baseline justify-between gap-4">
        <span className="font-display text-2xl leading-none text-ivory uppercase md:text-3xl">{item.title}</span>
        <span className="shrink-0 text-[0.68rem] font-semibold tracking-[0.2em] text-ivory/50 uppercase">
          {isVideo ? 'Film' : 'Photo'}
          {item.status === 'sample' && <span className="ml-2 text-gold-light">Sample</span>}
        </span>
      </figcaption>
    </figure>
  )
}
