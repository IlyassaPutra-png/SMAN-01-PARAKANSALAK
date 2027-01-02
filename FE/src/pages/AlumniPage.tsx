import * as React from 'react'
import { EmptyState, PageHero, SearchInput } from '@/components/ui'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { cn } from '@/lib/utils'

interface AlumniItem {
  id: string
  name: string
  role: string
  year: number
  quote: string
}

const alumniList: AlumniItem[] = [
  {
    id: 'alumni-1',
    name: 'Nama Alumni Contoh, S.Kom.',
    role: 'Programmer',
    year: 2024,
    quote: 'Belajar logika dari sekolah, sekarang membangun aplikasi.',
  },
  {
    id: 'alumni-2',
    name: 'Nama Alumni Contoh, S.E.',
    role: 'Pengusaha',
    year: 2020,
    quote: 'Berani mencoba hal baru saya dapatkan dari sekolah ini.',
  },
  {
    id: 'alumni-3',
    name: 'Nama Alumni Contoh, S.T.',
    role: 'Insinyur / PNS',
    year: 2016,
    quote: 'Fondasi karakter dari Parakansalak terasa sampai sekarang.',
  },
  {
    id: 'alumni-4',
    name: 'Nama Alumni Contoh, S.Ked.',
    role: 'Dokter',
    year: 2014,
    quote: 'Guru-gurunya mendorong kami berani bermimpi besar.',
  },
  {
    id: 'alumni-5',
    name: 'Nama Alumni Contoh, S.E.',
    role: 'Pengusaha',
    year: 2012,
    quote: 'Disiplin dan keberanian mencoba hal baru saya dapatkan dari sekolah ini.',
  },
  {
    id: 'alumni-6',
    name: 'Nama Alumni Contoh, S.Pd., M.Pd.',
    role: 'Dosen',
    year: 2010,
    quote: 'Sekolah ini tempat saya belajar mencintai ilmu.',
  },
  {
    id: 'alumni-7',
    name: 'Nama Alumni Contoh, S.H.',
    role: 'Advokat',
    year: 2008,
    quote: 'Berani bicara dan berargumentasi dilatih sejak di sekolah.',
  },
  {
    id: 'alumni-8',
    name: 'Nama Alumni Contoh, S.Si.',
    role: 'Peneliti',
    year: 2005,
    quote: 'Rasa ingin tahu saya tumbuh di laboratorium sekolah.',
  },
  {
    id: 'alumni-9',
    name: 'Nama Alumni Contoh, S.Psi.',
    role: 'Psikolog Pendidikan',
    year: 2018,
    quote: 'Lingkungan belajar yang hangat membentuk empati kami.',
  },
  {
    id: 'alumni-10',
    name: 'Nama Alumni Contoh, S.Ars.',
    role: 'Arsitek',
    year: 2015,
    quote: 'Kreativitas dan ketekunan diasah lewat kegiatan ekstrakurikuler.',
  },
]

const decadeFilters = ['Semua Tahun', '2020-an', '2010-an', '2000-an'] as const
const ITEMS_PER_PAGE = 8

export function AlumniPage() {
  useDocumentTitle(
    'Alumni yang Menginspirasi',
    'Daftar lulusan SMA Negeri 1 Parakansalak yang berkarya di berbagai bidang.',
  )

  const [searchQuery, setSearchQuery] = React.useState('')
  const [selectedDecade, setSelectedDecade] = React.useState<string>('Semua Tahun')
  const [currentPage, setCurrentPage] = React.useState(1)

  const filteredAlumni = React.useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return alumniList
      .filter((item) => {
        const matchQuery =
          !q ||
          item.name.toLowerCase().includes(q) ||
          item.role.toLowerCase().includes(q) ||
          String(item.year).includes(q)
        const matchDecade =
          selectedDecade === 'Semua Tahun' ||
          (selectedDecade === '2020-an' && item.year >= 2020) ||
          (selectedDecade === '2010-an' && item.year >= 2010 && item.year < 2020) ||
          (selectedDecade === '2000-an' && item.year >= 2000 && item.year < 2010)
        return matchQuery && matchDecade
      })
      .sort((a, b) => b.year - a.year)
  }, [searchQuery, selectedDecade])

  const totalPages = Math.max(1, Math.ceil(filteredAlumni.length / ITEMS_PER_PAGE))
  const paginatedAlumni = filteredAlumni.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE,
  )

  const handleSearch = (val: string) => {
    setSearchQuery(val)
    setCurrentPage(1)
  }

  const handleDecade = (decade: string) => {
    setSelectedDecade(decade)
    setCurrentPage(1)
  }

  return (
    <div className="bg-canvas pb-14 sm:pb-20">
      <PageHero
        breadcrumbs={[{ label: 'Alumni Sukses' }]}
        eyebrow="Alumni Sukses"
        title="Alumni yang Menginspirasi"
        description="Daftar lulusan SMAN 1 Parakansalak yang berkarya di berbagai bidang."
      />

      <section className="mt-6 sm:mt-8">
        <div className="editorial-container">
          <div className="space-y-6 rounded-[28px] border border-line bg-surface p-6 shadow-[var(--shadow-sm)] sm:rounded-[32px] sm:p-10 lg:p-12">
            {/* Search Bar */}
            <SearchInput
              value={searchQuery}
              onChange={handleSearch}
              placeholder="Cari nama alumni / jabatan..."
              ariaLabel="Cari alumni"
              className="w-full [&_input]:rounded-full"
            />

            {/* Decade Filter Pills + Order Note */}
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center gap-2">
                {decadeFilters.map((decade) => (
                  <button
                    key={decade}
                    type="button"
                    onClick={() => handleDecade(decade)}
                    className={cn(
                      'rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer',
                      selectedDecade === decade
                        ? 'border-primary bg-primary text-ink'
                        : 'border-line bg-canvas text-ink-secondary hover:border-ink/30 hover:text-ink',
                    )}
                  >
                    {decade}
                  </button>
                ))}
              </div>
              <p className="text-xs text-ink-muted">
                Urutan berdasarkan tahun lulus (terbaru ke terlama), bukan waktu data diperbarui.
              </p>
            </div>

            {/* Alumni Grid */}
            {paginatedAlumni.length === 0 ? (
              <EmptyState
                title="Alumni Tidak Ditemukan"
                description="Tidak ada data alumni yang sesuai dengan pencarian atau filter tahun."
              />
            ) : (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {paginatedAlumni.map((alumni) => (
                  <div
                    key={alumni.id}
                    className="flex flex-col justify-between rounded-2xl border border-line bg-canvas p-4 shadow-[var(--shadow-xs)] transition-all hover:-translate-y-0.5 hover:border-secondary/50 hover:shadow-[var(--shadow-md)]"
                  >
                    <div>
                      <div className="flex aspect-[4/3] w-full items-center justify-center rounded-xl border border-secondary/20 bg-secondary-light/70">
                        <span className="font-display text-xs font-bold text-secondary-dark">
                          Foto Alumni
                        </span>
                      </div>
                      <h2 className="mt-4 font-display text-base font-bold text-ink">
                        {alumni.name}
                      </h2>
                      <p className="mt-1 text-xs font-bold text-secondary-dark">{alumni.role}</p>
                      <p className="text-[11px] font-medium text-ink-muted">
                        Lulusan {alumni.year}
                      </p>
                      <p className="mt-2.5 text-xs italic leading-relaxed text-ink-secondary">
                        “{alumni.quote}”
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Pagination Controls */}
            {totalPages > 1 && (
              <div className="space-y-3 pt-4">
                <div className="flex flex-wrap items-center justify-center gap-2">
                  <button
                    type="button"
                    disabled={currentPage === 1}
                    onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                    className="rounded-full border border-line bg-canvas px-4 py-2 text-xs font-semibold text-ink transition-colors hover:bg-surface-muted disabled:cursor-not-allowed disabled:opacity-45 cursor-pointer"
                  >
                    Prev Page
                  </button>

                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                    <button
                      key={page}
                      type="button"
                      onClick={() => setCurrentPage(page)}
                      className={cn(
                        'flex h-8 w-8 items-center justify-center rounded-full border text-xs font-bold transition-colors cursor-pointer',
                        currentPage === page
                          ? 'border-primary bg-primary text-ink'
                          : 'border-line bg-canvas text-ink-secondary hover:text-ink',
                      )}
                    >
                      {page}
                    </button>
                  ))}

                  <button
                    type="button"
                    disabled={currentPage === totalPages}
                    onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                    className="rounded-full bg-[#14171a] px-4 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-45 cursor-pointer"
                  >
                    Next Page
                  </button>
                </div>

                <p className="text-center text-xs text-ink-muted">
                  Menampilkan alumni urut tahun lulus terbaru. Data contoh, menunggu data resmi
                  alumni.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}
