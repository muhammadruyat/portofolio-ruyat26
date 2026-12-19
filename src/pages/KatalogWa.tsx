import { useState, type FormEvent } from "react";
import ToolShell from "../components/ToolShell";
import CopyButton from "../components/CopyButton";
import { Field } from "../components/Field";
import { digits, rupiah, useLocalState } from "../lib/util";

type Product = { id: number; name: string; price: number; category: string; available: boolean };
type Order = { shop: string; wa: string; name: string; mode: "ambil" | "antar"; address: string; note: string };

const SAMPLE: Product[] = [
  { id: 1, name: "Kopi Susu", price: 18000, category: "Minuman", available: true },
  { id: 2, name: "Americano", price: 15000, category: "Minuman", available: true },
  { id: 3, name: "Es Teh Lemon", price: 12000, category: "Minuman", available: false },
  { id: 4, name: "Roti Bakar Cokelat", price: 16000, category: "Makanan", available: true },
  { id: 5, name: "Nasi Goreng Kampung", price: 25000, category: "Makanan", available: true },
  { id: 6, name: "Kentang Goreng", price: 15000, category: "Camilan", available: true },
  { id: 7, name: "Pisang Keju", price: 14000, category: "Camilan", available: true },
];
const EMPTY_ORDER: Order = { shop: "Kedai Contoh", wa: "", name: "", mode: "ambil", address: "", note: "" };

export default function KatalogWa() {
  const [products, setProducts] = useLocalState<Product[]>("katalog_products_v1", SAMPLE);
  const [cart, setCart] = useLocalState<Record<number, number>>("katalog_cart_v1", {});
  const [order, setOrder] = useLocalState<Order>("katalog_order_v1", EMPTY_ORDER);
  const [cat, setCat] = useState("Semua");
  const [owner, setOwner] = useState(false);
  const [err, setErr] = useState("");
  const [form, setForm] = useState({ name: "", price: "", category: "" });
  const [editId, setEditId] = useState<number | null>(null);

  const cats = ["Semua", ...Array.from(new Set(products.map((p) => p.category)))];
  const activeCat = cats.includes(cat) ? cat : "Semua";
  const visible = products.filter((p) => activeCat === "Semua" || p.category === activeCat);
  const lines = products.filter((p) => p.available && (cart[p.id] ?? 0) > 0).map((p) => ({ p, qty: cart[p.id] }));
  const total = lines.reduce((s, l) => s + l.p.price * l.qty, 0);
  const upd = <K extends keyof Order>(k: K, v: Order[K]) => setOrder({ ...order, [k]: v });
  const setQty = (id: number, q: number) =>
    setCart((c) => {
      const n = { ...c };
      if (q <= 0) delete n[id];
      else n[id] = q;
      return n;
    });

  const message = [
    `*Pesanan baru — ${order.shop.trim() || "Toko"}*`,
    `Nama: ${order.name.trim() || "-"}`,
    order.mode === "ambil" ? "Metode: Ambil di tempat" : `Metode: Antar ke ${order.address.trim() || "-"}`,
    "",
    ...lines.map((l, i) => `${i + 1}. ${l.p.name} x${l.qty} — ${rupiah(l.p.price * l.qty)}`),
    "",
    `Total: ${rupiah(total)}${order.mode === "antar" ? " (belum termasuk ongkir)" : ""}`,
    ...(order.note.trim() ? [`Catatan: ${order.note.trim()}`] : []),
  ].join("\n");

  const send = () => {
    if (!lines.length) return setErr("Keranjang masih kosong.");
    if (!order.name.trim()) return setErr("Isi nama pemesan dulu.");
    if (order.mode === "antar" && !order.address.trim()) return setErr("Isi alamat antar.");
    setErr("");
    let d = digits(order.wa);
    if (d.startsWith("0")) d = "62" + d.slice(1);
    window.open(`https://wa.me/${d}?text=${encodeURIComponent(message)}`, "_blank", "noopener");
  };

  const saveProduct = (e: FormEvent) => {
    e.preventDefault();
    const price = Number(form.price);
    if (!form.name.trim() || !(price > 0)) return;
    const category = form.category.trim() || "Lainnya";
    if (editId !== null) setProducts(products.map((p) => (p.id === editId ? { ...p, name: form.name.trim(), price, category } : p)));
    else setProducts([...products, { id: Date.now(), name: form.name.trim(), price, category, available: true }]);
    setForm({ name: "", price: "", category: "" });
    setEditId(null);
  };

  return (
    <ToolShell title="Katalog Produk & Order WhatsApp" intro="Pilih produk, isi data pemesan, lalu kirim rekap pesanan yang rapi lewat WhatsApp. Aktifkan mode pemilik untuk mengelola produk.">
      <div className="grid gap-6 lg:grid-cols-5">
        <section className="lg:col-span-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2" role="group" aria-label="Kategori">
              {cats.map((c) => <button key={c} type="button" className="chip" aria-pressed={c === activeCat} onClick={() => setCat(c)}>{c}</button>)}
            </div>
            <label className="flex items-center gap-2 text-sm text-ink">
              <input type="checkbox" checked={owner} onChange={(e) => setOwner(e.target.checked)} /> Mode pemilik
            </label>
          </div>
          <ul className="mt-4 divide-y divide-hair rounded-lg border border-hair bg-white">
            {visible.map((p) => (
              <li key={p.id} className="flex flex-wrap items-center gap-3 p-4">
                <div className="min-w-0 flex-1">
                  <p className="font-medium text-ink">{p.name}</p>
                  <p className="text-sm text-meta"><span className="num">{rupiah(p.price)}</span> · {p.category}{!p.available && <span className="font-semibold text-warn"> · Stok habis</span>}</p>
                </div>
                {owner ? (
                  <div className="flex gap-2 text-sm">
                    <button type="button" className="btn btn-ghost !py-1" onClick={() => setProducts(products.map((x) => (x.id === p.id ? { ...x, available: !x.available } : x)))}>{p.available ? "Tandai habis" : "Tandai tersedia"}</button>
                    <button type="button" className="btn btn-ghost !py-1" onClick={() => { setEditId(p.id); setForm({ name: p.name, price: String(p.price), category: p.category }); }}>Edit</button>
                    <button type="button" className="btn btn-ghost !py-1" onClick={() => setProducts(products.filter((x) => x.id !== p.id))}>Hapus</button>
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <button type="button" className="btn btn-ghost !px-3 !py-1" aria-label={`Kurangi ${p.name}`} disabled={!p.available || !cart[p.id]} onClick={() => setQty(p.id, (cart[p.id] ?? 0) - 1)}>−</button>
                    <span className="num w-6 text-center">{cart[p.id] ?? 0}</span>
                    <button type="button" className="btn btn-ghost !px-3 !py-1" aria-label={`Tambah ${p.name}`} disabled={!p.available} onClick={() => setQty(p.id, (cart[p.id] ?? 0) + 1)}>+</button>
                  </div>
                )}
              </li>
            ))}
            {visible.length === 0 && <li className="p-4 text-meta">Belum ada produk.</li>}
          </ul>

          {owner && (
            <form onSubmit={saveProduct} className="panel mt-4 space-y-3">
              <h2 className="text-xl font-medium">{editId !== null ? "Edit produk" : "Tambah produk"}</h2>
              <div className="grid gap-3 sm:grid-cols-3">
                <Field id="pn" label="Nama" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                <Field id="pp" label="Harga (Rp)" inputMode="numeric" value={form.price} onChange={(e) => setForm({ ...form, price: digits(e.target.value) })} />
                <Field id="pc" label="Kategori" value={form.category} placeholder="Minuman" onChange={(e) => setForm({ ...form, category: e.target.value })} />
              </div>
              <div className="flex flex-wrap gap-3">
                <button type="submit" className="btn btn-primary">{editId !== null ? "Simpan perubahan" : "Tambah produk"}</button>
                {editId !== null && <button type="button" className="btn btn-ghost" onClick={() => { setEditId(null); setForm({ name: "", price: "", category: "" }); }}>Batal edit</button>}
                <button type="button" className="btn btn-ghost" onClick={() => { setProducts(SAMPLE); setCart({}); }}>Muat contoh data</button>
                <button type="button" className="btn btn-ghost" onClick={() => window.confirm("Hapus semua produk?") && (setProducts([]), setCart({}))}>Reset</button>
              </div>
            </form>
          )}
        </section>

        <section className="space-y-4 lg:col-span-2">
          <div className="panel space-y-3">
            <h2 className="text-xl font-medium">Pesanan</h2>
            <Field id="shop" label="Nama toko" value={order.shop} onChange={(e) => upd("shop", e.target.value)} />
            <Field id="wa" label="Nomor WhatsApp toko" inputMode="tel" placeholder="08xxxxxxxxxx" value={order.wa} onChange={(e) => upd("wa", e.target.value)} />
            <Field id="cn" label="Nama pemesan" value={order.name} onChange={(e) => upd("name", e.target.value)} />
            <fieldset>
              <legend className="mb-1 text-sm font-medium text-ink">Metode</legend>
              <div className="flex gap-2">
                <button type="button" className="chip" aria-pressed={order.mode === "ambil"} onClick={() => upd("mode", "ambil")}>Ambil di tempat</button>
                <button type="button" className="chip" aria-pressed={order.mode === "antar"} onClick={() => upd("mode", "antar")}>Antar</button>
              </div>
            </fieldset>
            {order.mode === "antar" && <Field id="ad" label="Alamat antar" value={order.address} onChange={(e) => upd("address", e.target.value)} />}
            <div>
              <label htmlFor="nt" className="mb-1 block text-sm font-medium text-ink">Catatan</label>
              <textarea id="nt" className="field" rows={2} placeholder="Contoh: less sugar" value={order.note} onChange={(e) => upd("note", e.target.value)} />
            </div>
            <p className="flex justify-between border-t border-hair pt-3 text-ink"><span>Total</span><span className="num font-medium">{rupiah(total)}</span></p>
            {err && <p role="alert" className="text-sm text-warn">Perlu diperbaiki: {err}</p>}
            <button type="button" className="btn btn-primary w-full" onClick={send}>Kirim Order via WhatsApp</button>
            <p className="text-sm text-meta">Kosongkan nomor untuk memilih kontak sendiri di WhatsApp.</p>
          </div>

          <div className="panel">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-xl font-medium">Preview pesan</h2>
              <CopyButton text={message} label="Salin pesan" className="btn btn-ghost !py-1" />
            </div>
            <pre className="num mt-3 whitespace-pre-wrap break-words rounded-md border border-hair bg-canvas p-3 text-[13px] text-ink">{lines.length ? message : "Pilih produk dulu, pesannya tersusun di sini."}</pre>
          </div>
        </section>
      </div>
    </ToolShell>
  );
}
