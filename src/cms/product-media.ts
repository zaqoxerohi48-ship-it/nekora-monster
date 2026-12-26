import { type CollectionBeforeChangeHook, ValidationError } from 'payload'
import type { Media, Product } from '../payload-types.ts'
import { mediaError } from './product-validation.ts'

export const MAX_GALLERY_ITEMS = 12

async function available(file: Pick<Media, 'url' | 'mimeType'>) {
  if (!file.url || !file.url.startsWith(`${process.env.R2_PUBLIC_URL}/`)) return false
  try {
    const response = await fetch(file.url, {
      method: 'HEAD',
      redirect: 'error',
      signal: AbortSignal.timeout(5000)
    })
    return response.ok && response.headers.get('content-length') !== '0' && response.headers.get('content-type')?.split(';')[0] === file.mimeType
  } catch {
    return false
  }
}

export const checkProductMedia: CollectionBeforeChangeHook<Product> = async ({ data, req }) => {
  if (data._status === 'draft') return
  if (data.gallery != null && (!Array.isArray(data.gallery) || data.gallery.length > MAX_GALLERY_ITEMS)) {
    throw new ValidationError(
      {
        collection: 'products',
        errors: [{ path: 'gallery', label: 'Галерея', message: `Добавьте до ${MAX_GALLERY_ITEMS} фотографий и видео.` }],
        req
      },
      req.t
    )
  }
  const files: { id: number; path: string; role: 'coverImage' | 'asset' | 'poster' }[] = []
  if (typeof data.coverImage === 'number') files.push({ id: data.coverImage, path: 'coverImage', role: 'coverImage' })
  data.gallery?.forEach(({ asset, poster }, index) => {
    if (typeof asset === 'number') files.push({ id: asset, path: `gallery.${index}.asset`, role: 'asset' })
    if (typeof poster === 'number') files.push({ id: poster, path: `gallery.${index}.poster`, role: 'poster' })
  })
  if (!files.length) return

  const ids = files.map(({ id }) => id).filter(Number.isSafeInteger)
  const { docs } = await req.payload.find({
    collection: 'media',
    where: { id: { in: ids } },
    req,
    depth: 0,
    pagination: false,
    select: { filename: true, url: true, filesize: true, mimeType: true, width: true, height: true, sizes: true }
  })
  const errors = await Promise.all(
    files.map(async ({ id, path, role }) => {
      const media = docs.find((doc) => doc.id === id)
      const label = role === 'coverImage' ? 'Обложка' : role === 'asset' ? 'Фото или видео' : 'Обложка видео'
      if (!media) return { path, label, message: 'Медиафайл не найден. Выберите другой файл.' }
      const message = mediaError(media, role)
      if (message) return { path, label, message }

      const variants: Pick<Media, 'url' | 'mimeType'>[] = [media]
      if (role === 'coverImage' && media.sizes?.card?.filename) variants.push(media.sizes.card)
      if (media.sizes?.detail?.filename) variants.push(media.sizes.detail)
      if (!(await Promise.all(variants.map(available))).every(Boolean)) {
        return { path, label, message: `Файл «${media.filename}» или его копия недоступны. Проверьте загрузку и формат файла.` }
      }
    })
  )
  const invalid = errors.filter((error) => error !== undefined)
  if (invalid.length) throw new ValidationError({ collection: 'products', errors: invalid, req }, req.t)
}
