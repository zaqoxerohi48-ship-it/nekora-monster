import { getLocale, getTranslations } from 'next-intl/server'
import { createMetadata } from '@/shared/seo'

export async function generateMetadata() {
  const [locale, t] = await Promise.all([getLocale(), getTranslations('Navigation')])
  const title = t('new')
  return createMetadata({ title, description: title, locale, href: '/new' })
}

export default async function NewPage() {
  const t = await getTranslations('Navigation')
  return (
    <main className="container mx-auto p-6">
      <h1 className="text-3xl wrap-anywhere sm:text-4xl">{t('new')}</h1>
    </main>
  )
}
