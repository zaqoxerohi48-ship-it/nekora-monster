'use client'

import { useTheme } from '@payloadcms/ui'
import { Moon, Sun } from 'lucide-react'

export function AdminThemeToggle() {
  const { theme, setTheme } = useTheme()
  const isDark = theme === 'dark'
  const Icon = isDark ? Sun : Moon
  const label = isDark ? 'Включить светлую тему' : 'Включить тёмную тему'

  return (
    <button type="button" className="nekora-theme-toggle" aria-label={label} title={label} onClick={() => setTheme(isDark ? 'light' : 'dark')}>
      <Icon size={20} aria-hidden="true" />
    </button>
  )
}
