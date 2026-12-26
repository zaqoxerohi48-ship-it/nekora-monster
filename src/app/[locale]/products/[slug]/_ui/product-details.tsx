import { RichText } from '@payloadcms/richtext-lexical/react'
import type { Locale } from 'next-intl'
import { getTranslations } from 'next-intl/server'
import { BreadcrumbNav } from '@/shared/ui/breadcrumb-nav'
import { JsonLd } from '@/shared/ui/json-ld'
import { ProductOffer } from '../../_ui/product-offer'
import type { CatalogProduct } from '../../_utils/queries'
import { productJsonLd } from '../../_utils/seo'
import { ProductGallery } from './product-gallery'

export async function ProductDetails({ product, locale }: { product: CatalogProduct; locale: Locale }) {
  const t = await getTranslations({ locale, namespace: 'Catalog' })

  return (
    <main className="container mx-auto flex flex-col gap-6 p-6 wrap-break-word">
      <JsonLd data={productJsonLd(product, locale, t('title'))} />
      <BreadcrumbNav links={[{ label: t('title'), href: '/products' }]} currentPage={product.title} />
      <div className="grid grid-cols-1 items-start gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        <ProductGallery product={product} />
        <div className="flex min-w-0 flex-col gap-4 md:col-span-2 xl:col-span-3">
          <h1 className="font-heading text-4xl">{product.title}</h1>
          <p>
            <ProductOffer price={product.price} availability={product.availability} />
          </p>
          {product.shortDescription && <p>{product.shortDescription}</p>}
          {product.description && <RichText data={product.description} />}
        </div>
      </div>
    </main>
  )
}
