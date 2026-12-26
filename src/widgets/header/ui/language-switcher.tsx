'use client'

import { useLocale } from 'next-intl'
import { useParams, useSearchParams, useSelectedLayoutSegment } from 'next/navigation'
import { productHref } from '@/catalog/urls'
import { getPathname, type LocalizedHref } from '@/shared/i18n/navigation'
import { routing } from '@/shared/i18n/routing'

export function LanguageSwitcher({ label }: { label: string }) {
  const currentLocale = useLocale()
  const segment = useSelectedLayoutSegment()
  const { slug } = useParams<{ slug?: string }>()
  const searchParams = useSearchParams()

  let href: LocalizedHref = '/'
  if (slug) href = productHref(slug)
  else if (segment === 'products') href = { pathname: '/products', query: Object.fromEntries(searchParams) }

  // Load the localized document so the root theme script runs before paint.
  return (
    <nav aria-label={label} className="grid h-9 w-28 grid-cols-3 rounded-lg bg-secondary p-1 text-muted-foreground">
      {routing.locales.map((locale) => (
        <a
          key={locale}
          href={locale === currentLocale ? undefined : getPathname({ href, locale })}
          hrefLang={locale === currentLocale ? undefined : locale}
          lang={locale}
          aria-current={locale === currentLocale ? 'page' : undefined}
          className="grid place-items-center rounded-md text-sm font-medium uppercase transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring aria-[current=page]:cursor-default aria-[current=page]:bg-background aria-[current=page]:text-foreground aria-[current=page]:shadow-sm"
        >
          {locale}
        </a>
      ))}
    </nav>
  )
}
