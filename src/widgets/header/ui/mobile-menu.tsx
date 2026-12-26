'use client'

import { type ComponentProps, type ReactNode, useState } from 'react'
import { MenuIcon, XIcon } from 'lucide-react'
import Image from 'next/image'
import { Button } from '@/shared/ui/button'
import { Separator } from '@/shared/ui/separator'
import { Sheet, SheetClose, SheetContent, SheetFooter, SheetTitle, SheetTrigger } from '@/shared/ui/sheet'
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
      <SheetContent
        showCloseButton={false}
        className="gap-7 overflow-y-auto overscroll-contain px-5 pt-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))] data-[side=right]:w-5/6 sm:px-6"
      >
        <div className="flex shrink-0 items-center justify-between">
          <SheetTitle className="sr-only">Nekora Monster</SheetTitle>
          <Image src="/logo.svg" width={44} height={36} alt="" unoptimized />
          <SheetClose
            render={<Button size="icon-lg" variant="ghost" className="size-11 hover:bg-secondary hover:text-primary active:bg-secondary" />}
            aria-label={closeLabel}
          >
            <XIcon className="size-5" />
          </SheetClose>
        </div>
        <MainNavigation {...navigation} onSelect={() => setOpen(false)} />
        <SheetFooter className="shrink-0 gap-5 p-0">
          <Separator />
          <div className="flex items-center gap-3">{children}</div>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}
