/*
 * Central portfolio content. Replace the sample entries with client work:
 * - `image` is the still/poster shown in galleries and used as the video poster.
 * - `video` is optional and should point to an MP4 in public/videos/.
 * - `status: 'sample'` shows a "Sample" label. Change it to 'client' once real work is in.
 * - `orientation: 'vertical'` items appear in the Reels filmstrip (9:16).
 */

export type WorkCategory = 'all' | 'photography' | 'videography' | 'weddings' | 'reels' | 'events'

export type WorkItem = {
  id: string
  title: string
  kind: 'photo' | 'video'
  orientation: 'landscape' | 'portrait' | 'vertical'
  image: string
  alt: string
  video?: string
  categories: Exclude<WorkCategory, 'all'>[]
  status: 'sample' | 'client'
}

export const WORK_FILTERS: ReadonlyArray<{ value: WorkCategory; label: string }> = [
  { value: 'all', label: 'All Work' },
  { value: 'photography', label: 'Photography' },
  { value: 'videography', label: 'Videography' },
  { value: 'weddings', label: 'Weddings' },
  { value: 'reels', label: 'Reels' },
  { value: 'events', label: 'Events' },
]

export const WORK_ITEMS: WorkItem[] = [
  {
    id: 'opening-frame',
    title: 'Opening Frame',
    kind: 'photo',
    orientation: 'landscape',
    image: '/images/portfolio/hero-cinematic.jpg',
    alt: 'Photographer silhouetted on a rain-soaked street at night beside a cinema camera rig under a single warm street lamp',
    categories: ['photography'],
    status: 'sample',
  },
  {
    id: 'golden-vows',
    title: 'Golden Hour Vows',
    kind: 'photo',
    orientation: 'portrait',
    image: '/images/portfolio/wedding-01.jpg',
    alt: 'Bride in an ivory gown and groom in a dark suit walking through tall grass at golden hour',
    categories: ['photography', 'weddings'],
    status: 'sample',
  },
  {
    id: 'under-the-archway',
    title: 'Under the Archway',
    kind: 'photo',
    orientation: 'landscape',
    image: '/images/portfolio/wedding-02.jpg',
    alt: 'Couple laughing together beneath an old stone archway while guests stand softly out of focus',
    categories: ['photography', 'weddings'],
    status: 'sample',
  },
  {
    id: 'profile-in-gold',
    title: 'Profile in Gold',
    kind: 'photo',
    orientation: 'portrait',
    image: '/images/portfolio/portrait-01.jpg',
    alt: 'Studio portrait of a woman in profile on black, lit by a single warm side light',
    categories: ['photography'],
    status: 'sample',
  },
  {
    id: 'stage-light',
    title: 'Stage Light',
    kind: 'photo',
    orientation: 'landscape',
    image: '/images/portfolio/event-01.jpg',
    alt: 'Silhouetted crowd facing a glowing stage with amber light beams and haze',
    categories: ['photography', 'events'],
    status: 'sample',
  },
  {
    id: 'stage-motion',
    title: 'Stage Motion',
    kind: 'video',
    orientation: 'landscape',
    image: '/images/portfolio/event-01.jpg',
    alt: 'Stage lights and haze during a live event',
    video: '/videos/showreel-02.mp4',
    categories: ['videography', 'events'],
    status: 'sample',
  },
  {
    id: 'opening-reel',
    title: 'Opening Reel',
    kind: 'video',
    orientation: 'landscape',
    image: '/images/portfolio/hero-cinematic.jpg',
    alt: 'Slow cinematic push-in on a photographer and camera rig on a rain-soaked night street',
    video: '/videos/showreel-01.mp4',
    categories: ['videography'],
    status: 'sample',
  },
  {
    id: 'dusk-shoreline',
    title: 'Dusk Shoreline',
    kind: 'photo',
    orientation: 'landscape',
    image: '/images/portfolio/outdoor-01.jpg',
    alt: 'A couple walking along an empty beach at dusk with long shadows and a gold horizon',
    categories: ['photography'],
    status: 'sample',
  },
  {
    id: 'chiaroscuro',
    title: 'Chiaroscuro',
    kind: 'photo',
    orientation: 'portrait',
    image: '/images/portfolio/portrait-02.jpg',
    alt: 'Dramatic portrait of a man looking off-camera with a thin gold rim light on near-black',
    categories: ['photography'],
    status: 'sample',
  },
  {
    id: 'light-trails',
    title: 'Light Trails',
    kind: 'photo',
    orientation: 'portrait',
    image: '/images/portfolio/creative-01.jpg',
    alt: 'Long-exposure gold and white light trails streaking across a dark room around a faint figure',
    categories: ['photography'],
    status: 'sample',
  },
  {
    id: 'night-corridor',
    title: 'Night Corridor',
    kind: 'video',
    orientation: 'vertical',
    image: '/images/portfolio/reel-01-poster.jpg',
    alt: 'Woman walking through a neon-lit corridor at night in a vertical frame',
    video: '/videos/reel-01.mp4',
    categories: ['videography', 'reels'],
    status: 'sample',
  },
  {
    id: 'rings',
    title: 'Rings',
    kind: 'video',
    orientation: 'vertical',
    image: '/images/portfolio/reel-02-poster.jpg',
    alt: 'Close-up of a couple with gold wedding rings resting on a dark table in soft window light',
    video: '/videos/reel-02.mp4',
    categories: ['videography', 'reels', 'weddings'],
    status: 'sample',
  },
]

export const PHOTO_BEHIND_THE_SCENES = {
  image: '/images/behind-the-scenes/behind-scenes-01.jpg',
  alt: 'Behind the scenes on a film set with a camera operator working a gimbal rig under tungsten practicals',
}

export const OWNER_PORTRAIT = {
  image: '/images/behind-the-scenes/owner-portrait-placeholder.jpg',
  alt: 'Placeholder portrait of the photographer raising a camera. Replace with the owner photograph.',
}
