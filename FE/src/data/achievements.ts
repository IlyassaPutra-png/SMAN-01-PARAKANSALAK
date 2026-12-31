import type { AchievementItem } from '@/types'

export const achievements: AchievementItem[] = [
  {
    id: 'ach-1',
    title: 'Finalis Olimpiade Sains Nasional Tingkat Kabupaten — Bidang Biologi',
    category: 'Akademik',
    level: 'Kabupaten',
    year: 2026,
    studentOrTeam: 'Perwakilan Tim OSN (Ilustratif)',
    description:
      'Menunjukkan capaian analisis konsep biologi sel dan ekologi pada seleksi OSN-K Kabupaten Sukabumi.',
    image:
      'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=900&q=80',
    isIllustrative: true,
  },
  {
    id: 'ach-2',
    title: 'Juara Harapan Lomba Karya Tulis Ilmiah Remaja Tingkat Wilayah',
    category: 'Sains & Teknologi',
    level: 'Provinsi',
    year: 2026,
    studentOrTeam: 'Kelompok Ilmiah Remaja (Ilustratif)',
    description:
      'Mengangkat kajian pemanfaatan limbah organik lokal sebagai kompos ramah lingkungan.',
    image:
      'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=900&q=80',
    isIllustrative: true,
  },
  {
    id: 'ach-3',
    title: 'Juara II Kejuaraan Futsal Pelajar Antar-SMA',
    category: 'Olahraga',
    level: 'Kabupaten',
    year: 2025,
    studentOrTeam: 'Tim Futsal Putra (Ilustratif)',
    description:
      'Meraih posisi runner-up melalui kerja sama tim dan sportivitas tinggi sepanjang turnamen.',
    image:
      'https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=900&q=80',
    isIllustrative: true,
  },
  {
    id: 'ach-4',
    title: 'Penghargaan Penampilan Terbaik Festival Seni Tari Tradisional',
    category: 'Seni & Budaya',
    level: 'Kabupaten',
    year: 2025,
    studentOrTeam: 'Sanggar Seni Siswa (Ilustratif)',
    description:
      'Menampilkan garapan tari kreasi berbasis tradisi Sunda dengan tata gerak dan musik yang harmonis.',
    image:
      'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=900&q=80',
    isIllustrative: true,
  },
  {
    id: 'ach-5',
    title: 'Kontingen Aktif Lomba Ketangkasan Baris-Berbaris (LKBB)',
    category: 'Kepemimpinan & Pramuka',
    level: 'Provinsi',
    year: 2025,
    studentOrTeam: 'Paskibra & Pramuka (Ilustratif)',
    description:
      'Menampilkan kedisiplinan, kekompakan formasi, dan ketangguhan baris-berbaris di tingkat wilayah.',
    image:
      'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=900&q=80',
    isIllustrative: true,
  },
  {
    id: 'ach-6',
    title: 'Juara III Lomba Debat Bahasa Indonesia Tingkat Pelajar',
    category: 'Akademik',
    level: 'Kabupaten',
    year: 2024,
    studentOrTeam: 'Tim Debat Bahasa (Ilustratif)',
    description:
      'Unggul dalam penyusunan argumen berbasis data dan retorika yang santun.',
    image:
      'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=900&q=80',
    isIllustrative: true,
  },
]

export const achievementCategories = [
  'Semua',
  'Akademik',
  'Sains & Teknologi',
  'Olahraga',
  'Seni & Budaya',
  'Kepemimpinan & Pramuka',
] as const

export const achievementYears = ['Semua', '2026', '2025', '2024'] as const
