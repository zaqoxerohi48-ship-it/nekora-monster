import 'server-only'
import { convertLexicalToPlaintext } from '@payloadcms/richtext-lexical/plaintext'
import type { Metadata } from 'next'
import type { Locale } from 'next-intl'
import type { Product } from '@/payload-types'
import { siteConfig } from '@/shared/config/site'
import { getPathname, languageAlternates } from '@/shared/i18n/navigation'
import { routing } from '@/shared/i18n/routing'
import { indexable } from '@/shared/seo/default-metadata'
import type { CatalogProduct } from './queries'
import { productHref, productUrl } from './urls'

function mediaUrl(media: Product['coverImage'] | null | undefined) {
  if (typeof media !== 'object' || !media?.url) return undefined
  return new URL(media.url, siteConfig.url).href
}

function summary(product: CatalogProduct) {
  return (
    product.shortDescription ||
    (product.description && convertLexicalToPlaintext({ data: product.description }).trim().slice(0, 160)) ||
    product.title
  )
}

export function productMetadata(product: CatalogProduct, locale: Locale): Metadata {
  const languages = languageAlternates(productHref(product.slug), product.locales)
  const translated = product.locales.includes(locale)
  const url = languages[translated ? locale : routing.defaultLocale]
  const title = product.title
  const description = summary(product)
  const image = mediaUrl(product.coverImage)
  const images = image ? [image] : []
  return {
    title,
    description,
    robots: { index: indexable && translated },
    alternates: { canonical: url, languages },
    openGraph: { type: 'website', title, description, url, images, siteName: siteConfig.name },
    twitter: { card: 'summary_large_image', title, description, images }
  }
}

const AVAILABILITY = {
  in_stock: 'https://schema.org/InStock',
  out_of_stock: 'https://schema.org/OutOfStock',
  preorder: 'https://schema.org/PreOrder',
  on_request: null
} satisfies Record<Product['availability'], string | null>

export function productJsonLd(product: CatalogProduct, locale: Locale, catalogTitle: string) {
  const url = productUrl(product.slug, product.locales.includes(locale) ? locale : routing.defaultLocale)
  const path = getPathname({ locale, href: '/products' })
  const availability = AVAILABILITY[product.availability]
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: product.title,
      sku: product.sku || undefined,
      url,
      image: mediaUrl(product.coverImage),
      description: summary(product),
      offers:
        availability && product.price != null
          ? { '@type': 'Offer', url, price: product.price, priceCurrency: siteConfig.currency, availability }
          : undefined
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: catalogTitle, item: new URL(path, siteConfig.url).href },
        { '@type': 'ListItem', position: 2, name: product.title, item: url }
      ]
    }
  ]
}
