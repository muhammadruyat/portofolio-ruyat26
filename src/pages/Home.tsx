import { useState } from "react";
import { Link } from "react-router-dom";
import CopyButton from "../components/CopyButton";
import { CONTACT, WA_OPENER } from "../data/site";
import { experiments, featured, type Project, type ProjectLink } from "../data/projects";

const skills: [string, string][] = [
  ["Bahasa", "JavaScript, TypeScript, HTML, CSS"],
  ["Antarmuka", "React, Tailwind CSS, desain responsif"],
  ["Data & backend", "Supabase, localStorage"],
  ["API browser", "Camera API, Geolocation API, PWA (service worker)"],
  ["Deploy", "Cloudflare Pages, Git & GitHub"],
];

function A({ l, className = "link" }: { l: ProjectLink; className?: string }) {
  return l.internal ? (
    <Link to={l.href} className={className}>{l.label}</Link>
  ) : (
    <a href={l.href} className={className} target="_blank" rel="noopener noreferrer">{l.label}</a>
  );
}

const metaLine = (p: Project) => [p.year, p.kind, ...p.stack].filter(Boolean).join(" · ");

function Preview() {
  const [failed, setFailed] = useState(false);
  if (failed)
    return (
      <div className="flex aspect-[8/5] items-center justify-center rounded-lg border border-hair bg-sand p-6 text-center text-sm text-meta">
        Pratinjau Portal Absensi belum tersedia. Buka aplikasinya langsung di absensi.nadasaurus.my.id.
      </div>
    );
  return (
    <img
      src="/assets/preview-absensi.png"
      width={1280}
      height={800}
      alt="Tampilan Portal Absensi Staff Multi-Cabang"
      className="h-auto w-full rounded-lg border border-hair"
      onError={() => setFailed(true)}
    />
  );
}

export default function Home() {
  return (
    <main className="mx-auto max-w-6xl px-5">
      <section className="grid items-center gap-10 pb-16 pt-16 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p className="text-sm text-meta">Web Developer · Cirebon, Indonesia · Terbuka untuk kerja &amp; freelance</p>
          <h1 className="mt-4 text-4xl font-medium sm:text-5xl">Saya membangun aplikasi web praktis untuk operasional harian.</h1>
          <p className="measure mt-5">
            Lulusan RPL dari SMK Bina Cendekia Cirebon. Saya mengerjakan absensi staf, pesanan lewat WhatsApp, dan rekap kasir untuk usaha kecil, dari ide sampai bisa dipakai.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#proyek" className="btn btn-primary">Lihat Proyek</a>
            <a href={WA_OPENER} className="btn btn-ghost" target="_blank" rel="noopener noreferrer">WhatsApp</a>
            <a href={CONTACT.github} className="btn btn-ghost" target="_blank" rel="noopener noreferrer">GitHub</a>
          </div>
        </div>
        <Preview />
      </section>

      <section id="proyek" className="border-t border-hair pt-10">
        <h2 className="text-2xl font-medium sm:text-3xl">Proyek unggulan</h2>
        <div className="mt-6">
          {featured.map((p, i) => (
            <article key={p.slug} className="border-t border-hair py-8 first:border-t-0">
              <p className="num text-xs text-meta">{metaLine(p)}</p>
              <h3 className={`mt-2 font-semibold ${i === 0 ? "text-2xl sm:text-3xl" : "text-xl"}`}>{p.title}</h3>
              <p className="measure mt-2">{p.summary}</p>
              <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1">{p.links.map((l) => <A key={l.href} l={l} />)}</p>
              <details className="mt-4 max-w-[68ch]">
                <summary className="link cursor-pointer text-sm font-medium">Baca studi kasus</summary>
                <dl className="mt-3 space-y-3 text-[15px]">
                  <div><dt className="font-semibold text-ink">Masalah</dt><dd>{p.study.masalah}</dd></div>
                  <div><dt className="font-semibold text-ink">Alur penggunaan</dt><dd>{p.study.alur}</dd></div>
                  <div><dt className="font-semibold text-ink">Keputusan teknis</dt><dd>{p.study.keputusan}</dd></div>
                </dl>
              </details>
            </article>
          ))}
        </div>
      </section>

      <section id="tools" className="border-t border-hair pt-10">
        <h2 className="text-2xl font-medium sm:text-3xl">Eksperimen browser</h2>
        <p className="measure mt-2">Alat kecil yang jalan sepenuhnya di browser, data disimpan lokal.</p>
        <ul className="mt-6">
          {experiments.map((p) => (
            <li key={p.slug} className="border-t border-hair py-5">
              <p className="num text-xs text-meta">{metaLine(p)}</p>
              <h3 className="mt-1 text-lg font-semibold">{p.title}</h3>
              <p className="measure mt-1">{p.summary}</p>
              <p className="mt-2">{p.links.map((l) => <A key={l.href} l={l} />)}</p>
            </li>
          ))}
        </ul>
      </section>

      <section id="tentang" className="mt-6 border-t border-hair pt-10">
        <h2 className="text-2xl font-medium sm:text-3xl">Tentang &amp; kemampuan</h2>
        <p className="measure mt-3">
          Saya lulusan SMK Bina Cendekia Cirebon jurusan Rekayasa Perangkat Lunak. Saya memakai AI untuk mempercepat prototipe dan debugging, tetapi logika, struktur data, dan kerapian kodenya tetap saya pahami dan rapikan sendiri. Terbuka untuk kerja full-time maupun proyek freelance.
        </p>
        <dl className="mt-6 max-w-3xl">
          {skills.map(([k, v]) => (
            <div key={k} className="grid gap-1 border-t border-hair py-3 sm:grid-cols-[11rem_1fr]">
              <dt className="font-semibold text-ink">{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="kontak" className="mt-10 border-t border-hair pt-10">
        <h2 className="text-2xl font-medium sm:text-3xl">Kontak</h2>
        <p className="measure mt-2">Cerita singkat soal kebutuhanmu sudah cukup untuk memulai.</p>
        <div className="mt-5 flex flex-wrap gap-3">
          <a href={WA_OPENER} className="btn btn-primary" target="_blank" rel="noopener noreferrer">Chat WhatsApp</a>
          <CopyButton text={CONTACT.email} label="Salin email" />
        </div>
        <p className="mt-4 flex flex-wrap gap-x-5 gap-y-1">
          <a href={CONTACT.linkedin} className="link" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href={CONTACT.github} className="link" target="_blank" rel="noopener noreferrer">GitHub</a>
          <span className="num text-sm text-meta">{CONTACT.email}</span>
        </p>
      </section>
    </main>
  );
}
