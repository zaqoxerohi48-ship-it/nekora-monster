import { useTranslations } from 'next-intl'
import type { Product } from '@/payload-types'
import { siteConfig } from '@/shared/config/site'

type Props = {
  price: Product['price']
  availability: Product['availability']
}

export function ProductOffer({ price, availability }: Props) {
  const t = useTranslations('Catalog')
  return (
    <>
      {price != null && `${price} ${siteConfig.currency} · `}
      {t(availability)}
    </>
  )
}
