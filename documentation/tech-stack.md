# Dokumentasi Tech Stack — Website SMA Negeri 1 Parakansalak

Dokumen ini mencatat seluruh teknologi, library, versi terinstal, alasan pemilihan, perintah instalasi, panduan integrasi **shadcn/ui** & **Aceternity UI**, serta cara menjalankan proyek.

---

## 1. Arsitektur Umum
- **Backend (`BE/`)**: Laravel 13 sebagai REST API dengan autentikasi **Laravel Sanctum** dan database **MySQL / MariaDB**.
- **Frontend (`FE/`)**: React 19 + TypeScript + Vite sebagai SPA dengan Tailwind CSS v4.
- **Konfigurasi Environment**:
  - `FE/.env.example` → `VITE_API_BASE_URL=http://127.0.0.1:8000/api`
  - `BE/.env.example` → konfigurasi default MySQL (`DB_CONNECTION=mysql`, `DB_HOST=127.0.0.1`, `DB_PORT=3306`, `DB_DATABASE=website_sman`, `DB_USERNAME=root`, `DB_PASSWORD=`).

---

## 2. Backend (`BE/`) Dependencies

| Teknologi / Package | Versi (`composer.json`) | Fungsi | Alasan Pemilihan |
| --- | --- | --- | --- |
| PHP | `^8.3` (lokal: `8.5.6`) | Runtime bahasa server | Performa modern & dukungan penuh Laravel 13 |
| `laravel/framework` | `^13.17` | Framework backend REST API | Menyediakan routing, Eloquent ORM, Form Request, API Resources, Storage, dan ekosistem matang |
| `laravel/sanctum` | `^4.0` | Autentikasi API (token/SPA) | Ringan, resmi dari Laravel, cocok untuk React SPA + admin panel |
| `laravel/tinker` | `^3.0` | REPL interaktif Laravel | Memudahkan debugging & inspeksi model |
| MySQL / MariaDB (`pdo_mysql`) | Bawaan ekstensi PHP | Database relasional | Standar umum, mudah dikelola di Laragon/XAMPP maupun hosting |
| Laravel Eloquent ORM | Bawaan Laravel 13 | ORM database | Query ekspresif, aman dari SQL injection, relasi rapi |
| Laravel API Resources | Bawaan Laravel 13 | Transformer JSON response | Menjaga konsistensi struktur output API ke frontend |
| Laravel Form Request | Bawaan Laravel 13 | Validasi request terstruktur | Memisahkan logika validasi dari controller |
| Laravel Storage | Bawaan Laravel 13 | Manajemen upload file/gambar | Abstraksi filesystem lokal maupun cloud (`storage:link` aktif) |
| `laravel/pint` (dev) | `^1.27` | Code formatter PHP | Menjaga konsistensi gaya kode PSR/Laravel |
| `phpunit/phpunit` (dev) | `^12.5.12` | Automated testing PHP | Standar pengujian unit & fitur Laravel |

---

## 3. Frontend (`FE/`) Runtime Dependencies

| Library | Versi (`package.json`) | Fungsi | Alasan Pemilihan |
| --- | --- | --- | --- |
| `react` / `react-dom` | `^19.3.1` | Core UI library | Ekosistem besar, performa tinggi, cocok untuk SPA modern |
| `react-router-dom` | `^7.18.8` | Client-side routing | Standar routing React untuk halaman publik & admin |
| `tailwindcss` / `@tailwindcss/vite` | `^4.3.5` | Utility-first CSS framework | Cepat, konsisten, bundle kecil, mendukung design tokens |
| `axios` | `^1.23.0` | HTTP client ke API Laravel | Mendukung interceptor token Sanctum & error handling rapi |
| `@tanstack/react-query` | `^5.108.10` | Server-state management & caching | Mengelola fetch, cache, loading/error state, refetch API secara otomatis |
| `zustand` | `^5.1.1` | Client-state management | Ringan, minimal boilerplate dibanding Redux |
| `react-hook-form` | `^7.94.0` | Form state management | Performa tinggi (minimal re-render) untuk form kontak/PPDB/CMS |
| `zod` | `^4.6.7` | Schema validation TypeScript-first | Validasi ketat dengan inference tipe otomatis |
| `@hookform/resolvers` | `^7.0.29` | Integrasi Zod ↔ React Hook Form | Menghubungkan skema validasi langsung ke form |
| `@tanstack/react-table` | `^9.3.8` | Headless data table | Fleksibel untuk tabel data admin (sort, filter, pagination) |
| `recharts` | `^3.11.3` | Visualisasi grafik/chart | Komponen chart React modern untuk statistik dashboard |
| `embla-carousel-react` | `^8.6.0` | Carousel / slider ringan | Responsif & touch-friendly untuk galeri/banner |
| `date-fns` | `^4.4.0` | Utilitas tanggal & waktu | Ringan, tree-shakeable, mendukung locale Indonesia (`id`) |
| `lucide-react` | `^1.96.0` | Library ikon SVG | Konsisten, ringan, dan pasangan standar shadcn/ui |
| `motion` | `^15.0.3` | Motion for React (animasi) | Paket resmi modern untuk animasi halus & micro-interactions |
| `framer-motion` | `^15.0.3` | Animasi React (sudah ada sebelumnya) | Dipertahankan agar tidak menghapus paket existing; untuk komponen baru disarankan menggunakan `motion` |
| `clsx` | `^2.1.1` | Utilitas conditional className | Dibutuhkan oleh helper `cn()` milik shadcn/ui |
| `tailwind-merge` | `^3.7.3` | Menggabungkan class Tailwind tanpa konflik | Dibutuhkan oleh helper `cn()` milik shadcn/ui |
| `class-variance-authority` | `^0.7.1` | Manajemen varian styling komponen | Fondasi varian tombol/badge/alert shadcn/ui |

---

## 4. Frontend (`FE/`) Development Tools

| Tool | Versi (`package.json`) | Fungsi |
| --- | --- | --- |
| `vite` | `^8.4.5` | Bundler & dev server cepat |
| `typescript` | `~7.1.2` | Type checking statis (`strict: true` di `tsconfig.app.json`) |
| `@vitejs/plugin-react` | `^6.3.1` | Integrasi React + Fast Refresh di Vite |
| `eslint` | `^10.17.0` | Linter JavaScript/TypeScript |
| `@eslint/js` | `^10.0.1` | Rule rekomendasi dasar ESLint |
| `eslint-plugin-react-hooks` | `^7.1.1` | Memastikan aturan React Hooks |
| `eslint-plugin-react-refresh` | `^0.5.8` | Memastikan kompatibilitas Fast Refresh |
| `typescript-eslint` | `^8.77.0` | Plugin ESLint untuk TypeScript *(catatan kompatibilitas di bawah)* |
| `globals` | `^17.15.1` | Definisi global browser untuk ESLint |
| `prettier` | `^3.10.3` | Code formatter konsisten |
| `eslint-config-prettier` | `^10.2.0` | Mematikan rule ESLint yang bentrok dengan Prettier |
| `oxlint` | `^1.98.0` | Linter cepat bawaan template Vite (kompatibel penuh dengan TS 7) |

> **Catatan Penting Kompatibilitas `typescript-eslint` & TypeScript 7.1.2**
> `typescript-eslint@8.77.0` saat ini hanya mendukung peer `typescript >=4.8.4 <6.1.0` dan menampilkan error `typescript-eslint does not support TS 7.0.` saat menjalankan `eslint .`.
> - Untuk linting saat ini gunakan **`npm run lint:ox`** (`oxlint`) yang berjalan normal dengan TypeScript 7.1.2.
> - Jika ingin menjalankan `eslint .` penuh dengan `typescript-eslint`, opsi yang tersedia adalah menunggu rilis `typescript-eslint` yang mendukung TS 7.x atau menurunkan `typescript` ke seri `6.0.x`.

---

## 5. Integrasi shadcn/ui (Konfigurasi Siap Pakai)
Konfigurasi dasar sudah disiapkan **tanpa memasang komponen visual**:
- `FE/components.json` sudah dibuat dengan alias `@/*` mengarah ke `./src/*`.
- `FE/tsconfig.json` & `FE/tsconfig.app.json` sudah memiliki `paths: { "@/*": ["./src/*"] }`.
- `FE/vite.config.ts` sudah memiliki `resolve.alias['@']`.
- `FE/src/lib/utils.ts` sudah menyediakan helper `cn()`.

Saat siap menambahkan komponen di tahap berikutnya, jalankan dari dalam folder `FE/`:
```powershell
npx shadcn@latest add button
```

---

## 6. Panduan Integrasi Aceternity UI (Tanpa Komponen Visual)
Aceternity UI bekerja dengan pola **copy-paste komponen** berbasis **Tailwind CSS + Motion + `cn()` helper**, bukan satu paket npm monolitik.

Persiapan yang **sudah tersedia** di proyek ini:
- Tailwind CSS v4 (`@tailwindcss/vite`)
- `motion` (`motion/react`) dan `framer-motion`
- `clsx` + `tailwind-merge` + `FE/src/lib/utils.ts` (`cn()`)
- Alias import `@/*`

Langkah integrasi nanti saat mulai mendesain UI:
1. Pilih komponen yang diinginkan di `https://ui.aceternity.com/components`.
2. Jika komponen membutuhkan dependensi tambahan (misalnya ikon atau efek khusus), instal sesuai instruksi komponen tersebut.
3. Simpan komponen reusable di `FE/src/components/` (misalnya `FE/src/components/ui/`).
4. Jika kode contoh mengimpor dari `framer-motion`, Anda dapat memakai `motion/react` (direkomendasikan) atau `framer-motion` karena keduanya sudah terpasang.

---

## 7. Struktur Folder

```text
FE/src/
├── assets/
├── components/
├── hooks/
├── layouts/
├── lib/            # utils.ts (cn helper untuk shadcn/ui & Aceternity UI)
├── pages/
├── services/
├── stores/
├── types/
├── utils/
├── App.tsx         # Shell minimal (belum ada UI)
├── index.css       # Import Tailwind v4 & token warna dasar
└── main.tsx

BE/app/Http/
├── Controllers/Api/
├── Requests/
└── Resources/
```

---

## 8. Perintah Instalasi Ulang (Referensi)

### Frontend (`FE/`)
```powershell
npm install @tanstack/react-query zustand react-hook-form zod @hookform/resolvers @tanstack/react-table recharts embla-carousel-react date-fns clsx tailwind-merge class-variance-authority motion
npm install -D eslint @eslint/js globals eslint-plugin-react-hooks eslint-plugin-react-refresh prettier eslint-config-prettier
npm install -D typescript-eslint --legacy-peer-deps
```

### Backend (`BE/`)
```powershell
composer install
php artisan storage:link
```

---

## 9. Cara Menjalankan Proyek

### Backend
```powershell
cd BE
php artisan serve
```

### Frontend
```powershell
cd FE
npm run dev
```
