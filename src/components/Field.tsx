import type { InputHTMLAttributes } from "react";

const labelCls = "mb-1 block text-sm font-medium text-ink";

export function Field({ label, id, ...rest }: { label: string; id: string } & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label htmlFor={id} className={labelCls}>{label}</label>
      <input id={id} className="field" {...rest} />
    </div>
  );
}

export function Money({ label, id, value, onChange }: { label: string; id: string; value: string; onChange: (v: string) => void }) {
  return (
    <div>
      <label htmlFor={id} className={labelCls}>{label}</label>
      <input id={id} className="field num" inputMode="numeric" placeholder="0" value={value} onChange={(e) => onChange(e.target.value.replace(/\D/g, ""))} />
    </div>
  );
}
