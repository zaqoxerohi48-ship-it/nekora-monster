import { Suspense } from 'react'
import { useTranslations } from 'next-intl'
import Image from 'next/image'
import { siteConfig } from '@/shared/config/site'
import { Link } from '@/shared/i18n/navigation'
import { Skeleton } from '@/shared/ui/skeleton'
import { ThemeToggle } from '@/shared/ui/theme-toggle'
import { LanguageSwitcher } from './ui/language-switcher'

export function Header() {
  const t = useTranslations()

  return (
    <header className="border-b bg-card text-card-foreground">
      <div className="container mx-auto flex flex-wrap items-center gap-2 px-4 py-4 sm:gap-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2 text-lg font-bold">
          <Image src="/logo.svg" width={42} height={35} alt={siteConfig.name} unoptimized />
          <span aria-hidden="true" className="hidden sm:inline">
            Nekora Monster
          </span>
        </Link>
        <Link href="/products" className="me-auto text-sm font-semibold text-primary hover:text-foreground">
          {t('Catalog.title')}
        </Link>
        <Suspense fallback={<Skeleton className="h-9 w-28" />}>
          <LanguageSwitcher label={t('LanguageSwitcher.label')} />
        </Suspense>
        <ThemeToggle label={t('ThemeToggle.label')} />
      </div>
    </header>
  )
}
