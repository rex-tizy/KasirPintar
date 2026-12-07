# Keuangan.online — Tahap 1 (Next.js App Router + Tailwind + TypeScript)

Proyek ini adalah hasil konversi prototipe **Keuangan.online** menjadi struktur modular **Next.js App Router** sesuai Blueprint Bagian 6.

## Cakupan Tahap 1
- Struktur folder modular (`src/app/...`, `src/components/...`, `src/lib/...`, `src/context/...`).
- Tampilan desktop (`min-width: 1280px`) lengkap dengan Sidebar lipat, Top Command Bar, Chrome-style Browser Tabs, dan Hero 3D Canvas.
- Data demo multi-entitas (UD Maju Jaya, Jasa Kreatif Studio, Keuangan Pribadi) berjalan di memori browser melalui `ErpContext`.
- Seluruh 16 modul dan 13 modal interaktif berfungsi penuh.

## Menjalankan Lokal
```bash
npm install
npm run dev
```

## Tahap 2 (Menunggu Persetujuan Owner)
- Integrasi Supabase (PostgreSQL, Auth, RLS, RPC `process_sale_with_stock`)
- Halaman `/login`, `/setup`, `/cabang`, `/mata-uang`, `/supplier/[id]`, `/penjualan/[id]/cetak`
- PWA `manifest.json` & `/api/sync-replica`
