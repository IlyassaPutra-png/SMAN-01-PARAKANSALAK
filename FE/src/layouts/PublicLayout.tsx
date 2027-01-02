import * as React from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { ChevronDown, Mail, MapPin, Menu, Phone, X } from 'lucide-react'
import { schoolInfo } from '@/data/school'
import { Button } from '@/components/ui'
import { cn } from '@/lib/utils'

const CURRENT_YEAR = new Date().getFullYear()

interface NavChild {
  label: string
  to: string
  description?: string
}

interface NavItem {
  label: string
  to?: string
  children?: NavChild[]
}

const navItems: NavItem[] = [
  { label: 'Beranda', to: '/' },
  { label: 'Profil', to: '/profil' },
  {
    label: 'Akademik',
    children: [
      {
        label: 'Informasi Akademik',
        to: '/akademik',
        description: 'Kurikulum, program unggulan, & fasilitas belajar',
      },
      {
        label: 'Ekstrakurikuler',
        to: '/ekstrakurikuler',
        description: 'Pengembangan minat, bakat, & organisasi siswa',
      },
      {
        label: 'Kalender Akademik',
        to: '/kalender-akademik',
        description: 'Agenda kegiatan pembelajaran & sekolah',
      },
    ],
  },
  { label: 'Berita', to: '/berita' },
  { label: 'Prestasi', to: '/prestasi' },
  { label: 'Galeri', to: '/galeri' },
  { label: 'Kontak', to: '/kontak' },
]

export function PublicLayout() {
  const [mobileOpen, setMobileOpen] = React.useState(false)
  const [dropdownOpen, setDropdownOpen] = React.useState(false)
  const [mobileAcademicOpen, setMobileAcademicOpen] = React.useState(false)
  const [isScrolled, setIsScrolled] = React.useState(false)
  const dropdownRef = React.useRef<HTMLDivElement>(null)
  const location = useLocation()

  // Track scroll for translucent navbar state
  React.useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Scroll to top on route change
  React.useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }, [location.pathname])

  // Close desktop dropdown on outside click or Escape
  React.useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false)
      }
    }
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDropdownOpen(false)
        setMobileOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [])

  const isAcademicActive =
    location.pathname.startsWith('/akademik') ||
    location.pathname.startsWith('/ekstrakurikuler') ||
    location.pathname.startsWith('/kalender-akademik')

  return (
    <div className="flex min-h-screen flex-col bg-canvas text-ink">
      {/* Skip to content link for accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:font-semibold focus:text-ink"
      >
        Lewati ke konten utama
      </a>

      {/* Floating Translucent Pill Navbar */}
      <header className="fixed inset-x-0 top-3 z-50 sm:top-4">
        <div className="editorial-container">
          <div
            className={cn(
              'flex h-14 w-full items-center justify-between gap-4 rounded-full border px-3 transition-all duration-300 sm:h-16 sm:px-4',
              isScrolled
                ? 'border-white/45 bg-white/58 shadow-[0_14px_34px_rgba(16,24,18,0.16)] backdrop-blur-2xl'
                : 'border-white/60 bg-white/75 shadow-[0_12px_30px_rgba(16,24,18,0.14)] backdrop-blur-xl',
            )}
          >
            {/* Left Logo Pill */}
            <Link
              to="/"
              className="group flex shrink-0 items-center gap-2.5 rounded-full border border-line/70 bg-white/80 py-1.5 pl-2 pr-3.5 shadow-[var(--shadow-xs)] transition-all hover:border-primary"
            >
            <img
              src={schoolInfo.logoPath}
              alt={`Logo ${schoolInfo.name}`}
              className="h-8 w-8 rounded-full border border-line/60 bg-white object-contain p-0.5 transition-transform group-hover:scale-105 sm:h-9 sm:w-9"
            />
            <span className="font-display text-sm font-extrabold tracking-tight text-ink sm:text-[15px]">
              {schoolInfo.shortName}
            </span>
          </Link>

          {/* Center Desktop Navigation */}
          <nav aria-label="Navigasi utama" className="hidden items-center gap-1 lg:flex xl:gap-2">
            {navItems.map((item) => {
              if (item.children) {
                return (
                  <div key={item.label} className="relative" ref={dropdownRef}>
                    <button
                      type="button"
                      onClick={() => setDropdownOpen((prev) => !prev)}
                      aria-expanded={dropdownOpen}
                      className={cn(
                        'inline-flex items-center gap-1 px-3 py-2 text-sm transition-colors cursor-pointer',
                        isAcademicActive
                          ? 'border-b-2 border-secondary font-semibold text-ink'
                          : 'font-medium text-ink-secondary hover:text-ink',
                      )}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={cn(
                          'h-4 w-4 transition-transform duration-150',
                          dropdownOpen && 'rotate-180',
                        )}
                      />
                    </button>

                    {dropdownOpen && (
                      <div className="absolute left-0 top-full mt-2.5 w-64 rounded-2xl border border-line bg-surface/98 p-1.5 shadow-[var(--shadow-lg)] backdrop-blur-xl">
                        {item.children.map((child) => (
                          <NavLink
                            key={child.to}
                            to={child.to}
                            onClick={() => setDropdownOpen(false)}
                            className={({ isActive }) =>
                              cn(
                                'block rounded-xl px-3.5 py-2.5 transition-colors',
                                isActive
                                  ? 'bg-primary-soft text-ink'
                                  : 'hover:bg-surface-muted',
                              )
                            }
                          >
                            <span className="block font-display text-sm font-semibold text-ink">
                              {child.label}
                            </span>
                            {child.description && (
                              <span className="mt-0.5 block text-xs text-ink-secondary">
                                {child.description}
                              </span>
                            )}
                          </NavLink>
                        ))}
                      </div>
                    )}
                  </div>
                )
              }

              return (
                <NavLink
                  key={item.to}
                  to={item.to!}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    cn(
                      'px-3 py-2 text-sm transition-colors',
                      isActive
                        ? 'border-b-2 border-secondary font-semibold text-ink'
                        : 'font-medium text-ink-secondary hover:text-ink',
                    )
                  }
                >
                  {item.label}
                </NavLink>
              )
            })}
          </nav>

          {/* Right Pill CTA + Mobile Toggle */}
          <div className="flex items-center gap-2">
            <Button
              to="/ppdb"
              variant="secondary"
              size="sm"
              className="hidden h-9 rounded-full px-5 text-xs font-semibold sm:inline-flex sm:h-10 sm:text-sm"
            >
              <span>SPMB / PPDB</span>
            </Button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
              aria-expanded={mobileOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white text-ink transition-colors hover:bg-surface-muted lg:hidden cursor-pointer"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

          {/* Mobile Floating Drawer */}
          {mobileOpen && (
            <div className="mt-2 w-full rounded-2xl border border-line bg-surface/95 p-3.5 shadow-[var(--shadow-lg)] backdrop-blur-xl lg:hidden">
            <nav aria-label="Navigasi seluler" className="flex flex-col gap-1">
              {navItems.map((item) => {
                if (item.children) {
                  return (
                    <div key={item.label} className="space-y-1">
                      <button
                        type="button"
                        onClick={() => setMobileAcademicOpen((prev) => !prev)}
                        aria-expanded={mobileAcademicOpen}
                        className={cn(
                          'flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium cursor-pointer',
                          isAcademicActive
                            ? 'bg-primary-soft font-semibold text-ink'
                            : 'text-ink hover:bg-surface-muted',
                        )}
                      >
                        <span>{item.label}</span>
                        <ChevronDown
                          className={cn(
                            'h-4 w-4 transition-transform',
                            mobileAcademicOpen && 'rotate-180',
                          )}
                        />
                      </button>
                      {mobileAcademicOpen && (
                        <div className="ml-3 flex flex-col gap-1 border-l-2 border-primary pl-3">
                          {item.children.map((child) => (
                            <NavLink
                              key={child.to}
                              to={child.to}
                              onClick={() => setMobileOpen(false)}
                              className={({ isActive }) =>
                                cn(
                                  'rounded-xl px-3 py-2 text-sm',
                                  isActive
                                    ? 'bg-secondary-light font-semibold text-secondary-dark'
                                    : 'text-ink-secondary hover:bg-surface-muted hover:text-ink',
                                )
                              }
                            >
                              {child.label}
                            </NavLink>
                          ))}
                        </div>
                      )}
                    </div>
                  )
                }

                return (
                  <NavLink
                    key={item.to}
                    to={item.to!}
                    end={item.to === '/'}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      cn(
                        'rounded-xl px-3.5 py-2.5 text-sm font-medium',
                        isActive
                          ? 'bg-primary-soft font-semibold text-ink'
                          : 'text-ink hover:bg-surface-muted',
                      )
                    }
                  >
                    {item.label}
                  </NavLink>
                )
              })}

              <div className="mt-3 border-t border-line pt-3">
                <Button
                  to="/ppdb"
                  variant="secondary"
                  size="md"
                  className="w-full rounded-full"
                >
                  <span>Informasi SPMB / PPDB</span>
                </Button>
              </div>
            </nav>
            </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main id="main-content" className="flex-1">
        <Outlet />
      </main>

      {/* Editorial Footer */}
      <footer className="border-t border-line bg-forest-deep text-white">
        <div className="editorial-container py-12 sm:py-16">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
            {/* Brand Column */}
            <div className="space-y-4 lg:col-span-4">
              <div className="flex items-center gap-3">
                <img
                  src={schoolInfo.logoPath}
                  alt={`Logo ${schoolInfo.name}`}
                  className="h-12 w-12 rounded-[var(--radius-md)] bg-white p-0.5 object-contain"
                />
                <div>
                  <h2 className="font-display text-lg font-bold text-white">{schoolInfo.name}</h2>
                  <p className="text-xs font-medium text-primary">{schoolInfo.motto}</p>
                </div>
              </div>
              <p className="text-sm leading-relaxed text-white/75">
                Portal informasi resmi SMA Negeri 1 Parakansalak, Kabupaten Sukabumi, Jawa Barat.
                Menyajikan profil satuan pendidikan, layanan akademik, kabar sekolah, prestasi, dan
                informasi penerimaan peserta didik.
              </p>
              <div className="flex items-center gap-2.5 pt-1">
                <a
                  href={schoolInfo.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-[var(--radius-md)] border border-white/15 text-white/80 transition-colors hover:border-primary hover:text-primary"
                >
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                </a>
                <a
                  href={schoolInfo.socials.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-[var(--radius-md)] border border-white/15 text-white/80 transition-colors hover:border-primary hover:text-primary"
                >
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
                    <path d="m10 15 5-3-5-3z" />
                  </svg>
                </a>
                <a
                  href={schoolInfo.socials.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-[var(--radius-md)] border border-white/15 text-white/80 transition-colors hover:border-primary hover:text-primary"
                >
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Navigation Column */}
            <div className="space-y-3 lg:col-span-2">
              <h3 className="font-display text-sm font-bold uppercase tracking-wider text-primary">
                Profil & Layanan
              </h3>
              <ul className="space-y-2 text-sm text-white/75">
                <li>
                  <Link to="/profil" className="transition-colors hover:text-white">
                    Profil Sekolah
                  </Link>
                </li>
                <li>
                  <Link to="/akademik" className="transition-colors hover:text-white">
                    Informasi Akademik
                  </Link>
                </li>
                <li>
                  <Link to="/ekstrakurikuler" className="transition-colors hover:text-white">
                    Ekstrakurikuler
                  </Link>
                </li>
                <li>
                  <Link to="/kalender-akademik" className="transition-colors hover:text-white">
                    Kalender Akademik
                  </Link>
                </li>
                <li>
                  <Link to="/ppdb" className="transition-colors hover:text-white">
                    SPMB / PPDB
                  </Link>
                </li>
              </ul>
            </div>

            {/* Information Column */}
            <div className="space-y-3 lg:col-span-2">
              <h3 className="font-display text-sm font-bold uppercase tracking-wider text-primary">
                Publikasi
              </h3>
              <ul className="space-y-2 text-sm text-white/75">
                <li>
                  <Link to="/berita" className="transition-colors hover:text-white">
                    Berita Sekolah
                  </Link>
                </li>
                <li>
                  <Link to="/prestasi" className="transition-colors hover:text-white">
                    Prestasi Siswa
                  </Link>
                </li>
                <li>
                  <Link to="/galeri" className="transition-colors hover:text-white">
                    Galeri Dokumentasi
                  </Link>
                </li>
                <li>
                  <Link to="/kontak" className="transition-colors hover:text-white">
                    Kontak & Lokasi
                  </Link>
                </li>
              </ul>
            </div>

            {/* Contact Column */}
            <div className="space-y-3 lg:col-span-4">
              <h3 className="font-display text-sm font-bold uppercase tracking-wider text-primary">
                Alamat & Kontak
              </h3>
              <ul className="space-y-3 text-sm text-white/75">
                <li className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <span>{schoolInfo.address}</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-primary" />
                  <span>{schoolInfo.phone}</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 shrink-0 text-primary" />
                  <span>{schoolInfo.email}</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/60 sm:flex-row sm:items-center">
            <p>© {CURRENT_YEAR} {schoolInfo.name}. Hak cipta dilindungi.</p>
            <p>Kabupaten Sukabumi, Jawa Barat • Indonesia</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
