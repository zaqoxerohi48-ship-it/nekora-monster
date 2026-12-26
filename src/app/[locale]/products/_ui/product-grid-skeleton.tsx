import { Skeleton } from '@/shared/ui/skeleton'

export function ProductGridSkeleton() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3" aria-hidden="true">
      {[1, 2, 3].map((key) => (
        <Skeleton key={key} className="aspect-square" />
      ))}
    </div>
  )
}
