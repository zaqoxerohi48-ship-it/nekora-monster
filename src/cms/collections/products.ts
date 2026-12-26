import {
  type CollapsibleField,
  type CollectionConfig,
  type NumberFieldSingleValidation,
  type RelationshipFieldSingleValidation,
  type RichTextFieldValidation,
  type SelectFieldSingleValidation,
  ValidationError,
  validations
} from 'payload'
import { siteConfig } from '../../shared/config/site.ts'
import { isAdmin } from '../access.ts'
import { readProducts } from '../product-access.ts'
import { checkProductMedia, MAX_GALLERY_ITEMS } from '../product-media.ts'
import { hasDescription, validPrice, validSeries } from '../product-validation.ts'
import { slugField } from '../slug-field.ts'
import { normalizeTranslation, requiredText, translations } from '../translations.ts'
import { imagesOnly } from './media.ts'

function requiredDescription(language: string): RichTextFieldValidation {
  return (value, options) => {
    if (!hasDescription(value)) return `Добавьте полное описание на ${language} языке.`
    return validations.richText(value, options)
  }
}

const validateAvailability: SelectFieldSingleValidation = (value, options) =>
  (typeof value === 'string' && validations.select(value, options) === true) || 'Укажите статус наличия товара.'

const validateSeries: RelationshipFieldSingleValidation = async (value, { req }) => {
  if (typeof value !== 'number' || !Number.isSafeInteger(value)) return 'Укажите серию товара.'
  const series = await req.payload.findByID({ collection: 'series', id: value, depth: 0, disableErrors: true, req })
  return validSeries(series) || 'Выберите существующую серию с адресом и названиями на русском, румынском и английском языках.'
}

const validateOriginalPrice: NumberFieldSingleValidation = (value, { siblingData }) => {
  if (value == null) return true
  return (
    (validPrice(value) &&
      typeof siblingData === 'object' &&
      siblingData &&
      'price' in siblingData &&
      typeof siblingData.price === 'number' &&
      value > siblingData.price) ||
    'Укажите старую цену выше текущей.'
  )
}

export const Products: CollectionConfig = {
  slug: 'products',
  labels: { singular: 'Товар', plural: 'Товары' },
  admin: { group: 'Каталог', hideAPIURL: true, useAsTitle: 'title', defaultColumns: ['title', 'sku', 'price', 'availability', '_status'] },
  access: {
    create: isAdmin,
    update: isAdmin,
    delete: isAdmin,
    read: readProducts,
    readVersions: isAdmin
  },
  versions: { drafts: true },
  hooks: {
    beforeOperation: [
      ({ operation, args, req }) => {
        if (operation !== 'create' && operation !== 'update') return
        // Payload uses parseFloat for numeric strings, which accepts a trailing non-numeric suffix.
        for (const field of ['price', 'compareAtPrice'] as const) {
          const value = args.data[field]
          if (typeof value === 'string' && value.trim() && !/^-?\d+(\.\d+)?$/.test(value.trim())) {
            const message = field === 'price' ? 'Укажите корректную цену в MDL.' : 'Укажите корректную старую цену в MDL.'
            throw new ValidationError({ collection: 'products', errors: [{ path: field, message }], req }, req.t)
          }
        }
      }
    ],
    beforeChange: [checkProductMedia]
  },
  fields: [
    {
      type: 'group',
      label: 'Основная информация',
      fields: [
        {
          name: 'title',
          label: 'Название на русском',
          type: 'text',
          required: true,
          validate: requiredText('название товара', 'русском')
        },
        {
          type: 'row',
          fields: [
            {
              name: 'price',
              label: `Цена (${siteConfig.currency})`,
              type: 'number',
              required: true,
              min: 0.01,
              validate: (value: unknown) => validPrice(value) || 'Укажите положительную цену в MDL с точностью до двух знаков после запятой.'
            },
            {
              name: 'availability',
              label: 'Наличие',
              validate: validateAvailability,
              type: 'select',
              required: true,
              options: [
                { label: 'В наличии', value: 'in_stock' },
                { label: 'Нет в наличии', value: 'out_of_stock' },
                { label: 'Предзаказ', value: 'preorder' },
                { label: 'Под заказ', value: 'on_request' }
              ]
            }
          ]
        },
        {
          type: 'row',
          fields: [
            { name: 'series', label: 'Серия', type: 'relationship', relationTo: 'series', required: true, validate: validateSeries },
            { ...slugField }
          ]
        },
        {
          type: 'collapsible',
          label: 'Артикул, скидка и характеристики',
          admin: { initCollapsed: true },
          fields: [
            {
              type: 'row',
              fields: [
                { name: 'sku', label: 'Артикул', type: 'text', unique: true },
                { name: 'compareAtPrice', label: `Старая цена (${siteConfig.currency})`, type: 'number', min: 0, validate: validateOriginalPrice }
              ]
            },
            {
              type: 'row',
              fields: [
                { name: 'manufacturer', label: 'Производитель', type: 'text' },
                { name: 'scale', label: 'Масштаб', type: 'text' },
                {
                  name: 'heightCm',
                  label: 'Высота (см)',
                  type: 'number',
                  validate: (value: number | null | undefined) =>
                    value == null || (Number.isFinite(value) && value > 0) || 'Высота должна быть больше нуля.'
                }
              ]
            },
            { name: 'material', label: 'Материал на русском', type: 'text' },
            {
              name: 'specifications',
              label: 'Характеристики',
              type: 'array',
              labels: { singular: 'Характеристику', plural: 'Характеристики' },
              fields: [
                {
                  type: 'row',
                  fields: [
                    {
                      name: 'label',
                      label: 'Название на русском',
                      type: 'text',
                      required: true,
                      validate: requiredText('название характеристики', 'русском')
                    },
                    {
                      name: 'value',
                      label: 'Значение на русском',
                      type: 'text',
                      required: true,
                      validate: requiredText('значение характеристики', 'русском')
                    }
                  ]
                },
                ...translations.map(({ name, label, language }): CollapsibleField => ({
                  type: 'collapsible',
                  label,
                  admin: { initCollapsed: true },
                  fields: [
                    {
                      type: 'group',
                      name,
                      label: false,
                      hooks: { beforeValidate: [normalizeTranslation] },
                      admin: { hideGutter: true },
                      fields: [
                        {
                          type: 'row',
                          fields: [
                            {
                              name: 'label',
                              label: 'Название',
                              type: 'text',
                              required: true,
                              validate: requiredText('название характеристики', language)
                            },
                            {
                              name: 'value',
                              label: 'Значение',
                              type: 'text',
                              required: true,
                              validate: requiredText('значение характеристики', language)
                            }
                          ]
                        }
                      ]
                    }
                  ]
                }))
              ]
            },
            { name: 'featured', label: 'Рекомендуемый товар', type: 'checkbox', defaultValue: false }
          ]
        }
      ]
    },
    {
      name: 'shortDescription',
      label: 'Краткое описание на русском',
      type: 'textarea',
      required: true,
      validate: requiredText('краткое описание', 'русском'),
      admin: { rows: 2 }
    },
    { name: 'description', label: 'Полное описание на русском', type: 'richText', required: true, validate: requiredDescription('русском') },
    ...translations.map(({ name, label, language }): CollapsibleField => ({
      type: 'collapsible',
      label,
      admin: { initCollapsed: true },
      fields: [
        {
          type: 'group',
          name,
          label: false,
          hooks: { beforeValidate: [normalizeTranslation] },
          admin: { hideGutter: true },
          fields: [
            { name: 'title', label: 'Название', type: 'text', required: true, validate: requiredText('название товара', language) },
            {
              name: 'shortDescription',
              label: 'Краткое описание',
              type: 'textarea',
              required: true,
              validate: requiredText('краткое описание', language),
              admin: { rows: 2 }
            },
            { name: 'description', label: 'Полное описание', type: 'richText', required: true, validate: requiredDescription(language) },
            { name: 'material', label: 'Материал', type: 'text' }
          ]
        }
      ]
    })),
    {
      type: 'group',
      label: 'Фотографии и видео',
      fields: [
        {
          name: 'coverImage',
          label: 'Обложка',
          type: 'upload',
          relationTo: 'media',
          required: true,
          filterOptions: imagesOnly,
          validate: (value: unknown) => (typeof value === 'number' && Number.isSafeInteger(value)) || 'Добавьте минимум одну фотографию товара.'
        },
        {
          name: 'gallery',
          label: 'Галерея',
          type: 'array',
          maxRows: MAX_GALLERY_ITEMS,
          labels: { singular: 'фото или видео', plural: 'Фото и видео' },
          fields: [
            { name: 'asset', label: 'Фото или видео', type: 'upload', relationTo: 'media', required: true },
            { name: 'caption', label: 'Подпись на русском', type: 'text' },
            ...translations.map(({ name, label }): CollapsibleField => ({
              type: 'collapsible',
              label,
              admin: { initCollapsed: true },
              fields: [
                {
                  type: 'group',
                  name,
                  label: false,
                  hooks: { beforeValidate: [normalizeTranslation] },
                  admin: { hideGutter: true },
                  fields: [{ name: 'caption', label: 'Подпись', type: 'text' }]
                }
              ]
            })),
            { name: 'poster', label: 'Обложка видео', type: 'upload', relationTo: 'media', filterOptions: imagesOnly }
          ]
        }
      ]
    }
  ]
}
