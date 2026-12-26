import Image from 'next/image'
import type { Product } from '@/payload-types'

type Props = {
  media: Product['coverImage']
  size: 'card' | 'detail'
  alt: string
  eager?: boolean
}

export function ProductImage({ media, size, alt, eager }: Props) {
  if (typeof media === 'number') return null
  const variant = media.sizes?.[size]
  const image = variant?.url && variant.width && variant.height ? variant : media
  if (!image.url || !image.width || !image.height) return null

  return (
    <Image
      unoptimized
      src={image.url}
      width={image.width}
      height={image.height}
      alt={media.alt?.trim() || alt}
      loading={eager ? 'eager' : 'lazy'}
      className="aspect-square w-full rounded-lg bg-muted object-contain object-center"
    />
  )
}
