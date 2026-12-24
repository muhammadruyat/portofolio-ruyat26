# Portfolio Muhammad Ruyat

Website portfolio Muhammad Ruyat — web developer untuk UMKM, berbasis Yogyakarta dan melayani online.
Live di https://portfolio-ruyat.nadasaurus.my.id

## Isi

- `index.html` — halaman utama: perkenalan & data diri, layanan UMKM, proyek unggulan,
  6 konsep solusi UMKM interaktif (katalog + order WhatsApp, kasir/POS, booking & antrian,
  stok & piutang, landing page, pembayaran online/payment gateway simulasi), dan konsultasi
  yang menyusun pesan WhatsApp.
- `demo-sense/` — demo publik Nadasaurus Sense, data contoh, tanpa login.
- `demo-bot-wa/` — simulasi chat bot WhatsApp pencatat transaksi.
- `finance.html`, `prompt-builder.html` — proyek Smart Finance dan AI Prompt Builder.
- `assets/` — gambar preview proyek dan gambar pratinjau tautan (OG).

Konsep UMKM berlabel jelas "Konsep · Siap Dibangun" dan pembayaran online adalah simulasi;
integrasi asli memakai penyedia payment gateway resmi dengan akun merchant usaha.

## Deploy

Situs statis di Cloudflare Workers (static assets), Worker `portofolio-ruyat26`,
custom domain `portfolio-ruyat.nadasaurus.my.id`. Konfigurasi di `wrangler.toml`.
