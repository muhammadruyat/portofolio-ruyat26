import { useEffect } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import { CONTACT } from "../data/site";

const nav = [
  { to: "/#proyek", label: "Proyek" },
  { to: "/#tools", label: "Tools" },
  { to: "/#tentang", label: "Tentang" },
  { to: "/#kontak", label: "Kontak" },
];

export default function Layout() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [pathname, hash]);

  return (
    <>
      <header className="sticky top-0 z-10 border-b border-hair bg-canvas print:hidden">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-1 px-5 py-3">
          <Link to="/" className="font-serif text-lg font-semibold text-ink">{CONTACT.name}</Link>
          <nav aria-label="Utama" className="order-3 flex w-full gap-5 overflow-x-auto text-sm sm:order-none sm:w-auto sm:text-[15px]">
            {nav.map((n) => (
              <Link key={n.to} to={n.to} className="whitespace-nowrap text-body hover:text-ink">{n.label}</Link>
            ))}
          </nav>
          <Link to="/#kontak" className="btn btn-primary !py-1.5">Hubungi</Link>
        </div>
      </header>
      <Outlet />
      <footer className="mt-20 border-t border-hair print:hidden">
        <p className="mx-auto max-w-6xl px-5 py-6 text-sm text-meta">© 2026 Muhammad Ruyat · Cirebon, Indonesia</p>
      </footer>
    </>
  );
}
