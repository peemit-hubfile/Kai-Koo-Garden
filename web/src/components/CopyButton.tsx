"use client";
import { useState } from "react";
import { Check, Copy } from "lucide-react";

export function CopyButton({ value, label, done }: { value: string; label: string; done: string }) {
  const [ok, setOk] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(value);
          setOk(true);
          setTimeout(() => setOk(false), 1600);
        } catch {
          /* clipboard blocked — nothing to do */
        }
      }}
      className="inline-flex min-h-9 items-center gap-1.5 rounded-full bg-white px-3 text-[12px] font-semibold text-ink ring-1 ring-ink/10 transition-colors hover:bg-ink hover:text-white"
    >
      {ok ? <Check size={13} /> : <Copy size={13} />}
      {ok ? done : label}
    </button>
  );
}
