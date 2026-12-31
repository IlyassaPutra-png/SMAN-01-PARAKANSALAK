import * as React from 'react'
import { Breadcrumb, type BreadcrumbItem } from './Breadcrumb'
import { Badge } from './Badge'
import { CrestWatermark, DotMatrix } from './EditorialMotifs'
import { cn } from '@/lib/utils'

export interface PageHeroProps {
  breadcrumbs: BreadcrumbItem[]
  eyebrow?: string
  title: string
  description?: string
  aside?: React.ReactNode
  className?: string
}

export function PageHero({
  breadcrumbs,
  eyebrow,
  title,
  description,
  aside,
  className,
}: PageHeroProps) {
  return (
    <section
      className={cn(
        'relative overflow-hidden border-b border-line bg-pastel-yellow editorial-grid-pattern',
        className,
      )}
    >
      {/* Clean solid two-tone architectural bar (no gradient slop) */}
      <div className="flex h-1.5 w-full" aria-hidden="true">
        <div className="w-2/3 bg-primary" />
        <div className="w-1/3 bg-secondary" />
      </div>
      <CrestWatermark className="pointer-events-none absolute -right-12 -top-12 h-72 w-72 text-secondary opacity-70" />
      <DotMatrix className="pointer-events-none absolute bottom-4 left-6 h-24 w-24 text-primary-dark opacity-60 hidden lg:block" />

      <div className="editorial-container relative z-10 py-12 sm:py-16">
        <Breadcrumb items={breadcrumbs} className="mb-6" />

        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl space-y-3.5">
            {eyebrow && (
              <Badge variant="yellow" size="md">
                {eyebrow}
              </Badge>
            )}
            <h1 className="text-h1">{title}</h1>
            {description && <p className="text-lead max-w-2xl">{description}</p>}
          </div>
          {aside && <div className="shrink-0">{aside}</div>}
        </div>
      </div>
    </section>
  )
}
