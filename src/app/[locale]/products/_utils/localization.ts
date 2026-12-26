import type { Locale } from 'next-intl'
import { completeTranslation } from '@/cms/product-validation'
import type { Product } from '@/payload-types'
import { routing } from '@/shared/i18n/routing'

type ProductContent = Pick<Product, 'title' | 'shortDescription' | 'description' | 'ro' | 'en'>

export function productLocales(product: ProductContent) {
  const translations = { ru: product, ro: product.ro, en: product.en }
  return routing.locales.filter((locale) => completeTranslation(translations[locale]))
}

export function localizeMedia(media: Product['coverImage'], locale: Locale) {
  if (typeof media === 'number' || locale === 'ru') return media
  return { ...media, alt: media[locale]?.alt?.trim() || media.alt }
}

export function localizeProduct(product: Pick<Product, keyof ProductContent | 'coverImage' | 'gallery'>, locale: Locale) {
  const translation = locale === 'ru' ? product : product[locale]
  return {
    locales: productLocales(product),
    title: translation.title.trim(),
    shortDescription: translation.shortDescription.trim(),
    description: translation.description,
    coverImage: localizeMedia(product.coverImage, locale),
    gallery: product.gallery?.map((item) => ({
      id: item.id,
      asset: localizeMedia(item.asset, locale),
      poster: item.poster,
      caption: (locale !== 'ru' && item[locale]?.caption?.trim()) || item.caption?.trim()
    }))
  }
}
