import { Suspense } from 'react'
import { LayoutGridIcon, MessageCircleIcon, SparklesIcon, TagIcon } from 'lucide-react'
import { useTranslations } from 'next-intl'
import Image from 'next/image'
import { siteConfig } from '@/shared/config/site'
import { NavigationLink } from '@/shared/ui/navigation-link'
import { Skeleton } from '@/shared/ui/skeleton'
import { ThemeToggle } from '@/shared/ui/theme-toggle'
import { LanguageSwitcher } from './ui/language-switcher'
import { MainNavigation } from './ui/main-navigation'
import { MobileMenu } from './ui/mobile-menu'

export function Header() {
  const t = useTranslations()
  const navigation = {
    label: t('Navigation.main'),
    items: [
      { href: '/products', label: t('Catalog.title'), icon: <LayoutGridIcon /> },
      { href: '/new', label: t('Navigation.new'), icon: <SparklesIcon /> },
      { href: '/sale', label: t('Navigation.sale'), icon: <TagIcon /> },
      { href: '/contacts', label: t('Navigation.contacts'), icon: <MessageCircleIcon /> }
    ]
  } as const

  const controls = (
    <>
      <Suspense fallback={<Skeleton className="h-11 flex-1 lg:h-9 lg:w-28 lg:flex-none" />}>
        <LanguageSwitcher label={t('LanguageSwitcher.label')} />
      </Suspense>
      <ThemeToggle label={t('ThemeToggle.label')} />
    </>
  )

  return (
    <header className="border-b bg-card text-card-foreground">
      <div className="container mx-auto flex items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:grid lg:grid-cols-[1fr_auto_1fr]">
        <NavigationLink
          href="/"
          className="flex w-fit items-center gap-2 rounded-lg text-lg font-bold whitespace-nowrap transition-colors hover:text-primary focus-visible:ring-2 focus-visible:ring-ring active:text-primary"
        >
          <Image src="/logo.svg" width={42} height={35} alt={siteConfig.name} unoptimized />
          <span aria-hidden="true" className="hidden sm:inline">
            Nekora Monster
          </span>
        </NavigationLink>
        <MainNavigation {...navigation} />
        <div className="hidden items-center gap-4 justify-self-end lg:flex">{controls}</div>
        <MobileMenu navigation={navigation} openLabel={t('Navigation.open')} closeLabel={t('Navigation.close')}>
          {controls}
        </MobileMenu>
      </div>
    </header>
  )
}
