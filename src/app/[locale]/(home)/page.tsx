import { OrganizationJsonLd } from '@/shared/seo'

export { generateMetadata } from './home-metadata'

export default function Home() {
  return (
    <main className="container mx-auto p-6">
      <OrganizationJsonLd />
      <h1 className="text-4xl">Nekora Monster</h1>
    </main>
  )
}
