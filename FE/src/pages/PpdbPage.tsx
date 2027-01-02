import { AlertCircle, CheckCircle2, ExternalLink, FileText, HelpCircle } from 'lucide-react'
import { Accordion, Badge, Button, Card, PageHero, SectionHeading } from '@/components/ui'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { admissionsData } from '@/data/admissions'

export function PpdbPage() {
  useDocumentTitle(
    'SPMB / PPDB',
    'Informasi Sistem Penerimaan Murid Baru (SPMB / PPDB) SMA Negeri 1 Parakansalak: jalur pendaftaran, berkas persyaratan, alur, dan FAQ.',
  )

  return (
    <div className="bg-canvas pb-14 sm:pb-20">
      <PageHero
        breadcrumbs={[{ label: 'SPMB / PPDB' }]}
        eyebrow="Penerimaan Murid Baru"
        title="Informasi SPMB / PPDB"
        description="Panduan umum jalur penerimaan, persyaratan dokumen, dan alur pendaftaran peserta didik baru di SMA Negeri 1 Parakansalak."
        aside={
          <Button
            href="https://disdik.jabarprov.go.id"
            target="_blank"
            variant="primary"
            size="md"
          >
            <span>Portal Disdik Jabar</span>
            <ExternalLink className="h-4 w-4" />
          </Button>
        }
      />

      <div className="mt-6 space-y-6 sm:mt-8 sm:space-y-8">
        {/* Official Notice Banner */}
        <section>
          <div className="editorial-container">
            <div className="flex items-start gap-3.5 rounded-[28px] border border-primary/50 bg-primary-soft p-5 shadow-[var(--shadow-sm)] sm:p-6">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-ink" />
              <div className="space-y-1 text-sm leading-relaxed text-ink">
                <p className="font-display font-bold">Pemberitahuan Status Informasi</p>
                <p className="text-ink-secondary">{admissionsData.notice}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Jalur Pendaftaran */}
        <section>
          <div className="editorial-container">
            <div className="rounded-[28px] border border-line bg-surface p-6 shadow-[var(--shadow-sm)] sm:rounded-[32px] sm:p-10 lg:p-12">
              <SectionHeading
                eyebrow="Jalur Penerimaan"
                title="Kategori Jalur Seleksi (Referensi Umum)"
                subtitle="Gambaran umum jalur pendaftaran SMA Negeri di Provinsi Jawa Barat."
              />

              <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {admissionsData.pathways.map((pathway, idx) => (
                  <Card key={pathway.name} className="bg-canvas p-5">
                    <Badge variant={idx % 2 === 0 ? 'yellow' : 'green'} size="sm">
                      Jalur 0{idx + 1}
                    </Badge>
                    <h3 className="mt-3 font-display text-lg font-bold text-ink">{pathway.name}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                      {pathway.description}
                    </p>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Alur & Dokumen Persyaratan */}
        <section>
          <div className="editorial-container">
            <div className="rounded-[28px] border border-line bg-surface p-6 shadow-[var(--shadow-sm)] sm:rounded-[32px] sm:p-10 lg:p-12">
              <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
                {/* Alur */}
                <div className="space-y-6 lg:col-span-6">
                  <div>
                    <span className="text-eyebrow text-secondary-dark">Prosedur</span>
                    <h2 className="text-h2 mt-1">Alur Pendaftaran Umum</h2>
                  </div>

                  <div className="space-y-4">
                    {admissionsData.steps.map((item) => (
                      <div
                        key={item.step}
                        className="flex items-start gap-4 rounded-2xl border border-line bg-canvas p-4 sm:p-5"
                      >
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary font-display text-sm font-extrabold text-ink">
                          {item.step}
                        </div>
                        <div>
                          <h3 className="font-display text-base font-bold text-ink">
                            {item.title}
                          </h3>
                          <p className="mt-1 text-sm leading-relaxed text-ink-secondary">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Berkas */}
                <div className="space-y-6 lg:col-span-6">
                  <div>
                    <span className="text-eyebrow text-secondary-dark">Kelengkapan Berkas</span>
                    <h2 className="text-h2 mt-1">Dokumen yang Perlu Disiapkan</h2>
                  </div>

                  <Card className="bg-canvas p-6">
                    <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-ink">
                      <FileText className="h-4 w-4 text-secondary" />
                      <span>Daftar Berkas Umum (Mengacu Ketentuan Resmi)</span>
                    </div>
                    <ul className="space-y-3">
                      {admissionsData.documents.map((doc, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-sm text-ink-secondary">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-secondary" />
                          <span>{doc}</span>
                        </li>
                      ))}
                    </ul>
                  </Card>

                  {/* Jadwal Placeholder */}
                  <Card tone="muted" className="p-6">
                    <h3 className="font-display text-base font-bold text-ink">
                      Status Jadwal Penting
                    </h3>
                    <div className="mt-3 divide-y divide-line">
                      {admissionsData.importantDatesPlaceholder.map((row) => (
                        <div
                          key={row.phase}
                          className="flex flex-wrap items-center justify-between gap-2 py-2.5 text-sm"
                        >
                          <div>
                            <p className="font-medium text-ink">{row.phase}</p>
                            <p className="text-xs text-ink-secondary">{row.period}</p>
                          </div>
                          <Badge variant="neutral" size="sm">
                            {row.status}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </Card>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section>
          <div className="editorial-container">
            <div className="rounded-[28px] border border-line bg-surface p-6 shadow-[var(--shadow-sm)] sm:rounded-[32px] sm:p-10 lg:p-12">
              <div className="mx-auto max-w-3xl space-y-8">
                <div className="space-y-2 text-center">
                  <div className="inline-flex items-center gap-1.5 text-secondary-dark">
                    <HelpCircle className="h-4 w-4" />
                    <span className="text-eyebrow">Pertanyaan Umum</span>
                  </div>
                  <h2 className="text-h2">Tanya Jawab Seputar SPMB / PPDB</h2>
                </div>

                <Accordion items={admissionsData.faqs} />
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
