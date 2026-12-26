import { Suspense } from 'react'
import { getLocale, getTranslations } from 'next-intl/server'
import { catalogHref } from '@/catalog/urls'
import { createMetadata } from '@/shared/seo'
import { parsePageNumber } from '@/shared/utils/pagination'
import { ProductGrid } from './_ui/product-grid'
import { ProductGridSkeleton } from './_ui/product-grid-skeleton'

type Props = PageProps<'/[locale]/products'>

export async function generateMetadata({ searchParams }: Props) {
  const [locale, t, params] = await Promise.all([getLocale(), getTranslations('Catalog'), searchParams])
  return createMetadata({ title: t('title'), description: t('description'), locale, href: catalogHref(parsePageNumber(params.page)) })
}

export default async function ProductsPage({ searchParams }: Props) {
  const t = await getTranslations('Catalog')
  return (
    <main className="mx-auto flex w-full max-w-5xl flex-col gap-8 p-6">
      <h1 className="font-heading text-4xl">{t('title')}</h1>
      <Suspense fallback={<ProductGridSkeleton />}>
        <ProductGrid searchParams={searchParams} />
      </Suspense>
    </main>
  )
}
