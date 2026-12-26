import { getTranslations } from 'next-intl/server'
import { Link } from '@/shared/i18n/navigation'

export default async function MissingProduct() {
  const t = await getTranslations('Catalog')
  return (
    <main className="container mx-auto flex flex-col gap-6 p-6">
      <h1 className="font-heading text-4xl">{t('notFound')}</h1>
      <Link href="/products" className="w-fit font-medium text-primary hover:text-foreground">
        {t('title')}
      </Link>
    </main>
  )
}
