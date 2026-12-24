import type { GlobalConfig } from 'payload'

export const Home: GlobalConfig = {
  slug: 'home',
  label: 'Главная',
  fields: [
    {
      name: 'title',
      label: 'Заголовок',
      type: 'text',
      localized: true,
      required: true
    }
  ]
}
