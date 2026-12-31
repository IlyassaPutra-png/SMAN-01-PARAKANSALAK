import { CheckCircle2, Quote, ShieldCheck } from 'lucide-react'
import { Badge, Card, PageHero, SectionHeading } from '@/components/ui'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { schoolInfo } from '@/data/school'

export function ProfilePage() {
  useDocumentTitle(
    'Profil Sekolah',
    'Profil lengkap, sejarah, visi dan misi, sambutan pimpinan, identitas, serta struktur organisasi SMA Negeri 1 Parakansalak.',
  )

  return (
    <div>
      <PageHero
        breadcrumbs={[{ label: 'Profil Sekolah' }]}
        eyebrow="Identitas & Kelembagaan"
        title={`Profil ${schoolInfo.name}`}
        description="Mengenal lebih dekat jati diri, arah tujuan pendidikan, nilai luhur, dan tata kelola SMA Negeri 1 Parakansalak."
        aside={
          <div className="flex items-center gap-3 rounded-[var(--radius-lg)] border border-line bg-canvas px-4 py-3">
            <img
              src={schoolInfo.logoPath}
              alt={`Logo ${schoolInfo.name}`}
              className="h-12 w-12 rounded-[var(--radius-md)] bg-white object-contain p-0.5"
            />
            <div>
              <p className="font-display text-sm font-bold text-ink">{schoolInfo.motto}</p>
              <p className="text-xs text-ink-secondary">{schoolInfo.locationShort}</p>
            </div>
          </div>
        }
      />

      {/* Sambutan Kepala Sekolah */}
      <section className="editorial-container py-14 sm:py-16">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          <Card className="p-6 sm:p-8 lg:col-span-4" tone="soft-yellow">
            <div className="flex flex-col items-start gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-[var(--radius-lg)] border border-primary/40 bg-surface p-1.5">
                <img
                  src={schoolInfo.logoPath}
                  alt={schoolInfo.name}
                  className="h-full w-full object-contain"
                />
              </div>
              <div>
                <Badge variant="green" size="sm">
                  Sambutan Pimpinan
                </Badge>
                <h2 className="mt-2 font-display text-xl font-bold text-ink">
                  {schoolInfo.principal.name}
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
                  {schoolInfo.principal.note}
                </p>
              </div>
            </div>
          </Card>

          <div className="space-y-4 lg:col-span-8">
            <div className="inline-flex items-center gap-2 text-secondary-dark">
              <Quote className="h-5 w-5 text-primary-dark" />
              <span className="text-eyebrow">{schoolInfo.principal.title}</span>
            </div>
            <div className="space-y-4 rounded-[var(--radius-xl)] border border-line bg-surface p-6 sm:p-8">
              {schoolInfo.principal.message.map((paragraph, index) => (
                <p key={index} className="text-[15px] leading-relaxed text-ink-secondary sm:text-base">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Sejarah Singkat */}
      <section className="border-y border-line bg-surface py-14 sm:py-16">
        <div className="editorial-container grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading
              eyebrow="Sejarah Singkat"
              title="Perjalanan & Dedikasi Pendidikan"
              subtitle="Landasan pengabdian SMA Negeri 1 Parakansalak bagi masyarakat Sukabumi."
            />
          </div>
          <div className="space-y-4 lg:col-span-8">
            {schoolInfo.about.history.map((item, idx) => (
              <p key={idx} className="text-[15px] leading-relaxed text-ink-secondary sm:text-base">
                {item}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* Visi & Misi */}
      <section className="editorial-container py-14 sm:py-16">
        <SectionHeading
          eyebrow="Arah & Tujuan"
          title="Visi & Misi Sekolah"
          subtitle="Komitmen bersama dalam membentuk karakter dan kompetensi peserta didik (teks ilustratif menunggu dokumen KOSP resmi)."
          align="center"
        />

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <Card tone="soft-green" className="p-6 sm:p-8 lg:col-span-5">
            <Badge variant="green" size="md">
              Visi Sekolah
            </Badge>
            <p className="mt-4 font-display text-xl font-bold leading-relaxed text-ink sm:text-2xl">
              “{schoolInfo.about.vision}”
            </p>
            <div className="mt-6 border-t border-secondary/20 pt-4 text-xs text-secondary-dark">
              Semboyan: <strong>{schoolInfo.motto}</strong> — {schoolInfo.mottoMeaning}
            </div>
          </Card>

          <Card className="p-6 sm:p-8 lg:col-span-7">
            <Badge variant="yellow" size="md">
              Misi Sekolah
            </Badge>
            <ul className="mt-5 space-y-4">
              {schoolInfo.about.missions.map((mission, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-secondary" />
                  <span className="text-[15px] leading-relaxed text-ink-secondary">{mission}</span>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </section>

      {/* Identitas Sekolah & Struktur Organisasi */}
      <section className="border-t border-line bg-surface py-14 sm:py-16">
        <div className="editorial-container grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Identitas */}
          <div className="space-y-5 lg:col-span-5">
            <div className="flex items-center gap-2 text-secondary-dark">
              <ShieldCheck className="h-5 w-5" />
              <span className="text-eyebrow">Identitas Satuan Pendidikan</span>
            </div>
            <h2 className="text-h2">Data Pokok Sekolah</h2>
            <div className="divide-y divide-line rounded-[var(--radius-xl)] border border-line bg-canvas">
              {schoolInfo.identityItems.map((row) => (
                <div key={row.label} className="px-5 py-3.5">
                  <dt className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                    {row.label}
                  </dt>
                  <dd className="mt-0.5 font-display text-sm font-bold text-ink">{row.value}</dd>
                </div>
              ))}
            </div>
          </div>

          {/* Struktur Organisasi */}
          <div className="space-y-5 lg:col-span-7">
            <div>
              <span className="text-eyebrow text-secondary-dark">Tata Kelola</span>
              <h2 className="text-h2 mt-1">Struktur Organisasi Sekolah</h2>
              <p className="mt-1 text-sm text-ink-secondary">
                Pembagian unit kerja pimpinan dan layanan sekolah (nama pejabat definitif akan
                diperbarui dari data resmi).
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {schoolInfo.organizationStructure.map((unit) => (
                <Card key={unit.role} className="p-5">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-secondary">
                    {unit.unit}
                  </span>
                  <h3 className="mt-1 font-display text-base font-bold text-ink">{unit.role}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary">{unit.note}</p>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
