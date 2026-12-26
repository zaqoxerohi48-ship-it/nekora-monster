import { useTranslations } from 'next-intl'
import { siteConfig } from '@/shared/config/site'
import { Link } from '@/shared/i18n/navigation'

export function Footer() {
  const t = useTranslations()

  return (
    <footer className="mt-auto border-t bg-card text-sm text-card-foreground">
      <div className="container mx-auto flex flex-wrap items-center gap-4 px-6 py-6">
        <span className="me-auto text-muted-foreground">© {siteConfig.name}</span>
        <Link href="/" className="hover:text-primary">
          {t('Home.title')}
        </Link>
        <Link href="/products" className="hover:text-primary">
          {t('Catalog.title')}
        </Link>
      </div>
    </footer>
  )
}
