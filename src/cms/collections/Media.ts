import type { CollectionConfig } from 'payload'

export const Media: CollectionConfig = {
  slug: 'media',
  upload: {
    mimeTypes: ['image/jpeg', 'image/png', 'image/webp', 'image/avif']
  },
  fields: [{ name: 'alt', type: 'text', localized: true, label: 'Описание изображения' }]
}
