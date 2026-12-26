# Website SMA Negeri 1 Parakansalak

Proyek ini saat ini berada pada tahap **inisialisasi & setup tech stack** (tanpa tampilan UI, halaman, maupun fitur CRUD).

## Struktur Proyek
```text
D:\Pribadi\Website SMAN\
├── BE\                     # Laravel 13 REST API + Sanctum + MySQL
├── FE\                     # React + TypeScript + Vite + Tailwind CSS v4
├── documentation\
│   └── tech-stack.md       # Dokumentasi lengkap tech stack & panduan
├── .gitignore              # Mengabaikan .env, vendor, node_modules, build, & file AI agent
└── README.md
```

## Menjalankan Proyek Secara Lokal

Pastikan service **MySQL / MariaDB** sudah aktif dengan database `website_sman`.

### Backend (`BE/`)
```powershell
cd BE
php artisan serve
```
Server berjalan di `http://127.0.0.1:8000`.

### Frontend (`FE/`)
```powershell
cd FE
npm run dev
```
Server berjalan di `http://localhost:5173`.

## Script Penting Frontend (`FE/`)
- `npm run dev` — Menjalankan server development Vite
- `npm run build` — Typecheck + build produksi
- `npm run typecheck` — Pemeriksaan TypeScript (`tsc -b --noEmit`)
- `npm run lint` — ESLint (catatan: lihat kompatibilitas `typescript-eslint` dengan TS 7 di `documentation/tech-stack.md`)
- `npm run lint:ox` — Oxlint (kompatibel dengan TypeScript 7)
- `npm run format` — Format kode dengan Prettier
- `npm run format:check` — Cek format kode dengan Prettier

## Dokumentasi
Lihat [documentation/tech-stack.md](documentation/tech-stack.md) untuk daftar lengkap library, versi, alasan pemilihan, serta panduan integrasi **shadcn/ui** dan **Aceternity UI**.
