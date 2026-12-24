import { ThemeToggle } from '@/shared/ui/theme-toggle'

export default function Home() {
  return (
    <main className="flex items-center justify-between gap-4 p-4">
      <h1>homepage</h1>
      <ThemeToggle />
    </main>
  )
}
