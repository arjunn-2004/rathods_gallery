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

The viewer looks for these files and only enables drag-to-rotate when one exists:

- `public/models/sony-m3.glb`
- `public/models/sony-35mm.glb`
- `public/models/sony-50mm.glb`
- `public/models/sony-85mm.glb`
- `public/models/rs3-mini.glb`

Until a file is added, the viewer shows the static product photograph and the "Drag to explore 360°" hint is hidden. Keep models small (ideally under 3 MB, a few thousand triangles, compressed textures) so they load well on mobile. Only use models you have the rights to distribute and record their source here.

Asset sources: the sample photographs, portraits and videos in this repository were generated for layout testing and are placeholders, not client work. The equipment images are generated stand-ins. Replace them with photographs of your own equipment before launch.

## Structure

```
app/            layout (metadata, JSON-LD), page, sitemap, robots
components/     one component per section; equipment-model-canvas is loaded client-only
lib/            content data, WhatsApp helpers, GSAP setup, motion helpers
hooks/          reduced-motion detection
```

## Motion and accessibility

- The opening aperture is scroll-linked. Visitors can press "Skip intro", and reduced-motion visitors get an "Enter the gallery" button with no scroll-driven motion.
- Lenis smooth scrolling is disabled when `prefers-reduced-motion` is set.
- Video previews only play while on screen, and reduced-motion visitors see poster frames instead.
- Lightboxes use native `<dialog>` elements with keyboard navigation and focus return.

## Enquiries

The contact form builds a WhatsApp message from the visitor's answers. It does not send anything itself and does not claim delivery: the visitor reviews the draft and presses send in WhatsApp.

## Deployment

Deploy to Vercel as a standard Next.js project. Set `NEXT_PUBLIC_SITE_URL` to the production domain. Analytics is enabled in production builds only.
