import { APIError, type CollapsibleField, type CollectionConfig } from 'payload'
import { isAdmin } from '../access.ts'
import { translations } from '../translations.ts'

const IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/avif']
export const imagesOnly = { mimeType: { in: IMAGE_TYPES } }
export const MAX_UPLOAD_BYTES = 32 * 1024 * 1024

export const Media: CollectionConfig = {
  slug: 'media',
  labels: { singular: 'Медиафайл', plural: 'Медиафайлы' },
  admin: { group: 'Каталог', hideAPIURL: true },
  access: {
    create: isAdmin,
    update: isAdmin,
    delete: isAdmin,
    // The storefront only populates assets referenced by published products.
    read: (args) => isAdmin(args) || (args.req.payloadAPI === 'local' && args.req.context.catalogMedia === true)
  },
  upload: {
    mimeTypes: [...IMAGE_TYPES, 'video/mp4', 'video/webm'],
    imageSizes: [
      { name: 'card', width: 480, withoutEnlargement: true },
      { name: 'detail', width: 1200, withoutEnlargement: true }
    ]
  },
  hooks: {
    beforeOperation: [
      ({ req, operation }) => {
        if ((operation === 'create' || operation === 'update') && req.file) {
          const { size, data } = req.file
          if (size > MAX_UPLOAD_BYTES || data.length > MAX_UPLOAD_BYTES) throw new APIError('Размер файла не должен превышать 32 МиБ.', 413)
        }
      }
    ]
  },
  fields: [
    { name: 'alt', type: 'text', label: 'Описание изображения на русском' },
    ...translations.map(({ name, label }): CollapsibleField => ({
      type: 'collapsible',
      label,
      admin: { initCollapsed: true },
      fields: [
        { name, type: 'group', label: false, admin: { hideGutter: true }, fields: [{ name: 'alt', type: 'text', label: 'Описание изображения' }] }
      ]
    }))
  ]
}
