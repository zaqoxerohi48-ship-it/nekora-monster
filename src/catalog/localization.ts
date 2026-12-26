import { convertLexicalToPlaintext } from '@payloadcms/richtext-lexical/plaintext'
import type { Locale } from 'next-intl'
import type { Product } from '@/payload-types'
import { routing } from '@/shared/i18n/routing'

type ProductContent = Pick<Product, 'title' | 'shortDescription' | 'description' | 'ro' | 'en'>

function content(fields: Product['ro']) {
  const description = fields?.description
  return {
    title: fields?.title?.trim(),
    shortDescription: fields?.shortDescription?.trim(),
    description: description && convertLexicalToPlaintext({ data: description }).trim() ? description : null
  }
}

export function productTranslations(product: ProductContent) {
  const ru = content(product)
  const translations = { ru, ro: content(product.ro), en: content(product.en) }
  const locales = routing.locales.filter((locale) => {
    const translation = translations[locale]
    return translation.title && (!ru.shortDescription || translation.shortDescription) && (!ru.description || translation.description)
  })
  return { translations, locales }
}

export function localizeMedia(media: Product['coverImage'], locale: Locale) {
  if (typeof media === 'number' || locale === 'ru') return media
  return { ...media, alt: media[locale]?.alt?.trim() || media.alt }
}

export function localizeProduct(product: Pick<Product, keyof ProductContent | 'coverImage' | 'gallery'>, locale: Locale) {
  const { translations, locales } = productTranslations(product)
  const { ru } = translations
  if (!ru.title) return null
  const translation = translations[locale]
  return {
    locales,
    title: translation.title || ru.title,
    shortDescription: translation.shortDescription || ru.shortDescription,
    description: translation.description || ru.description,
    coverImage: localizeMedia(product.coverImage, locale),
    gallery: product.gallery?.map((item) => ({
      id: item.id,
      asset: localizeMedia(item.asset, locale),
      poster: item.poster,
      caption: (locale !== 'ru' && item[locale]?.caption?.trim()) || item.caption?.trim()
    }))
  }
}
