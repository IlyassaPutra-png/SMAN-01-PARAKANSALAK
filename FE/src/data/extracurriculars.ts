import type { ExtracurricularItem } from '@/types'

export const extracurriculars: ExtracurricularItem[] = [
  {
    id: 'eks-pramuka',
    name: 'Gerakan Pramuka',
    category: 'Wajib',
    schedule: 'Jumat, 14.00 – 16.30 WIB (Ilustratif)',
    location: 'Lapangan Utama Sekolah',
    mentor: 'Pembina Pramuka Sekolah',
    description:
      'Membina kemandirian, kecakapan hidup, kepemimpinan, dan kepedulian sosial melalui kegiatan kepramukaan Penegak.',
    highlights: ['Perkemahan Pelantikan Penegak', 'Latihan Pionering & Tali Temali', 'Bakti Sosial'],
    image:
      'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'eks-paskibra',
    name: 'Paskibra (Pasukan Pengibar Bendera)',
    category: 'Kepemimpinan',
    schedule: 'Rabu & Sabtu, 15.00 – 17.00 WIB (Ilustratif)',
    location: 'Lapangan Upacara',
    mentor: 'Pembina Paskibra',
    description:
      'Menumbuhkan disiplin, ketahanan fisik, kekompakan, serta kesiapan sebagai petugas upacara bendera sekolah.',
    highlights: ['Pelatihan PBB Dasar & Variasi', 'Upacara Hari Besar Nasional', 'Persiapan LKBB'],
    image:
      'https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'eks-pmr',
    name: 'Palang Merah Remaja (PMR)',
    category: 'Kepemimpinan',
    schedule: 'Selasa, 15.00 – 16.30 WIB (Ilustratif)',
    location: 'Ruang UKS & Lapangan',
    mentor: 'Pembina PMR / UKS',
    description:
      'Melatih keterampilan pertolongan pertama, kepedulian kemanusiaan, dan kesiapsiagaan kesehatan di sekolah.',
    highlights: ['Pertolongan Pertama (PP)', 'Siaga Kesehatan Upacara', 'Edukasi Hidup Bersih'],
    image:
      'https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'eks-rohis',
    name: 'Rohani Islam (ROHIS)',
    category: 'Keagamaan',
    schedule: 'Jumat, 13.00 – 14.30 WIB (Ilustratif)',
    location: 'Masjid Sekolah',
    mentor: 'Guru Pendidikan Agama Islam',
    description:
      'Wadah pembinaan akhlak mulia, kajian keislaman pelajar, tilawah Al-Qur’an, dan peringatan hari besar Islam.',
    highlights: ['Kajian Keputrian & Remaja', 'Tahsin & Tilawah', 'Peringatan PHBI'],
    image:
      'https://images.unsplash.com/photo-1585036156171-384164a8c675?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'eks-kir',
    name: 'Karya Ilmiah Remaja (KIR)',
    category: 'Sains & Teknologi',
    schedule: 'Kamis, 15.00 – 16.30 WIB (Ilustratif)',
    location: 'Laboratorium IPA',
    mentor: 'Guru Pembina Sains',
    description:
      'Mengembangkan minat riset sederhana, eksperimen ilmiah, penulisan karya tulis, dan persiapan kompetisi sains.',
    highlights: ['Riset Lingkungan Lokal', 'Klinik Penulisan Ilmiah', 'Eksperimen Terbimbing'],
    image:
      'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'eks-futsal',
    name: 'Futsal & Bola Basket',
    category: 'Olahraga',
    schedule: 'Selasa & Kamis, 15.30 – 17.15 WIB (Ilustratif)',
    location: 'Lapangan Olahraga Sekolah',
    mentor: 'Guru PJOK',
    description:
      'Pembinaan kebugaran jasmani, teknik permainan, strategi tim, dan sportivitas dalam cabang olahraga beregu.',
    highlights: ['Latihan Fisik & Teknik', 'Sparring Persahabatan', 'Turnamen Antar-Pelajar'],
    image:
      'https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'eks-seni',
    name: 'Sanggar Seni & Paduan Suara',
    category: 'Seni & Sastra',
    schedule: 'Rabu, 15.00 – 16.30 WIB (Ilustratif)',
    location: 'Ruang Seni / Aula',
    mentor: 'Guru Seni Budaya',
    description:
      'Ruang ekspresi seni tari tradisional Sunda, musik akustik, vokal grup, serta paduan suara upacara.',
    highlights: ['Tari Tradisional & Kreasi', 'Paduan Suara Sekolah', 'Pentas Seni Tahunan'],
    image:
      'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'eks-jurnalistik',
    name: 'Jurnalistik & Dokumentasi Sekolah',
    category: 'Sains & Teknologi',
    schedule: 'Senin, 15.00 – 16.30 WIB (Ilustratif)',
    location: 'Perpustakaan / Lab Komputer',
    mentor: 'Guru Bahasa Indonesia & TIK',
    description:
      'Melatih keterampilan menulis berita sekolah, fotografi dokumentasi, dan pengelolaan majalah dinding.',
    highlights: ['Peliputan Agenda Sekolah', 'Fotografi Editorial', 'Pengelolaan Mading'],
    image:
      'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80',
  },
]

export const extracurricularCategories = [
  'Semua',
  'Wajib',
  'Kepemimpinan',
  'Keagamaan',
  'Sains & Teknologi',
  'Olahraga',
  'Seni & Sastra',
] as const
