import { getLocale, getTranslations } from 'next-intl/server'
import { getPathname } from '@/shared/i18n/navigation'
import { createMetadata } from '@/shared/seo'

export async function generateMetadata() {
  const [locale, t] = await Promise.all([getLocale(), getTranslations('Home')])
  return createMetadata({
    title: t('title'),
    description: t('metadata.description'),
    pathname: getPathname({ href: '/', locale })
  })
}
