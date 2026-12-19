import { useEffect, useState } from "react";

export const rupiah = (n: number) => "Rp " + Math.round(n).toLocaleString("id-ID");

export const toISO = (d: Date) => {
  const p = (x: number) => String(x).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
};
export const todayISO = () => toISO(new Date());

export const dayLabel = (iso: string) =>
  new Date(iso + "T00:00:00").toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" });

export const digits = (s: string) => s.replace(/\D/g, "");

/** State yang otomatis tersimpan di localStorage. Aman kalau storage diblokir. */
export function useLocalState<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const raw = localStorage.getItem(key);
      return raw === null ? initial : (JSON.parse(raw) as T);
    } catch {
      return initial;
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* storage diblokir: abaikan */
    }
  }, [key, value]);
  return [value, setValue] as const;
}

export async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}
