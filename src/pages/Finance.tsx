import { useState, type FormEvent } from "react";
import ToolShell from "../components/ToolShell";
import { Field } from "../components/Field";
import { dayLabel, rupiah, toISO, useLocalState } from "../lib/util";

type Tx = { id: number; name: string; amount: number; category: string; type: "income" | "expense"; date: string };

const CATS = ["Makanan", "Transportasi", "Hiburan", "Tagihan", "Gaji/Pemasukan"];
const ago = (n: number) => { const d = new Date(); d.setDate(d.getDate() - n); return toISO(d); };
const sample = (): Tx[] => [
  { id: 1, name: "Gaji bulanan", amount: 8500000, category: "Gaji/Pemasukan", type: "income", date: ago(6) },
  { id: 2, name: "Listrik & internet", amount: 1250000, category: "Tagihan", type: "expense", date: ago(5) },
  { id: 3, name: "Belanja makan mingguan", amount: 1100000, category: "Makanan", type: "expense", date: ago(3) },
  { id: 4, name: "Bensin & parkir", amount: 450000, category: "Transportasi", type: "expense", date: ago(2) },
  { id: 5, name: "Langganan streaming", amount: 186000, category: "Hiburan", type: "expense", date: ago(1) },
];

type Check = { label: string; warn: boolean; title: string; text: string };

function ratioCheck(income: number, expense: number): Check {
  const balance = income - expense;
  if (income === 0 && expense === 0)
    return { label: "Menunggu data", warn: false, title: "Belum ada yang dihitung", text: "Catat pemasukan dan pengeluaran, lalu rasionya muncul di sini." };
  if (income === 0)
    return { label: "Perlu perhatian", warn: true, title: "Belum ada pemasukan tercatat", text: `Pengeluaran sudah ${rupiah(expense)}, tapi belum ada pemasukan. Tambahkan dulu supaya rasionya bisa dihitung.` };
  const pct = Math.round((expense / income) * 100);
  if (pct > 100) return { label: "Defisit", warn: true, title: "Pengeluaran melebihi pemasukan", text: `Pengeluaran ${pct}% dari pemasukan, kurang ${rupiah(-balance)}. Cek pos terbesar dulu.` };
  if (pct > 80) return { label: "Waspada", warn: true, title: "Sisa pemasukan tipis", text: `${pct}% pemasukan sudah terpakai. Sisa ${rupiah(balance)}.` };
  if (pct > 60) return { label: "Cukup", warn: false, title: "Masih terkendali", text: `${pct}% pemasukan terpakai. Sisa ${rupiah(balance)}.` };
  return { label: "Longgar", warn: false, title: "Pengeluaran rendah dibanding pemasukan", text: `Baru ${pct}% pemasukan terpakai. Sisa ${rupiah(balance)}.` };
}

export default function Finance() {
  const [txs, setTxs] = useLocalState<Tx[]>("finance_tx_v2", sample());
  const [f, setF] = useState({ name: "", amount: "", category: CATS[0], type: "expense" as Tx["type"] });
  const [err, setErr] = useState("");

  const income = txs.filter((t) => t.type === "income").reduce((s, t) => s + t.amount, 0);
  const expense = txs.filter((t) => t.type === "expense").reduce((s, t) => s + t.amount, 0);
  const byCat = Object.entries(
    txs.filter((t) => t.type === "expense").reduce<Record<string, number>>((m, t) => ({ ...m, [t.category]: (m[t.category] ?? 0) + t.amount }), {}),
  ).sort((a, b) => b[1] - a[1]);
  const check = ratioCheck(income, expense);
  const sorted = [...txs].sort((a, b) => b.date.localeCompare(a.date) || b.id - a.id);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const amount = Number(f.amount);
    if (!f.name.trim()) return setErr("Nama transaksi wajib diisi.");
    if (!(amount > 0)) return setErr("Nominal harus lebih dari 0.");
    setErr("");
    setTxs([...txs, { id: Date.now(), name: f.name.trim(), amount, category: f.category, type: f.type, date: toISO(new Date()) }]);
    setF({ ...f, name: "", amount: "" });
  };

  return (
    <ToolShell title="Pencatat Keuangan" intro="Catat pemasukan dan pengeluaran, lihat uangnya paling banyak habis di mana, lalu cek rasio pengeluaran terhadap pemasukan.">
      <dl className="grid divide-y divide-hair rounded-lg border border-hair bg-white md:grid-cols-3 md:divide-x md:divide-y-0">
        {[["Saldo", income - expense], ["Pemasukan", income], ["Pengeluaran", expense]].map(([k, v]) => (
          <div key={k as string} className="p-5">
            <dt className="text-sm text-meta">{k}</dt>
            <dd className="num mt-1 break-words text-2xl text-ink">{rupiah(v as number)}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-6 grid gap-6 lg:grid-cols-5">
        <div className="space-y-6 lg:col-span-2">
          <form onSubmit={submit} className="panel space-y-3" noValidate>
            <h2 className="text-xl font-medium">Tambah transaksi</h2>
            <Field id="name" label="Nama transaksi" value={f.name} maxLength={40} placeholder="Contoh: Makan siang" onChange={(e) => setF({ ...f, name: e.target.value })} />
            <Field id="amount" label="Nominal (Rp)" type="number" min={1} inputMode="numeric" value={f.amount} placeholder="25000" onChange={(e) => setF({ ...f, amount: e.target.value })} />
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="cat" className="mb-1 block text-sm font-medium text-ink">Kategori</label>
                <select id="cat" className="field" value={f.category} onChange={(e) => setF({ ...f, category: e.target.value, type: e.target.value === "Gaji/Pemasukan" ? "income" : "expense" })}>
                  {CATS.map((c) => <option key={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <label htmlFor="type" className="mb-1 block text-sm font-medium text-ink">Tipe</label>
                <select id="type" className="field" value={f.type} onChange={(e) => setF({ ...f, type: e.target.value as Tx["type"] })}>
                  <option value="expense">Pengeluaran</option>
                  <option value="income">Pemasukan</option>
                </select>
              </div>
            </div>
            {err && <p role="alert" className="text-sm text-warn">Perlu diperbaiki: {err}</p>}
            <button className="btn btn-primary w-full" type="submit">Simpan transaksi</button>
          </form>

          <section className="panel" aria-live="polite">
            <h2 className="text-xl font-medium">Cek Rasio Pengeluaran</h2>
            <p className={`mt-3 text-sm font-semibold ${check.warn ? "text-warn" : "text-meta"}`}>{check.label}</p>
            <p className="font-medium text-ink">{check.title}</p>
            <p className="mt-1 text-[15px]">{check.text}</p>
            <p className="mt-3 border-t border-hair pt-3 text-sm text-meta">
              Ini perbandingan sederhana pengeluaran dengan pemasukan, dihitung di browser tanpa API AI.
            </p>
          </section>
        </div>

        <div className="space-y-6 lg:col-span-3">
          <section className="panel">
            <h2 className="text-xl font-medium">Pengeluaran per kategori</h2>
            {byCat.length === 0 ? (
              <p className="mt-3 text-meta">Belum ada pengeluaran.</p>
            ) : (
              <ul className="mt-4 space-y-3">
                {byCat.map(([c, v]) => (
                  <li key={c}>
                    <div className="flex justify-between gap-3 text-sm"><span className="text-ink">{c}</span><span className="num">{rupiah(v)} · {Math.round((v / expense) * 100)}%</span></div>
                    <div className="mt-1 h-2 bg-sand" aria-hidden="true"><div className="h-full bg-accent" style={{ width: `${(v / expense) * 100}%` }} /></div>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section className="panel">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-xl font-medium">Riwayat transaksi</h2>
              <div className="flex gap-2">
                <button type="button" className="btn btn-ghost !py-1" onClick={() => setTxs(sample())}>Muat contoh data</button>
                <button type="button" className="btn btn-ghost !py-1" onClick={() => window.confirm("Hapus semua transaksi?") && setTxs([])}>Reset</button>
              </div>
            </div>
            {sorted.length === 0 && <p className="mt-4 text-meta">Belum ada transaksi.</p>}
            <ul className="mt-3 max-h-96 divide-y divide-hair overflow-y-auto">
              {sorted.map((t) => (
                <li key={t.id} className="flex items-center gap-3 py-3">
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-medium text-ink">{t.name}</p>
                    <p className="text-sm text-meta">{t.category} · {dayLabel(t.date)}</p>
                  </div>
                  <p className="num whitespace-nowrap text-sm text-ink">{t.type === "income" ? "+" : "−"} {rupiah(t.amount)}</p>
                  <button type="button" className="link text-sm" aria-label={`Hapus ${t.name}`} onClick={() => setTxs(txs.filter((x) => x.id !== t.id))}>Hapus</button>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </ToolShell>
  );
}
