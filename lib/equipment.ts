/*
 * Equipment showcase data.
 * `model` points to an optional GLB in public/models/. When the file is missing,
 * the viewer falls back to `image` and disables 360° rotation.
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
  model: '/models/sony-m3.glb',
  image: '/images/equipment/sony-alpha-a7iii.jpg',
  alt: 'Full-frame mirrorless camera body on a black studio background',
}

export const LENSES: EquipmentItem[] = [
  {
    id: 'sony-35mm',
    name: 'Sony 35mm',
    description: 'Environmental portraits and storytelling.',
    model: '/models/sony-35mm.glb',
    image: '/images/equipment/lens-sony-35mm.jpg',
    alt: 'Sony 35mm prime lens standing upright on a black background',
  },
  {
    id: 'sony-50mm',
    name: 'Sony 50mm',
    description: 'Natural perspectives and everyday moments.',
    model: '/models/sony-50mm.glb',
    image: '/images/equipment/lens-sony-50mm.jpg',
    alt: 'Sony 50mm prime lens standing upright on a black background',
  },
  {
    id: 'sony-85mm',
    name: 'Sony 85mm',
    description: 'Portraits and beautiful subject separation.',
    model: '/models/sony-85mm.glb',
    image: '/images/equipment/lens-sony-85mm.jpg',
    alt: 'Sony 85mm portrait lens standing upright on a black background',
  },
]

export const GIMBAL: EquipmentItem = {
  id: 'rs3-mini',
  name: 'RS 3 Mini',
  model: '/models/rs3-mini.glb',
  image: '/images/equipment/rs3-mini.jpg',
  alt: 'Compact three-axis camera gimbal stabilizer on a black background',
}

