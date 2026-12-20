/*
 * Equipment showcase data.
 * `model` points to an original detailed, gzip-compressed GLB in public/models/.
 * The viewer falls back to the supplied still if interactive rendering is unavailable.
 */

export type EquipmentItem = {
  id: string
  name: string
  description?: string
  model: string
  image: string
  alt: string
}

export const CAMERA: EquipmentItem = {
  id: 'sony-m3',
  name: 'Sony M3 (α7 III)',
  model: '/models/sony-m3.glb.gz',
  image: '/images/equipment/sony-m3-render.webp',
  alt: 'Sony α7 III-style full-frame mirrorless camera',
}

export const LENSES: EquipmentItem[] = [
  {
    id: 'sony-35mm',
    name: 'Sony 35mm',
    description: 'Environmental portraits and storytelling.',
    model: '/models/sony-35mm.glb.gz',
    image: '/images/equipment/sony-35mm-render.webp',
    alt: 'Sony 35mm prime lens with detailed optical glass and machined focus ring',
  },
  {
    id: 'sony-50mm',
    name: 'Sony 50mm',
    description: 'Natural perspectives and everyday moments.',
    model: '/models/sony-50mm.glb.gz',
    image: '/images/equipment/sony-50mm-render.webp',
    alt: 'Sony 50mm prime lens with detailed optical glass and machined focus ring',
  },
  {
    id: 'sony-85mm',
    name: 'Sony 85mm',
    description: 'Portraits and beautiful subject separation.',
    model: '/models/sony-85mm.glb.gz',
    image: '/images/equipment/sony-85mm-render.webp',
    alt: 'Sony 85mm portrait lens with detailed optical glass and machined focus ring',
  },
]

export const GIMBAL: EquipmentItem = {
  id: 'rs3-mini',
  name: 'RS 3 Mini',
  model: '/models/rs3-mini.glb.gz',
  image: '/images/equipment/rs3-mini-render.webp',
  alt: 'RS 3 Mini-style three-axis camera gimbal stabilizer',
}

