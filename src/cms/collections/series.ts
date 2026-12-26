import type { CollapsibleField, CollectionConfig } from 'payload'
import { isAdmin } from '../access.ts'
import { slugField } from '../slug-field.ts'
import { translations } from '../translations.ts'

export const Series: CollectionConfig = {
  slug: 'series',
  labels: { singular: 'Серия', plural: 'Серии' },
  admin: {
    group: 'Каталог',
    hideAPIURL: true,
    useAsTitle: 'title',
    defaultColumns: ['title', 'slug']
  },
  access: { create: isAdmin, update: isAdmin, delete: isAdmin, read: () => true },
  fields: [
    { type: 'row', fields: [{ name: 'title', label: 'Название на русском', type: 'text', required: true }, { ...slugField }] },
    { name: 'description', label: 'Описание на русском', type: 'textarea' },
    ...translations.map(({ name, label }): CollapsibleField => ({
      type: 'collapsible',
      label,
      admin: { initCollapsed: true },
      fields: [
        {
          name,
          type: 'group',
          label: false,
          admin: { hideGutter: true },
          fields: [
            { name: 'title', label: 'Название', type: 'text' },
            { name: 'description', label: 'Описание', type: 'textarea' }
          ]
        }
      ]
    }))
  ]
}
