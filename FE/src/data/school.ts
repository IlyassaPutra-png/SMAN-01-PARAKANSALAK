import type { AcademicProgram, SchoolFacility, SchoolStatistic } from '@/types'

export const schoolInfo = {
  name: 'SMA Negeri 1 Parakansalak',
  shortName: 'SMAN 1 Parakansalak',
  motto: 'Dhirottshaha Sajawopasana',
  mottoMeaning: 'Semangat juang yang teguh dalam pengabdian dan pembelajaran.',
  logoPath: '/logo-sman1parakansalak.jpg',
  locationShort: 'Parakansalak, Kab. Sukabumi, Jawa Barat',
  address: 'Kecamatan Parakansalak, Kabupaten Sukabumi, Jawa Barat (Alamat lengkap menunggu pembaruan data resmi)',
  phone: '(0266) 000-0000 (Kontak ilustrasi)',
  email: 'info@sman1parakansalak.sch.id',
  operationalHours: 'Senin – Jumat, 07.00 – 15.30 WIB',
  socials: {
    instagram: 'https://instagram.com',
    youtube: 'https://youtube.com',
    facebook: 'https://facebook.com',
  },
  hero: {
    eyebrow: 'Portal Resmi Sekolah • Kab. Sukabumi',
    headline: 'Menumbuhkan Generasi Cerdas, Berkarakter, dan Berdaya Saing.',
    subheadline:
      'SMA Negeri 1 Parakansalak hadir sebagai ruang belajar yang humanis, adaptif terhadap perkembangan ilmu pengetahuan, dan berakar pada nilai luhur Dhirottshaha Sajawopasana.',
    image: '/bg-sman.webp',
    imageCaption: 'Gedung utama SMA Negeri 1 Parakansalak, Kabupaten Sukabumi.',
  },
  about: {
    title: 'Identitas Pendidikan di Kaki Gunung Salak',
    summary:
      'Berada di wilayah Kecamatan Parakansalak, Kabupaten Sukabumi, SMA Negeri 1 Parakansalak berkomitmen menyelenggarakan pendidikan menengah atas yang bermutu, inklusif, dan mendorong potensi akademik maupun non-akademik peserta didik.',
    history: [
      'SMA Negeri 1 Parakansalak berdiri untuk menjawab kebutuhan akses pendidikan menengah atas negeri bagi masyarakat di wilayah Parakansalak dan sekitarnya di Kabupaten Sukabumi.',
      'Seiring perjalanan waktu, sekolah terus berbenah dalam penguatan mutu pembelajaran, tata kelola organisasi, pengembangan ekstrakurikuler, serta pemanfaatan teknologi informasi sebagai bagian dari layanan pendidikan modern.',
      'Ringkasan sejarah detail beserta tahun penetapan dan SK pendirian akan dilengkapi pada tahap sinkronisasi data arsip resmi sekolah.',
    ],
    vision:
      'Terwujudnya peserta didik SMA Negeri 1 Parakansalak yang beriman, berakhlak mulia, unggul dalam prestasi akademik maupun non-akademik, serta peduli terhadap lingkungan.',
    missions: [
      'Menyelenggarakan pembelajaran aktif, kreatif, dan kolaboratif berbasis Kurikulum Nasional.',
      'Menumbuhkan karakter disiplin, gotong royong, dan semangat Dhirottshaha Sajawopasana dalam kehidupan sekolah.',
      'Mengembangkan minat dan bakat siswa melalui pembinaan olimpiade, riset, seni, olahraga, dan kepramukaan.',
      'Membangun ekosistem sekolah yang bersih, aman, ramah anak, serta terbuka terhadap perkembangan literasi digital.',
    ],
  },
  principal: {
    name: 'Kepala SMA Negeri 1 Parakansalak',
    title: 'Sambutan Pimpinan Sekolah',
    note: 'Nama dan foto resmi Kepala Sekolah akan ditampilkan setelah sinkronisasi data kepegawaian.',
    message: [
      'Assalamu’alaikum warahmatullahi wabarakatuh. Salam sejahtera bagi kita semua.',
      'Selamat datang di portal digital resmi SMA Negeri 1 Parakansalak. Situs ini kami hadirkan sebagai jendela informasi yang transparan, tertata, dan mudah diakses oleh peserta didik, orang tua, alumni, serta masyarakat Kabupaten Sukabumi.',
      'Kami percaya bahwa pendidikan bukan sekadar capaian angka akademik, melainkan proses menumbuhkan nalar kritis, etika, empati, dan ketangguhan menghadapi masa depan. Melalui sinergi guru, tenaga kependidikan, komite, dan orang tua, kami terus berikhtiar menciptakan lingkungan belajar yang bermakna.',
      'Wassalamu’alaikum warahmatullahi wabarakatuh.',
    ],
  },
  identityItems: [
    { label: 'Nama Satuan Pendidikan', value: 'SMA Negeri 1 Parakansalak' },
    { label: 'Status Sekolah', value: 'Negeri' },
    { label: 'Jenjang Pendidikan', value: 'SMA (Sekolah Menengah Atas)' },
    { label: 'Semboyan Sekolah', value: 'Dhirottshaha Sajawopasana' },
    { label: 'Kabupaten / Provinsi', value: 'Kabupaten Sukabumi, Jawa Barat' },
    { label: 'NPSN & Akreditasi', value: 'Menunggu verifikasi data Dapodik resmi' },
  ],
  organizationStructure: [
    { role: 'Kepala Sekolah', unit: 'Pimpinan Satuan Pendidikan', note: 'Penanggung jawab manajemen & mutu sekolah' },
    { role: 'Wakasek Bidang Kurikulum', unit: 'Akademik & Pembelajaran', note: 'Pengelolaan kurikulum, jadwal, & evaluasi belajar' },
    { role: 'Wakasek Bidang Kesiswaan', unit: 'Pembinaan Karakter & Ekskul', note: 'OSIS, MPK, ekstrakurikuler, & prestasi siswa' },
    { role: 'Wakasek Bidang Sarana Prasarana', unit: 'Fasilitas & Lingkungan', note: 'Pemeliharaan ruang belajar, lab, & aset sekolah' },
    { role: 'Wakasek Bidang Humas', unit: 'Komunikasi & Kemitraan', note: 'Informasi publik, alumni, & hubungan masyarakat' },
    { role: 'Kepala Tata Usaha', unit: 'Administrasi & Layanan', note: 'Persuratan, kearsipan, & administrasi kepegawaian' },
  ],
}

export const schoolStatistics: SchoolStatistic[] = [
  {
    id: 'stat-students',
    label: 'Peserta Didik Aktif',
    value: '900+',
    note: 'Data ilustratif • menunggu sinkronisasi Dapodik',
    isIllustrative: true,
  },
  {
    id: 'stat-teachers',
    label: 'Pendidik & Tendik',
    value: '55+',
    note: 'Data ilustratif • menunggu sinkronisasi Dapodik',
    isIllustrative: true,
  },
  {
    id: 'stat-extracurriculars',
    label: 'Unit Ekstrakurikuler',
    value: '14',
    note: 'Data ilustratif • pembinaan minat & bakat',
    isIllustrative: true,
  },
  {
    id: 'stat-achievements',
    label: 'Capaian Prestasi',
    value: '40+',
    note: 'Data ilustratif • tingkat kab. hingga nasional',
    isIllustrative: true,
  },
]

export const academicPrograms: AcademicProgram[] = [
  {
    id: 'prog-kurikulum',
    title: 'Implementasi Kurikulum Merdeka',
    subtitle: 'Pembelajaran terdiferensiasi & projek penguatan karakter',
    description:
      'Struktur pembelajaran dirancang untuk memberi ruang eksplorasi minat siswa di Fase E (Kelas X) dan pendalaman mata pelajaran pilihan di Fase F (Kelas XI–XII).',
    points: [
      'Pembelajaran intrakurikuler berpusat pada pemahaman konsep dan literasi-numerasi.',
      'Projek Penguatan Profil Pelajar Pancasila (P5) bertema kearifan lokal, kewirausahaan, dan lingkungan.',
      'Pendampingan pemilihan mata pelajaran lanjutan sesuai rencana studi perguruan tinggi dan karier.',
    ],
  },
  {
    id: 'prog-literasi',
    title: 'Budaya Literasi & Riset Siswa',
    subtitle: 'Penguatan daya baca, menulis ilmiah, dan berpikir kritis',
    description:
      'Program pembiasaan literasi sebelum jam pelajaran pertama, bedah buku perpustakaan, serta pembinaan karya tulis ilmiah remaja.',
    points: [
      'Jurnal bacaan berkala di setiap kelas dengan kurasi pustakawan sekolah.',
      'Klinik penulisan esai dan persiapan Olimpiade Sains Nasional (OSN).',
      'Integrasi media pembelajaran digital yang aman dan bertanggung jawab.',
    ],
  },
  {
    id: 'prog-karir',
    title: 'Bimbingan Studi Lanjut & Karier',
    subtitle: 'Pendampingan SNBP, SNBT, dan kesiapan pasca-SMA',
    description:
      'Layanan Bimbingan Konseling (BK) terstruktur untuk membantu siswa memetakan minat, bakat, dan strategi masuk perguruan tinggi negeri maupun vokasi.',
    points: [
      'Pemetaan portofolio akademik sejak kelas XI.',
      'Simulasi asesmen dan bedah jurusan bersama alumni (ilustratif).',
      'Konsultasi individu bersama guru BK dan wali kelas.',
    ],
  },
]

export const schoolFacilities: SchoolFacility[] = [
  {
    id: 'fac-kelas',
    name: 'Ruang Kelas Representatif',
    category: 'Pembelajaran',
    description: 'Ruang belajar dengan pencahayaan alami dan ventilasi udara yang baik untuk mendukung kenyamanan belajar.',
    image:
      'https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'fac-lab',
    name: 'Laboratorium IPA & Komputer',
    category: 'Sains & Teknologi',
    description: 'Sarana praktikum Fisika, Kimia, Biologi, serta laboratorium komputer untuk asesmen dan literasi digital.',
    image:
      'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'fac-perpus',
    name: 'Perpustakaan Sekolah',
    category: 'Literasi',
    description: 'Koleksi buku pelajaran, referensi, karya sastra, dan area baca tenang bagi warga sekolah.',
    image:
      'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'fac-lapangan',
    name: 'Lapangan Upacara & Olahraga',
    category: 'Kesiswaan',
    description: 'Area terbuka serbaguna untuk upacara bendera, kegiatan olahraga, dan pentas kreasi siswa.',
    image:
      'https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=900&q=80',
  },
]
