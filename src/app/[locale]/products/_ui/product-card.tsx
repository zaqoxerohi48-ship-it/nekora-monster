import type { Product } from '@/payload-types'
import { Link } from '@/shared/i18n/navigation'
import { productHref } from '../_utils/urls'
import { ProductImage } from './product-image'
import { ProductOffer } from './product-offer'

type Props = {
  product: Pick<Product, 'title' | 'slug' | 'price' | 'availability' | 'coverImage'>
  eager: boolean
}

export function ProductCard({ product, eager }: Props) {
  return (
    <Link
      href={productHref(product.slug)}
      className="flex flex-col gap-2 rounded-lg wrap-break-word hover:text-primary focus-visible:ring-2 focus-visible:ring-ring"
    >
      <ProductImage media={product.coverImage} size="card" alt="" eager={eager} />
      <h2 className="text-lg font-medium">{product.title}</h2>
      <span className="text-sm text-balance sm:text-base">
        <ProductOffer price={product.price} availability={product.availability} />
      </span>
    </Link>
  )
}
