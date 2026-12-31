import * as React from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import {
  ChevronDown,
  Mail,
  MapPin,
  Menu,
  Phone,
  X,
  ArrowUpRight,
} from 'lucide-react'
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
  const dropdownRef = React.useRef<HTMLDivElement>(null)
  const location = useLocation()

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
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-[var(--radius-md)] focus:bg-primary focus:px-4 focus:py-2 focus:font-semibold focus:text-ink"
      >
        Lewati ke konten utama
      </a>

      {/* A. Top Information Bar */}
      <div className="border-b border-white/10 bg-forest-deep text-white">
        <div className="editorial-container flex flex-wrap items-center justify-between gap-2 py-2 text-xs">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-white/85">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
              <span>{schoolInfo.locationShort}</span>
            </span>
            <a
              href={`mailto:${schoolInfo.email}`}
              className="hidden items-center gap-1.5 transition-colors hover:text-primary sm:inline-flex"
            >
              <Mail className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
              <span>{schoolInfo.email}</span>
            </a>
            <span className="hidden items-center gap-1.5 md:inline-flex">
              <Phone className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
              <span>{schoolInfo.phone}</span>
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden text-white/60 sm:inline">Kanal Resmi:</span>
            <a
              href={schoolInfo.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram SMAN 1 Parakansalak"
              className="text-white/80 transition-colors hover:text-primary"
            >
              <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
            </a>
            <a
              href={schoolInfo.socials.youtube}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube SMAN 1 Parakansalak"
              className="text-white/80 transition-colors hover:text-primary"
            >
              <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
                <path d="m10 15 5-3-5-3z" />
              </svg>
            </a>
            <a
              href={schoolInfo.socials.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook SMAN 1 Parakansalak"
              className="text-white/80 transition-colors hover:text-primary"
            >
              <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      {/* B. Sticky Main Navigation */}
      <header className="sticky top-0 z-40 border-b border-line bg-surface/95 backdrop-blur-md">
        <div className="editorial-container flex h-[78px] items-center justify-between gap-4">
          {/* Brand Logo */}
          <Link to="/" className="flex items-center gap-3 group shrink-0">
            <img
              src={schoolInfo.logoPath}
              alt={`Logo ${schoolInfo.name}`}
              className="h-11 w-11 rounded-[var(--radius-md)] border border-line object-contain bg-white p-0.5 transition-transform group-hover:scale-105"
            />
            <div className="leading-tight">
              <span className="block font-display text-[15px] font-extrabold tracking-tight text-ink sm:text-base">
                {schoolInfo.shortName}
              </span>
              <span className="block text-[11px] font-medium tracking-wide text-secondary-dark">
                {schoolInfo.motto}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Navigasi utama" className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => {
              if (item.children) {
                return (
                  <div key={item.label} className="relative" ref={dropdownRef}>
                    <button
                      type="button"
                      onClick={() => setDropdownOpen((prev) => !prev)}
                      aria-expanded={dropdownOpen}
                      className={cn(
                        'inline-flex items-center gap-1 rounded-[var(--radius-md)] px-3 py-2 text-sm font-medium transition-colors cursor-pointer',
                        isAcademicActive
                          ? 'bg-primary-soft font-semibold text-ink'
                          : 'text-ink-secondary hover:bg-surface-muted hover:text-ink',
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
                      <div className="absolute left-0 top-full mt-2 w-72 rounded-[var(--radius-lg)] border border-line bg-surface p-2 shadow-[var(--shadow-lg)]">
                        {item.children.map((child) => (
                          <NavLink
                            key={child.to}
                            to={child.to}
                            onClick={() => setDropdownOpen(false)}
                            className={({ isActive }) =>
                              cn(
                                'block rounded-[var(--radius-md)] px-3.5 py-2.5 transition-colors',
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
                      'rounded-[var(--radius-md)] px-3 py-2 text-sm font-medium transition-colors',
                      isActive
                        ? 'bg-primary-soft font-semibold text-ink'
                        : 'text-ink-secondary hover:bg-surface-muted hover:text-ink',
                    )
                  }
                >
                  {item.label}
                </NavLink>
              )
            })}
          </nav>

          {/* Desktop CTA + Mobile Toggle */}
          <div className="flex items-center gap-2.5">
            <Button to="/ppdb" variant="primary" size="sm" className="hidden sm:inline-flex">
              <span>SPMB / PPDB</span>
              <ArrowUpRight className="h-4 w-4" />
            </Button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
              aria-expanded={mobileOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-[var(--radius-md)] border border-line bg-surface text-ink transition-colors hover:bg-surface-muted lg:hidden cursor-pointer"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileOpen && (
          <div className="border-t border-line bg-surface lg:hidden">
            <nav
              aria-label="Navigasi seluler"
              className="editorial-container flex flex-col gap-1 py-4"
            >
              {navItems.map((item) => {
                if (item.children) {
                  return (
                    <div key={item.label} className="space-y-1">
                      <button
                        type="button"
                        onClick={() => setMobileAcademicOpen((prev) => !prev)}
                        aria-expanded={mobileAcademicOpen}
                        className={cn(
                          'flex w-full items-center justify-between rounded-[var(--radius-md)] px-3.5 py-2.5 text-sm font-medium cursor-pointer',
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
                                  'rounded-[var(--radius-md)] px-3 py-2 text-sm',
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
                        'rounded-[var(--radius-md)] px-3.5 py-2.5 text-sm font-medium',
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
                <Button to="/ppdb" variant="primary" size="md" className="w-full">
                  <span>Informasi SPMB / PPDB</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Button>
              </div>
            </nav>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main id="main-content" className="flex-1">
        <Outlet />
      </main>

      {/* L. Editorial Footer */}
      <footer className="border-t border-line bg-forest-deep text-white">
        <div className="flex h-1.5 w-full" aria-hidden="true">
          <div className="w-2/3 bg-primary" />
          <div className="w-1/3 bg-secondary" />
        </div>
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
