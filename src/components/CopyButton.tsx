import { useState } from "react";
import { copyText } from "../lib/util";

export default function CopyButton({ text, label = "Salin", className = "btn btn-ghost" }: { text: string; label?: string; className?: string }) {
  const [state, setState] = useState<"idle" | "ok" | "fail">("idle");
  return (
    <button
      type="button"
      className={className}
      onClick={async () => {
        setState((await copyText(text)) ? "ok" : "fail");
        setTimeout(() => setState("idle"), 1800);
      }}
    >
      {state === "ok" ? "Tersalin" : state === "fail" ? "Gagal, salin manual" : label}
    </button>
  );
}
