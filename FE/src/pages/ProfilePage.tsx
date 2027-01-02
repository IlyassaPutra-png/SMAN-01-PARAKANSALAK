import * as React from 'react'
import { CheckCircle2, Quote, ShieldCheck } from 'lucide-react'
import { Badge, Card, SectionHeading } from '@/components/ui'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { schoolInfo } from '@/data/school'
import { cn } from '@/lib/utils'

function PersonSilhouette({ label, dark = false }: { label: string; dark?: boolean }) {
  return (
    <div
      className={cn(
        'flex aspect-[4/3] w-full flex-col items-center justify-end overflow-hidden rounded-xl border pt-4',
        dark
          ? 'border-white/15 bg-white'
          : 'border-secondary/20 bg-secondary-light/70',
      )}
    >
      <svg viewBox="0 0 120 110" className="h-24 w-24 text-secondary" fill="currentColor" aria-hidden="true">
        <circle cx="60" cy="36" r="21" />
        <path d="M22 104 C22 76 38 64 60 64 C82 64 98 76 98 104 Z" />
      </svg>
      <span
        className={cn(
          'mb-2 text-[10px] font-semibold',
          dark ? 'text-ink-muted' : 'text-secondary-dark',
        )}
      >
        {label}
      </span>
    </div>
  )
}

const orgMembers = [
  {
    name: 'Nama Contoh 1, S.Pd., M.Pd.',
    role: 'Wakasek Kurikulum',
    note: 'Jabatan: Wakasek Kurikulum',
  },
  {
    name: 'Nama Contoh 2, S.Pd.',
    role: 'Wakasek Kesiswaan',
    note: 'Jabatan: Wakasek Kesiswaan',
  },
  {
    name: 'Nama Contoh 3, S.Pd.',
    role: 'Wakasek Sarana & Prasarana',
    note: 'Jabatan: Wakasek Sarana & Prasarana',
  },
  {
    name: 'Nama Contoh 4, S.Pd., M.M.',
    role: 'Wakasek Humas',
    note: 'Jabatan: Wakasek Humas',
  },
  {
    name: 'Nama Contoh 5, S.E.',
    role: 'Kepala Tata Usaha',
    note: 'Jabatan: Kepala Tata Usaha',
  },
]

const staffFilters = [
  'Semua',
  'Tata Usaha',
  'Perpustakaan',
  'Laboratorium',
  'Satpam',
  'OB',
  'Lainnya',
] as const

const staffMembers = [
  {
    name: 'Nama Staff Contoh 1, S.E.',
    role: 'Staf Tata Usaha',
    unit: 'Tata Usaha',
    detail: 'Jabatan: Staf Tata Usaha · Unit Administrasi',
  },
  {
    name: 'Nama Staff Contoh 2, S.E., M.M.',
    role: 'Bendahara Sekolah',
    unit: 'Tata Usaha',
    detail: 'Jabatan: Bendahara Sekolah · Unit Tata Usaha - Keuangan',
  },
  {
    name: 'Nama Staff Contoh 3, S.IP.',
    role: 'Pustakawan',
    unit: 'Perpustakaan',
    detail: 'Jabatan: Pustakawan · Unit Perpustakaan',
  },
  {
    name: 'Nama Staff Contoh 4, S.Pd.',
    role: 'Staf Perpustakaan',
    unit: 'Perpustakaan',
    detail: 'Jabatan: Staf Perpustakaan · Unit Perpustakaan',
  },
  {
    name: 'Nama Staff Contoh 5, S.Si.',
    role: 'Laboran IPA',
    unit: 'Laboratorium',
    detail: 'Jabatan: Laboran IPA · Unit Laboratorium',
  },
  {
    name: 'Nama Staff Contoh 6, S.Kom.',
    role: 'Laboran Komputer',
    unit: 'Laboratorium',
    detail: 'Jabatan: Laboran Komputer · Unit Laboratorium',
  },
  {
    name: 'Nama Staff Contoh 7',
    role: 'Satpam',
    unit: 'Satpam',
    detail: 'Jabatan: Satpam · Unit Keamanan Sekolah',
  },
  {
    name: 'Nama Staff Contoh 8',
    role: 'OB (Office Boy)',
    unit: 'OB',
    detail: 'Jabatan: OB (Office Boy) · Unit Kebersihan & Layanan',
  },
]

const teacherFilters = [
  'Semua',
  'Matematika',
  'Bahasa Indonesia',
  'Bahasa Inggris',
  'IPA',
  'IPS',
  'PJOK',
  'Informatika',
] as const

const teacherMembers = [
  {
    name: 'Nama Guru Contoh 1, S.Pd., M.Pd.',
    role: 'Guru Matematika',
    subject: 'Matematika',
    detail: 'Jabatan: Guru Matematika · Mata pelajaran Matematika',
  },
  {
    name: 'Nama Guru Contoh 2, S.Pd.',
    role: 'Guru Bahasa Indonesia',
    subject: 'Bahasa Indonesia',
    detail: 'Jabatan: Guru Bahasa Indonesia · Mata pelajaran Bahasa Indonesia',
  },
  {
    name: 'Nama Guru Contoh 3, S.Pd.',
    role: 'Guru Bahasa Inggris',
    subject: 'Bahasa Inggris',
    detail: 'Jabatan: Guru Bahasa Inggris · Mata pelajaran Bahasa Inggris',
  },
  {
    name: 'Nama Guru Contoh 4, S.Si., M.Pd.',
    role: 'Guru Fisika',
    subject: 'IPA',
    detail: 'Jabatan: Guru Fisika · Mata pelajaran Fisika',
  },
  {
    name: 'Nama Guru Contoh 5, S.Pd.',
    role: 'Guru Biologi',
    subject: 'IPA',
    detail: 'Jabatan: Guru Biologi · Mata pelajaran Biologi',
  },
  {
    name: 'Nama Guru Contoh 6, S.Pd., M.Hum.',
    role: 'Guru Sejarah',
    subject: 'IPS',
    detail: 'Jabatan: Guru Sejarah · Mata pelajaran Sejarah',
  },
  {
    name: 'Nama Guru Contoh 7, S.Pd.',
    role: 'Guru PJOK',
    subject: 'PJOK',
    detail: 'Jabatan: Guru PJOK · Mata pelajaran PJOK',
  },
  {
    name: 'Nama Guru Contoh 8, S.Kom.',
    role: 'Guru Informatika',
    subject: 'Informatika',
    detail: 'Jabatan: Guru Informatika · Mata pelajaran Informatika',
  },
]

export function ProfilePage() {
  useDocumentTitle(
    'Profil Sekolah',
    'Profil lengkap, sejarah, visi dan misi, sambutan pimpinan, identitas, serta struktur organisasi SMA Negeri 1 Parakansalak.',
  )

  const [activeStaffFilter, setActiveStaffFilter] = React.useState<string>('Semua')
  const [activeTeacherFilter, setActiveTeacherFilter] = React.useState<string>('Semua')

  const filteredStaff =
    activeStaffFilter === 'Semua'
      ? staffMembers
      : staffMembers.filter((s) => s.unit === activeStaffFilter)

  const filteredTeachers =
    activeTeacherFilter === 'Semua'
      ? teacherMembers
      : teacherMembers.filter((t) => t.subject === activeTeacherFilter)

  return (
    <div className="bg-canvas pb-14 sm:pb-20">
      {/* Full-Bleed Dark Editorial Banner (Mentok Sampai Ujung) */}
      <section className="relative overflow-hidden border-b border-line bg-[#14171a] pt-28 pb-12 sm:pt-32 sm:pb-16">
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
          <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-primary">
            Layanan &amp; Informasi Utama
          </p>
          <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Profil &amp; Identitas Sekolah
          </h1>
          <p className="mt-2.5 max-w-2xl text-sm text-white/80 sm:text-base">
            Visi, misi, sejarah, sambutan pimpinan, serta struktur organisasi {schoolInfo.name}.
          </p>
        </div>
      </section>

      <div className="mt-6 space-y-6 sm:mt-8 sm:space-y-8">
        {/* 1. Sejarah Singkat & Identitas Sekolah */}
        <section>
          <div className="editorial-container">
            <div className="rounded-[28px] border border-line bg-surface p-6 shadow-[var(--shadow-sm)] sm:rounded-[32px] sm:p-10 lg:p-12">
              <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
                <div className="space-y-4 lg:col-span-7">
                  <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">
                    Sejarah Singkat
                  </h2>
                  {schoolInfo.about.history.map((item, idx) => (
                    <p
                      key={idx}
                      className="text-[15px] leading-relaxed text-ink-secondary sm:text-base"
                    >
                      {item}
                    </p>
                  ))}
                </div>

                <div className="lg:col-span-5">
                  <div className="overflow-hidden rounded-2xl border border-line bg-canvas shadow-[var(--shadow-sm)]">
                    <img
                      src="/bg-sman.webp"
                      alt="Gedung utama sekolah"
                      loading="lazy"
                      className="aspect-[16/10] w-full object-cover"
                    />
                    <div className="border-t border-line bg-surface px-4 py-2.5 text-xs font-medium text-ink-secondary">
                      Gedung utama sekolah
                    </div>
                  </div>
                </div>
              </div>

              {/* Identitas Sekolah */}
              <div className="mt-10 space-y-4">
                <div className="flex items-center gap-2 text-secondary-dark">
                  <ShieldCheck className="h-5 w-5" />
                  <h3 className="font-display text-xl font-bold text-ink sm:text-2xl">
                    Identitas Sekolah
                  </h3>
                </div>
                <dl className="divide-y divide-line rounded-2xl border border-line bg-canvas">
                  {schoolInfo.identityItems.map((row) => (
                    <div
                      key={row.label}
                      className="flex flex-col justify-between gap-1 px-5 py-3.5 sm:flex-row sm:items-center"
                    >
                      <dt className="text-sm font-semibold text-ink">{row.label}</dt>
                      <dd className="text-sm text-ink-secondary sm:text-right">{row.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </section>

        {/* 2. DIPERTAHANKAN: Sambutan Kepala Sekolah */}
        <section>
          <div className="editorial-container">
            <div className="rounded-[28px] border border-line bg-surface p-6 shadow-[var(--shadow-sm)] sm:rounded-[32px] sm:p-10 lg:p-12">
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
                  <div className="space-y-4 rounded-[var(--radius-xl)] border border-line bg-canvas p-6 sm:p-8">
                    {schoolInfo.principal.message.map((paragraph, index) => (
                      <p
                        key={index}
                        className="text-[15px] leading-relaxed text-ink-secondary sm:text-base"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. DIPERTAHANKAN: Arah & Tujuan — Visi & Misi Sekolah */}
        <section>
          <div className="editorial-container">
            <div className="rounded-[28px] border border-line bg-surface p-6 shadow-[var(--shadow-sm)] sm:rounded-[32px] sm:p-10 lg:p-12">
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
                        <span className="text-[15px] leading-relaxed text-ink-secondary">
                          {mission}
                        </span>
                      </li>
                    ))}
                  </ul>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Struktur Organisasi / Struktur Staf Sekolah */}
        <section>
          <div className="editorial-container">
            <div className="rounded-[28px] border border-line bg-surface p-6 shadow-[var(--shadow-sm)] sm:rounded-[32px] sm:p-10 lg:p-12">
              <SectionHeading
                eyebrow="Struktur Organisasi"
                title="Struktur Staf Sekolah"
                subtitle="Foto, nama beserta gelar, dan jabatan contoh, menunggu data resmi sekolah."
                accent="green"
              />

              {/* Top Node: Kepala Sekolah */}
              <div className="mt-10 flex flex-col items-center">
                <div className="w-full max-w-[270px] rounded-2xl border-2 border-[#14171a] bg-[#14171a] p-4 text-center text-white shadow-[var(--shadow-md)]">
                  <PersonSilhouette label="Foto Kepala Sekolah" dark />
                  <h3 className="mt-3 font-display text-sm font-bold text-white">
                    Nama Kepala Sekolah Contoh, S.Pd., M.Pd.
                  </h3>
                  <p className="mt-0.5 text-xs font-bold text-primary">Kepala Sekolah</p>
                  <p className="mt-0.5 text-[11px] text-white/70">
                    Jabatan: Kepala SMAN 1 Parakansalak
                  </p>
                </div>

                {/* Org-Chart Connector Lines (Desktop) */}
                <div className="hidden w-full max-w-[82%] flex-col items-center lg:flex" aria-hidden="true">
                  <div className="h-6 w-px bg-ink/25" />
                  <div className="h-px w-full bg-ink/25" />
                  <div className="grid w-full grid-cols-5">
                    <div className="flex justify-center">
                      <div className="h-6 w-px bg-ink/25" />
                    </div>
                    <div className="flex justify-center">
                      <div className="h-6 w-px bg-ink/25" />
                    </div>
                    <div className="flex justify-center">
                      <div className="h-6 w-px bg-ink/25" />
                    </div>
                    <div className="flex justify-center">
                      <div className="h-6 w-px bg-ink/25" />
                    </div>
                    <div className="flex justify-center">
                      <div className="h-6 w-px bg-ink/25" />
                    </div>
                  </div>
                </div>

                {/* Second Level: 5 Leadership Roles */}
                <div className="mt-6 grid w-full grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-0 lg:grid-cols-5">
                  {orgMembers.map((member) => (
                    <div
                      key={member.name}
                      className="rounded-2xl border border-line bg-canvas p-3.5 text-center shadow-[var(--shadow-xs)]"
                    >
                      <PersonSilhouette label="Foto" />
                      <h4 className="mt-3 font-display text-xs font-bold text-ink">
                        {member.name}
                      </h4>
                      <p className="mt-0.5 text-[11px] font-bold text-secondary-dark">
                        {member.role}
                      </p>
                      <p className="mt-1 text-[10px] text-ink-muted">{member.note}</p>
                    </div>
                  ))}
                </div>

                <p className="mt-6 text-center text-xs text-ink-muted">
                  Staf Tata Usaha · Perpustakaan · Laboratorium · Keamanan &amp; Kebersihan —
                  daftar staf lengkap dikelola admin dari menu Profil Sekolah.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 5. Tenaga Kependidikan / Daftar Staff Sekolah */}
        <section>
          <div className="editorial-container">
            <div className="rounded-[28px] border border-line bg-surface p-6 shadow-[var(--shadow-sm)] sm:rounded-[32px] sm:p-10 lg:p-12">
              <SectionHeading
                eyebrow="Tenaga Kependidikan"
                title="Daftar Staff Sekolah"
                subtitle="Staff Tata Usaha, Perpustakaan, Laboratorium, Satpam, OB, dan unit lainnya. Foto, nama beserta gelar, dan jabatan contoh, menunggu data resmi."
                accent="green"
              />

              {/* Filter Pills */}
              <div className="mt-6 flex flex-wrap gap-2">
                {staffFilters.map((filter) => (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => setActiveStaffFilter(filter)}
                    className={cn(
                      'rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer',
                      activeStaffFilter === filter
                        ? 'border-primary bg-primary text-ink'
                        : 'border-line bg-canvas text-ink-secondary hover:border-ink/30 hover:text-ink',
                    )}
                  >
                    {filter}
                  </button>
                ))}
              </div>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {filteredStaff.map((staff) => (
                  <div
                    key={staff.name}
                    className="rounded-2xl border border-line bg-canvas p-4 shadow-[var(--shadow-xs)]"
                  >
                    <PersonSilhouette label="Foto staff" />
                    <h3 className="mt-3 font-display text-sm font-bold text-ink">{staff.name}</h3>
                    <p className="mt-0.5 text-xs font-bold text-secondary-dark">{staff.role}</p>
                    <p className="mt-1 text-[11px] text-ink-secondary">{staff.detail}</p>
                    <p className="mt-2 text-[10px] text-ink-muted">
                      Foto &amp; nama menunggu data resmi
                    </p>
                  </div>
                ))}
              </div>

              {filteredStaff.length === 0 && (
                <p className="mt-6 text-center text-sm text-ink-secondary">
                  Belum ada data contoh untuk unit {activeStaffFilter}.
                </p>
              )}

              <p className="mt-6 text-center text-xs text-ink-muted">
                Menampilkan {filteredStaff.length} staff contoh • Gunakan filter unit untuk melihat
                staff Tata Usaha, Perpustakaan, Laboratorium, Satpam, OB, dan lainnya.
              </p>
            </div>
          </div>
        </section>

        {/* 6. Guru & Tenaga Kependidikan / Daftar Guru per Mata Pelajaran */}
        <section>
          <div className="editorial-container">
            <div className="rounded-[28px] border border-line bg-surface p-6 shadow-[var(--shadow-sm)] sm:rounded-[32px] sm:p-10 lg:p-12">
              <SectionHeading
                eyebrow="Guru & Tenaga Kependidikan"
                title="Daftar Guru per Mata Pelajaran"
                accent="green"
              />

              {/* Subject Filter Pills */}
              <div className="mt-6 flex flex-wrap gap-2">
                {teacherFilters.map((filter) => (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => setActiveTeacherFilter(filter)}
                    className={cn(
                      'rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer',
                      activeTeacherFilter === filter
                        ? 'border-primary bg-primary text-ink'
                        : 'border-line bg-canvas text-ink-secondary hover:border-ink/30 hover:text-ink',
                    )}
                  >
                    {filter}
                  </button>
                ))}
              </div>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {filteredTeachers.map((teacher) => (
                  <div
                    key={teacher.name}
                    className="rounded-2xl border border-line bg-canvas p-4 shadow-[var(--shadow-xs)]"
                  >
                    <PersonSilhouette label="Foto guru" />
                    <h3 className="mt-3 font-display text-sm font-bold text-ink">
                      {teacher.name}
                    </h3>
                    <p className="mt-0.5 text-xs font-bold text-secondary-dark">{teacher.role}</p>
                    <p className="mt-1 text-[11px] text-ink-secondary">{teacher.detail}</p>
                    <p className="mt-2 text-[10px] text-ink-muted">
                      Foto &amp; nama menunggu data resmi
                    </p>
                  </div>
                ))}
              </div>

              <p className="mt-6 text-center text-xs text-ink-muted">
                Menampilkan {filteredTeachers.length} guru contoh • Gunakan filter mata pelajaran
                untuk melihat guru lain. Data dikelola admin dari menu Profil Sekolah.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
