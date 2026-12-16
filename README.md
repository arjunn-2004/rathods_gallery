# Rathod's Gallery

Cinematic portfolio website for Rathod's Gallery, a photography and videography studio. Built with Next.js App Router, React, TypeScript, Tailwind CSS v4, GSAP with ScrollTrigger, Lenis, Swiper-ready dependencies, Three.js with React Three Fiber and Drei.

## Setup

```bash
pnpm install
pnpm dev          # http://localhost:3000
pnpm lint
pnpm exec tsc --noEmit
pnpm build
```

Optional environment variable (used for canonical URLs, Open Graph, sitemap and robots):

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

## Replacing content

All content lives in `lib/`:

| File | What it controls |
| --- | --- |
| `lib/site.ts` | Brand name, SEO title and description, phone, WhatsApp number, Instagram links |
| `lib/portfolio.ts` | Every gallery photo and video, its title, category, orientation and alt text |
| `lib/equipment.ts` | Camera, lens and gimbal names, descriptions, GLB model paths and fallback images |
| `lib/services.ts` | The five services, their descriptions and the image shown on hover or tap |
| `lib/portfolio.ts` (bottom) | Owner portrait and behind-the-scenes image |

To add client work, change `status: 'sample'` to `status: 'client'` and replace the `image`, `video` and `alt` values. Items with `orientation: 'vertical'` appear in the Reels filmstrip.

## Asset folders

```
public/images/portfolio/          gallery stills, service images, video posters
public/images/equipment/          camera, lens and gimbal product photographs
public/images/behind-the-scenes/  owner portrait and behind-the-scenes image
public/videos/                    MP4 showreels and vertical reels (H.264, muted-friendly)
public/models/                    optional GLB files for the 360° viewer
public/textures/                  reserved for future textures
```

Use web-sized files: stills around 2000 px on the long edge as JPEG or WebP, and videos at 1080p or lower with a short preview duration for reels.

## 360° equipment models

The five interactive GLB models in `public/models/` are original detailed visual approximations of the equipment, generated using Blender from `scripts/generate-equipment-models.py`. They are not official CAD models or exact replicas. Their gzip-compressed files are loaded directly by the 3D viewer and include engraved markings, optical surfaces, controls, mechanical features and front, back, and side geometry:

- `public/models/sony-m3.glb.gz`
- `public/models/sony-35mm.glb.gz`
- `public/models/sony-50mm.glb.gz`
- `public/models/sony-85mm.glb.gz`
- `public/models/rs3-mini.glb.gz`

The viewer automatically rotates when visible and lets visitors drag to inspect all sides, pause/resume, and rotate with buttons or arrow keys. Touch vertical motion still scrolls the page. Reduced-motion preferences disable initial autoplay. If 3D rendering is unavailable, transparent studio previews rendered from the models by `scripts/render-equipment-previews.py` remain visible. Replace these approximations with licensed, accurate equipment models at the same paths whenever available.

Asset sources: the sample photographs, portraits and videos in this repository were generated for layout testing and are placeholders, not client work. The equipment previews are renders of our own visual approximations, not photographs of the owner’s actual equipment.

## Structure

```
app/            layout (metadata, JSON-LD), page, sitemap, robots
components/     one component per section; equipment-model-canvas is loaded client-only
lib/            content data, WhatsApp helpers, GSAP setup, motion helpers
hooks/          reduced-motion detection
```

## Motion and accessibility

- The full-screen opening uses eight curved, individually clipped iris blades. On scroll the blade contours and their attached, shining wordmark fragments move together; the reveal is shaped by the blades themselves, not a circular mask. No visible opening instruction is shown. A keyboard-focusable skip control and reduced-motion bypass are included.
- Lenis smooth scrolling is disabled when `prefers-reduced-motion` is set.
- Video previews only play while on screen, and reduced-motion visitors see poster frames instead.
- Lightboxes use native `<dialog>` elements with keyboard navigation and focus return.

## Enquiries

The contact form builds a WhatsApp message from the visitor's answers. It does not send anything itself and does not claim delivery: the visitor reviews the draft and presses send in WhatsApp.

## Deployment

Deploy to Vercel as a standard Next.js project. Set `NEXT_PUBLIC_SITE_URL` to the production domain. Analytics is enabled in production builds only.

