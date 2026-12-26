import { Skeleton } from '@/shared/ui/skeleton'

export function ProductGridSkeleton() {
  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6 lg:grid-cols-4 xl:grid-cols-5" aria-hidden="true">
      {[1, 2, 3, 4, 5].map((key) => (
        <Skeleton key={key} className="aspect-square" />
      ))}
    </div>
  )
}
