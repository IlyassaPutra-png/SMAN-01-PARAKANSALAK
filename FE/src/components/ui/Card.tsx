import * as React from 'react'
import { cn } from '@/lib/utils'

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  interactive?: boolean
  tone?: 'default' | 'muted' | 'soft-yellow' | 'soft-green'
  accent?: 'none' | 'top-yellow' | 'top-green' | 'left-yellow' | 'left-green'
}

const toneClasses: Record<NonNullable<CardProps['tone']>, string> = {
  default: 'bg-surface border-line',
  muted: 'bg-surface-muted border-line',
  'soft-yellow': 'bg-primary-soft border-primary/45',
  'soft-green': 'bg-secondary-light border-secondary/30',
}

const accentClasses: Record<NonNullable<CardProps['accent']>, string> = {
  none: '',
  'top-yellow': 'border-t-[3px] border-t-primary',
  'top-green': 'border-t-[3px] border-t-secondary',
  'left-yellow': 'border-l-[4px] border-l-primary',
  'left-green': 'border-l-[4px] border-l-secondary',
}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, interactive = false, tone = 'default', accent = 'none', ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        'relative rounded-[var(--radius-xl)] border shadow-[var(--shadow-sm)]',
        toneClasses[tone],
        accentClasses[accent],
        interactive &&
          'transition-all duration-200 hover:-translate-y-1 hover:border-ink/30 hover:shadow-[var(--shadow-lg)]',
        className,
      )}
      {...props}
    />
  ),
)
Card.displayName = 'Card'

export function CardHeader({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('p-5 pb-3', className)} {...props} />
}

export function CardContent({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('p-5 pt-0', className)} {...props} />
}

export function CardFooter({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn('flex items-center justify-between gap-3 p-5 pt-0', className)} {...props} />
  )
}
