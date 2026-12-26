import { hasLocale } from 'next-intl'
import { getTranslations } from 'next-intl/server'
import { notFound } from 'next/navigation'
import { getProduct } from '@/catalog/queries'
import { productMetadata } from '@/catalog/seo'
import { routing } from '@/shared/i18n/routing'
import { ProductDetails } from './_ui/product-details'

type Props = PageProps<'/[locale]/products/[slug]'>

async function loadProduct({ params }: Props) {
  const { slug, locale } = await params
  if (!hasLocale(routing.locales, locale)) notFound()
  const product = await getProduct(slug, locale)
  return { product, locale }
}

export async function generateMetadata(props: Props) {
  const { product, locale } = await loadProduct(props)
  if (!product) {
    const t = await getTranslations({ locale, namespace: 'Catalog' })
    return { title: t('notFound'), robots: { index: false } }
  }
  return productMetadata(product, locale)
}

export default async function ProductPage(props: Props) {
  const { product, locale } = await loadProduct(props)
  if (!product) notFound()
  return <ProductDetails product={product} locale={locale} />
}
