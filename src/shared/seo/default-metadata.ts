import type { Metadata } from 'next'
import { siteConfig } from '@/shared/config/site'

export const indexable = false

export const defaultMetadata: Metadata = {
  metadataBase: siteConfig.url,
  title: siteConfig.name,
  appleWebApp: { title: siteConfig.shortName },
  robots: { index: indexable }
}
