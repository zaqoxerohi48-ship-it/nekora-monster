import type { MetadataRoute } from 'next'
import { siteConfig } from '@/shared/config/site'
import { indexable } from '@/shared/seo/default-metadata'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/', disallow: ['/admin', '/api/'] },
    sitemap: indexable ? new URL('/sitemap.xml', siteConfig.url).href : undefined
  }
}
