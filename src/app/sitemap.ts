import type { MetadataRoute } from 'next'
import { getSitemapProducts } from '@/app/[locale]/products/_utils/queries'
import { productHref } from '@/app/[locale]/products/_utils/urls'
import { languageAlternates } from '@/shared/i18n/navigation'
import { routing } from '@/shared/i18n/routing'
import { indexable } from '@/shared/seo/default-metadata'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  if (!indexable) return []
  const entries: MetadataRoute.Sitemap = []
  for (const href of ['/', '/products'] as const) {
    const languages = languageAlternates(href)
    for (const locale of routing.locales) entries.push({ url: languages[locale], alternates: { languages } })
  }
  for (const { slug, locales } of await getSitemapProducts()) {
    const languages = languageAlternates(productHref(slug), locales)
    for (const locale of locales) entries.push({ url: languages[locale], alternates: { languages } })
  }
  return entries
}
