import { getLocale, getTranslations } from 'next-intl/server'
import { createMetadata } from '@/shared/seo'

export async function generateMetadata() {
  const [locale, t] = await Promise.all([getLocale(), getTranslations('Home')])
  return createMetadata({
    title: t('title'),
    description: t('metadata.description'),
    locale,
    href: '/'
  })
}
