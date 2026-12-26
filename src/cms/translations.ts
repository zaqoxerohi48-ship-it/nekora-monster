import type { FieldHook } from 'payload'

export const translations = [
  { name: 'ro', label: 'Румынский перевод', language: 'румынском' },
  { name: 'en', label: 'Английский перевод', language: 'английском' }
] as const

export function hasText(value: unknown) {
  return typeof value === 'string' && value.trim().length > 0
}

export function requiredText(field: string, language: string) {
  return (value: unknown) => hasText(value) || `Заполните ${field} на ${language} языке.`
}

// Payload traverses named groups as objects, including when the API receives null.
export const normalizeTranslation: FieldHook = ({ value }) => (value === null ? {} : value)
