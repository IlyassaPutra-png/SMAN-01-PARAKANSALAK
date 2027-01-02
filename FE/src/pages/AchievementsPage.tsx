import * as React from 'react'
import { Award } from 'lucide-react'
import { Badge, Button, EmptyState, PageHero } from '@/components/ui'
import { AchievementCard } from '@/components/cards'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import {
  achievementCategories,
  achievements,
  achievementYears,
} from '@/data/achievements'
import { cn } from '@/lib/utils'

export function AchievementsPage() {
  useDocumentTitle(
    'Prestasi Siswa & Sekolah',
    'Daftar capaian prestasi akademik, sains, olahraga, seni, dan kepemimpinan peserta didik SMA Negeri 1 Parakansalak.',
  )

  const [selectedCategory, setSelectedCategory] = React.useState<string>('Semua')
  const [selectedYear, setSelectedYear] = React.useState<string>('Semua')

  const filteredAchievements = React.useMemo(() => {
    return achievements.filter((item) => {
      const matchCategory = selectedCategory === 'Semua' || item.category === selectedCategory
      const matchYear = selectedYear === 'Semua' || String(item.year) === selectedYear
      return matchCategory && matchYear
    })
  }, [selectedCategory, selectedYear])

  return (
    <div className="bg-canvas pb-14 sm:pb-20">
      <PageHero
        breadcrumbs={[{ label: 'Prestasi' }]}
        eyebrow="Rekam Jejak & Apresiasi"
        title="Prestasi Siswa & Sekolah"
        description="Dokumentasi capaian peserta didik dalam berbagai bidang kompetisi (data contoh/ilustratif hingga data prestasi resmi diunggah)."
        aside={
          <Badge variant="yellow" size="md">
            <Award className="h-3.5 w-3.5" />
            {achievements.length} Capaian Tercatat (Mock)
          </Badge>
        }
      />

      <section className="mt-6 sm:mt-8">
        <div className="editorial-container">
          <div className="space-y-8 rounded-[28px] border border-line bg-surface p-6 shadow-[var(--shadow-sm)] sm:rounded-[32px] sm:p-10 lg:p-12">
            {/* Filter Controls */}
            <div className="flex flex-col gap-4 rounded-2xl border border-line bg-canvas p-4 sm:p-5 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex flex-wrap items-center gap-2">
                {achievementCategories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={cn(
                      'rounded-[var(--radius-full)] px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer sm:text-sm',
                      selectedCategory === cat
                        ? 'bg-secondary text-white'
                        : 'bg-surface text-ink-secondary hover:bg-line/70 hover:text-ink',
                    )}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                  Tahun:
                </span>
                {achievementYears.map((yr) => (
                  <button
                    key={yr}
                    type="button"
                    onClick={() => setSelectedYear(yr)}
                    className={cn(
                      'rounded-[var(--radius-md)] px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer',
                      selectedYear === yr
                        ? 'bg-primary text-ink'
                        : 'border border-line bg-surface text-ink-secondary hover:text-ink',
                    )}
                  >
                    {yr}
                  </button>
                ))}
              </div>
            </div>

            {/* Grid */}
            {filteredAchievements.length === 0 ? (
              <EmptyState
                title="Tidak Ada Prestasi pada Filter Ini"
                description="Coba ubah kategori atau tahun untuk melihat daftar prestasi lainnya."
                action={
                  <Button
                    variant="outline"
                    onClick={() => {
                      setSelectedCategory('Semua')
                      setSelectedYear('Semua')
                    }}
                  >
                    Tampilkan Semua
                  </Button>
                }
              />
            ) : (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {filteredAchievements.map((item) => (
                  <AchievementCard key={item.id} item={item} />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}
