import { useTranslations } from 'next-intl'
import { OrganizationJsonLd } from '@/shared/seo'
import { ThemeToggle } from '@/shared/ui/theme-toggle'
import { LanguageSwitcher } from './_ui/language-switcher'

export { generateMetadata } from './home-metadata'

export default function Home() {
  const t = useTranslations()

  return (
    <main className="flex flex-wrap items-center gap-4 p-4">
      <OrganizationJsonLd />
      <h1 className="me-auto">{t('Home.title')}</h1>
      <LanguageSwitcher />
      <ThemeToggle label={t('ThemeToggle.label')} />
    </main>
  )
}
