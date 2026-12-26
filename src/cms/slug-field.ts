import type { TextField } from 'payload'

export function validSlug(value: unknown) {
  return typeof value === 'string' && /^[a-z0-9]+(-[a-z0-9]+)*$/.test(value)
}

export const slugField: TextField = {
  name: 'slug',
  label: 'Адрес страницы',
  type: 'text',
  required: true,
  unique: true,
  admin: { description: 'Строчные латинские буквы, цифры и дефисы. При изменении старые ссылки перестанут работать.' },
  validate: (value) => validSlug(value) || 'Укажите адрес, например moon-figure.'
}
