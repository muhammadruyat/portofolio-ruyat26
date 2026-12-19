export const CONTACT = {
  name: "Muhammad Ruyat",
  email: "muhammadruyat2223@gmail.com",
  whatsapp: "https://wa.me/6285183226472",
  linkedin: "https://www.linkedin.com/in/muhammad-ru-yat-01a5ba454/",
  github: "https://github.com/muhammadruyat",
} as const;

export const WA_OPENER = `${CONTACT.whatsapp}?text=${encodeURIComponent(
  "Halo Ruyat, saya melihat portofolio Anda dan ingin berdiskusi soal proyek/pekerjaan.",
)}`;
