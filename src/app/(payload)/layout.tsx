import { handleServerFunctions, RootLayout } from '@payloadcms/next/layouts'
import { io } from 'next/cache'
import { Onest } from 'next/font/google'
import type { ServerFunctionClient } from 'payload'
import config from '@/payload.config'
import { importMap } from './admin/importMap'
import '@payloadcms/next/css'
import './admin.css'

const onest = Onest({
  subsets: ['latin', 'latin-ext', 'cyrillic'],
  variable: '--font-onest',
  display: 'swap'
})

export const instant = false

const serverFunction: ServerFunctionClient = async (args) => {
  'use server'
  return handleServerFunctions({ ...args, config, importMap })
}

export default async function Layout({ children }: { children: React.ReactNode }) {
  await io()
  return (
    <RootLayout htmlProps={{ className: onest.variable }} config={config} importMap={importMap} serverFunction={serverFunction}>
      {children}
    </RootLayout>
  )
}
