import { cn } from '../lib/utils'

/** Pulsing placeholder blocks for async course lists. */
export function CourseGridSkeleton({ count = 6 }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800"
        >
          <div className="aspect-[16/10] animate-pulse bg-slate-200 dark:bg-slate-800" />
          <div className="space-y-3 p-4">
            <div className="h-4 w-[75%] animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
            <div className="h-3 w-full animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
            <div className="h-3 w-2/3 animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
          </div>
        </div>
      ))}
    </div>
  )
}

/** Video area placeholder while "loading" the player chrome. */
export function VideoPlayerSkeleton({ className }) {
  return (
    <div
      className={cn(
        'flex aspect-video items-center justify-center rounded-xl bg-slate-200 animate-pulse dark:bg-slate-800',
        className,
      )}
    >
      <div className="h-14 w-14 rounded-full bg-slate-300 dark:bg-slate-700" />
    </div>
  )
}
