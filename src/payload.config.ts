import { postgresAdapter } from '@payloadcms/db-postgres'
import { s3Storage } from '@payloadcms/storage-s3'
import path from 'node:path'
import { buildConfig } from 'payload'
import { z } from 'zod'
import { Media } from './cms/collections/Media.ts'
import { Users } from './cms/collections/Users.ts'
import { routing } from './shared/i18n/routing.ts'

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
  admin: { user: Users.slug, importMap: { baseDir: path.resolve('src') } },
  collections: [Users, Media],
  localization: { locales: [...routing.locales], defaultLocale: routing.defaultLocale },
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
