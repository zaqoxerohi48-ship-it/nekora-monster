import { NextIntlClientProvider } from 'next-intl'
import { getLocale } from 'next-intl/server'
import { ThemeProvider } from 'next-themes'
import { Onest, Playfair_Display } from 'next/font/google'
import { routing } from '@/shared/i18n/routing'
import { defaultMetadata } from '@/shared/seo'
import { Toaster } from '@/shared/ui/sonner'
import { Footer } from '@/widgets/footer'
import { Header } from '@/widgets/header'
import '../globals.css'

const onest = Onest({
  subsets: ['latin', 'latin-ext', 'cyrillic'],
  variable: '--font-onest',
  display: 'swap'
})

const playfairDisplay = Playfair_Display({
  subsets: ['latin', 'latin-ext', 'cyrillic'],
  variable: '--font-playfair',
  style: ['normal', 'italic'],
  display: 'swap'
})

export const metadata = defaultMetadata

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }))
}

export default async function RootLayout({ children }: LayoutProps<'/[locale]'>) {
  const locale = await getLocale()
  return (
    <html lang={locale} suppressHydrationWarning className={`${onest.variable} ${playfairDisplay.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <ThemeProvider attribute="class" defaultTheme="dark" disableTransitionOnChange>
          <NextIntlClientProvider messages={null}>
            <Header />
            {children}
            <Footer />
          </NextIntlClientProvider>
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  )
}
