'use client'

import { useLayoutEffect } from 'react'
import { MoonIcon, SunIcon } from 'lucide-react'
import { useTheme } from 'next-themes'
import { Button } from './button'

export function ThemeToggle({ label }: { label: string }) {
  const { theme, resolvedTheme, setTheme } = useTheme()

  // React resets <html> before next-themes runs, and Activity can restore a stale locale.
  useLayoutEffect(() => {
    const classes = document.documentElement.classList
    if (classes.contains('dark') || classes.contains('light')) return

    let savedTheme
    try {
      savedTheme = localStorage.getItem('theme')
    } catch {
      // Storage can be blocked even when the in-memory theme is available.
    }

    if ((savedTheme === 'light' || savedTheme === 'dark') && savedTheme !== theme) {
      setTheme(savedTheme)
    } else if (resolvedTheme) {
      classes.add(resolvedTheme)
    }
  }, [theme, resolvedTheme, setTheme])

  return (
    <Button
      variant="outline"
      size="icon-lg"
      className="transition-transform"
      aria-label={label}
      onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
    >
      <SunIcon className="hidden dark:block" aria-hidden="true" />
      <MoonIcon className="dark:hidden" aria-hidden="true" />
    </Button>
  )
}
