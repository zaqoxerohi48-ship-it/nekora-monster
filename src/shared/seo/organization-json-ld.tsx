import { siteConfig } from '@/shared/config/site'
import { JsonLd } from '@/shared/ui/json-ld'

export function OrganizationJsonLd() {
  const organization = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: siteConfig.name,
    url: siteConfig.url,
    logo: new URL('/logo.svg', siteConfig.url)
  }

  return <JsonLd data={organization} />
}
