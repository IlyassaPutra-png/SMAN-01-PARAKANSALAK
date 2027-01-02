import * as React from 'react'
import { ChevronLeft, ChevronRight, Expand } from 'lucide-react'
import { Badge, Modal, PageHero } from '@/components/ui'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { galleryCategories, galleryItems } from '@/data/gallery'
import { formatIndonesianDate } from '@/utils/date'
import { cn } from '@/lib/utils'

export function GalleryPage() {
  useDocumentTitle(
    'Galeri Dokumentasi',
    'Galeri foto lingkungan sekolah, kegiatan belajar mengajar, fasilitas, dan aktivitas ekstrakurikuler SMA Negeri 1 Parakansalak.',
  )

  const [selectedCategory, setSelectedCategory] = React.useState<string>('Semua')
  const [activeIndex, setActiveIndex] = React.useState<number | null>(null)

  const filteredItems = React.useMemo(() => {
    if (selectedCategory === 'Semua') return galleryItems
    return galleryItems.filter((item) => item.category === selectedCategory)
  }, [selectedCategory])

  const activeItem = activeIndex !== null ? filteredItems[activeIndex] ?? null : null

  React.useEffect(() => {
    if (activeIndex === null) return
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length,
        )
      } else if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length,
        )
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [activeIndex, filteredItems.length])

  return (
    <div className="bg-canvas pb-14 sm:pb-20">
      <PageHero
        breadcrumbs={[{ label: 'Galeri' }]}
        eyebrow="Arsip Visual"
        title="Galeri Dokumentasi"
        description="Kumpulan dokumentasi aktivitas sekolah dan fasilitas belajar (foto sementara bersifat ilustratif dan siap diganti dengan dokumentasi resmi)."
        aside={
          <Badge variant="yellow" size="md">
            {galleryItems.length} Dokumentasi
          </Badge>
        }
      />

      <section className="mt-6 sm:mt-8">
        <div className="editorial-container">
          <div className="space-y-8 rounded-[28px] border border-line bg-surface p-6 shadow-[var(--shadow-sm)] sm:rounded-[32px] sm:p-10 lg:p-12">
            {/* Category Filters */}
            <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-line bg-canvas p-4">
              {galleryCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(cat)
                    setActiveIndex(null)
                  }}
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

            {/* Photo Grid */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filteredItems.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className="group relative overflow-hidden rounded-[var(--radius-xl)] border border-line bg-canvas text-left shadow-[var(--shadow-xs)] transition-all hover:-translate-y-0.5 hover:shadow-[var(--shadow-md)] cursor-pointer"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-surface-muted">
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute right-3 top-3 rounded-full bg-ink/70 p-2 text-white opacity-0 transition-opacity group-hover:opacity-100">
                      <Expand className="h-4 w-4" />
                    </div>
                  </div>
                  <div className="space-y-1.5 p-4">
                    <div className="flex items-center justify-between gap-2">
                      <Badge variant="green" size="sm">
                        {item.category}
                      </Badge>
                      <span className="text-xs text-ink-muted">
                        {formatIndonesianDate(item.date, 'd MMM yyyy')}
                      </span>
                    </div>
                    <h2 className="font-display text-base font-bold text-ink">{item.title}</h2>
                    <p className="text-xs leading-relaxed text-ink-secondary line-clamp-2">
                      {item.caption}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      <Modal
        open={Boolean(activeItem)}
        onClose={() => setActiveIndex(null)}
        maxWidth="4xl"
      >
        {activeItem && (
          <div className="bg-surface">
            <div className="relative bg-ink">
              <img
                src={activeItem.image}
                alt={activeItem.title}
                className="mx-auto max-h-[65vh] w-full object-contain"
              />
              {filteredItems.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Foto sebelumnya"
                    onClick={() =>
                      setActiveIndex((prev) =>
                        prev === null ? 0 : (prev - 1 + filteredItems.length) % filteredItems.length,
                      )
                    }
                    className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-ink/75 p-2.5 text-white transition-colors hover:bg-ink cursor-pointer"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Foto berikutnya"
                    onClick={() =>
                      setActiveIndex((prev) =>
                        prev === null ? 0 : (prev + 1) % filteredItems.length,
                      )
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-ink/75 p-2.5 text-white transition-colors hover:bg-ink cursor-pointer"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>
            <div className="p-5 sm:p-6 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <Badge variant="yellow" size="sm">
                  {activeItem.category}
                </Badge>
                <span className="text-xs text-ink-muted">
                  {formatIndonesianDate(activeItem.date)}
                </span>
              </div>
              <h3 className="font-display text-xl font-bold text-ink">{activeItem.title}</h3>
              <p className="text-sm leading-relaxed text-ink-secondary">{activeItem.caption}</p>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}
