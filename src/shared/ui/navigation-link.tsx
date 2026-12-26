'use client'

import { type ReactNode, Suspense } from 'react'
import { Link, type LocalizedHref, usePathname } from '@/shared/i18n/navigation'

type Props = {
  href: Extract<LocalizedHref, string>
  className: string
  children: ReactNode
  onSelect?: () => void
}

export function NavigationLink(props: Props) {
  const { href, className, children } = props
  return (
    <Suspense
      fallback={
        <Link href={href} className={className}>
          {children}
        </Link>
      }
    >
      <CurrentPageLink {...props} />
    </Suspense>
  )
}

function CurrentPageLink({ href, className, children, onSelect }: Props) {
  const current = usePathname() === href

  return (
    <Link
      href={href}
      aria-current={current ? 'page' : undefined}
      className={className}
      onNavigate={(event) => {
        if (current) event.preventDefault()
        onSelect?.()
      }}
    >
      {children}
    </Link>
  )
}
