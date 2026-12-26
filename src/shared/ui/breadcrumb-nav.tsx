import { Fragment } from 'react'
import { getTranslations } from 'next-intl/server'
import { Link, type LocalizedHref } from '@/shared/i18n/navigation'
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from './breadcrumb'

type Props = {
  links: { label: string; href: LocalizedHref }[]
  currentPage: string
}

export async function BreadcrumbNav({ links, currentPage }: Props) {
  const t = await getTranslations('Breadcrumb')

  return (
    <Breadcrumb aria-label={t('label')}>
      <BreadcrumbList>
        {links.map(({ label, href }) => (
          <Fragment key={label}>
            <BreadcrumbItem>
              <BreadcrumbLink render={<Link href={href} />}>{label}</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
          </Fragment>
        ))}
        <BreadcrumbItem className="min-w-0">
          <BreadcrumbPage>{currentPage}</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  )
}
