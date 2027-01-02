import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import {
  Award,
  BookOpen,
  CalendarDays,
  Compass,
  GraduationCap,
  Images,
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

  const alumniHighlights = [
    {
      id: 'alumni-1',
      name: 'Nama Alumni Contoh, S.E.',
      role: 'Pengusaha',
      year: 'Lulusan 2012',
      quote: 'Disiplin dan keberanian mencoba hal baru saya dapatkan dari sekolah ini.',
    },
    {
      id: 'alumni-2',
      name: 'Nama Alumni Contoh, S.Ked.',
      role: 'Dokter',
      year: 'Lulusan 2014',
      quote: 'Guru-gurunya mendorong kami berani bermimpi besar.',
    },
    {
      id: 'alumni-3',
      name: 'Nama Alumni Contoh, S.Pd., M.Pd.',
      role: 'Dosen',
      year: 'Lulusan 2010',
      quote: 'Sekolah ini tempat saya belajar mencintai ilmu.',
    },
    {
      id: 'alumni-4',
      name: 'Nama Alumni Contoh, S.T.',
      role: 'Insinyur / PNS',
      year: 'Lulusan 2018',
      quote: 'Fondasi karakter dari Parakansalak terasa sampai sekarang.',
    },
  ]

  return (
    <div className="bg-canvas pb-14 sm:pb-20 space-y-6 sm:space-y-8">
      {/* C. Dark Charcoal & Slate Editorial Hero (Full-Bleed Edge-to-Edge) */}
      <section className="relative flex min-h-[640px] lg:min-h-[700px] items-end overflow-hidden border-b border-line bg-[#14171a] pt-24 sm:pt-28">
        {/* Authentic Campus Building Background (Softly Blurred) */}
        <img
          src="/bg-sman.webp"
          alt="Gedung Utama SMA Negeri 1 Parakansalak"
          className="absolute inset-0 h-full w-full scale-[1.03] object-cover object-center blur-[2.5px]"
        />

        {/* Dark Charcoal / Slate Gray Gradient Scrim */}
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#111316]/90 via-[#16191d]/84 to-[#111316]/80 lg:bg-gradient-to-r lg:from-[#111316]/95 lg:via-[#171a1e]/84 lg:via-52% lg:to-[#171a1e]/35"
          aria-hidden="true"
        />

        {/* Subtle Architectural Grid Lines */}
        <div
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)',
            backgroundSize: '72px 72px',
          }}
          aria-hidden="true"
        />

        {/* Oversized Editorial Watermark Typography Behind BAs */}
        <div
          className="pointer-events-none absolute -right-6 bottom-12 hidden select-none font-display text-[150px] font-black leading-none tracking-tighter text-white/[0.035] lg:block xl:text-[185px]"
          aria-hidden="true"
        >
          SMANSA
        </div>

        <div className="editorial-container relative z-10 w-full">
          <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12 lg:grid-rows-[auto_auto] lg:gap-x-4 lg:gap-y-0">
            {/* Left Editorial Headline (Mobile Row 1, Desktop Top-Left) */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="space-y-6 pt-6 lg:col-span-6 lg:col-start-1 lg:row-start-1 lg:pb-6 lg:pt-10"
            >
              <div className="flex items-center gap-3">
                <span className="h-2 w-2 rotate-45 bg-primary" />
                <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-primary">
                  {schoolInfo.motto} / Sukabumi
                </p>
                <span className="hidden h-px w-14 bg-gradient-to-r from-primary/70 to-transparent sm:inline-block" />
              </div>

              <h1 className="font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[54px] xl:text-[60px]">
                Menumbuhkan{' '}
                <span className="text-primary">Generasi Cerdas &amp; Berkarakter</span>{' '}
                yang Berdaya Saing.
              </h1>
            </motion.div>

            {/* Right Large Brand Ambassadors with 3D Architectural Editorial Stage (Mobile Row 2, Desktop Right Span-2) */}
            <div className="relative flex items-end justify-center self-end pt-2 lg:col-span-6 lg:col-start-7 lg:row-span-2 lg:row-start-1 lg:justify-end lg:pt-0">
              {/* 3D Isometric & Layered Architectural Composition (Anti-AI-Slop) */}
              <div
                className="pointer-events-none absolute bottom-0 left-1/2 h-[340px] w-[310px] -translate-x-1/2 [perspective:1100px] sm:h-[430px] sm:w-[410px] lg:left-auto lg:right-2 lg:translate-x-0 lg:h-[500px] lg:w-[470px]"
                aria-hidden="true"
              >
                {/* 1. 3D Extruded Matte Forest-Slate Monolith Panel */}
                <div
                  className="absolute inset-x-6 bottom-0 top-10 rounded-tl-[40px] rounded-tr-2xl border border-white/15 border-b-[6px] border-r-[6px] border-b-[#0b120e] border-r-[#0b120e] bg-[#1a261f]"
                  style={{ transform: 'rotateY(-10deg) rotateX(2deg)' }}
                >
                  {/* Crisp Diagonal Architectural Hatch */}
                  <div
                    className="absolute inset-0 rounded-tl-[39px] opacity-20"
                    style={{
                      backgroundImage:
                        'repeating-linear-gradient(-45deg, transparent, transparent 14px, rgba(255,255,255,0.06) 14px, rgba(255,255,255,0.06) 15px)',
                    }}
                  />
                </div>

                {/* 2. Tactile 3D Sunlit Yellow Stepped Block (Visible Left Edge of Monolith) */}
                <div className="absolute -left-5 top-16 h-24 w-16 rounded-2xl bg-primary shadow-[5px_5px_0px_#b38c00] sm:-left-7 sm:top-20 sm:h-28 sm:w-20">
                  <div className="absolute inset-2 rounded-xl border border-[#14171a]/15" />
                </div>

                {/* 3. Tactile 3D Forest Green Stepped Plinth (Visible Right Edge of Monolith) */}
                <div className="absolute -right-2 bottom-8 h-24 w-24 rounded-2xl bg-secondary shadow-[5px_5px_0px_#015c1f] sm:-right-3 sm:bottom-10 sm:h-28 sm:w-28" />
              </div>

              {/* Tightly Coupled Student Duo + Orbiting 3D Education Assets Behind Humans */}
              <div className="relative flex items-end justify-center">
                {/* Orbiting Assets Layer (z-[5] sits in front of backdrop monolith, behind BA cutouts z-10/z-20) */}
                <div
                  className="hero-orbit pointer-events-none absolute inset-0 z-[5]"
                  aria-hidden="true"
                >
                  {/* Subtle Dashed Elliptical Orbit Track */}
                  <svg
                    viewBox="0 0 520 590"
                    preserveAspectRatio="none"
                    className="absolute inset-0 h-full w-full"
                  >
                    <ellipse
                      className="hero-orbit-track"
                      cx="55%"
                      cy="45%"
                      fill="none"
                      stroke="rgba(255, 255, 255, 0.22)"
                      strokeWidth="1.25"
                      strokeDasharray="3 7"
                    />
                  </svg>

                  {/* 1. Floating 3D Isometric Pencil */}
                  <span
                    className="hero-orbit-object absolute left-0 top-0 flex h-16 w-16 items-center justify-center sm:h-20 sm:w-20 lg:h-24 lg:w-24"
                    style={{ '--orbit-start': '0%' } as React.CSSProperties}
                  >
                    <svg
                      viewBox="0 0 96 96"
                      className="block h-full w-full drop-shadow-[0_10px_16px_rgba(0,0,0,0.34)]"
                      fill="none"
                    >
                      <polygon points="66,14 82,30 75,37 59,21" fill="#F4F1E4" />
                      <polygon points="59,21 75,37 70,42 54,26" fill="#019833" />
                      <polygon points="54,26 70,42 36,76 20,60" fill="#FFCC00" />
                      <polygon points="62,34 70,42 36,76 28,68" fill="#E0B000" />
                      <polygon points="20,60 36,76 16,80" fill="#F4F1E4" />
                      <polygon points="20,73 23,78 16,80" fill="#1a261f" />
                    </svg>
                  </span>

                  {/* 2. Floating 3D Science Atom */}
                  <span
                    className="hero-orbit-object absolute left-0 top-0 flex h-16 w-16 items-center justify-center sm:h-20 sm:w-20 lg:h-24 lg:w-24"
                    style={{ '--orbit-start': '14.2857%' } as React.CSSProperties}
                  >
                    <svg
                      viewBox="0 0 100 100"
                      className="block h-full w-full drop-shadow-[0_10px_16px_rgba(0,0,0,0.32)]"
                      fill="none"
                    >
                      <ellipse cx="50" cy="50" rx="34" ry="13" transform="rotate(30 50 50)" stroke="#F4F1E4" strokeWidth="3.5" />
                      <ellipse cx="50" cy="50" rx="34" ry="13" transform="rotate(-30 50 50)" stroke="#FFCC00" strokeWidth="3.5" />
                      <ellipse cx="50" cy="50" rx="34" ry="13" transform="rotate(90 50 50)" stroke="#019833" strokeWidth="3.5" />
                      <circle cx="50" cy="50" r="7" fill="#FFCC00" />
                      <circle cx="21" cy="34" r="3.5" fill="#F4F1E4" />
                      <circle cx="79" cy="34" r="3.5" fill="#019833" />
                      <circle cx="50" cy="84" r="3.5" fill="#FFCC00" />
                    </svg>
                  </span>

                  {/* 3. Floating 3D Isometric Graduation Cap */}
                  <span
                    className="hero-orbit-object absolute left-0 top-0 flex h-16 w-16 items-center justify-center sm:h-20 sm:w-20 lg:h-24 lg:w-24"
                    style={{ '--orbit-start': '28.5714%' } as React.CSSProperties}
                  >
                    <svg
                      viewBox="0 0 120 120"
                      className="block h-full w-full drop-shadow-[0_12px_18px_rgba(0,0,0,0.38)]"
                      fill="none"
                    >
                      <path d="M34 56 L60 70 L86 56 L86 73 C86 79 74 85 60 85 C46 85 34 79 34 73 Z" fill="#019833" />
                      <path d="M34 56 L60 70 L60 85 C46 85 34 79 34 73 Z" fill="#017a29" />
                      <polygon points="60,24 106,46 60,68 14,46" fill="#F4F1E4" />
                      <polygon points="60,24 106,46 60,68" fill="#E6E1CE" />
                      <polyline
                        points="60,24 106,46 60,68 14,46 60,24"
                        stroke="#14171a"
                        strokeOpacity="0.22"
                        strokeWidth="1.5"
                      />
                      <circle cx="60" cy="46" r="3.5" fill="#FFCC00" />
                      <path d="M60 46 L88 58 L88 76" stroke="#FFCC00" strokeWidth="2.5" strokeLinecap="round" />
                      <polygon points="84,76 92,76 94,88 82,88" fill="#FFCC00" />
                    </svg>
                  </span>

                  {/* 4. Floating 3D Set-Square Ruler */}
                  <span
                    className="hero-orbit-object absolute left-0 top-0 flex h-16 w-16 items-center justify-center sm:h-20 sm:w-20 lg:h-24 lg:w-24"
                    style={{ '--orbit-start': '42.8571%' } as React.CSSProperties}
                  >
                    <svg
                      viewBox="0 0 100 100"
                      className="block h-full w-full drop-shadow-[0_10px_16px_rgba(0,0,0,0.34)]"
                      fill="none"
                    >
                      <polygon points="18,16 86,84 18,84" fill="#F4F1E4" />
                      <polygon points="18,16 24,22 24,84 18,84" fill="#D9D3BC" />
                      <polygon points="32,46 56,70 32,70" fill="#1a261f" />
                      <line x1="25" y1="36" x2="31" y2="36" stroke="#019833" strokeWidth="2.5" strokeLinecap="round" />
                      <line x1="25" y1="48" x2="29" y2="48" stroke="#019833" strokeWidth="2.5" strokeLinecap="round" />
                      <line x1="25" y1="60" x2="31" y2="60" stroke="#019833" strokeWidth="2.5" strokeLinecap="round" />
                      <line x1="25" y1="72" x2="29" y2="72" stroke="#019833" strokeWidth="2.5" strokeLinecap="round" />
                    </svg>
                  </span>

                  {/* 5. Floating 3D Isometric Globe */}
                  <span
                    className="hero-orbit-object absolute left-0 top-0 flex h-16 w-16 items-center justify-center sm:h-20 sm:w-20 lg:h-24 lg:w-24"
                    style={{ '--orbit-start': '57.1429%' } as React.CSSProperties}
                  >
                    <svg
                      viewBox="0 0 100 100"
                      className="block h-full w-full drop-shadow-[0_12px_18px_rgba(0,0,0,0.36)]"
                      fill="none"
                    >
                      <path d="M36 18 A32 32 0 0 1 66 78" stroke="#FFCC00" strokeWidth="3.5" strokeLinecap="round" />
                      <circle cx="50" cy="48" r="24" fill="#019833" />
                      <path d="M50 24 A24 24 0 0 1 50 72 Z" fill="#017a29" />
                      <path d="M36 38 C42 34 48 39 45 45 C42 50 35 48 34 42 Z" fill="#F4F1E4" />
                      <path d="M52 44 C60 40 66 47 62 55 C57 60 51 54 52 44 Z" fill="#F4F1E4" />
                      <line x1="50" y1="72" x2="50" y2="82" stroke="#FFCC00" strokeWidth="4" />
                      <polygon points="34,84 50,79 66,84 50,89" fill="#FFCC00" />
                    </svg>
                  </span>

                  {/* 6. Floating 3D Isometric Stacked Books */}
                  <span
                    className="hero-orbit-object absolute left-0 top-0 flex h-16 w-16 items-center justify-center sm:h-20 sm:w-20 lg:h-24 lg:w-24"
                    style={{ '--orbit-start': '71.4286%' } as React.CSSProperties}
                  >
                    <svg
                      viewBox="0 0 120 110"
                      className="block h-full w-full drop-shadow-[0_14px_20px_rgba(0,0,0,0.42)]"
                      fill="none"
                    >
                      <polygon points="18,68 62,48 104,66 60,86" fill="#019833" />
                      <polygon points="18,68 60,86 60,97 18,79" fill="#016e24" />
                      <polygon points="60,86 104,66 104,77 60,97" fill="#F4F1E4" />
                      <polygon points="22,50 64,31 100,47 58,66" fill="#FFCC00" />
                      <polygon points="22,50 58,66 58,76 22,60" fill="#D9AB00" />
                      <polygon points="58,66 100,47 100,57 58,76" fill="#F4F1E4" />
                      <polygon points="28,33 66,16 96,30 58,47" fill="#F4F1E4" />
                      <polygon points="28,33 58,47 58,56 28,42" fill="#019833" />
                      <polygon points="58,47 96,30 96,39 58,56" fill="#E6E1CE" />
                    </svg>
                  </span>

                  {/* 7. Floating 3D Isometric Academic Trophy */}
                  <span
                    className="hero-orbit-object absolute left-0 top-0 flex h-16 w-16 items-center justify-center sm:h-20 sm:w-20 lg:h-24 lg:w-24"
                    style={{ '--orbit-start': '85.7143%' } as React.CSSProperties}
                  >
                    <svg
                      viewBox="0 0 110 110"
                      className="block h-full w-full drop-shadow-[0_14px_20px_rgba(0,0,0,0.42)]"
                      fill="none"
                    >
                      <path d="M32 32 C18 32 18 52 34 54" stroke="#E0B000" strokeWidth="4" strokeLinecap="round" />
                      <path d="M78 32 C92 32 92 52 76 54" stroke="#E0B000" strokeWidth="4" strokeLinecap="round" />
                      <path d="M31 24 L79 24 L74 52 C72 62 64 67 55 67 C46 67 38 62 36 52 Z" fill="#FFCC00" />
                      <path d="M55 24 L79 24 L74 52 C72 62 64 67 55 67 Z" fill="#E6B800" />
                      <ellipse cx="55" cy="24" rx="24" ry="5" fill="#FFE066" />
                      <rect x="50" y="66" width="10" height="12" fill="#D9AB00" />
                      <polygon points="33,82 55,74 77,82 55,90" fill="#F4F1E4" />
                      <polygon points="33,82 55,90 55,100 33,92" fill="#1a261f" />
                      <polygon points="55,90 77,82 77,92 55,100" fill="#D9D3BC" />
                    </svg>
                  </span>
                </div>
                {/* Left BA (Cowo) */}
                <motion.img
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.12 }}
                  src="/ba-cowo-nobg.webp"
                  alt="Duta Pelajar Putra SMA Negeri 1 Parakansalak"
                  className="relative z-10 -mr-10 h-[370px] w-auto select-none object-contain object-bottom drop-shadow-[0_18px_36px_rgba(0,0,0,0.5)] sm:-mr-12 sm:h-[460px] lg:h-[540px] xl:h-[590px]"
                />

                {/* Right BA (Cewe) */}
                <motion.img
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.2 }}
                  src="/ba-cewe-nobg.webp"
                  alt="Duta Pelajar Putri SMA Negeri 1 Parakansalak"
                  className="relative z-20 -ml-4 h-[380px] w-auto select-none object-contain object-bottom drop-shadow-[0_18px_36px_rgba(0,0,0,0.5)] sm:-ml-6 sm:h-[475px] lg:h-[555px] xl:h-[605px]"
                />

                {/* Soft Grounding Fade + 3D Architectural Stage Plinth (Alas Foto) */}
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 z-[25] h-14 bg-gradient-to-t from-[#14171a] via-[#14171a]/75 to-transparent sm:h-16"
                  aria-hidden="true"
                />
                <div
                  className="pointer-events-none absolute -inset-x-3 bottom-0 z-30 sm:-inset-x-5"
                  aria-hidden="true"
                >
                  {/* Upper Solid Two-Tone Trim (No Gradient) */}
                  <div className="mx-4 flex h-2 overflow-hidden rounded-t-xl border-x border-t border-white/20 shadow-[0_-4px_14px_rgba(0,0,0,0.45)] sm:mx-6 sm:h-2.5">
                    <span className="h-full w-2/3 bg-primary" />
                    <span className="h-full w-1/3 bg-secondary" />
                  </div>
                  {/* Main 3D Forest-Slate Base */}
                  <div className="h-4 rounded-xl border border-white/15 border-b-[4px] border-b-[#090d0b] bg-[#1a261f] shadow-[0_12px_24px_rgba(0,0,0,0.6)] sm:h-5" />
                </div>
              </div>
            </div>

            {/* Left Editorial Subheadline, CTAs & Stat Strip (Mobile Row 3, Desktop Bottom-Left) */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="space-y-6 pb-10 sm:pb-14 lg:col-span-6 lg:col-start-1 lg:row-start-2 lg:self-start lg:pb-20"
            >
              <p className="max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
                {schoolInfo.hero.subheadline}
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <Button
                  to="/profil"
                  variant="primary"
                  size="lg"
                  className="h-12 px-6 text-sm font-bold shadow-[var(--shadow-sm)]"
                >
                  <span>Tentang Kami</span>
                </Button>
                <Button
                  to="/ppdb"
                  variant="outline"
                  size="lg"
                  className="h-12 border-white bg-white px-6 text-sm font-bold text-ink hover:bg-primary-soft"
                >
                  <span>SPMB / PPDB</span>
                </Button>
              </div>

              {/* Minimalist Editorial Stat Strip */}
              <div className="flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/15 pt-5 text-white/90">
                <div>
                  <p className="font-display text-lg font-extrabold text-primary">900+</p>
                  <p className="text-[11px] font-medium uppercase tracking-wider text-white/65">
                    Peserta Didik
                  </p>
                </div>
                <span className="h-7 w-px bg-white/15" aria-hidden="true" />
                <div>
                  <p className="font-display text-lg font-extrabold text-white">Kurikulum</p>
                  <p className="text-[11px] font-medium uppercase tracking-wider text-white/65">
                    Nasional &amp; Riset
                  </p>
                </div>
                <span className="h-7 w-px bg-white/15" aria-hidden="true" />
                <div>
                  <p className="font-display text-lg font-extrabold text-secondary-light">Negeri</p>
                  <p className="text-[11px] font-medium uppercase tracking-wider text-white/65">
                    Kab. Sukabumi
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* D. Quick Access Section — Boxed Container */}
      <section>
        <div className="editorial-container">
          <div className="relative overflow-hidden rounded-[28px] sm:rounded-[32px] border border-line bg-surface p-6 shadow-[var(--shadow-sm)] sm:p-10 lg:p-12">
            <DotMatrix className="pointer-events-none absolute right-8 top-10 hidden h-32 w-32 text-primary-dark opacity-35 lg:block" />
            <div className="relative z-10">
              <SectionHeading
                eyebrow="01 / Akses Cepat"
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
              <div className="relative z-10 mt-7">
                <span className="inline-flex items-center rounded-full bg-white px-4 py-2 text-xs font-bold text-ink shadow-[var(--shadow-xs)] transition-colors group-hover:bg-primary">
                  Buka Profil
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
              <div className="relative z-10 mt-7">
                <span className="inline-flex items-center rounded-full bg-white px-4 py-2 text-xs font-bold text-secondary-dark shadow-[var(--shadow-xs)] transition-colors group-hover:bg-secondary group-hover:text-white">
                  Lihat Akademik
                </span>
              </div>
            </Link>

            {/* 03 & 04 Stacked Compact Tiles */}
            <div className="grid grid-cols-1 gap-5 md:col-span-3">
              <Link
                to="/prestasi"
                className="group relative flex items-center gap-3.5 overflow-hidden rounded-2xl border border-line bg-surface p-5 shadow-[var(--shadow-sm)] transition-all hover:-translate-y-0.5 hover:border-primary hover:shadow-[var(--shadow-md)]"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary-light text-ink">
                  <Award className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-ink-muted">
                    03 • Apresiasi
                  </span>
                  <h3 className="font-display text-lg font-bold text-ink group-hover:text-secondary-dark">
                    Prestasi
                  </h3>
                </div>
              </Link>

              <Link
                to="/berita"
                className="group relative flex items-center gap-3.5 overflow-hidden rounded-2xl border border-line bg-surface p-5 shadow-[var(--shadow-sm)] transition-all hover:-translate-y-0.5 hover:border-secondary hover:shadow-[var(--shadow-md)]"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-secondary-light text-secondary-dark">
                  <Newspaper className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-ink-muted">
                    04 • Publikasi
                  </span>
                  <h3 className="font-display text-lg font-bold text-ink group-hover:text-secondary-dark">
                    Berita Sekolah
                  </h3>
                </div>
              </Link>
            </div>

            {/* Bottom Row: 05, 06, 07 */}
            <Link
              to="/ekstrakurikuler"
              className="group flex items-center gap-4 rounded-2xl border border-line bg-surface p-5 shadow-[var(--shadow-sm)] transition-all hover:-translate-y-0.5 hover:border-secondary/60 hover:shadow-[var(--shadow-md)] md:col-span-4"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary-soft text-secondary-dark">
                <Users className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display text-lg font-bold text-ink group-hover:text-secondary-dark">
                  Ekstrakurikuler
                </h3>
                <p className="text-xs text-ink-secondary">
                  Pramuka, Paskibra, KIR, Seni & Olahraga
                </p>
              </div>
            </Link>

            <Link
              to="/galeri"
              className="group flex items-center gap-4 rounded-2xl border border-line bg-surface p-5 shadow-[var(--shadow-sm)] transition-all hover:-translate-y-0.5 hover:border-secondary/60 hover:shadow-[var(--shadow-md)] md:col-span-4"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary-soft text-secondary-dark">
                <Images className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display text-lg font-bold text-ink group-hover:text-secondary-dark">
                  Galeri Dokumentasi
                </h3>
                <p className="text-xs text-ink-secondary">Arsip visual kegiatan & fasilitas</p>
              </div>
            </Link>

            <Link
              to="/kontak"
              className="group flex items-center gap-4 rounded-2xl border border-line bg-surface p-5 shadow-[var(--shadow-sm)] transition-all hover:-translate-y-0.5 hover:border-secondary/60 hover:shadow-[var(--shadow-md)] md:col-span-4"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary-soft text-secondary-dark">
                <PhoneCall className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display text-lg font-bold text-ink group-hover:text-secondary-dark">
                  Hubungi Kami
                </h3>
                <p className="text-xs text-ink-secondary">Alamat, peta lokasi, & layanan pesan</p>
              </div>
            </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* E. About the School — Boxed Container */}
      <section>
        <div className="editorial-container">
          <div className="relative overflow-hidden rounded-[28px] sm:rounded-[32px] border border-line bg-surface editorial-grid-pattern p-6 shadow-[var(--shadow-sm)] sm:p-10 lg:p-12">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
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
              </Button>
            </div>
            </div>
          </div>
        </div>
        </div>
      </section>

      {/* F. School Statistics (Deep Forest Contrast Band) */}
      <section>
        <div className="editorial-container">
          <div className="relative overflow-hidden rounded-[28px] sm:rounded-[32px] border border-line bg-forest-deep px-6 py-12 text-white shadow-[var(--shadow-lg)] sm:px-12 sm:py-14">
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

      {/* G. Latest News — Boxed Container */}
      <section>
        <div className="editorial-container">
          <div className="rounded-[28px] sm:rounded-[32px] border border-line bg-surface p-6 shadow-[var(--shadow-sm)] sm:p-10 lg:p-12">
            <SectionHeading
              eyebrow="03 / Kabar Sekolah"
              title="Berita & Informasi Terbaru"
              subtitle="Liputan kegiatan pembelajaran, agenda kesiswaan, dan pengumuman resmi sekolah."
              action={
                <Button to="/berita" variant="outline" size="md">
                  <span>Lihat Semua Berita</span>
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
        </div>
      </section>

      {/* H. School Achievements — Boxed Container */}
      <section>
        <div className="editorial-container">
          <div className="relative overflow-hidden rounded-[28px] sm:rounded-[32px] border border-line bg-surface p-6 shadow-[var(--shadow-sm)] sm:p-10 lg:p-12">
            <DotMatrix className="pointer-events-none absolute right-8 top-8 hidden h-32 w-32 text-secondary opacity-25 lg:block" />
            <div className="relative z-10">
              <SectionHeading
                eyebrow="04 / Rekam Jejak"
                title="Prestasi Siswa & Sekolah"
                subtitle="Apresiasi atas dedikasi peserta didik dalam bidang akademik, sains, olahraga, seni, dan kepemimpinan."
                accent="green"
                action={
                  <Button to="/prestasi" variant="secondary" size="md">
                    <span>Semua Prestasi</span>
                  </Button>
                }
              />

              <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {topAchievements.map((item) => (
                  <AchievementCard key={item.id} item={item} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* H2. Alumni Sukses — Section Baru sesuai Referensi */}
      <section>
        <div className="editorial-container">
          <div className="rounded-[28px] sm:rounded-[32px] border border-line bg-surface p-6 shadow-[var(--shadow-sm)] sm:p-10 lg:p-12">
            <SectionHeading
              eyebrow="05 — Alumni Sukses"
              title="Alumni yang Menginspirasi"
              subtitle="Lulusan SMAN 1 Parakansalak yang berkarya di berbagai bidang. Data contoh, menunggu data resmi alumni."
              accent="green"
            />

            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {alumniHighlights.map((alumni) => (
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
                    <h3 className="mt-4 font-display text-base font-bold text-ink">
                      {alumni.name}
                    </h3>
                    <p className="mt-1 text-xs font-bold text-secondary-dark">{alumni.role}</p>
                    <p className="text-[11px] font-medium text-ink-muted">{alumni.year}</p>
                    <p className="mt-2.5 text-xs italic leading-relaxed text-ink-secondary">
                      “{alumni.quote}”
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 flex justify-center">
              <Button to="/profil" variant="dark" size="lg" className="rounded-full px-7">
                <span>Lihat Semua Alumni Menginspirasi →</span>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* I. School Gallery Preview — Boxed Container */}
      <section>
        <div className="editorial-container">
          <div className="rounded-[28px] sm:rounded-[32px] border border-line bg-surface p-6 shadow-[var(--shadow-sm)] sm:p-10 lg:p-12">
            <SectionHeading
              eyebrow="06 / Dokumentasi Visual"
              title="Galeri Aktivitas & Lingkungan"
              subtitle="Potret suasana pembelajaran, fasilitas, dan kegiatan peserta didik."
              action={
                <Button to="/galeri" variant="outline" size="md">
                  <span>Buka Galeri Lengkap</span>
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
        </div>
      </section>

      {/* J. Upcoming Events + K. PPDB/SPMB Highlight — Boxed Warm Yellow Container */}
      <section>
        <div className="editorial-container">
          <div className="rounded-[28px] sm:rounded-[32px] border border-primary/40 bg-primary-soft p-6 shadow-[var(--shadow-sm)] sm:p-10 lg:p-12">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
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
                </Button>
              </div>
            </Card>
            </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
