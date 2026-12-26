import type { Locale } from 'next-intl'
import { createNavigation } from 'next-intl/navigation'
import { siteConfig } from '@/shared/config/site'
import { routing } from './routing'

export const { getPathname, Link, usePathname } = createNavigation(routing)

export type LocalizedHref = Parameters<typeof getPathname>[0]['href']

export function languageAlternates(href: LocalizedHref, locales: readonly Locale[] = routing.locales) {
  const languages: Record<string, string> = {}
  for (const locale of locales) languages[locale] = new URL(getPathname({ href, locale }), siteConfig.url).href
  if (languages[routing.defaultLocale]) languages['x-default'] = languages[routing.defaultLocale]
  return languages
}
