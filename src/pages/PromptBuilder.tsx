import { useLocalState } from "../lib/util";
import ToolShell from "../components/ToolShell";
import CopyButton from "../components/CopyButton";

type S = { role: string; roleCustom: string; task: string; context: string; tone: string; format: string; length: string; rules: string[] };

const OPT = {
  role: ["Programmer Senior", "Guru / Tutor", "Penulis Konten", "Analis Data", "Desainer UI/UX", "Konsultan Karier"],
  tone: ["Santai", "Profesional", "Ramah untuk pemula", "Tegas dan lugas"],
  format: ["Poin-poin", "Langkah demi langkah", "Tabel", "JSON", "Esai singkat", "Kode + penjelasan"],
  length: ["Singkat (maks. 100 kata)", "Sedang (sekitar 300 kata)", "Detail dan lengkap"],
  rules: ["Beri contoh konkret", "Hindari jargon teknis", "Tanyakan dulu jika kurang jelas", "Akhiri dengan ringkasan"],
};
const EMPTY: S = { role: "", roleCustom: "", task: "", context: "", tone: "", format: "", length: "", rules: [] };
const PRESETS: Record<string, S> = {
  "Belajar coding": { ...EMPTY, role: "Guru / Tutor", task: "Jelaskan konsep closure di JavaScript", context: "Saya pemula yang baru paham fungsi dan variabel.", tone: "Ramah untuk pemula", format: "Langkah demi langkah", length: "Sedang (sekitar 300 kata)", rules: ["Beri contoh konkret", "Hindari jargon teknis"] },
  "Review kode": { ...EMPTY, role: "Programmer Senior", task: "Review kode JavaScript berikut dan temukan bug serta potensi perbaikan.", context: "Kode ini adalah aplikasi to-do sederhana tanpa framework.", tone: "Profesional", format: "Poin-poin", length: "Detail dan lengkap", rules: ["Beri contoh konkret", "Akhiri dengan ringkasan"] },
  "Latihan wawancara": { ...EMPTY, role: "Konsultan Karier", task: "Simulasikan wawancara kerja untuk posisi Junior Web Developer, satu pertanyaan per giliran.", context: "Saya fresh graduate dengan satu proyek portofolio.", tone: "Tegas dan lugas", format: "Poin-poin", length: "Singkat (maks. 100 kata)", rules: ["Tanyakan dulu jika kurang jelas"] },
};

function build(s: S) {
  const role = s.roleCustom.trim() || s.role;
  const p: string[] = [];
  if (role) p.push(`Peran:\nBertindaklah sebagai ${role}.`);
  if (s.task.trim()) p.push(`Tugas:\n${s.task.trim()}`);
  if (s.context.trim()) p.push(`Konteks:\n${s.context.trim()}`);
  if (s.tone) p.push(`Nada:\nGunakan gaya bahasa yang ${s.tone.toLowerCase()}.`);
  if (s.format) p.push(`Format keluaran:\n${s.format}.`);
  if (s.length) p.push(`Panjang jawaban:\n${s.length}.`);
  if (s.rules.length) p.push("Aturan tambahan:\n" + s.rules.map((r) => "- " + r).join("\n"));
  return p.join("\n\n");
}

function Chips({ title, items, value, onPick }: { title: string; items: string[]; value: string[]; onPick: (v: string) => void }) {
  return (
    <div>
      <h2 className="mb-2 font-sans text-sm font-semibold">{title}</h2>
      <div className="flex flex-wrap gap-2">
        {items.map((i) => (
          <button key={i} type="button" className="chip" aria-pressed={value.includes(i)} onClick={() => onPick(i)}>{i}</button>
        ))}
      </div>
    </div>
  );
}

export default function PromptBuilder() {
  const [s, setS] = useLocalState<S>("prompt_builder_v2", PRESETS["Belajar coding"]);
  const text = build(s);
  const checks: [string, boolean][] = [
    ["peran", !!(s.roleCustom.trim() || s.role)], ["tugas", !!s.task.trim()], ["konteks", !!s.context.trim()],
    ["nada", !!s.tone], ["format", !!s.format], ["panjang", !!s.length],
  ];
  const done = checks.filter(([, ok]) => ok).length;
  const missing = checks.filter(([, ok]) => !ok).map(([k]) => k);
  const single = (k: "role" | "tone" | "format" | "length") => (v: string) => setS({ ...s, [k]: s[k] === v ? "" : v, ...(k === "role" ? { roleCustom: "" } : {}) });

  return (
    <ToolShell title="AI Prompt Builder" intro="Susun prompt dari bagian-bagian kecil. Hasilnya langsung muncul di sebelah kanan dan bisa disalin.">
      <div className="mb-5 flex flex-wrap items-center gap-2">
        <span className="text-sm text-meta">Contoh:</span>
        {Object.keys(PRESETS).map((n) => <button key={n} type="button" className="chip" onClick={() => setS(PRESETS[n])}>{n}</button>)}
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="panel space-y-6">
          <div>
            <Chips title="Peran AI" items={OPT.role} value={[s.role]} onPick={single("role")} />
            <input className="field mt-2" aria-label="Peran buatan sendiri" maxLength={60} placeholder="Atau tulis sendiri, mis. Dosen Algoritma" value={s.roleCustom} onChange={(e) => setS({ ...s, roleCustom: e.target.value, role: e.target.value.trim() ? "" : s.role })} />
          </div>
          <div>
            <label htmlFor="task" className="mb-2 block text-sm font-semibold text-ink">Tugas utama</label>
            <textarea id="task" className="field" rows={2} placeholder="Apa yang kamu mau AI kerjakan?" value={s.task} onChange={(e) => setS({ ...s, task: e.target.value })} />
          </div>
          <div>
            <label htmlFor="ctx" className="mb-2 block text-sm font-semibold text-ink">Konteks (opsional)</label>
            <textarea id="ctx" className="field" rows={3} placeholder="Latar belakang atau data yang perlu AI ketahui" value={s.context} onChange={(e) => setS({ ...s, context: e.target.value })} />
          </div>
          <Chips title="Nada" items={OPT.tone} value={[s.tone]} onPick={single("tone")} />
          <Chips title="Format keluaran" items={OPT.format} value={[s.format]} onPick={single("format")} />
          <Chips title="Panjang jawaban" items={OPT.length} value={[s.length]} onPick={single("length")} />
          <Chips title="Aturan tambahan" items={OPT.rules} value={s.rules} onPick={(r) => setS({ ...s, rules: s.rules.includes(r) ? s.rules.filter((x) => x !== r) : [...s.rules, r] })} />
        </section>

        <section className="panel self-start lg:sticky lg:top-20">
          <div className="flex items-baseline justify-between gap-3">
            <h2 className="text-xl font-medium">Prompt kamu</h2>
            <span className="num text-xs text-meta">{text ? text.split(/\s+/).length : 0} kata · {text.length} karakter</span>
          </div>
          <p className="mt-2 text-sm text-meta">
            Kelengkapan: <span className="num">{done} dari 6</span>. {missing.length ? `Belum diisi: ${missing.join(", ")}.` : "Prompt sudah lengkap."}
          </p>
          <pre className="num mt-3 max-h-[26rem] min-h-[14rem] overflow-y-auto whitespace-pre-wrap break-words rounded-md border border-hair bg-canvas p-4 text-[13px] leading-relaxed text-ink">
            {text || "Isi formulir di sebelah kiri. Promptmu akan tersusun di sini."}
          </pre>
          <div className="mt-4 flex flex-wrap gap-3">
            <CopyButton text={text} label="Salin prompt" className="btn btn-primary" />
            <button type="button" className="btn btn-ghost" onClick={() => setS(EMPTY)}>Kosongkan</button>
          </div>
        </section>
      </div>
    </ToolShell>
  );
}
