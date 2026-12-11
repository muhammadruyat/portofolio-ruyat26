# Portofolio Muhammad Ruyat

Website portofolio pribadi saya sebagai Web Developer & AI-Assisted Programmer. Isinya profil singkat, daftar keahlian, dan proyek-proyek yang pernah saya bangun, termasuk dua demo yang bisa langsung dicoba di browser.

**Website:** https://porto
folio-ruyat.nadasaurus.my.id

![Pratinjau portofolio](assets/preview-absensi.png)

## Proyek

| Proyek | Status | Teknologi |
| --- | --- | --- |
| [Smart Finance & Expense Tracker](./finance.html) | Live | HTML, Tailwind CSS, JavaScript, Chart.js, LocalStorage |
| [Interactive AI Prompt Builder](./prompt-builder.html) | Live | HTML, Tailwind CSS, JavaScript |
| [Portal Absensi Staff Multi-Cabang](https://absensi.nadasaurus.my.id) | Live | PHP, MySQL, Tailwind CSS, JavaScript, Camera API |

### Smart Finance & Expense Tracker
Pencatat pemasukan dan pengeluaran pribadi. Ada ringkasan saldo, grafik donat pengeluaran per kategori, dan insight otomatis yang membaca rasio pengeluaran terhadap pemasukan. Data disimpan di localStorage, jadi tidak ada yang dikirim ke server.

![Smart Finance Tracker](assets/preview-finance.png)

### Interactive AI Prompt Builder
Alat untuk menyusun prompt AI dari bagian-bagian kecil: peran, tugas, konteks, nada, format, dan aturan tambahan. Hasilnya langsung tersusun, lengkap dengan indikator kelengkapan dan tombol salin.

![AI Prompt Builder](assets/preview-prompt.png)

### Portal Absensi Staff Multi-Cabang
Aplikasi absensi karyawan berbasis web untuk operasional bisnis nyata: validasi foto selfie dari browser, pencatatan multi-cabang, deteksi keterlambatan otomatis, dan dashboard admin berproteksi PIN untuk memantau kehadiran serta ekspor laporan. Demo: https://absensi.nadasaurus.my.id

## Teknologi

- **Front-end:** HTML5, CSS3, Tailwind CSS (via CDN), JavaScript
- **Back-end:** PHP dan MySQL (dipakai di proyek absensi)
- **Library:** Chart.js
- **Browser API:** LocalStorage, Camera API, Geolocation API
- **Alur kerja:** pengembangan dibantu AI (prompt engineering dan rapid prototyping), dengan kode yang tetap saya baca, uji, dan rapikan sendiri

## Struktur Folder

```
.
├── index.html            # halaman utama portofolio
├── finance.html          # demo Smart Finance Tracker
├── prompt-builder.html   # demo AI Prompt Builder
├── .htaccess             # URL tanpa ekstensi .html (server Apache)
├── assets/
│   ├── preview-finance.png
│   ├── preview-prompt.png
│   └── preview-absensi.png
└── README.md
```

## Menjalankan di Komputer

Tidak perlu instalasi atau build. Semua halaman adalah file HTML statis.

```bash
git clone https://github.com/muhammadruyat/portofolio-ruyat.git
cd portofolio-ruyat
```

Lalu buka `index.html` di browser. Koneksi internet dibutuhkan karena Tailwind CSS, Chart.js, dan font dimuat lewat CDN.

## Kontak

Saya terbuka untuk pekerjaan dan proyek freelance.

- WhatsApp: [wa.me/6285183226472](https://wa.me/6285183226472)
- Email: muhammadruyat2223@gmail.com
- LinkedIn: [Muhammad Ruyat](https://www.linkedin.com/in/muhammad-ru-yat-01a5ba454/)
- GitHub: [@muhammadruyat](https://github.com/muhammadruyat)
