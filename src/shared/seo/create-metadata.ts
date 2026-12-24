import type { Metadata } from 'next'
import { siteConfig } from '@/shared/config/site'

type PageMetadata = {
  title: string
  description: string
  pathname: string
}

export function createMetadata({ title, description, pathname }: PageMetadata): Metadata {
  const pageTitle = `${title} | ${siteConfig.name}`
  const images = [{ url: '/og.png', width: 1734, height: 907, alt: siteConfig.name }]

  return {
    title: pageTitle,
    description,
    alternates: { canonical: pathname },
    openGraph: {
      type: 'website',
      siteName: siteConfig.name,
      title: pageTitle,
      description,
      url: pathname,
      images
    },
    twitter: {
      card: 'summary_large_image',
      title: pageTitle,
      description,
      images
    }
  }
}
