import { useTranslations } from 'next-intl'
import type { CatalogProduct } from '@/catalog/queries'
import { ProductImage } from '@/catalog/ui/product-image'
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/shared/ui/carousel'
import { GalleryVideo } from './gallery-video'

export function ProductGallery({ product }: { product: CatalogProduct }) {
  const t = useTranslations('Catalog')
  const cover = <ProductImage media={product.coverImage} size="detail" alt={product.title} eager />
  const slides = product.gallery
    ?.map(({ id, asset, poster, caption }) => {
      if (typeof asset === 'number' || !asset.url) return null
      const posterUrl = poster && typeof poster === 'object' ? poster.sizes?.detail?.url || poster.url : undefined
      return (
        <CarouselItem key={id}>
          <figure>
            {asset.mimeType?.startsWith('video/') ? (
              <GalleryVideo src={asset.url} poster={posterUrl ?? undefined} label={caption || t('video')} />
            ) : (
              <ProductImage media={asset} size="detail" alt={caption || product.title} />
            )}
            {caption && <figcaption>{caption}</figcaption>}
          </figure>
        </CarouselItem>
      )
    })
    .filter(Boolean)

  if (!slides?.length) return <div className="max-w-lg">{cover}</div>
  return (
    <Carousel aria-label={t('gallery')} className="w-full max-w-lg">
      <CarouselContent className="items-center">
        <CarouselItem>{cover}</CarouselItem>
        {slides}
      </CarouselContent>
      <div className="mt-2 flex justify-center gap-2">
        <CarouselPrevious className="static" size="icon" aria-label={t('previousSlide')} />
        <CarouselNext className="static" size="icon" aria-label={t('nextSlide')} />
      </div>
    </Carousel>
  )
}
