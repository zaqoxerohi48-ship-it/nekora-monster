import { RichText } from '@payloadcms/richtext-lexical/react'
import type { Locale } from 'next-intl'
import { getTranslations } from 'next-intl/server'
import type { CatalogProduct } from '@/catalog/queries'
import { productJsonLd } from '@/catalog/seo'
import { ProductOffer } from '@/catalog/ui/product-offer'
import { Link } from '@/shared/i18n/navigation'
import { JsonLd } from '@/shared/ui/json-ld'
import { ProductGallery } from './product-gallery'

export async function ProductDetails({ product, locale }: { product: CatalogProduct; locale: Locale }) {
  const t = await getTranslations({ locale, namespace: 'Catalog' })

  return (
    <main className="mx-auto flex w-full max-w-4xl flex-col gap-6 p-6 wrap-break-word">
      <JsonLd data={productJsonLd(product, locale, t('title'))} />
      <Link href="/products" className="w-fit underline">
        {t('title')}
      </Link>
      <h1 className="font-heading text-4xl">{product.title}</h1>
      <p>
        <ProductOffer price={product.price} availability={product.availability} />
      </p>
      <ProductGallery product={product} />
      {product.shortDescription && <p>{product.shortDescription}</p>}
      {product.description && <RichText data={product.description} />}
    </main>
  )
}
