import type { CollapsibleField, CollectionConfig } from 'payload'
import { isAdmin } from '../access.ts'
import { slugField } from '../slug-field.ts'
import { normalizeTranslation, requiredText, translations } from '../translations.ts'

export const Series: CollectionConfig = {
  slug: 'series',
  labels: { singular: 'Серия', plural: 'Серии' },
  admin: {
    group: 'Каталог',
    hideAPIURL: true,
    useAsTitle: 'title',
    defaultColumns: ['title', 'slug']
  },
  access: {
    create: isAdmin,
    update: isAdmin,
    delete: isAdmin,
    read: (args) =>
      isAdmin(args) || {
        title: { exists: true, not_equals: '' },
        'ro.title': { exists: true, not_equals: '' },
        'en.title': { exists: true, not_equals: '' },
        slug: { exists: true, not_equals: '' }
      }
  },
  fields: [
    {
      type: 'row',
      fields: [
        { name: 'title', label: 'Название на русском', type: 'text', required: true, validate: requiredText('название серии', 'русском') },
        { ...slugField }
      ]
    },
    { name: 'description', label: 'Описание на русском', type: 'textarea' },
    ...translations.map(({ name, label, language }): CollapsibleField => ({
      type: 'collapsible',
      label,
      admin: { initCollapsed: true },
      fields: [
        {
          name,
          type: 'group',
          label: false,
          hooks: { beforeValidate: [normalizeTranslation] },
          admin: { hideGutter: true },
          fields: [
            { name: 'title', label: 'Название', type: 'text', validate: requiredText('название серии', language) },
            { name: 'description', label: 'Описание', type: 'textarea' }
          ]
        }
      ]
    }))
  ]
}
