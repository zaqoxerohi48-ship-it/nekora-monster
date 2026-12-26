import { Skeleton } from '@/shared/ui/skeleton'

export default function Loading() {
  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-6 p-6" aria-hidden="true">
      <Skeleton className="h-6 w-24" />
      <Skeleton className="h-10 w-2/3" />
      <Skeleton className="h-6 w-40" />
      <Skeleton className="aspect-square w-full max-w-lg" />
    </div>
  )
}
