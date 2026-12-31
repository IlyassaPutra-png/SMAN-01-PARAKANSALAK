import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const badgeVariants = cva(
  'inline-flex items-center gap-1.5 font-sans font-semibold transition-colors whitespace-nowrap',
  {
    variants: {
      variant: {
        yellow: 'bg-primary-light text-ink border border-primary/40',
        green: 'bg-secondary-light text-secondary-dark border border-secondary/25',
        neutral: 'bg-surface-muted text-ink-secondary border border-line',
        info: 'bg-[#E6F4FA] text-[#17688F] border border-info/25',
        warning: 'bg-[#FEF3C7] text-[#92400E] border border-warning/25',
        danger: 'bg-[#FEE2E2] text-[#991B1B] border border-danger/25',
        dark: 'bg-ink text-white border border-ink',
        outline: 'bg-transparent text-ink border border-line',
      },
      size: {
        sm: 'px-2.5 py-0.5 text-xs rounded-[var(--radius-full)]',
        md: 'px-3 py-1 text-xs rounded-[var(--radius-full)]',
        square: 'px-2.5 py-1 text-xs rounded-[var(--radius-sm)]',
      },
    },
    defaultVariants: {
      variant: 'neutral',
      size: 'sm',
    },
  },
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, size, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant, size }), className)} {...props} />
}
