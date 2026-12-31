import type { AdmissionStep, FaqItem } from '@/types'

export const admissionsData = {
  notice:
    'Halaman ini menyajikan struktur informasi SPMB / PPDB sebagai referensi antarmuka. Jadwal pendaftaran aktif, kuota jalur, dan ketentuan resmi mengacu pada pengumuman resmi Dinas Pendidikan Provinsi Jawa Barat.',
  pathways: [
    {
      name: 'Jalur Domisili / Zonasi',
      description: 'Diperuntukkan bagi calon peserta didik yang berdomisili di dalam wilayah zonasi yang ditetapkan pemerintah daerah.',
    },
    {
      name: 'Jalur Afirmasi',
      description: 'Memberikan akses pendidikan bagi calon peserta didik dari keluarga ekonomi tidak mampu dan penyandang disabilitas.',
    },
    {
      name: 'Jalur Mutasi / Perpindahan Tugas',
      description: 'Bagi calon peserta didik yang mengikuti perpindahan tugas orang tua/wali atau anak guru/tenaga kependidikan.',
    },
    {
      name: 'Jalur Prestasi',
      description: 'Berdasarkan capaian nilai rapor maupun prestasi akademik dan non-akademik yang terverifikasi.',
    },
  ],
  documents: [
    'Kartu Keluarga (KK) yang masih berlaku sesuai ketentuan Dinas Pendidikan.',
    'Akta Kelahiran atau surat keterangan lahir calon peserta didik.',
    'Ijazah SMP/MTs atau Surat Keterangan Lulus (SKL) resmi dari sekolah asal.',
    'Rapor semester 1 s.d. 5 SMP/MTs yang telah disahkan.',
    'Dokumen pendukung khusus sesuai jalur (kartu program afirmasi, surat tugas orang tua, atau sertifikat prestasi).',
    'Pas foto terbaru sesuai ketentuan ukuran pada portal pendaftaran.',
  ],
  steps: [
    {
      step: 1,
      title: 'Pemantauan Pengumuman Resmi',
      description: 'Calon peserta didik dan orang tua memantau jadwal resmi SPMB/PPDB Provinsi Jawa Barat melalui portal dinas dan informasi sekolah.',
    },
    {
      step: 2,
      title: 'Penyiapan & Pemindaian Berkas',
      description: 'Menyiapkan seluruh dokumen persyaratan asli dan salinan digital yang jelas terbaca.',
    },
    {
      step: 3,
      title: 'Pendaftaran Akun & Pemilihan Jalur',
      description: 'Mengisi formulir pendaftaran daring pada portal resmi SPMB/PPDB sesuai jalur yang memenuhi syarat.',
    },
    {
      step: 4,
      title: 'Verifikasi Data & Daftar Ulang',
      description: 'Mengikuti proses verifikasi berkas oleh panitia dan melakukan daftar ulang bagi peserta yang dinyatakan diterima.',
    },
  ] satisfies AdmissionStep[],
  importantDatesPlaceholder: [
    {
      phase: 'Sosialisasi & Persiapan Dokumen',
      period: 'Menunggu jadwal resmi Disdik Jabar',
      status: 'Belum dibuka',
    },
    {
      phase: 'Pendaftaran Tahap 1',
      period: 'Menunggu pengumuman resmi',
      status: 'Belum dibuka',
    },
    {
      phase: 'Pendaftaran Tahap 2',
      period: 'Menunggu pengumuman resmi',
      status: 'Belum dibuka',
    },
    {
      phase: 'Daftar Ulang Peserta Diterima',
      period: 'Menunggu pengumuman resmi',
      status: 'Belum dibuka',
    },
  ],
  faqs: [
    {
      id: 'faq-1',
      question: 'Kapan pendaftaran SPMB / PPDB SMAN 1 Parakansalak dibuka?',
      answer:
        'Jadwal pembukaan pendaftaran mengikuti kalender resmi Dinas Pendidikan Provinsi Jawa Barat. Tanggal aktif akan diperbarui segera setelah surat edaran resmi diterbitkan.',
    },
    {
      id: 'faq-2',
      question: 'Apakah pendaftaran dilakukan secara langsung di sekolah atau daring?',
      answer:
        'Mengacu pada sistem SPMB/PPDB SMA Negeri di Jawa Barat, pendaftaran umumnya dilaksanakan secara daring melalui portal resmi Disdik Jabar, dengan layanan konsultasi/posko informasi di sekolah bagi yang membutuhkan bantuan.',
    },
    {
      id: 'faq-3',
      question: 'Dokumen apa saja yang perlu disiapkan sejak awal?',
      answer:
        'Calon peserta didik disarankan menyiapkan Kartu Keluarga, Akta Kelahiran, Rapor SMP/MTs semester 1–5, Surat Keterangan Lulus/Ijazah, serta dokumen pendukung jalur afirmasi atau prestasi bila ada.',
    },
    {
      id: 'faq-4',
      question: 'Bagaimana jika terdapat kendala saat mengunggah berkas?',
      answer:
        'Orang tua atau calon siswa dapat menghubungi posko layanan informasi sekolah pada jam kerja untuk mendapatkan panduan teknis sesuai prosedur resmi.',
    },
  ] satisfies FaqItem[],
}
