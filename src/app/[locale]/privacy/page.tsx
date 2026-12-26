import { getLocale, getTranslations } from 'next-intl/server'
import { createMetadata } from '@/shared/seo'

export async function generateMetadata() {
  const [locale, t] = await Promise.all([getLocale(), getTranslations('Navigation')])
  const title = t('privacy')
  return createMetadata({ title, description: title, locale, href: '/privacy' })
}

export default async function PrivacyPage() {
  const t = await getTranslations('Navigation')
  return (
    <main className="container mx-auto p-6">
      <h1 className="text-2xl wrap-anywhere sm:text-4xl">{t('privacy')}</h1>
    </main>
  )
}
