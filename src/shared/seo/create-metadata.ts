import type { Metadata } from 'next'
import type { Locale } from 'next-intl'
import { siteConfig } from '@/shared/config/site'
import { languageAlternates, type LocalizedHref } from '@/shared/i18n/navigation'

type PageMetadata = {
  title: string
  description: string
  locale: Locale
  href: LocalizedHref
}

export function createMetadata({ title, description, locale, href }: PageMetadata): Metadata {
  const languages = languageAlternates(href)
  const pathname = languages[locale]
  const pageTitle = `${title} | ${siteConfig.name}`
  const images = [{ url: '/og.png', width: 1734, height: 907, alt: siteConfig.name }]

  return {
    title: pageTitle,
    description,
    alternates: { canonical: pathname, languages },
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
