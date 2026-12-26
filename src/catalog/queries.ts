import 'server-only'
import { cache } from 'react'
import type { Locale } from 'next-intl'
import { io } from 'next/cache'
import { getPayload } from 'payload'
import config from '@/payload.config'
import { localizeMedia, localizeProduct, productTranslations } from './localization'

// Keep database reads outside the prerendered catalog shell.
async function catalogPayload() {
  await io()
  return getPayload({ config })
}

const publicProducts = {
  collection: 'products',
  draft: false,
  overrideAccess: false
} as const

const mediaFields = { url: true, filename: true, alt: true, ro: true, en: true, width: true, height: true } as const
const textFields = { title: true, shortDescription: true, description: true } as const
const productContent = { slug: true, ...textFields, ro: textFields, en: textFields } as const

export async function getProducts(locale: Locale, page: number) {
  const payload = await catalogPayload()
  const result = await payload.find({
    ...publicProducts,
    depth: 1,
    context: { catalogMedia: true },
    populate: { media: { ...mediaFields, sizes: { card: true } } },
    page,
    limit: 12,
    sort: ['-createdAt', '-id'],
    select: { title: true, ro: { title: true }, en: { title: true }, slug: true, price: true, availability: true, coverImage: true }
  })
  // An out-of-range offset can return an empty result with page reset to 1.
  if (page > 1 && !result.docs.length) return null
  return {
    ...result,
    docs: result.docs.map((product) => ({
      ...product,
      title: (locale !== 'ru' && product[locale]?.title?.trim()) || product.title.trim(),
      coverImage: localizeMedia(product.coverImage, locale)
    }))
  }
}

export const getProduct = cache(async (slug: string, locale: Locale) => {
  const payload = await catalogPayload()
  const { docs } = await payload.find({
    ...publicProducts,
    depth: 1,
    context: { catalogMedia: true },
    populate: { media: { ...mediaFields, mimeType: true, sizes: { detail: true } } },
    where: { slug: { equals: slug } },
    limit: 1,
    pagination: false,
    select: { ...productContent, sku: true, price: true, availability: true, coverImage: true, gallery: true }
  })
  const product = docs[0]
  if (!product) return null
  const localized = localizeProduct(product, locale)
  return localized && { ...product, ...localized }
})

export type CatalogProduct = NonNullable<Awaited<ReturnType<typeof getProduct>>>

export async function getSitemapProducts() {
  const payload = await catalogPayload()
  const products = []
  let page = 1
  while (true) {
    const result = await payload.find({
      ...publicProducts,
      depth: 0,
      select: productContent,
      sort: 'id',
      limit: 500,
      page
    })
    for (const product of result.docs) {
      const { locales } = productTranslations(product)
      if (locales.includes('ru')) products.push({ slug: product.slug, locales })
    }
    if (!result.nextPage) return products
    page = result.nextPage
  }
}
