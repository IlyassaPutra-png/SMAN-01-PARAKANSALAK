import * as React from 'react'
import { Clock, MapPin, UserCheck } from 'lucide-react'
import { Badge, Card, ImageContainer, PageHero } from '@/components/ui'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import {
  extracurricularCategories,
  extracurriculars,
} from '@/data/extracurriculars'
import { cn } from '@/lib/utils'

export function ExtracurricularPage() {
  useDocumentTitle(
    'Ekstrakurikuler',
    'Daftar kegiatan ekstrakurikuler, jadwal pembinaan, dan pengembangan bakat siswa SMA Negeri 1 Parakansalak.',
  )

  const [selectedCategory, setSelectedCategory] = React.useState<string>('Semua')

  const filteredItems = React.useMemo(() => {
    if (selectedCategory === 'Semua') return extracurriculars
    return extracurriculars.filter((item) => item.category === selectedCategory)
  }, [selectedCategory])

  return (
    <div className="bg-canvas pb-14 sm:pb-20">
      <PageHero
        breadcrumbs={[
          { label: 'Akademik', to: '/akademik' },
          { label: 'Ekstrakurikuler' },
        ]}
        eyebrow="Kesiswaan & Bakat"
        title="Kegiatan Ekstrakurikuler"
        description="Wadah pengembangan karakter, kepemimpinan, kreativitas, dan kebugaran peserta didik di luar jam pelajaran inti."
        aside={
          <Badge variant="green" size="md">
            {extracurriculars.length} Unit Pembinaan
          </Badge>
        }
      />

      <section className="mt-6 sm:mt-8">
        <div className="editorial-container">
          <div className="space-y-8 rounded-[28px] border border-line bg-surface p-6 shadow-[var(--shadow-sm)] sm:rounded-[32px] sm:p-10 lg:p-12">
            {/* Category Filter */}
            <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-line bg-canvas p-4">
              {extracurricularCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={cn(
                    'rounded-[var(--radius-full)] px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer sm:text-sm',
                    selectedCategory === cat
                      ? 'bg-primary text-ink shadow-[var(--shadow-xs)]'
                      : 'bg-surface text-ink-secondary hover:bg-line/70 hover:text-ink',
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Cards */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {filteredItems.map((item) => (
                <Card
                  key={item.id}
                  interactive
                  className="flex flex-col overflow-hidden bg-canvas sm:flex-row"
                >
                  <div className="shrink-0 sm:w-44 md:w-48">
                    <ImageContainer
                      src={item.image}
                      alt={item.name}
                      aspectRatio="4/3"
                      className="h-full rounded-none"
                      imgClassName="h-full w-full rounded-none"
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between space-y-4 p-5">
                    <div className="space-y-2">
                      <Badge variant="green" size="sm">
                        {item.category}
                      </Badge>
                      <h2 className="font-display text-lg font-bold text-ink">{item.name}</h2>
                      <p className="text-sm leading-relaxed text-ink-secondary">
                        {item.description}
                      </p>
                    </div>

                    <div className="space-y-2 border-t border-line pt-3 text-xs text-ink-secondary">
                      <p className="flex items-center gap-2">
                        <Clock className="h-3.5 w-3.5 shrink-0 text-secondary" />
                        <span>{item.schedule}</span>
                      </p>
                      <p className="flex items-center gap-2">
                        <MapPin className="h-3.5 w-3.5 shrink-0 text-secondary" />
                        <span>{item.location}</span>
                      </p>
                      {item.mentor && (
                        <p className="flex items-center gap-2">
                          <UserCheck className="h-3.5 w-3.5 shrink-0 text-secondary" />
                          <span>Pembina: {item.mentor}</span>
                        </p>
                      )}
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {item.highlights.map((hl) => (
                        <span
                          key={hl}
                          className="rounded-[var(--radius-sm)] bg-surface px-2 py-0.5 text-[11px] font-medium text-ink-secondary"
                        >
                          {hl}
                        </span>
                      ))}
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
