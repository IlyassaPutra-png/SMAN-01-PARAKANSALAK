import { MapPin } from 'lucide-react'
import { Badge, Card } from '@/components/ui'
import { formatIndonesianDate } from '@/utils/date'
import type { SchoolEvent } from '@/types'
import { cn } from '@/lib/utils'

export interface EventCardProps {
  event: SchoolEvent
  className?: string
}

const categoryVariant: Record<SchoolEvent['category'], 'yellow' | 'green' | 'info' | 'warning' | 'neutral'> = {
  Akademik: 'green',
  Kesiswaan: 'yellow',
  Ujian: 'warning',
  SPMB: 'info',
  Libur: 'neutral',
}

export function EventCard({ event, className }: EventCardProps) {
  const day = formatIndonesianDate(event.date, 'dd')
  const month = formatIndonesianDate(event.date, 'MMM')
  const year = formatIndonesianDate(event.date, 'yyyy')

  return (
    <Card
      interactive
      accent="left-green"
      className={cn('flex items-start gap-4 p-4 sm:p-5', className)}
    >
      <div className="flex w-16 shrink-0 flex-col items-center justify-center rounded-[var(--radius-md)] border border-primary/40 bg-primary-soft px-2 py-2.5 text-center">
        <span className="text-[11px] font-bold uppercase tracking-wider text-secondary-dark">
          {month}
        </span>
        <span className="font-display text-2xl font-extrabold leading-none text-ink mt-0.5">
          {day}
        </span>
        <span className="text-[10px] text-ink-secondary mt-0.5">{year}</span>
      </div>

      <div className="min-w-0 flex-1 space-y-1.5">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant={categoryVariant[event.category]} size="sm">
            {event.category}
          </Badge>
          <span className="inline-flex items-center gap-1 text-xs text-ink-muted">
            <MapPin className="h-3 w-3" />
            {event.location}
          </span>
        </div>
        <h3 className="font-display text-base font-bold leading-snug text-ink sm:text-[17px]">
          {event.title}
        </h3>
        <p className="text-sm leading-relaxed text-ink-secondary">{event.description}</p>
      </div>
    </Card>
  )
}
