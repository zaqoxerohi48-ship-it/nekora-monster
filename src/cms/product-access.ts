import type { Access, Where } from 'payload'
import { isAdmin } from './access.ts'
import { completeTranslation, mediaError, validPrice, validSeries, validSpecification } from './product-validation.ts'
import { validSlug } from './slug-field.ts'
import { translations } from './translations.ts'

const textFields = { title: true, shortDescription: true, description: true } as const
const present = { exists: true, not_equals: '' }
const published: Where = {
  _status: { equals: 'published' },
  title: present,
  slug: present,
  price: { greater_than: 0 },
  availability: { exists: true },
  series: { exists: true },
  coverImage: { exists: true },
  shortDescription: present,
  description: { exists: true },
  'ro.title': present,
  'ro.shortDescription': present,
  'ro.description': { exists: true },
  'en.title': present,
  'en.shortDescription': present,
  'en.description': { exists: true }
}

// Legacy snapshots can contain whitespace, empty Lexical nodes or incomplete relationships.
// Exclude them before Payload paginates, even if the caller only selects IDs.
export const readProducts: Access = async (args) => {
  if (isAdmin(args)) return true
  const { id, req } = args
  if (req.payloadAPI === 'local' && req.context.checkProductContent === true) return published

  const scope: Where = {}
  if (typeof req.context.productSlug === 'string') scope.slug = { equals: req.context.productSlug }
  if (id != null) scope.id = { equals: id }
  const incomplete: number[] = []
  let page = 1
  while (true) {
    const result = await req.payload.find({
      collection: 'products',
      draft: false,
      overrideAccess: false,
      context: { checkProductContent: true, catalogMedia: true },
      depth: 1,
      where: scope,
      select: {
        ...textFields,
        ro: textFields,
        en: textFields,
        slug: true,
        series: true,
        price: true,
        compareAtPrice: true,
        specifications: true,
        coverImage: true,
        gallery: { asset: true, poster: true }
      },
      populate: {
        series: { title: true, slug: true, ro: { title: true }, en: { title: true } },
        media: { url: true, filename: true, mimeType: true, filesize: true, width: true, height: true }
      },
      sort: 'id',
      page,
      limit: 200
    })
    for (const product of result.docs) {
      if (
        !validSlug(product.slug) ||
        !validSeries(product.series) ||
        !validPrice(product.price) ||
        (product.compareAtPrice != null && (!validPrice(product.compareAtPrice) || product.compareAtPrice <= product.price)) ||
        !completeTranslation(product) ||
        translations.some(({ name }) => !completeTranslation(product[name])) ||
        product.specifications?.some((row) => !validSpecification(row)) ||
        mediaError(product.coverImage, 'coverImage') ||
        product.gallery?.some(({ asset, poster }) => mediaError(asset, 'asset') || (poster && mediaError(poster, 'poster')))
      ) {
        incomplete.push(product.id)
      }
    }
    if (!result.nextPage) break
    page = result.nextPage
  }
  const where = { ...published, ...scope }
  return incomplete.length ? { and: [where, { id: { not_in: incomplete } }] } : where
}
