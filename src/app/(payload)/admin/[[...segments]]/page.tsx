import { generatePageMetadata, RootPage } from '@payloadcms/next/views'
import { io } from 'next/cache'
import config from '@/payload.config'
import { importMap } from '../importMap'

type Props = {
  params: Promise<{ segments: string[] }>
  searchParams: Promise<Record<string, string | string[]>>
}

export const instant = false

export function generateMetadata(props: Props) {
  return generatePageMetadata({ ...props, config })
}

export default async function AdminPage(props: Props) {
  await io()
  return RootPage({ ...props, config, importMap })
}
