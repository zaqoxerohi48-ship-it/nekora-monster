import { getTranslations } from 'next-intl/server'
import { Link } from '@/shared/i18n/navigation'

export default async function MissingProduct() {
  const t = await getTranslations('Catalog')
  return (
    <main className="mx-auto flex w-full max-w-4xl flex-col gap-6 p-6">
      <h1 className="font-heading text-4xl">{t('notFound')}</h1>
      <Link href="/products" className="w-fit underline">
        {t('title')}
      </Link>
    </main>
  )
}
