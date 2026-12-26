import { getTranslations } from 'next-intl/server'
import type { LocalizedHref } from '@/shared/i18n/navigation'
import { getPageRange } from '@/shared/utils/pagination'
import { Pagination, PaginationContent, PaginationEllipsis, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from './pagination'

type Props = {
  page: number
  totalPages: number
  getHref: (page: number) => LocalizedHref
}

export async function PaginationNav({ page, totalPages, getHref }: Props) {
  if (totalPages <= 1) return null

  const t = await getTranslations('Pagination')

  return (
    <Pagination aria-label={t('label')}>
      <PaginationContent className="flex-wrap justify-center">
        {page > 1 && (
          <PaginationItem>
            <PaginationPrevious href={getHref(page - 1)} aria-label={t('previous')} text={t('previous')} />
          </PaginationItem>
        )}
        {getPageRange(page, totalPages).map((number, index) => (
          <PaginationItem key={number ?? `gap-${index}`}>
            {number !== null ? (
              <PaginationLink
                href={getHref(number)}
                aria-label={t('page', { number })}
                isActive={number === page}
                className="w-auto min-w-8 px-1 tabular-nums max-sm:min-w-7"
              >
                {number}
              </PaginationLink>
            ) : (
              <PaginationEllipsis className="max-sm:w-4" />
            )}
          </PaginationItem>
        ))}
        {page < totalPages && (
          <PaginationItem>
            <PaginationNext href={getHref(page + 1)} aria-label={t('next')} text={t('next')} />
          </PaginationItem>
        )}
      </PaginationContent>
    </Pagination>
  )
}
