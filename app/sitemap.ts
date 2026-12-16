import type { MetadataRoute } from 'next'
import { SITE } from '@/lib/site'
import { SERVICES } from '@/lib/services'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE.url,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1,
    },
    ...SERVICES.map(service => ({
      url: new URL(`/services/${service.id}`, SITE.url).toString(),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
  ]
}

