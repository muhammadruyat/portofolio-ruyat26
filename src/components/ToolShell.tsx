import type { ReactNode } from "react";
import { Link } from "react-router-dom";

export default function ToolShell({ title, intro, children }: { title: string; intro: string; children: ReactNode }) {
  return (
    <main className="mx-auto max-w-6xl px-5 pt-8">
      <div className="print:hidden">
        <Link to="/" className="link text-sm">← Kembali ke portofolio</Link>
        <h1 className="mt-4 text-3xl font-medium sm:text-4xl">{title}</h1>
        <p className="measure mt-2">{intro}</p>
        <p className="mt-1 text-sm text-meta">Data tersimpan di browser ini (localStorage) dan tidak dikirim ke server mana pun.</p>
      </div>
      <div className="mt-8">{children}</div>
    </main>
  );
}
