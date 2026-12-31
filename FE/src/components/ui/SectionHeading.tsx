import * as React from 'react'
import { cn } from '@/lib/utils'

export interface SectionHeadingProps {
  eyebrow?: string
  title: string
  subtitle?: string
  align?: 'left' | 'center'
  accent?: 'yellow' | 'green'
  action?: React.ReactNode
  className?: string
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  accent = 'yellow',
  action,
  className,
}: SectionHeadingProps) {
  const isCenter = align === 'center'

  return (
    <div
      className={cn(
        'flex flex-col gap-4 md:flex-row md:items-end md:justify-between',
        isCenter && 'items-center text-center md:flex-col md:items-center',
        className,
      )}
    >
      <div className={cn('max-w-2xl space-y-2.5', isCenter && 'mx-auto')}>
        {eyebrow && (
          <div className={cn('inline-flex items-center gap-2', isCenter && 'justify-center')}>
            <span
              className={cn(
                'inline-block h-2 w-2 rounded-full',
                accent === 'yellow' ? 'bg-primary' : 'bg-secondary',
              )}
              aria-hidden="true"
            />
            <span className="text-eyebrow text-secondary-dark">{eyebrow}</span>
          </div>
        )}
        <h2 className="text-h2">{title}</h2>
        {subtitle && <p className="text-[15px] leading-relaxed text-ink-secondary sm:text-base">{subtitle}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  )
}
