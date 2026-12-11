# Portofolio Muhammad Ruyat

Ini repo website portofolio saya. Isinya profil singkat, keahlian, dan beberapa aplikasi web yang pernah saya bangun. Dua di antaranya bisa dicoba langsung di browser, satu lagi sudah dipakai untuk operasional nyata.

Website: https://portfolio-ruyat.nadasaurus.my.id

## Tentang saya

Lulusan SMK Bina Cendekia Cirebon jurusan Rekayasa Perangkat Lunak. Saya suka bikin aplikasi web praktis yang membantu pekerjaan harian, seperti absensi karyawan dan pencatat keuangan.

Saya memakai AI untuk mempercepat coding dan debugging. Alur logika, struktur database, dan perapian kodenya tetap saya pahami dan kerjakan sendiri.

Lagi terbuka untuk kerja maupun proyek freelance.

## Proyek

### Smart Finance & Expense Tracker
Pencatat pemasukan dan pengeluaran. Ada ringkasan saldo, grafik donat per kategori, dan insight sederhana yang membandingkan pengeluaran dengan pemasukan. Data disimpan di localStorage, jadi tidak dikirim ke server mana pun.

Coba: [finance.html](./finance.html) | Stack: HTML, Tailwind CSS, JavaScript, Chart.js

![Smart Finance Tracker](assets/preview-finance.png)

### Interactive AI Prompt Builder
Alat untuk menyusun prompt AI dari potongan-potongan kecil: peran, tugas, konteks, nada, format, dan aturan tambahan. Prompt langsung tersusun di samping, lengkap dengan indikator kelengkapan dan tombol salin.

Coba: [prompt-builder.html](./prompt-builder.html) | Stack: HTML, Tailwind CSS, JavaScript

![AI Prompt Builder](assets/preview-prompt.png)

### Portal Absensi Staff Multi-Cabang
Aplikasi absensi untuk operasional bisnis nyata. Staf mencatat Open/Close dengan selfie dan lokasi GPS, keterlambatan dideteksi per shift, dan admin memantau semua cabang dari satu dashboard.

Coba: https://absensi.nadasaurus.my.id | Stack: JavaScript, Supabase, Cloudflare Pages, Camera API, Geolocation API

![Portal Absensi](assets/preview-absensi.png)

## Keahlian

HTML, CSS (Tailwind), JavaScript, PHP, dan MySQL. Alur kerja saya memakai AI untuk prototipe cepat, lalu hasilnya saya uji dan rapikan sendiri.

## Menjalankan di komputer

Semua halaman adalah file HTML statis, jadi tidak perlu build.

```bash
git clone https://github.com/muhammadruyat/portofolio-ruyat.git
cd portofolio-ruyat
```

Buka `index.html` di browser. Butuh koneksi internet karena Tailwind, Chart.js, dan font dimuat dari CDN.

File `.htaccess` dipakai di server Apache supaya URL tampil tanpa `.html`. Kalau dibuka dari komputer, file ini tidak berpengaruh.

## Kontak

- WhatsApp: https://wa.me/6285183226472
- Email: muhammadruyat2223@gmail.com
- LinkedIn: https://www.linkedin.com/in/muhammad-ru-yat-01a5ba454/
- GitHub: https://github.com/muhammadruyat
