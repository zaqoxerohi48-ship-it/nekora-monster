import { useTranslations } from 'next-intl'
import { OrganizationJsonLd } from '@/shared/seo'

export { generateMetadata } from './home-metadata'

export default function Home() {
  const t = useTranslations()

  return (
    <main className="container mx-auto p-6">
      <OrganizationJsonLd />
      <h1 className="text-4xl">{t('Home.title')}</h1>
    </main>
  )
}
