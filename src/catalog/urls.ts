import type { Locale } from 'next-intl'
import { siteConfig } from '@/shared/config/site'
import { getPathname } from '@/shared/i18n/navigation'

export type CatalogSearchParams = Record<string, string | string[] | undefined>

export function catalogHref(page: number, params: CatalogSearchParams = {}) {
  const query = { ...params }
  if (page > 1) query.page = String(page)
  else delete query.page
  return { pathname: '/products', query } as const
}

export function productHref(slug: string) {
  return { pathname: '/products/[slug]', params: { slug: encodeURIComponent(slug) } } as const
}

export function productUrl(slug: string, locale: Locale) {
  return new URL(getPathname({ locale, href: productHref(slug) }), siteConfig.url).href
}
