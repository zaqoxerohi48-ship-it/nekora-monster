import { Skeleton } from '@/shared/ui/skeleton'

export default function Loading() {
  return (
    <div className="container mx-auto flex flex-col gap-6 p-6" aria-hidden="true">
      <Skeleton className="h-6 w-24" />
      <div className="grid grid-cols-1 items-start gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        <Skeleton className="aspect-square w-full" />
        <div className="flex min-w-0 flex-col gap-4 md:col-span-2 xl:col-span-3">
          <Skeleton className="h-10 w-2/3" />
          <Skeleton className="h-6 w-40" />
        </div>
      </div>
    </div>
  )
}
