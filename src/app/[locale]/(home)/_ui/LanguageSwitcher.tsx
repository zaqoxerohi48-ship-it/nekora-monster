import { useTranslations } from 'next-intl'
import { getPathname } from '@/shared/i18n/navigation'
import { routing } from '@/shared/i18n/routing'

export function LanguageSwitcher() {
  const t = useTranslations('LanguageSwitcher')

  return (
    <nav aria-label={t('label')} className="flex gap-2">
      {routing.locales.map((locale) => (
        <a key={locale} href={getPathname({ href: '/', locale })} hrefLang={locale} lang={locale} className="p-1 text-sm uppercase">
          {locale}
        </a>
      ))}
    </nav>
  )
}
