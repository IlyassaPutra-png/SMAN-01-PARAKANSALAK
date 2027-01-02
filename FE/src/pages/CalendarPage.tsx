import * as React from 'react'
import {
  addMonths,
  eachDayOfInterval,
  endOfMonth,
  endOfWeek,
  format,
  isSameDay,
  isSameMonth,
  parseISO,
  startOfMonth,
  startOfWeek,
  subMonths,
} from 'date-fns'
import { CalendarDays, ChevronLeft, ChevronRight } from 'lucide-react'
import { Badge, Card, EmptyState, PageHero } from '@/components/ui'
import { EventCard } from '@/components/cards'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { eventCategories, schoolEvents } from '@/data/events'
import { formatMonthYear } from '@/utils/date'
import { cn } from '@/lib/utils'

const WEEKDAYS = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min']

export function CalendarPage() {
  useDocumentTitle(
    'Kalender Akademik',
    'Kalender akademik, agenda kegiatan sekolah, jadwal asesmen, dan informasi kegiatan SMA Negeri 1 Parakansalak.',
  )

  const [currentMonth, setCurrentMonth] = React.useState<Date>(new Date(2027, 0, 1))
  const [selectedCategory, setSelectedCategory] = React.useState<string>('Semua')
  const [selectedDate, setSelectedDate] = React.useState<Date | null>(null)

  const filteredEvents = React.useMemo(() => {
    return schoolEvents.filter((event) => {
      const matchCategory = selectedCategory === 'Semua' || event.category === selectedCategory
      if (!matchCategory) return false
      if (selectedDate) {
        return isSameDay(parseISO(event.date), selectedDate)
      }
      return true
    })
  }, [selectedCategory, selectedDate])

  const monthDays = React.useMemo(() => {
    const start = startOfWeek(startOfMonth(currentMonth), { weekStartsOn: 1 })
    const end = endOfWeek(endOfMonth(currentMonth), { weekStartsOn: 1 })
    return eachDayOfInterval({ start, end })
  }, [currentMonth])

  const eventsInMonth = React.useMemo(() => {
    return schoolEvents.filter((evt) => {
      const d = parseISO(evt.date)
      const matchCat = selectedCategory === 'Semua' || evt.category === selectedCategory
      return isSameMonth(d, currentMonth) && matchCat
    })
  }, [currentMonth, selectedCategory])

  return (
    <div className="bg-canvas pb-14 sm:pb-20">
      <PageHero
        breadcrumbs={[
          { label: 'Akademik', to: '/akademik' },
          { label: 'Kalender Akademik' },
        ]}
        eyebrow="Agenda Pendidikan"
        title="Kalender Akademik & Kegiatan"
        description="Navigasi agenda bulanan kegiatan pembelajaran, kesiswaan, dan asesmen (data ilustratif sebelum sinkronisasi kalender resmi)."
        aside={
          <Badge variant="green" size="md">
            <CalendarDays className="h-3.5 w-3.5" />
            {schoolEvents.length} Agenda Terdaftar (Mock)
          </Badge>
        }
      />

      <section className="mt-6 sm:mt-8">
        <div className="editorial-container">
          <div className="space-y-8 rounded-[28px] border border-line bg-surface p-6 shadow-[var(--shadow-sm)] sm:rounded-[32px] sm:p-10 lg:p-12">
            {/* Category Filter */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line bg-canvas p-4">
              <div className="flex flex-wrap items-center gap-2">
                {eventCategories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      setSelectedCategory(cat)
                      setSelectedDate(null)
                    }}
                    className={cn(
                      'rounded-[var(--radius-full)] px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer sm:text-sm',
                      selectedCategory === cat
                        ? 'bg-primary text-ink'
                        : 'bg-surface text-ink-secondary hover:bg-line/70 hover:text-ink',
                    )}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {selectedDate && (
                <button
                  type="button"
                  onClick={() => setSelectedDate(null)}
                  className="text-xs font-semibold text-secondary hover:underline cursor-pointer"
                >
                  Tampilkan semua tanggal ({format(selectedDate, 'd/M/yyyy')}) ×
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              {/* Interactive Calendar Grid */}
              <Card className="bg-canvas p-5 sm:p-6 lg:col-span-7">
                <div className="mb-5 flex items-center justify-between">
                  <h2 className="font-display text-xl font-bold capitalize text-ink">
                    {formatMonthYear(currentMonth)}
                  </h2>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setCurrentMonth((m) => subMonths(m, 1))}
                      aria-label="Bulan sebelumnya"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-[var(--radius-md)] border border-line bg-surface text-ink transition-colors hover:bg-surface-muted cursor-pointer"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setCurrentMonth((m) => addMonths(m, 1))}
                      aria-label="Bulan berikutnya"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-[var(--radius-md)] border border-line bg-surface text-ink transition-colors hover:bg-surface-muted cursor-pointer"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                {/* Weekday Header */}
                <div className="grid grid-cols-7 gap-1 pb-2 text-center text-xs font-bold uppercase tracking-wider text-ink-muted">
                  {WEEKDAYS.map((day) => (
                    <div key={day} className="py-1.5">
                      {day}
                    </div>
                  ))}
                </div>

                {/* Days */}
                <div className="grid grid-cols-7 gap-1">
                  {monthDays.map((day) => {
                    const inMonth = isSameMonth(day, currentMonth)
                    const dayEvents = eventsInMonth.filter((evt) =>
                      isSameDay(parseISO(evt.date), day),
                    )
                    const isSelected = selectedDate ? isSameDay(day, selectedDate) : false

                    return (
                      <button
                        key={day.toISOString()}
                        type="button"
                        onClick={() => setSelectedDate(isSelected ? null : day)}
                        className={cn(
                          'relative flex min-h-[54px] flex-col items-center justify-between rounded-[var(--radius-md)] border p-1.5 text-sm transition-colors cursor-pointer sm:min-h-[68px] sm:p-2',
                          inMonth
                            ? 'border-line bg-surface text-ink hover:border-ink/30'
                            : 'border-transparent bg-canvas/60 text-ink-muted',
                          isSelected && 'border-secondary bg-secondary-light font-bold',
                          dayEvents.length > 0 &&
                            !isSelected &&
                            'border-primary/50 bg-primary-soft/65',
                        )}
                      >
                        <span className="text-xs font-medium sm:text-sm">{format(day, 'd')}</span>
                        {dayEvents.length > 0 && (
                          <span className="flex items-center gap-0.5">
                            {dayEvents.slice(0, 3).map((evt) => (
                              <span
                                key={evt.id}
                                className="h-1.5 w-1.5 rounded-full bg-secondary"
                                title={evt.title}
                              />
                            ))}
                          </span>
                        )}
                      </button>
                    )
                  })}
                </div>

                <p className="mt-4 text-xs text-ink-secondary">
                  Ketuk tanggal bertanda titik hijau untuk menyaring agenda pada tanggal tersebut.
                </p>
              </Card>

              {/* Event List */}
              <div className="space-y-4 lg:col-span-5">
                <h2 className="font-display text-xl font-bold text-ink">
                  {selectedDate
                    ? `Agenda Tanggal ${format(selectedDate, 'd MMMM yyyy')}`
                    : 'Daftar Agenda Sekolah'}
                </h2>

                {filteredEvents.length === 0 ? (
                  <EmptyState
                    title="Tidak Ada Agenda"
                    description="Belum ada agenda terdaftar untuk filter atau tanggal yang dipilih."
                  />
                ) : (
                  <div className="space-y-3.5">
                    {filteredEvents.map((event) => (
                      <EventCard key={event.id} event={event} />
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
