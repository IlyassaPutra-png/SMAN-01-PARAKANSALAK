import * as React from 'react'
import { Breadcrumb, type BreadcrumbItem } from './Breadcrumb'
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
        'relative overflow-hidden border-b border-line bg-[#14171a] pt-28 pb-12 sm:pt-32 sm:pb-14',
        className,
      )}
    >
      <img
        src="/bg-sman.webp"
        alt="Gedung SMA Negeri 1 Parakansalak"
        className="absolute inset-0 h-full w-full scale-[1.03] object-cover object-center blur-[2px]"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#111316]/94 via-[#16191d]/82 to-[#111316]/60"
        aria-hidden="true"
      />

      <div className="editorial-container relative z-10">
        <Breadcrumb
          items={breadcrumbs}
          className="mb-4 text-white/70 [&_a]:text-white/75 [&_a:hover]:text-primary [&_span]:text-white [&_svg]:text-white/45"
        />

        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl space-y-2.5">
            {eyebrow && (
              <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-primary">
                {eyebrow}
              </p>
            )}
            <h1 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
              {title}
            </h1>
            {description && (
              <p className="max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base">
                {description}
              </p>
            )}
          </div>
          {aside && <div className="shrink-0">{aside}</div>}
        </div>
      </div>
    </section>
  )
}
