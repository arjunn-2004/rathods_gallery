import type { WorkCategory } from './portfolio'

export type Service = {
  id: string
  number: string
  category: Exclude<WorkCategory, 'all'>
  title: string
  description: string
  image: string
  alt: string
}

export const SERVICES: Service[] = [
  {
    id: 'photography',
    number: '01',
    category: 'photography',
    title: 'Photography',
    description: 'Editorial and portrait photography shaped by light, composition and honest emotion.',
    image: '/images/portfolio/portrait-01.jpg',
    alt: 'Studio portrait in profile lit by warm side light on black',
  },
  {
    id: 'videography',
    number: '02',
    category: 'videography',
    title: 'Videography',
    description: 'Cinematic films that carry the movement, sound and atmosphere of the day.',
    image: '/images/portfolio/hero-cinematic.jpg',
    alt: 'Cinematic still of a camera rig on a rain-soaked night street',
  },
  {
    id: 'wedding-shoots',
    number: '03',
    category: 'weddings',
    title: 'Wedding Shoots',
    description: 'Quiet, unposed coverage of vows, rituals and celebrations, from first look to last dance.',
    image: '/images/portfolio/wedding-01.jpg',
    alt: 'Bride and groom walking through tall grass at golden hour',
  },
  {
    id: 'instagram-reels',
    number: '04',
    category: 'reels',
    title: 'Instagram Reels',
    description: 'Vertical short-form films designed for the feed, edited for pace and mood.',
    image: '/images/portfolio/reel-02-poster.jpg',
    alt: 'Vertical close-up of wedding rings on a dark table in soft window light',
  },
  {
    id: 'event-coverage',
    number: '05',
    category: 'events',
    title: 'Event Coverage',
    description: 'Discreet, dependable documentation of events, performances and gatherings as they unfold.',
    image: '/images/portfolio/event-01.jpg',
    alt: 'Silhouetted crowd facing a glowing stage with amber light beams',
  },
]

