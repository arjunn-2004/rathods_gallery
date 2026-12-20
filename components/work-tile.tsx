import Image from 'next/image'
import { ArrowUpRight, Play } from 'lucide-react'
import type { WorkItem } from '@/lib/portfolio'
import { cn } from '@/lib/utils'

type WorkTileProps = {
  item: WorkItem
  onOpen: (item: WorkItem) => void
  className?: string
  featured?: boolean
}

export function WorkTile({ item, onOpen, className, featured = false }: WorkTileProps) {
  const isVideo = item.kind === 'video'
  const vertical = item.orientation === 'vertical'
  return (
    <figure className={cn('group min-w-0', className)}>
      <button
        type="button"
        onClick={() => onOpen(item)}
        aria-label={`${isVideo ? 'Play' : 'Open'} ${item.title}`}
        className={cn(
          'relative block w-full overflow-hidden border border-ivory/10 bg-ink',
          vertical ? 'aspect-[9/16]' : featured ? 'aspect-[4/3] sm:aspect-video xl:aspect-[8/3]' : 'aspect-[4/3]',
        )}
      >
        <Image
          src={item.image}
          alt={item.alt}
          fill
          sizes={vertical ? '(min-width: 768px) 280px, 65vw' : featured ? '(min-width: 1280px) 60vw, 95vw' : '(min-width: 1280px) 30vw, (min-width: 768px) 45vw, 95vw'}
          className={cn('object-cover transition-transform duration-700 ease-(--ease-cinematic) group-hover:scale-[1.035]', item.orientation === 'portrait' && 'object-[center_30%]')}
        />
        <span className="absolute inset-0 bg-gradient-to-t from-black/35 to-transparent opacity-70" />
        {isVideo ? (
          <span className="absolute top-1/2 left-1/2 grid size-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-ivory/60 bg-black/45 text-ivory backdrop-blur-sm transition-colors group-hover:border-gold group-hover:bg-gold group-hover:text-black">
            <Play fill="currentColor" className="ml-0.5 size-5" aria-hidden="true" />
          </span>
        ) : (
          <span className="absolute right-3 bottom-3 grid size-10 place-items-center rounded-full border border-ivory/50 bg-black/40 text-ivory transition-colors group-hover:bg-gold group-hover:text-black">
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </span>
        )}
      </button>
      <figcaption className="mt-3 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
        <span className="text-base font-semibold text-ivory sm:text-lg">{item.title}</span>
        <span className="text-[0.7rem] font-medium tracking-wide text-ivory/60">
          {isVideo ? 'Film' : 'Photo'}{item.status === 'sample' && <span className="text-gold-light"> · Sample</span>}
        </span>
      </figcaption>
    </figure>
  )
}
