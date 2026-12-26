import { useTranslations } from 'next-intl'
import { siteConfig } from '@/shared/config/site'
import { NavigationLink } from '@/shared/ui/navigation-link'

export function Footer() {
  const t = useTranslations()
  const groups = [
    {
      title: t('Navigation.shop'),
      links: [
        { href: '/products', label: t('Catalog.title') },
        { href: '/new', label: t('Navigation.new') },
        { href: '/sale', label: t('Navigation.sale') },
        { href: '/about', label: t('Navigation.about') }
      ]
    },
    {
      title: t('Navigation.customers'),
      links: [
        { href: '/delivery', label: t('Navigation.delivery') },
        { href: '/privacy', label: t('Navigation.privacy') }
      ]
    }
  ] as const

  return (
    <footer className="mt-auto border-t bg-card text-sm text-card-foreground">
      <div className="container mx-auto grid gap-6 p-6 sm:grid-cols-2 md:grid-cols-3">
        {groups.map(({ title, links }) => (
          <nav key={title} aria-label={title} className="flex flex-col items-start gap-2">
            <h2 className="font-sans text-base font-semibold">{title}</h2>
            {links.map(({ href, label }) => (
              <NavigationLink
                key={href}
                href={href}
                className="rounded py-1 transition-colors hover:text-primary focus-visible:ring-2 focus-visible:ring-ring active:text-primary aria-[current=page]:font-semibold aria-[current=page]:text-primary"
              >
                {label}
              </NavigationLink>
            ))}
          </nav>
        ))}
        <NavigationLink
          href="/contacts"
          className="w-fit self-start rounded text-base font-semibold transition-colors hover:text-primary focus-visible:ring-2 focus-visible:ring-ring active:text-primary aria-[current=page]:text-primary"
        >
          {t('Navigation.contacts')}
        </NavigationLink>
        <NavigationLink
          href="/"
          className="col-span-full w-fit rounded text-muted-foreground transition-colors hover:text-primary focus-visible:ring-2 focus-visible:ring-ring active:text-primary"
        >
          © {siteConfig.name}
        </NavigationLink>
      </div>
    </footer>
  )
}
