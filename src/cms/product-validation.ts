import type { Media, Product } from '../payload-types.ts'
import { validSlug } from './slug-field.ts'
import { hasText, translations } from './translations.ts'

export const IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/avif']
export const VIDEO_TYPES = ['video/mp4', 'video/webm']
const MIN_PHOTO_SIZE = 600

export function validPrice(value: unknown) {
  if (typeof value !== 'number' || !Number.isFinite(value) || value <= 0) return false
  const cents = Math.round(value * 100)
  return Number.isSafeInteger(cents) && cents / 100 === value
}

function hasTextNode(node: unknown): boolean {
  if (!node || typeof node !== 'object' || !('type' in node)) return false
  if (node.type === 'text') return 'text' in node && hasText(node.text)
  return 'children' in node && Array.isArray(node.children) && node.children.some(hasTextNode)
}

export function hasDescription(value: unknown) {
  if (!value || typeof value !== 'object' || !('root' in value)) return false
  const root = value.root
  return !!root && typeof root === 'object' && 'type' in root && root.type === 'root' && hasTextNode(root)
}

export function completeTranslation(fields: Product['ro']) {
  return hasText(fields?.title) && hasText(fields?.shortDescription) && hasDescription(fields?.description)
}

export function validSeries(series: Product['series'] | null) {
  return (
    !!series &&
    typeof series === 'object' &&
    validSlug(series.slug) &&
    hasText(series.title) &&
    translations.every(({ name }) => hasText(series[name]?.title))
  )
}

export function validSpecification(row: NonNullable<Product['specifications']>[number]) {
  return hasText(row.label) && hasText(row.value) && translations.every(({ name }) => hasText(row[name]?.label) && hasText(row[name]?.value))
}

type MediaInfo = Pick<Media, 'url' | 'filename' | 'mimeType' | 'filesize' | 'width' | 'height'>

export function mediaError(media: MediaInfo | number | null | undefined, role: 'coverImage' | 'asset' | 'poster') {
  if (!media || typeof media === 'number' || !media.filename?.trim() || !media.url?.trim() || (media.filesize ?? 0) <= 0) {
    return 'Выберите существующий медиафайл.'
  }
  if (role === 'asset' && media.mimeType && VIDEO_TYPES.includes(media.mimeType)) return
  if (!media.mimeType || !IMAGE_TYPES.includes(media.mimeType)) return 'Выберите изображение JPEG, PNG, WebP или AVIF.'
  if (role !== 'poster' && Math.min(media.width ?? 0, media.height ?? 0) < MIN_PHOTO_SIZE) {
    return `Минимальный размер фотографии товара — ${MIN_PHOTO_SIZE} × ${MIN_PHOTO_SIZE} пикселей.`
  }
}
