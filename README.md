# Portofolio Muhammad Ruyat

Portofolio web developer: aplikasi praktis untuk operasional harian (absensi, order WhatsApp, rekap kasir).

Live: https://portfolio-ruyat.nadasaurus.my.id

## Isi situs

| Route | Isi |
| --- | --- |
| `/` | Beranda: hero, proyek unggulan, eksperimen, tentang, kontak |
| `/tools/katalog-wa` | Katalog Produk & Order WhatsApp UMKM (demo) |
| `/tools/tutup-shift` | Rekap Tutup Shift & Kasir Harian (demo) |
| `/finance` | Pencatat Keuangan dengan Cek Rasio Pengeluaran |
| `/prompt-builder` | AI Prompt Builder |

Semua demo berjalan di browser. Data disimpan di `localStorage` dan tidak dikirim ke server.

## Proyek unggulan

- **Portal Absensi Staff Multi-Cabang** — JavaScript, Supabase, Cloudflare Pages, PWA, Camera API, Geolocation API. [Live](https://absensi.nadasaurus.my.id) · [Repo](https://github.com/muhammadruyat/portal_absensi)
- **Katalog Produk & Order WhatsApp UMKM** — React, TypeScript, localStorage.
- **Rekap Tutup Shift & Kasir Harian** — React, TypeScript, localStorage.

## Stack

Vite, React, TypeScript, Tailwind CSS v4 (`@tailwindcss/vite`), React Router. Deploy di Cloudflare Pages.

## Menjalankan

```bash
git clone https://github.com/muhammadruyat/portofolio-ruyat26.git
cd portofolio-ruyat26
npm install
npm run dev
```

Cek tipe dan build produksi:

```bash
npm run typecheck
npm run build
```

Gambar pratinjau ada di folder `assets/` (root repo). Folder ini disalin ke `dist/assets` oleh script `build`, jadi gambar belum tampil di `npm run dev`, hanya di hasil build dan `npm run preview`.

## Deploy ke Cloudflare Pages

- Build command: `npm run build`
- Build output directory: `dist`
- `public/_headers`: cache immutable untuk bundle di `/static/*`, cache 1 hari untuk `/assets/*`.
- `public/_redirects`: `/finance.html` dan `/prompt-builder.html` dialihkan ke URL baru, sisanya jatuh ke `index.html` untuk routing sisi klien.

## Struktur

```
src/
  data/projects.ts   data proyek (deskripsi, stack, URL) di satu tempat
  data/site.ts       kontak
  pages/             Home, KatalogWa, TutupShift, Finance, PromptBuilder
  components/        Layout, ToolShell, Field, CopyButton
  lib/util.ts        format rupiah, hook localStorage
```

## Kontak

Muhammad Ruyat · [WhatsApp](https://wa.me/6285183226472) · muhammadruyat2223@gmail.com · [LinkedIn](https://www.linkedin.com/in/muhammad-ru-yat-01a5ba454/) · [GitHub](https://github.com/muhammadruyat)
