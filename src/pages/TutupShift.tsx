import { useState } from "react";
import ToolShell from "../components/ToolShell";
import CopyButton from "../components/CopyButton";
import { Field, Money } from "../components/Field";
import { dayLabel, rupiah, todayISO, useLocalState } from "../lib/util";

type Exp = { id: number; name: string; amount: number };
type Draft = { date: string; kasir: string; shift: string; modal: string; tunai: string; qris: string; fisik: string; exps: Exp[] };
type Saved = { id: number; date: string; shift: string; kasir: string; sales: number; diff: number; text: string };

const blank = (): Draft => ({ date: todayISO(), kasir: "", shift: "Pagi", modal: "", tunai: "", qris: "", fisik: "", exps: [] });
const filled = (): Draft => ({ date: todayISO(), kasir: "Sari", shift: "Pagi", modal: "300000", tunai: "1250000", qris: "840000", fisik: "1460000", exps: [{ id: 1, name: "Beli es batu", amount: 35000 }, { id: 2, name: "Gas LPG", amount: 55000 }] });
const status = (d: number) => (d === 0 ? "Pas" : d > 0 ? "Lebih" : "Kurang");

function calc(d: Draft) {
  const modal = Number(d.modal), tunai = Number(d.tunai), qris = Number(d.qris), fisik = Number(d.fisik);
  const keluar = d.exps.reduce((s, e) => s + e.amount, 0);
  const expected = modal + tunai - keluar;
  return { modal, tunai, qris, fisik, keluar, expected, diff: fisik - expected, sales: tunai + qris };
}

function report(d: Draft) {
  const c = calc(d);
  return [
    "REKAP TUTUP SHIFT",
    `Tanggal: ${dayLabel(d.date)} · Shift: ${d.shift} · Kasir: ${d.kasir.trim() || "-"}`,
    "",
    `Modal awal: ${rupiah(c.modal)}`,
    `Penjualan tunai: ${rupiah(c.tunai)}`,
    `Penjualan QRIS/transfer: ${rupiah(c.qris)}`,
    `Total penjualan: ${rupiah(c.sales)}`,
    `Pengeluaran kas kecil: ${rupiah(c.keluar)}`,
    ...d.exps.map((e) => `  - ${e.name}: ${rupiah(e.amount)}`),
    "",
    `Kas seharusnya di laci: ${rupiah(c.expected)}`,
    `Uang fisik terhitung: ${rupiah(c.fisik)}`,
    `Selisih: ${rupiah(Math.abs(c.diff))} (${status(c.diff)})`,
  ].join("\n");
}

const SAMPLE_HISTORY = (): Saved[] => {
  const d = filled();
  return [{ id: 1, date: d.date, shift: d.shift, kasir: d.kasir, sales: calc(d).sales, diff: calc(d).diff, text: report(d) }];
};

export default function TutupShift() {
  const [d, setD] = useLocalState<Draft>("tutup_shift_draft_v1", blank());
  const [history, setHistory] = useLocalState<Saved[]>("tutup_shift_history_v1", SAMPLE_HISTORY());
  const [exp, setExp] = useState({ name: "", amount: "" });
  const [saved, setSaved] = useState(false);

  const c = calc(d);
  const text = report(d);
  const set = <K extends keyof Draft>(k: K, v: Draft[K]) => setD({ ...d, [k]: v });
  const addExp = () => {
    const amount = Number(exp.amount);
    if (!exp.name.trim() || !(amount > 0)) return;
    set("exps", [...d.exps, { id: Date.now(), name: exp.name.trim(), amount }]);
    setExp({ name: "", amount: "" });
  };
  const save = () => {
    setHistory([{ id: Date.now(), date: d.date, shift: d.shift, kasir: d.kasir.trim() || "-", sales: c.sales, diff: c.diff, text }, ...history]);
    setSaved(true);
    setTimeout(() => setSaved(false), 1800);
  };

  return (
    <ToolShell title="Rekap Tutup Shift & Kasir Harian" intro="Cocokkan uang laci dengan penjualan tunai dan pengeluaran kecil. Penjualan QRIS dan transfer tidak masuk laci, jadi tidak ikut dihitung dalam selisih kas.">
      <div className="grid gap-6 lg:grid-cols-5">
        <section className="panel space-y-4 print:hidden lg:col-span-3">
          <div className="grid gap-3 sm:grid-cols-3">
            <Field id="dt" label="Tanggal" type="date" value={d.date} onChange={(e) => set("date", e.target.value || todayISO())} />
            <div>
              <label htmlFor="sh" className="mb-1 block text-sm font-medium text-ink">Shift</label>
              <select id="sh" className="field" value={d.shift} onChange={(e) => set("shift", e.target.value)}>
                <option>Pagi</option><option>Siang</option><option>Malam</option>
              </select>
            </div>
            <Field id="ks" label="Kasir" value={d.kasir} onChange={(e) => set("kasir", e.target.value)} />
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <Money id="md" label="Modal awal (Rp)" value={d.modal} onChange={(v) => set("modal", v)} />
            <Money id="tn" label="Penjualan tunai (Rp)" value={d.tunai} onChange={(v) => set("tunai", v)} />
            <Money id="qr" label="QRIS / transfer (Rp)" value={d.qris} onChange={(v) => set("qris", v)} />
            <Money id="fs" label="Uang fisik hasil hitung (Rp)" value={d.fisik} onChange={(v) => set("fisik", v)} />
          </div>

          <div>
            <h2 className="text-xl font-medium">Pengeluaran kas kecil</h2>
            <div className="mt-2 grid gap-3 sm:grid-cols-[1fr_9rem_auto] sm:items-end">
              <Field id="en" label="Keperluan" value={exp.name} onChange={(e) => setExp({ ...exp, name: e.target.value })} />
              <Money id="ea" label="Nominal (Rp)" value={exp.amount} onChange={(v) => setExp({ ...exp, amount: v })} />
              <button type="button" className="btn btn-ghost" onClick={addExp}>Tambah</button>
            </div>
            <ul className="mt-2 divide-y divide-hair">
              {d.exps.map((e) => (
                <li key={e.id} className="flex items-center justify-between gap-3 py-2 text-[15px]">
                  <span className="text-ink">{e.name}</span>
                  <span className="flex items-center gap-3"><span className="num">{rupiah(e.amount)}</span>
                    <button type="button" className="link text-sm" aria-label={`Hapus ${e.name}`} onClick={() => set("exps", d.exps.filter((x) => x.id !== e.id))}>Hapus</button></span>
                </li>
              ))}
              {d.exps.length === 0 && <li className="py-2 text-meta">Belum ada pengeluaran.</li>}
            </ul>
          </div>

          <div className="flex flex-wrap gap-3 border-t border-hair pt-4">
            <button type="button" className="btn btn-primary" onClick={save}>{saved ? "Tersimpan" : "Simpan shift"}</button>
            <button type="button" className="btn btn-ghost" onClick={() => setD(filled())}>Isi contoh</button>
            <button type="button" className="btn btn-ghost" onClick={() => setD(blank())}>Kosongkan formulir</button>
          </div>
        </section>

        <section className="space-y-4 lg:col-span-2 print:col-span-5">
          <div className="panel print:border-0 print:p-0">
            <h2 className="text-xl font-medium print:text-2xl">Hasil hitung</h2>
            <dl className="num mt-3 space-y-1 text-[15px]">
              <div className="flex justify-between"><dt>Kas seharusnya</dt><dd>{rupiah(c.expected)}</dd></div>
              <div className="flex justify-between"><dt>Uang fisik</dt><dd>{rupiah(c.fisik)}</dd></div>
              <div className="flex justify-between border-t border-hair pt-2 font-medium text-ink"><dt>Selisih</dt><dd>{rupiah(Math.abs(c.diff))}</dd></div>
            </dl>
            <p className={`mt-2 text-lg font-semibold ${c.diff < 0 ? "text-warn" : "text-ink"}`}>Status: {status(c.diff)}{c.diff < 0 ? " (uang di laci kurang)" : c.diff > 0 ? " (uang di laci lebih)" : ""}</p>
            <pre className="num mt-4 whitespace-pre-wrap break-words rounded-md border border-hair bg-canvas p-3 text-[13px] text-ink">{text}</pre>
            <div className="mt-3 flex flex-wrap gap-3 print:hidden">
              <CopyButton text={text} label="Salin untuk WhatsApp" className="btn btn-primary" />
              <button type="button" className="btn btn-ghost" onClick={() => window.print()}>Cetak</button>
            </div>
          </div>

          <div className="panel print:hidden">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-xl font-medium">Riwayat shift</h2>
              <button type="button" className="btn btn-ghost !py-1" onClick={() => window.confirm("Hapus semua riwayat?") && setHistory([])}>Reset</button>
            </div>
            <ul className="mt-2 divide-y divide-hair">
              {history.map((h) => (
                <li key={h.id} className="flex flex-wrap items-center justify-between gap-2 py-3 text-[15px]">
                  <div>
                    <p className="font-medium text-ink">{dayLabel(h.date)} · {h.shift} · {h.kasir}</p>
                    <p className="num text-sm text-meta">Penjualan {rupiah(h.sales)} · Selisih <span className={h.diff < 0 ? "font-semibold text-warn" : ""}>{rupiah(Math.abs(h.diff))} ({status(h.diff)})</span></p>
                  </div>
                  <span className="flex gap-3"><CopyButton text={h.text} className="link text-sm" />
                    <button type="button" className="link text-sm" aria-label="Hapus riwayat ini" onClick={() => setHistory(history.filter((x) => x.id !== h.id))}>Hapus</button></span>
                </li>
              ))}
              {history.length === 0 && <li className="py-3 text-meta">Belum ada shift tersimpan.</li>}
            </ul>
          </div>
        </section>
      </div>
    </ToolShell>
  );
}
