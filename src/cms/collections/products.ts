import type { CollapsibleField, CollectionConfig, NumberFieldSingleValidation } from 'payload'
import { siteConfig } from '../../shared/config/site.ts'
import { isAdmin } from '../access.ts'
import { slugField } from '../slug-field.ts'
import { translations } from '../translations.ts'
import { imagesOnly } from './media.ts'

function validPrice(value: number) {
  const rounded = Math.round(value * 100)
  return value >= 0 && Number.isSafeInteger(rounded) && rounded / 100 === value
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
    read: (args) => {
      if (isAdmin(args)) return true
      return {
        _status: { equals: 'published' },
        title: { exists: true, not_equals: '' },
        slug: { exists: true },
        coverImage: { exists: true }
      }
    },
    readVersions: isAdmin
  },
  versions: { drafts: true },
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
          validate: (value: string | null | undefined) =>
            (typeof value === 'string' && Boolean(value.trim())) || 'Введите название товара на русском.'
        },
        {
          type: 'row',
          fields: [
            {
              name: 'price',
              label: `Цена (${siteConfig.currency})`,
              type: 'number',
              min: 0,
              validate: (value: number | null | undefined) =>
                value == null || validPrice(value) || 'Укажите неотрицательную сумму с точностью до двух знаков после запятой.'
            },
            {
              name: 'availability',
              label: 'Наличие',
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
        { type: 'row', fields: [{ name: 'series', label: 'Серия', type: 'relationship', relationTo: 'series' }, { ...slugField }] },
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
                    { name: 'label', label: 'Название на русском', type: 'text', required: true },
                    { name: 'value', label: 'Значение на русском', type: 'text', required: true }
                  ]
                },
                ...translations.map(({ name, label }): CollapsibleField => ({
                  type: 'collapsible',
                  label,
                  admin: { initCollapsed: true },
                  fields: [
                    {
                      type: 'group',
                      name,
                      label: false,
                      admin: { hideGutter: true },
                      fields: [
                        {
                          type: 'row',
                          fields: [
                            { name: 'label', label: 'Название', type: 'text' },
                            { name: 'value', label: 'Значение', type: 'text' }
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
    { name: 'shortDescription', label: 'Краткое описание на русском', type: 'textarea', admin: { rows: 2 } },
    { name: 'description', label: 'Полное описание на русском', type: 'richText' },
    ...translations.map(({ name, label }): CollapsibleField => ({
      type: 'collapsible',
      label,
      admin: { initCollapsed: true },
      fields: [
        {
          type: 'group',
          name,
          label: false,
          admin: { hideGutter: true },
          fields: [
            { name: 'title', label: 'Название', type: 'text' },
            { name: 'shortDescription', label: 'Краткое описание', type: 'textarea', admin: { rows: 2 } },
            { name: 'description', label: 'Полное описание', type: 'richText' },
            { name: 'material', label: 'Материал', type: 'text' }
          ]
        }
      ]
    })),
    {
      type: 'group',
      label: 'Фотографии и видео',
      fields: [
        { name: 'coverImage', label: 'Обложка', type: 'upload', relationTo: 'media', required: true, filterOptions: imagesOnly },
        {
          name: 'gallery',
          label: 'Галерея',
          type: 'array',
          maxRows: 12,
          labels: { singular: 'фото или видео', plural: 'Фото и видео' },
          fields: [
            { name: 'asset', label: 'Фото или видео', type: 'upload', relationTo: 'media', required: true },
            { name: 'caption', label: 'Подпись на русском', type: 'text' },
            ...translations.map(({ name, label }): CollapsibleField => ({
              type: 'collapsible',
              label,
              admin: { initCollapsed: true },
              fields: [
                { type: 'group', name, label: false, admin: { hideGutter: true }, fields: [{ name: 'caption', label: 'Подпись', type: 'text' }] }
              ]
            })),
            { name: 'poster', label: 'Обложка видео', type: 'upload', relationTo: 'media', filterOptions: imagesOnly }
          ]
        }
      ]
    }
  ]
}
