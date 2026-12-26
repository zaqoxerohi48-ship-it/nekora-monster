import { getLocale, getTranslations } from 'next-intl/server'
import { notFound } from 'next/navigation'
import { PaginationNav } from '@/shared/ui/pagination-nav'
import { parsePageNumber } from '@/shared/utils/pagination'
import { getProducts } from '../_utils/queries'
import { catalogHref, type CatalogSearchParams } from '../_utils/urls'
import { ProductCard } from './product-card'

type Props = {
  searchParams: Promise<CatalogSearchParams>
}

export async function ProductGrid({ searchParams }: Props) {
  const [locale, params] = await Promise.all([getLocale(), searchParams])
  const requestedPage = parsePageNumber(params.page)
  const products = await getProducts(locale, requestedPage)
  if (!products) notFound()
  if (!products.totalDocs) {
    const t = await getTranslations('Catalog')
    return <p>{t('empty')}</p>
  }
  const { page = requestedPage, totalPages } = products
  return (
    <>
      <ul className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6 lg:grid-cols-4 xl:grid-cols-5">
        {products.docs.map((product, index) => (
          <li key={product.id}>
            <ProductCard product={product} eager={index === 0} />
          </li>
        ))}
      </ul>
      <PaginationNav page={page} totalPages={totalPages} getHref={(number) => catalogHref(number, params)} />
    </>
  )
}
