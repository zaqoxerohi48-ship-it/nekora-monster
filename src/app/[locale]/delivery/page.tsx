import { getLocale, getTranslations } from 'next-intl/server'
import { createMetadata } from '@/shared/seo'

export async function generateMetadata() {
  const [locale, t] = await Promise.all([getLocale(), getTranslations('Navigation')])
  const title = t('delivery')
  return createMetadata({ title, description: title, locale, href: '/delivery' })
}

export default async function DeliveryPage() {
  const t = await getTranslations('Navigation')
  return (
    <main className="container mx-auto p-6">
      <h1 className="text-3xl wrap-anywhere sm:text-4xl">{t('delivery')}</h1>
    </main>
  )
}
