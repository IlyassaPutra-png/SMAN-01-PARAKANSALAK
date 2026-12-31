import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import {
  ArrowRight,
  Award,
  BookOpen,
  CalendarDays,
  Compass,
  GraduationCap,
  Images,
  MapPin,
  Newspaper,
  PhoneCall,
  Users,
} from 'lucide-react'
import {
  Badge,
  Button,
  Card,
  CrestWatermark,
  DiagonalAccent,
  DotMatrix,
  SectionHeading,
} from '@/components/ui'
import { AchievementCard, EventCard, NewsCard } from '@/components/cards'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { schoolInfo, schoolStatistics } from '@/data/school'
import { newsArticles } from '@/data/news'
import { achievements } from '@/data/achievements'
import { galleryItems } from '@/data/gallery'
import { schoolEvents } from '@/data/events'

export function HomePage() {
  useDocumentTitle(
    `${schoolInfo.name} — ${schoolInfo.motto}`,
    'Portal resmi SMA Negeri 1 Parakansalak, Kabupaten Sukabumi, Jawa Barat.',
  )

  const publishedNews = newsArticles.filter((n) => n.status === 'published')
  const featuredNews = publishedNews.find((n) => n.featured) ?? publishedNews[0]
  const secondaryNews = publishedNews.filter((n) => n.id !== featuredNews?.id).slice(0, 3)
  const topAchievements = achievements.slice(0, 3)
  const previewGallery = galleryItems.slice(0, 5)
  const upcomingEvents = schoolEvents.slice(0, 3)

  return (
    <div>
      {/* C. Full-Scale Campus Editorial Hero with /bg-sman.webp */}
      <section className="relative flex min-h-[700px] lg:min-h-[780px] items-center overflow-hidden border-b border-line bg-forest-deep pt-24 sm:pt-28">
        {/* Authentic Campus Building Background */}
        <img
          src="/bg-sman.webp"
          alt="Gedung Utama SMA Negeri 1 Parakansalak"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />

        {/* Uniform Dark Forest Scrim for High Contrast while keeping building clear */}
        <div
          className="absolute inset-0 bg-[#101812]/74"
          aria-hidden="true"
        />

        {/* Subtle Architectural Grid Lines */}
        <div
          className="pointer-events-none absolute inset-0 opacity-15"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(255,255,255,0.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.16) 1px, transparent 1px)',
            backgroundSize: '72px 72px',
          }}
          aria-hidden="true"
        />

        <div className="editorial-container relative z-10 py-16 sm:py-20 lg:py-24">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Editorial Typography */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="space-y-6 lg:col-span-7"
            >
              {/* Solid Pastel-Yellow Pill with Dark Ink for 100% Readability */}
              <div className="inline-flex flex-wrap items-center gap-2.5 rounded-full bg-primary-light px-4 py-1.5 shadow-[var(--shadow-sm)]">
                <span className="h-2.5 w-2.5 rounded-full bg-secondary" />
                <span className="text-xs font-extrabold uppercase tracking-[0.12em] text-ink">
                  {schoolInfo.motto}
                </span>
                <span className="text-ink/35">•</span>
                <span className="text-xs font-semibold text-ink-secondary">
                  Kabupaten Sukabumi
                </span>
              </div>

              <h1 className="font-display text-4xl font-extrabold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-[64px]">
                Menumbuhkan Generasi{' '}
                <span className="inline-block rounded-[var(--radius-md)] bg-primary px-3 py-0.5 text-ink">
                  Cerdas & Berkarakter
                </span>{' '}
                yang Berdaya Saing.
              </h1>

              <p className="max-w-2xl text-base leading-relaxed text-white/95 sm:text-lg lg:text-[19px]">
                {schoolInfo.hero.subheadline}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Button to="/akademik" variant="primary" size="lg" className="h-13 px-7 text-base">
                  <span>Jelajahi Sekolah</span>
                  <ArrowRight className="h-4 w-4" />
                </Button>
                <Button
                  to="/profil"
                  variant="outline"
                  size="lg"
                  className="h-13 border-white bg-surface px-7 text-base text-ink hover:bg-primary-soft"
                >
                  <span>Profil Sekolah</span>
                </Button>
              </div>
            </motion.div>

            {/* Right Sleek Editorial Identity Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.12 }}
              className="lg:col-span-5 lg:flex lg:justify-end"
            >
              <div className="w-full max-w-md rounded-3xl border border-white/60 bg-white/95 p-6 text-ink shadow-[0_20px_50px_rgba(16,24,18,0.28)] backdrop-blur-xl sm:p-7">
                <div className="flex items-center gap-4 border-b border-line pb-5">
                  <img
                    src={schoolInfo.logoPath}
                    alt={`Logo ${schoolInfo.name}`}
                    className="h-16 w-16 rounded-2xl border border-line bg-white p-1 object-contain shadow-[var(--shadow-xs)]"
                  />
                  <div>
                    <Badge variant="green" size="sm">
                      Portal Resmi Sekolah
                    </Badge>
                    <h2 className="mt-1.5 font-display text-xl font-extrabold text-ink">
                      {schoolInfo.name}
                    </h2>
                    <p className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-ink-secondary">
                      <MapPin className="h-3.5 w-3.5 text-secondary" />
                      {schoolInfo.locationShort}
                    </p>
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-3.5">
                  <Link
                    to="/ppdb"
                    className="group flex flex-col justify-between rounded-2xl border border-primary/50 bg-primary-soft p-4 transition-all hover:-translate-y-0.5 hover:border-primary hover:shadow-[var(--shadow-sm)]"
                  >
                    <span className="text-[11px] font-bold uppercase tracking-wider text-ink-secondary">
                      Penerimaan
                    </span>
                    <div className="mt-3 flex items-center justify-between gap-2">
                      <span className="font-display text-sm font-extrabold text-ink">
                        SPMB / PPDB
                      </span>
                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary text-ink transition-transform group-hover:translate-x-0.5">
                        <ArrowRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </Link>

                  <Link
                    to="/berita"
                    className="group flex flex-col justify-between rounded-2xl border border-secondary/25 bg-secondary-light p-4 transition-all hover:-translate-y-0.5 hover:border-secondary hover:shadow-[var(--shadow-sm)]"
                  >
                    <span className="text-[11px] font-bold uppercase tracking-wider text-secondary-dark">
                      Publikasi
                    </span>
                    <div className="mt-3 flex items-center justify-between gap-2">
                      <span className="font-display text-sm font-extrabold text-ink">
                        Berita Baru
                      </span>
                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-secondary text-white transition-transform group-hover:translate-x-0.5">
                        <ArrowRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </Link>
                </div>

                <div className="mt-4 flex items-center justify-between rounded-2xl bg-surface-muted px-4 py-2.5 text-xs text-ink-secondary">
                  <span>Foto: Gedung Utama Sekolah</span>
                  <Link to="/galeri" className="font-bold text-secondary-dark hover:underline">
                    Galeri →
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* D. Quick Access Section — Warm Translucent Pastel Yellow Background */}
      <section className="relative overflow-hidden bg-pastel-yellow-soft py-16 sm:py-20 lg:py-24">
        <DotMatrix className="pointer-events-none absolute right-8 top-10 h-32 w-32 text-primary-dark opacity-45 hidden lg:block" />
        <div className="editorial-container relative z-10">
          <SectionHeading
            eyebrow="Akses Cepat"
            title="Jelajahi Layanan & Informasi Utama"
            subtitle="Navigasi terstruktur menuju informasi kelembagaan, kegiatan akademik, dan publikasi sekolah."
          />

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-12">
            {/* 01 Large Featured Tile: Profil */}
            <Link
              to="/profil"
              className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-primary/50 bg-primary-soft p-7 shadow-[var(--shadow-sm)] transition-all hover:-translate-y-1 hover:border-primary hover:shadow-[var(--shadow-lg)] md:col-span-5"
            >
              <CrestWatermark className="absolute -right-8 -bottom-8 h-48 w-48 text-primary-dark" />
              <div className="relative z-10 space-y-3.5">
                <div className="flex items-center justify-between">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-ink shadow-[var(--shadow-xs)]">
                    <Compass className="h-6 w-6" />
                  </div>
                  <span className="rounded-full bg-white/80 px-3 py-1 font-display text-xs font-extrabold tracking-widest text-ink">
                    01
                  </span>
                </div>
                <h3 className="font-display text-2xl font-bold text-ink">
                  Profil & Identitas Sekolah
                </h3>
                <p className="text-[15px] leading-relaxed text-ink-secondary">
                  Mengenal sejarah, visi, misi, sambutan pimpinan, dan struktur organisasi SMAN 1
                  Parakansalak.
                </p>
              </div>
              <div className="relative z-10 mt-7 flex items-center justify-between">
                <span className="text-sm font-bold text-ink">Buka Profil</span>
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-ink shadow-[var(--shadow-xs)] transition-transform group-hover:translate-x-1">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </Link>

            {/* 02 Medium Tile: Akademik */}
            <Link
              to="/akademik"
              className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-secondary/30 bg-secondary-light p-7 shadow-[var(--shadow-sm)] transition-all hover:-translate-y-1 hover:border-secondary hover:shadow-[var(--shadow-lg)] md:col-span-4"
            >
              <DiagonalAccent className="absolute right-0 bottom-0 h-32 w-32 text-secondary" />
              <div className="relative z-10 space-y-3.5">
                <div className="flex items-center justify-between">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-secondary text-white shadow-[var(--shadow-xs)]">
                    <BookOpen className="h-6 w-6" />
                  </div>
                  <span className="rounded-full bg-white/80 px-3 py-1 font-display text-xs font-extrabold tracking-widest text-secondary-dark">
                    02
                  </span>
                </div>
                <h3 className="font-display text-2xl font-bold text-ink">Informasi Akademik</h3>
                <p className="text-[15px] leading-relaxed text-ink-secondary">
                  Program pembelajaran Kurikulum Merdeka, fasilitas, dan kalender pendidikan.
                </p>
              </div>
              <div className="relative z-10 mt-7 flex items-center justify-between">
                <span className="text-sm font-bold text-secondary-dark">Lihat Akademik</span>
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-secondary-dark shadow-[var(--shadow-xs)] transition-transform group-hover:translate-x-1">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </Link>

            {/* 03 & 04 Stacked Compact Tiles */}
            <div className="grid grid-cols-1 gap-5 md:col-span-3">
              <Link
                to="/prestasi"
                className="group relative flex items-center justify-between gap-3 overflow-hidden rounded-2xl border border-line bg-surface p-5 shadow-[var(--shadow-sm)] transition-all hover:-translate-y-0.5 hover:border-primary hover:shadow-[var(--shadow-md)]"
              >
                <div className="flex items-center gap-3.5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary-light text-ink">
                    <Award className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-ink-muted">
                      03 • Apresiasi
                    </span>
                    <h3 className="font-display text-lg font-bold text-ink">Prestasi</h3>
                  </div>
                </div>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-surface-muted text-ink transition-colors group-hover:bg-primary">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </Link>

              <Link
                to="/berita"
                className="group relative flex items-center justify-between gap-3 overflow-hidden rounded-2xl border border-line bg-surface p-5 shadow-[var(--shadow-sm)] transition-all hover:-translate-y-0.5 hover:border-secondary hover:shadow-[var(--shadow-md)]"
              >
                <div className="flex items-center gap-3.5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-secondary-light text-secondary-dark">
                    <Newspaper className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-ink-muted">
                      04 • Publikasi
                    </span>
                    <h3 className="font-display text-lg font-bold text-ink">Berita Sekolah</h3>
                  </div>
                </div>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-surface-muted text-ink transition-colors group-hover:bg-secondary group-hover:text-white">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </Link>
            </div>

            {/* Bottom Row: 05, 06, 07 */}
            <Link
              to="/ekstrakurikuler"
              className="group flex items-center justify-between rounded-2xl border border-line bg-surface p-5 shadow-[var(--shadow-sm)] transition-all hover:-translate-y-0.5 hover:border-secondary/60 hover:shadow-[var(--shadow-md)] md:col-span-4"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary-soft text-secondary-dark">
                  <Users className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-ink">Ekstrakurikuler</h3>
                  <p className="text-xs text-ink-secondary">
                    Pramuka, Paskibra, KIR, Seni & Olahraga
                  </p>
                </div>
              </div>
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-surface-muted text-ink-secondary transition-colors group-hover:bg-primary group-hover:text-ink">
                <ArrowRight className="h-4 w-4" />
              </span>
            </Link>

            <Link
              to="/galeri"
              className="group flex items-center justify-between rounded-2xl border border-line bg-surface p-5 shadow-[var(--shadow-sm)] transition-all hover:-translate-y-0.5 hover:border-secondary/60 hover:shadow-[var(--shadow-md)] md:col-span-4"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary-soft text-secondary-dark">
                  <Images className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-ink">Galeri Dokumentasi</h3>
                  <p className="text-xs text-ink-secondary">Arsip visual kegiatan & fasilitas</p>
                </div>
              </div>
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-surface-muted text-ink-secondary transition-colors group-hover:bg-primary group-hover:text-ink">
                <ArrowRight className="h-4 w-4" />
              </span>
            </Link>

            <Link
              to="/kontak"
              className="group flex items-center justify-between rounded-2xl border border-line bg-surface p-5 shadow-[var(--shadow-sm)] transition-all hover:-translate-y-0.5 hover:border-secondary/60 hover:shadow-[var(--shadow-md)] md:col-span-4"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary-soft text-secondary-dark">
                  <PhoneCall className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-ink">Hubungi Kami</h3>
                  <p className="text-xs text-ink-secondary">Alamat, peta lokasi, & layanan pesan</p>
                </div>
              </div>
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-surface-muted text-ink-secondary transition-colors group-hover:bg-primary group-hover:text-ink">
                <ArrowRight className="h-4 w-4" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* E. About the School — Warm Translucent Pastel Yellow Band */}
      <section className="relative overflow-hidden border-y border-line bg-pastel-yellow editorial-grid-pattern py-16 sm:py-20 lg:py-24">
        <div className="editorial-container grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="relative">
              {/* Architectural yellow offset backdrop */}
              <div
                className="absolute -bottom-3.5 -left-3.5 hidden h-full w-full rounded-[var(--radius-xl)] bg-primary sm:block"
                aria-hidden="true"
              />
              <Card className="relative overflow-hidden bg-surface p-0">
                <div className="relative aspect-[16/10] overflow-hidden bg-surface-muted">
                  <img
                    src="/bg-sman.webp"
                    alt="Gedung SMA Negeri 1 Parakansalak"
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-[#111913]/45" />
                  <div className="absolute bottom-3.5 left-4 right-4 flex items-center gap-3 text-white">
                    <img
                      src={schoolInfo.logoPath}
                      alt={`Logo resmi ${schoolInfo.name}`}
                      className="h-12 w-12 rounded-[var(--radius-md)] border border-white/40 bg-white p-0.5 object-contain"
                    />
                    <div>
                      <p className="font-display text-sm font-bold text-white">{schoolInfo.name}</p>
                      <span className="inline-block rounded bg-primary px-2 py-0.5 text-[10px] font-extrabold text-ink">
                        {schoolInfo.motto}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="p-6 sm:p-7 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-secondary-dark">
                      Visi Sekolah (Ilustratif)
                    </span>
                    <Badge variant="green" size="sm">
                      Identitas Resmi
                    </Badge>
                  </div>
                  <blockquote className="border-l-4 border-primary bg-primary-soft px-4 py-3.5 text-sm italic leading-relaxed text-ink rounded-r-[var(--radius-md)]">
                    “{schoolInfo.about.vision}”
                  </blockquote>
                </div>
              </Card>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-surface px-3.5 py-1 border border-line">
              <span className="h-2 w-2 rounded-full bg-secondary" />
              <span className="text-eyebrow text-secondary-dark">Tentang Sekolah</span>
            </div>
            <h2 className="text-h2">{schoolInfo.about.title}</h2>
            <p className="text-base leading-relaxed text-ink-secondary sm:text-[17px]">
              {schoolInfo.about.summary}
            </p>
            <p className="text-[15px] leading-relaxed text-ink-secondary">
              {schoolInfo.about.history[0]}
            </p>

            <div className="grid grid-cols-1 gap-4 pt-2 sm:grid-cols-2">
              {schoolInfo.about.missions.slice(0, 2).map((mission, idx) => (
                <Card
                  key={idx}
                  tone="default"
                  accent={idx === 0 ? 'left-yellow' : 'left-green'}
                  className="p-5 text-sm leading-relaxed text-ink-secondary"
                >
                  <span className="mb-1.5 block font-display text-xs font-extrabold uppercase tracking-wider text-ink">
                    Misi 0{idx + 1}
                  </span>
                  {mission}
                </Card>
              ))}
            </div>

            <div className="pt-2">
              <Button to="/profil" variant="secondary" size="lg">
                <span>Pelajari Profil Lengkap</span>
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* F. School Statistics (Deep Forest Contrast Band) */}
      <section className="bg-canvas py-16 sm:py-20">
        <div className="editorial-container">
          <div className="relative overflow-hidden rounded-[var(--radius-xl)] border border-line bg-forest-deep px-6 py-12 text-white shadow-[var(--shadow-lg)] sm:px-12 sm:py-14">
            <CrestWatermark className="absolute -right-12 -top-12 h-80 w-80 text-primary" />
            <div className="relative z-10 flex flex-col justify-between gap-4 border-b border-white/15 pb-7 sm:flex-row sm:items-end">
              <div>
                <span className="inline-block rounded bg-primary px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-ink">
                  Sekilas Angka Sekolah
                </span>
                <h2 className="mt-3 font-display text-2xl font-bold text-white sm:text-4xl">
                  Gambaran Ekosistem Pendidikan
                </h2>
              </div>
              <Badge
                variant="outline"
                className="border-white/30 bg-white/10 text-white self-start sm:self-auto"
              >
                Data ilustratif • menunggu sinkronisasi Dapodik
              </Badge>
            </div>

            <div className="relative z-10 mt-10 grid grid-cols-2 gap-8 lg:grid-cols-4">
              {schoolStatistics.map((stat, idx) => (
                <div
                  key={stat.id}
                  className={
                    idx % 2 === 0
                      ? 'space-y-2 border-l-4 border-primary pl-5'
                      : 'space-y-2 border-l-4 border-secondary pl-5'
                  }
                >
                  <p className="font-display text-4xl font-extrabold text-primary sm:text-5xl">
                    {stat.value}
                  </p>
                  <p className="font-display text-base font-semibold text-white sm:text-lg">
                    {stat.label}
                  </p>
                  <p className="text-xs text-white/75">{stat.note}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* G. Latest News */}
      <section className="bg-pastel-yellow-soft py-16 sm:py-20 lg:py-24">
        <div className="editorial-container">
          <SectionHeading
            eyebrow="Kabar Sekolah"
            title="Berita & Informasi Terbaru"
            subtitle="Liputan kegiatan pembelajaran, agenda kesiswaan, dan pengumuman resmi sekolah."
            action={
              <Button to="/berita" variant="outline" size="md">
                <span>Lihat Semua Berita</span>
                <ArrowRight className="h-4 w-4" />
              </Button>
            }
          />

          <div className="mt-10 space-y-6">
            {featuredNews && <NewsCard article={featuredNews} variant="featured" />}

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {secondaryNews.map((article) => (
                <NewsCard key={article.id} article={article} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* H. School Achievements — Warm Translucent Pastel Yellow */}
      <section className="relative overflow-hidden border-y border-line bg-pastel-yellow py-16 sm:py-20 lg:py-24">
        <DotMatrix className="pointer-events-none absolute left-8 bottom-8 h-32 w-32 text-secondary opacity-35 hidden lg:block" />
        <div className="editorial-container relative z-10">
          <SectionHeading
            eyebrow="Rekam Jejak"
            title="Prestasi Siswa & Sekolah"
            subtitle="Apresiasi atas dedikasi peserta didik dalam bidang akademik, sains, olahraga, seni, dan kepemimpinan."
            accent="green"
            action={
              <Button to="/prestasi" variant="secondary" size="md">
                <span>Semua Prestasi</span>
                <ArrowRight className="h-4 w-4" />
              </Button>
            }
          />

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {topAchievements.map((item) => (
              <AchievementCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      </section>

      {/* I. School Gallery Preview */}
      <section className="bg-canvas py-16 sm:py-20 lg:py-24">
        <div className="editorial-container">
          <SectionHeading
            eyebrow="Dokumentasi Visual"
            title="Galeri Aktivitas & Lingkungan"
            subtitle="Potret suasana pembelajaran, fasilitas, dan kegiatan peserta didik."
            action={
              <Button to="/galeri" variant="outline" size="md">
                <span>Buka Galeri Lengkap</span>
                <ArrowRight className="h-4 w-4" />
              </Button>
            }
          />

          <div className="mt-10 grid grid-cols-2 gap-5 lg:grid-cols-4">
            {previewGallery.map((item, idx) => (
              <Link
                key={item.id}
                to="/galeri"
                className={
                  idx === 0
                    ? 'group relative col-span-2 row-span-2 overflow-hidden rounded-[var(--radius-xl)] border border-line bg-surface-muted shadow-[var(--shadow-sm)]'
                    : 'group relative overflow-hidden rounded-[var(--radius-xl)] border border-line bg-surface-muted shadow-[var(--shadow-sm)]'
                }
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className={
                    idx === 0
                      ? 'h-full min-h-[280px] w-full object-cover transition-transform duration-500 group-hover:scale-105'
                      : 'aspect-[4/3] h-full w-full object-cover transition-transform duration-500 group-hover:scale-105'
                  }
                />
                <div className="absolute inset-x-0 bottom-0 bg-[#111913]/85 px-4 py-3.5 text-white">
                  <span className="inline-block rounded bg-primary px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-ink">
                    {item.category}
                  </span>
                  <p className="mt-1.5 font-display text-sm font-bold leading-snug text-white line-clamp-2">
                    {item.title}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* J. Upcoming Events + K. PPDB/SPMB Highlight */}
      <section className="border-t border-line bg-pastel-yellow-soft py-16 sm:py-20 lg:py-24">
        <div className="editorial-container grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Upcoming Events */}
          <div className="space-y-6 lg:col-span-7">
            <div className="flex items-end justify-between gap-4">
              <div>
                <span className="text-eyebrow text-secondary-dark">Agenda Mendatang</span>
                <h2 className="text-h2 mt-1">Kalender Kegiatan</h2>
              </div>
              <Link
                to="/kalender-akademik"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-secondary-dark hover:underline"
              >
                <CalendarDays className="h-4 w-4" />
                <span>Lihat Kalender</span>
              </Link>
            </div>

            <div className="space-y-4">
              {upcomingEvents.map((event) => (
                <EventCard key={event.id} event={event} />
              ))}
            </div>
          </div>

          {/* K. PPDB / SPMB Highlight */}
          <div className="lg:col-span-5">
            <Card
              tone="soft-yellow"
              accent="top-green"
              className="relative flex h-full flex-col justify-between overflow-hidden p-7 sm:p-8"
            >
              <CrestWatermark className="absolute -bottom-10 -right-10 h-56 w-56 text-primary-dark" />
              <div className="relative z-10 space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <Badge variant="dark" size="md">
                    <GraduationCap className="h-3.5 w-3.5 text-primary" />
                    SPMB / PPDB
                  </Badge>
                  <span className="text-xs font-semibold text-ink-secondary">
                    Informasi Penerimaan
                  </span>
                </div>

                <h2 className="font-display text-2xl font-extrabold leading-tight text-ink sm:text-3xl">
                  Penerimaan Murid Baru SMA Negeri 1 Parakansalak
                </h2>

                <p className="text-[15px] leading-relaxed text-ink-secondary">
                  Ketahui jalur penerimaan, daftar dokumen persyaratan umum, serta alur pendaftaran
                  SPMB / PPDB Provinsi Jawa Barat.
                </p>

                <div className="rounded-[var(--radius-lg)] border border-primary/50 bg-surface p-4 text-xs leading-relaxed text-ink-secondary">
                  <strong className="text-ink">Catatan:</strong> Jadwal pendaftaran resmi belum
                  dibuka atau menunggu edaran resmi Dinas Pendidikan Provinsi Jawa Barat.
                </div>

                <ul className="space-y-2.5 text-sm font-medium text-ink">
                  <li className="flex items-center gap-2.5">
                    <span className="h-2 w-2 rounded-full bg-secondary" />
                    Jalur Domisili / Zonasi, Afirmasi, Mutasi, & Prestasi
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="h-2 w-2 rounded-full bg-secondary" />
                    Panduan dokumen & pertanyaan umum (FAQ)
                  </li>
                </ul>
              </div>

              <div className="relative z-10 mt-8">
                <Button to="/ppdb" variant="dark" size="lg" className="w-full">
                  <span>Lihat Informasi Lengkap SPMB / PPDB</span>
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </section>
    </div>
  )
}
