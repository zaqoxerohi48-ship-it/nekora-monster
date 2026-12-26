import type { ReactNode } from 'react'
import { cn } from 'cn'
import type { LocalizedHref } from '@/shared/i18n/navigation'
import { NavigationLink } from '@/shared/ui/navigation-link'

type Props = {
  label: string
  items: readonly { href: Extract<LocalizedHref, string>; label: string; icon: ReactNode }[]
  onSelect?: () => void
}

export function MainNavigation({ label, items, onSelect }: Props) {
  return (
    <nav aria-label={label} className={onSelect ? 'flex shrink-0 flex-col gap-2' : 'hidden gap-1 lg:flex'}>
      {items.map((item) => (
        <NavigationLink
          key={item.href}
          href={item.href}
          onSelect={onSelect}
          className={cn(
            'rounded-lg px-3 transition-colors focus-visible:ring-2 focus-visible:ring-ring aria-[current=page]:text-primary',
            onSelect
              ? 'flex items-center gap-4 py-3 text-base font-medium hover:bg-secondary hover:text-primary active:bg-primary/15 aria-[current=page]:bg-primary/10 aria-[current=page]:font-semibold [&_svg]:size-5 not-aria-[current=page]:[&_svg]:text-muted-foreground'
              : 'py-2 text-sm font-semibold whitespace-nowrap hover:bg-muted active:bg-secondary aria-[current=page]:bg-secondary'
          )}
        >
          {onSelect && item.icon}
          {item.label}
        </NavigationLink>
      ))}
    </nav>
  )
}
