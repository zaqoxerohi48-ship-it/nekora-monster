import { defineRouting } from 'next-intl/routing'

export const routing = defineRouting({
  locales: ['ru', 'ro', 'en'],
  defaultLocale: 'ru',
  localePrefix: 'as-needed',
  localeDetection: false,
  localeCookie: false,
  alternateLinks: false,
  pathnames: {
    '/': '/',
    '/products': '/catalog',
    '/new': '/new',
    '/sale': '/sale',
    '/contacts': '/contacts',
    '/about': '/about',
    '/delivery': '/delivery',
    '/privacy': '/privacy',
    '/products/[slug]': '/products/[slug]'
  }
})
