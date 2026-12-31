import { cn } from '@/lib/utils'

export interface LoadingStateProps {
  lines?: number
  className?: string
}

export function LoadingState({ lines = 3, className }: LoadingStateProps) {
  return (
    <div className={cn('space-y-4 rounded-[var(--radius-lg)] border border-line bg-surface p-6', className)}>
      <div className="h-5 w-1/3 animate-pulse rounded bg-surface-muted" />
      {Array.from({ length: lines }).map((_, idx) => (
        <div
          key={idx}
          className={cn(
            'h-3.5 animate-pulse rounded bg-surface-muted',
            idx === lines - 1 ? 'w-2/3' : 'w-full',
          )}
        />
      ))}
    </div>
  )
}
