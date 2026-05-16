import { Skeleton } from '@/components/ui/skeleton'

export function LoadingSkeleton({ variant = 'spinner' }: { variant?: 'spinner' | 'card' }) {
  if (variant === 'spinner') {
    return (
      <div className="flex items-center gap-2 text-slate-400">
        <div className="h-6 w-6 animate-spin rounded-full border-2 border-slate-400 border-t-transparent" />
        <span>Cargando...</span>
      </div>
    )
  }

  return (
    <div className="rounded-xl bg-slate-900 p-0">
      <Skeleton className="aspect-video w-full rounded-xl" />
      <div className="mt-3 space-y-2">
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-3 w-2/3" />
        <Skeleton className="h-3 w-1/3" />
      </div>
    </div>
  )
}