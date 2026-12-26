'use client'

import { useLocale } from 'next-intl'
import { useParams, useSearchParams } from 'next/navigation'
import { productHref } from '@/app/[locale]/products/_utils/urls'
import { getPathname, type LocalizedHref, usePathname } from '@/shared/i18n/navigation'
import { routing } from '@/shared/i18n/routing'

export function LanguageSwitcher({ label }: { label: string }) {
  const currentLocale = useLocale()
  const pathname = usePathname()
  const { slug } = useParams<{ slug?: string }>()
  const searchParams = useSearchParams()

  let href: LocalizedHref
  if (pathname === '/products/[slug]') {
    if (!slug) return null
    href = productHref(slug)
  } else if (pathname === '/products') href = { pathname, query: Object.fromEntries(searchParams) }
  else href = pathname

  // Load the localized document so the root theme script runs before paint.
  return (
    <nav
      aria-label={label}
      className="grid h-11 min-w-0 flex-1 grid-cols-3 rounded-lg bg-secondary p-1 text-muted-foreground max-lg:gap-1 lg:h-9 lg:w-28 lg:flex-none"
    >
      {routing.locales.map((locale) => (
        <a
          key={locale}
          href={locale === currentLocale ? undefined : getPathname({ href, locale })}
          hrefLang={locale === currentLocale ? undefined : locale}
          lang={locale}
          aria-current={locale === currentLocale ? 'page' : undefined}
          className="grid place-items-center rounded-md text-sm font-medium uppercase transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring active:bg-background aria-[current=page]:cursor-default aria-[current=page]:bg-background aria-[current=page]:text-foreground aria-[current=page]:shadow-sm"
        >
          {locale}
        </a>
      ))}
    </nav>
  )
}
