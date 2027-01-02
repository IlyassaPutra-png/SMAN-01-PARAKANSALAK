import { BookOpen, CalendarDays, Check, Layers } from 'lucide-react'
import { Badge, Button, Card, ImageContainer, PageHero, SectionHeading } from '@/components/ui'
import { EventCard } from '@/components/cards'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { academicPrograms, schoolFacilities } from '@/data/school'
import { schoolEvents } from '@/data/events'

export function AcademicPage() {
  useDocumentTitle(
    'Informasi Akademik',
    'Program akademik, kurikulum, kegiatan belajar, pratinjau kalender akademik, dan fasilitas SMA Negeri 1 Parakansalak.',
  )

  const academicEvents = schoolEvents.filter(
    (e) => e.category === 'Akademik' || e.category === 'Ujian',
  )

  return (
    <div className="bg-canvas pb-14 sm:pb-20">
      <PageHero
        breadcrumbs={[{ label: 'Akademik' }]}
        eyebrow="Kurikulum & Pembelajaran"
        title="Informasi Akademik"
        description="Penyelenggaraan pembelajaran yang terstruktur, adaptif, dan berorientasi pada penguatan literasi, numerasi, serta karakter peserta didik."
        aside={
          <Button to="/kalender-akademik" variant="primary" size="md">
            <CalendarDays className="h-4 w-4" />
            <span>Kalender Akademik</span>
          </Button>
        }
      />

      <div className="mt-6 space-y-6 sm:mt-8 sm:space-y-8">
        {/* Program Akademik */}
        <section>
          <div className="editorial-container">
            <div className="rounded-[28px] border border-line bg-surface p-6 shadow-[var(--shadow-sm)] sm:rounded-[32px] sm:p-10 lg:p-12">
              <SectionHeading
                eyebrow="Program Pembelajaran"
                title="Pilar Akademik Sekolah"
                subtitle="Pendekatan pendidikan yang menyeimbangkan penguasaan konsep, projek kolaboratif, dan kesiapan studi lanjut."
              />

              <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
                {academicPrograms.map((program, idx) => (
                  <Card key={program.id} className="flex flex-col justify-between bg-canvas p-6">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <Badge
                          variant={idx === 0 ? 'yellow' : idx === 1 ? 'green' : 'neutral'}
                          size="md"
                        >
                          <Layers className="h-3.5 w-3.5" />
                          Program 0{idx + 1}
                        </Badge>
                      </div>
                      <div>
                        <h3 className="font-display text-xl font-bold text-ink">{program.title}</h3>
                        <p className="mt-1 text-xs font-medium text-secondary-dark">
                          {program.subtitle}
                        </p>
                      </div>
                      <p className="text-sm leading-relaxed text-ink-secondary">
                        {program.description}
                      </p>
                      <ul className="space-y-2.5 border-t border-line pt-4">
                        {program.points.map((pt, i) => (
                          <li key={i} className="flex items-start gap-2.5 text-sm text-ink-secondary">
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-secondary" />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Fasilitas Belajar */}
        <section>
          <div className="editorial-container">
            <div className="rounded-[28px] border border-line bg-surface p-6 shadow-[var(--shadow-sm)] sm:rounded-[32px] sm:p-10 lg:p-12">
              <SectionHeading
                eyebrow="Sarana & Prasarana"
                title="Fasilitas Penunjang Pembelajaran"
                subtitle="Lingkungan belajar yang mendukung kegiatan intrakurikuler, praktikum, literasi, dan pembinaan minat bakat."
                accent="green"
              />

              <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
                {schoolFacilities.map((facility) => (
                  <Card
                    key={facility.id}
                    className="grid grid-cols-1 overflow-hidden bg-canvas sm:grid-cols-12"
                  >
                    <div className="sm:col-span-5">
                      <ImageContainer
                        src={facility.image}
                        alt={facility.name}
                        aspectRatio="4/3"
                        className="h-full rounded-none"
                        imgClassName="h-full w-full rounded-none"
                      />
                    </div>
                    <div className="flex flex-col justify-center space-y-2 p-5 sm:col-span-7">
                      <Badge variant="green" size="sm" className="self-start">
                        {facility.category}
                      </Badge>
                      <h3 className="font-display text-lg font-bold text-ink">{facility.name}</h3>
                      <p className="text-sm leading-relaxed text-ink-secondary">
                        {facility.description}
                      </p>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Pratinjau Kalender Akademik & Tautan Ekstrakurikuler */}
        <section>
          <div className="editorial-container">
            <div className="rounded-[28px] border border-line bg-surface p-6 shadow-[var(--shadow-sm)] sm:rounded-[32px] sm:p-10 lg:p-12">
              <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
                <div className="space-y-6 lg:col-span-7">
                  <SectionHeading
                    eyebrow="Agenda Akademik"
                    title="Pratinjau Kalender Pendidikan"
                    subtitle="Cuplikan agenda akademik dan asesmen (data ilustratif)."
                    action={
                      <Button to="/kalender-akademik" variant="outline" size="sm">
                        <span>Buka Kalender</span>
                      </Button>
                    }
                  />
                  <div className="space-y-3.5">
                    {academicEvents.slice(0, 3).map((evt) => (
                      <EventCard key={evt.id} event={evt} />
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <Card
                    tone="soft-green"
                    className="flex h-full flex-col justify-between p-6 sm:p-8"
                  >
                    <div className="space-y-4">
                      <div className="inline-flex h-11 w-11 items-center justify-center rounded-[var(--radius-md)] bg-secondary text-white">
                        <BookOpen className="h-5 w-5" />
                      </div>
                      <h3 className="font-display text-2xl font-bold text-ink">
                        Pengembangan Diri & Ekstrakurikuler
                      </h3>
                      <p className="text-sm leading-relaxed text-ink-secondary">
                        Selain kegiatan belajar di kelas, peserta didik difasilitasi untuk
                        mengembangkan kepemimpinan, riset ilmiah, seni budaya, dan olahraga
                        melalui berbagai unit ekstrakurikuler.
                      </p>
                    </div>
                    <div className="mt-6">
                      <Button to="/ekstrakurikuler" variant="secondary" size="md" className="w-full">
                        <span>Lihat Daftar Ekstrakurikuler</span>
                      </Button>
                    </div>
                  </Card>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
