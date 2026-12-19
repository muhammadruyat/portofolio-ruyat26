// Satu sumber data untuk deskripsi, stack, dan URL proyek.
export type ProjectLink = { label: string; href: string; internal?: boolean };
export type Project = {
  slug: string;
  title: string;
  year: string;
  kind: string;
  stack: string[];
  summary: string;
  links: ProjectLink[];
  study: { masalah: string; alur: string; keputusan: string };
};

export const featured: Project[] = [
  {
    slug: "portal-absensi",
    title: "Portal Absensi Staff Multi-Cabang",
    year: "2026",
    kind: "Production PWA",
    stack: ["JavaScript", "Supabase", "Cloudflare Pages", "PWA", "Camera API", "Geolocation API"],
    summary:
      "Aplikasi absensi staf untuk usaha dengan beberapa cabang. Setiap absen disertai selfie dan lokasi GPS, keterlambatan dihitung per shift, dan admin memantau lewat dashboard berproteksi PIN.",
    links: [
      { label: "Buka aplikasi", href: "https://absensi.nadasaurus.my.id" },
      { label: "Repo portal_absensi", href: "https://github.com/muhammadruyat/portal_absensi" },
    ],
    study: {
      masalah:
        "Absen lewat chat atau buku tulis sulit diverifikasi, apalagi kalau stafnya tersebar di beberapa cabang dengan jam shift berbeda.",
      alur:
        "Staf memilih cabang, mengambil selfie, lalu lokasi dicatat lewat GPS. Sistem membandingkan jam absen dengan jadwal shift untuk menandai keterlambatan. Admin membuka dashboard dengan PIN untuk melihat rekap.",
      keputusan:
        "Camera API dan Geolocation API dipakai langsung dari browser, jadi tidak perlu aplikasi native. Data disimpan di Supabase, hosting di Cloudflare Pages, dan PWA (manifest + service worker) membuatnya bisa dipasang di layar utama ponsel.",
    },
  },
  {
    slug: "katalog-wa",
    title: "Katalog Produk & Order WhatsApp UMKM",
    year: "2026",
    kind: "Live demo",
    stack: ["React", "TypeScript", "localStorage"],
    summary:
      "Katalog sederhana untuk toko atau kafe lokal. Pelanggan memilih produk, aplikasi menyusun rekap pesanan yang rapi, lalu dikirim lewat WhatsApp.",
    links: [{ label: "Coba demo", href: "/tools/katalog-wa", internal: true }],
    study: {
      masalah:
        "Pesanan lewat chat sering berantakan: item tercecer, total salah hitung, dan catatan pelanggan terlewat.",
      alur:
        "Pelanggan memilih produk yang tersedia, mengatur jumlah, memilih ambil di tempat atau antar, lalu menekan kirim. Pesan terformat terbuka di WhatsApp dan bisa disalin. Mode pemilik dipakai untuk menambah produk dan menandai stok habis.",
      keputusan:
        "Tanpa backend: data produk dan keranjang di localStorage, pesan dibuat dengan tautan wa.me. Cukup untuk demo dan mudah dipindah ke database kalau dibutuhkan.",
    },
  },
  {
    slug: "tutup-shift",
    title: "Rekap Tutup Shift & Kasir Harian",
    year: "2026",
    kind: "Live demo",
    stack: ["React", "TypeScript", "localStorage"],
    summary:
      "Alat tutup shift untuk kasir: cocokkan uang laci dengan penjualan tunai, QRIS, dan pengeluaran kecil, lalu kirim atau cetak rekapnya.",
    links: [{ label: "Coba demo", href: "/tools/tutup-shift", internal: true }],
    study: {
      masalah:
        "Setelah staf absen pulang, kasir masih harus mencocokkan uang tunai, QRIS atau transfer, dan pengeluaran kecil. Selisih kas sering baru ketahuan berhari-hari kemudian.",
      alur:
        "Isi modal awal, penjualan tunai, QRIS, pengeluaran kas kecil, dan uang fisik hasil hitungan. Selisih langsung tampil sebagai pas, lebih, atau kurang. Shift disimpan ke riwayat, lalu rekapnya disalin ke WhatsApp atau dicetak.",
      keputusan:
        "Penjualan QRIS dan transfer tidak dihitung sebagai uang di laci, jadi selisih kas hanya membandingkan uang tunai. Semua hitungan berjalan di browser.",
    },
  },
];

export const experiments: Project[] = [
  {
    slug: "finance",
    title: "Pencatat Keuangan",
    year: "",
    kind: "Eksperimen",
    stack: ["React", "localStorage"],
    summary:
      "Catat pemasukan dan pengeluaran, lihat pengeluaran per kategori, dan cek rasio pengeluaran terhadap pemasukan. Tidak memakai AI, hanya perbandingan angka.",
    links: [{ label: "Buka", href: "/finance", internal: true }],
    study: { masalah: "", alur: "", keputusan: "" },
  },
  {
    slug: "prompt-builder",
    title: "AI Prompt Builder",
    year: "",
    kind: "Eksperimen",
    stack: ["React", "TypeScript"],
    summary: "Susun prompt dari potongan kecil: peran, tugas, konteks, nada, dan format. Hasilnya bisa langsung disalin.",
    links: [{ label: "Buka", href: "/prompt-builder", internal: true }],
    study: { masalah: "", alur: "", keputusan: "" },
  },
];
