export type NewsCategory =
  | 'Kegiatan Sekolah'
  | 'Prestasi'
  | 'Akademik'
  | 'Pengumuman'
  | 'Kesiswaan'

export interface NewsArticle {
  id: string
  slug: string
  title: string
  excerpt: string
  content: string[]
  category: NewsCategory
  publishedAt: string // ISO YYYY-MM-DD
  author: string
  authorRole: string
  image: string
  imageCaption: string
  readingTime: string
  featured?: boolean
  status: 'published' | 'draft'
}

export type AchievementCategory =
  | 'Akademik'
  | 'Olahraga'
  | 'Seni & Budaya'
  | 'Kepemimpinan & Pramuka'
  | 'Sains & Teknologi'

export type AchievementLevel = 'Kabupaten' | 'Provinsi' | 'Nasional'

export interface AchievementItem {
  id: string
  title: string
  category: AchievementCategory
  level: AchievementLevel
  year: number
  studentOrTeam: string
  description: string
  image: string
  isIllustrative?: boolean
}

export type ExtracurricularCategory =
  | 'Wajib'
  | 'Keagamaan'
  | 'Olahraga'
  | 'Seni & Sastra'
  | 'Sains & Teknologi'
  | 'Kepemimpinan'

export interface ExtracurricularItem {
  id: string
  name: string
  category: ExtracurricularCategory
  schedule: string
  location: string
  mentor?: string
  description: string
  highlights: string[]
  image: string
}

export type GalleryCategory =
  | 'Lingkungan Sekolah'
  | 'Kegiatan Belajar'
  | 'Ekstrakurikuler'
  | 'Acara & Upacara'
  | 'Fasilitas'

export interface GalleryItem {
  id: string
  title: string
  category: GalleryCategory
  caption: string
  date: string
  image: string
  aspect: 'landscape' | 'portrait' | 'square'
  isIllustrative?: boolean
}

export type EventCategory = 'Akademik' | 'Kesiswaan' | 'Libur' | 'Ujian' | 'SPMB'

export interface SchoolEvent {
  id: string
  title: string
  date: string // ISO YYYY-MM-DD
  endDate?: string
  category: EventCategory
  location: string
  description: string
  isIllustrative?: boolean
}

export interface SchoolStatistic {
  id: string
  label: string
  value: string
  note: string
  isIllustrative: boolean
}

export interface AcademicProgram {
  id: string
  title: string
  subtitle: string
  description: string
  points: string[]
}

export interface SchoolFacility {
  id: string
  name: string
  category: string
  description: string
  image: string
}

export interface AdmissionStep {
  step: number
  title: string
  description: string
}

export interface FaqItem {
  id: string
  question: string
  answer: string
}
