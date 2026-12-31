import type { GalleryItem } from '@/types'

export const galleryItems: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Gedung Utama SMA Negeri 1 Parakansalak',
    category: 'Lingkungan Sekolah',
    caption: 'Tampak depan gedung utama SMA Negeri 1 Parakansalak, Kabupaten Sukabumi.',
    date: '2026-10-15',
    image: '/bg-sman.webp',
    aspect: 'landscape',
    isIllustrative: false,
  },
  {
    id: 'gal-2',
    title: 'Praktikum Sains di Laboratorium',
    category: 'Kegiatan Belajar',
    caption: 'Ilustrasi kegiatan praktikum siswa dalam mendalami konsep ilmu pengetahuan alam.',
    date: '2026-10-08',
    image:
      'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=900&q=80',
    aspect: 'portrait',
    isIllustrative: true,
  },
  {
    id: 'gal-3',
    title: 'Koleksi Bacaan Perpustakaan',
    category: 'Fasilitas',
    caption: 'Ilustrasi fasilitas perpustakaan sebagai pusat literasi warga sekolah.',
    date: '2026-09-28',
    image:
      'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=1000&q=80',
    aspect: 'landscape',
    isIllustrative: true,
  },
  {
    id: 'gal-4',
    title: 'Diskusi Kelompok & Kepemimpinan',
    category: 'Ekstrakurikuler',
    caption: 'Ilustrasi sesi diskusi dan kerja sama tim dalam kegiatan pembinaan kesiswaan.',
    date: '2026-09-19',
    image:
      'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=900&q=80',
    aspect: 'square',
    isIllustrative: true,
  },
  {
    id: 'gal-5',
    title: 'Pembelajaran Aktif di Kelas',
    category: 'Kegiatan Belajar',
    caption: 'Ilustrasi interaksi guru dan siswa dalam diskusi kelas.',
    date: '2026-09-05',
    image:
      'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1000&q=80',
    aspect: 'landscape',
    isIllustrative: true,
  },
  {
    id: 'gal-6',
    title: 'Kegiatan Olahraga Siswa',
    category: 'Ekstrakurikuler',
    caption: 'Ilustrasi aktivitas olahraga bersama untuk menjaga kebugaran dan sportivitas.',
    date: '2026-08-24',
    image:
      'https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=900&q=80',
    aspect: 'portrait',
    isIllustrative: true,
  },
  {
    id: 'gal-7',
    title: 'Peringatan Hari Besar & Kebersamaan',
    category: 'Acara & Upacara',
    caption: 'Ilustrasi momen kebersamaan siswa pada agenda peringatan sekolah.',
    date: '2026-08-17',
    image:
      'https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=1000&q=80',
    aspect: 'landscape',
    isIllustrative: true,
  },
  {
    id: 'gal-8',
    title: 'Ruang Literasi Digital',
    category: 'Fasilitas',
    caption: 'Ilustrasi pemanfaatan perangkat komputer untuk literasi digital dan asesmen.',
    date: '2026-08-03',
    image:
      'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80',
    aspect: 'square',
    isIllustrative: true,
  },
]

export const galleryCategories = [
  'Semua',
  'Lingkungan Sekolah',
  'Kegiatan Belajar',
  'Ekstrakurikuler',
  'Acara & Upacara',
  'Fasilitas',
] as const
