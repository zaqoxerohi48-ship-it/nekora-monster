import type { LocalizedHref } from '@/shared/i18n/navigation'
import { NavigationLink } from '@/shared/ui/navigation-link'

type Props = {
  label: string
  items: readonly { href: Extract<LocalizedHref, string>; label: string }[]
  onSelect?: () => void
}

export function MainNavigation({ label, items, onSelect }: Props) {
  return (
    <nav aria-label={label} className={onSelect ? 'flex flex-col gap-1' : 'hidden gap-1 lg:flex'}>
      {items.map((item) => (
        <NavigationLink
          key={item.href}
          href={item.href}
          onSelect={onSelect}
          className="rounded-lg px-3 py-3 text-sm font-semibold whitespace-nowrap transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring active:bg-secondary aria-[current=page]:bg-secondary aria-[current=page]:text-primary lg:py-2"
        >
          {item.label}
        </NavigationLink>
      ))}
    </nav>
  )
}
