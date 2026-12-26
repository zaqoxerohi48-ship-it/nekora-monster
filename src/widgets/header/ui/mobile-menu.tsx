'use client'

import { type ComponentProps, type ReactNode, useState } from 'react'
import { MenuIcon, XIcon } from 'lucide-react'
import { Button } from '@/shared/ui/button'
import { Separator } from '@/shared/ui/separator'
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from '@/shared/ui/sheet'
import { MainNavigation } from './main-navigation'

type Props = {
  openLabel: string
  closeLabel: string
  navigation: ComponentProps<typeof MainNavigation>
  children: ReactNode
}

export function MobileMenu({ openLabel, closeLabel, navigation, children }: Props) {
  const [open, setOpen] = useState(false)

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger render={<Button size="icon-lg" variant="outline" className="lg:hidden" />} aria-label={openLabel}>
        <MenuIcon className="size-5" />
      </SheetTrigger>
      <SheetContent showCloseButton={false} className="overflow-y-auto p-4 sm:p-6">
        <div className="flex items-center justify-between gap-2">
          <SheetTitle className="text-lg">Nekora Monster</SheetTitle>
          <SheetClose render={<Button size="icon-lg" variant="ghost" />} aria-label={closeLabel}>
            <XIcon />
          </SheetClose>
        </div>
        <MainNavigation {...navigation} onSelect={() => setOpen(false)} />
        <Separator />
        <div className="flex items-center justify-between gap-2">{children}</div>
      </SheetContent>
    </Sheet>
  )
}
