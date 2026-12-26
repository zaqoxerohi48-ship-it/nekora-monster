import { postgresAdapter } from '@payloadcms/db-postgres'
import {
  BoldFeature,
  FixedToolbarFeature,
  HeadingFeature,
  ItalicFeature,
  lexicalEditor,
  LinkFeature,
  OrderedListFeature,
  ParagraphFeature,
  StrikethroughFeature,
  UnderlineFeature,
  UnorderedListFeature
} from '@payloadcms/richtext-lexical'
import { s3Storage } from '@payloadcms/storage-s3'
import { ru } from '@payloadcms/translations/languages/ru'
import path from 'node:path'
import { buildConfig } from 'payload'
import sharp from 'sharp'
import { z } from 'zod'
import { MAX_UPLOAD_BYTES, Media } from './cms/collections/media.ts'
import { Products } from './cms/collections/products.ts'
import { Series } from './cms/collections/series.ts'
import { Users } from './cms/collections/users.ts'

const env = z
  .object({
    PAYLOAD_SECRET: z.string().min(32),
    DATABASE_URL: z.url(),
    DATABASE_URL_DIRECT: z.url(),
    R2_BUCKET: z.string().min(1),
    R2_ACCESS_KEY_ID: z.string().min(1),
    R2_SECRET_ACCESS_KEY: z.string().min(1),
    R2_ENDPOINT: z.url({ protocol: /^https$/ }),
    R2_PUBLIC_URL: z.url({ protocol: /^https$/ })
  })
  .parse(process.env)

const migrating = process.argv.some((arg) => arg === 'migrate' || arg.startsWith('migrate:'))

export default buildConfig({
  secret: env.PAYLOAD_SECRET,
  admin: {
    user: Users.slug,
    avatar: { Component: { path: '/cms/admin-icon#AdminIcon', serverProps: { avatar: true } } },
    dateFormat: 'dd.MM.yyyy HH:mm',
    importMap: { baseDir: path.resolve('src') },
    components: {
      actions: ['/cms/admin-theme-toggle#AdminThemeToggle'],
      graphics: { Logo: '/cms/admin-logo#AdminLogo', Icon: '/cms/admin-icon#AdminIcon' }
    },
    meta: {
      titleSuffix: '— Nekora Monster',
      icons: [{ rel: 'icon', type: 'image/svg+xml', url: '/logo.svg' }],
      defaultOGImageType: 'off',
      openGraph: { siteName: 'Nekora Monster', description: 'Управление каталогом Nekora Monster' }
    }
  },
  i18n: {
    supportedLanguages: { ru },
    fallbackLanguage: 'ru',
    translations: {
      ru: {
        version: { publishChanges: 'Опубликовать', publish: 'Опубликовать' },
        general: {
          adminTheme: 'Тема оформления',
          payloadSettings: 'Настройки панели',
          createNewLabel: 'Создать «{{label}}»',
          creatingNewLabel: 'Создание записи «{{label}}»',
          searchBy: 'Поиск по полю «{{label}}»',
          email: 'Электронная почта',
          emailAddress: 'Электронная почта'
        }
      }
    }
  },
  collections: [Products, Series, Media, Users],
  editor: lexicalEditor({
    admin: {
      hideGutter: true,
      hideAddBlockButton: true,
      hideDraggableBlockElement: true,
      hideInsertParagraphAtEnd: true,
      placeholder: 'Введите описание товара…'
    },
    features: [
      FixedToolbarFeature({ customGroups: { text: { type: 'buttons' } } }),
      ParagraphFeature(),
      BoldFeature(),
      ItalicFeature(),
      UnderlineFeature(),
      StrikethroughFeature(),
      HeadingFeature({ enabledHeadingSizes: ['h2', 'h3'] }),
      UnorderedListFeature(),
      OrderedListFeature(),
      LinkFeature({ enabledCollections: [] })
    ]
  }),
  sharp,
  upload: { limits: { fileSize: MAX_UPLOAD_BYTES }, abortOnLimit: true, responseOnLimit: 'Размер файла не должен превышать 32 МиБ.' },
  graphQL: { disable: true },
  typescript: { outputFile: path.resolve('src', 'payload-types.ts') },
  db: postgresAdapter({
    pool: { connectionString: migrating ? env.DATABASE_URL_DIRECT : env.DATABASE_URL },
    disableCreateDatabase: true,
    migrationDir: path.resolve('src', 'migrations'),
    push: false
  }),
  plugins: [
    s3Storage({
      bucket: env.R2_BUCKET,
      collections: {
        media: {
          disablePayloadAccessControl: true,
          generateFileURL: ({ filename }) => env.R2_PUBLIC_URL + '/' + encodeURIComponent(filename)
        }
      },
      config: {
        region: 'auto',
        endpoint: env.R2_ENDPOINT,
        credentials: { accessKeyId: env.R2_ACCESS_KEY_ID, secretAccessKey: env.R2_SECRET_ACCESS_KEY }
      }
    })
  ]
})
