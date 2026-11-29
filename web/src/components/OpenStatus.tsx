"use client";
import { useEffect, useState } from "react";
import type { Locale } from "@/lib/types";

/** Live open/closed chip from the Google Maps hours (daily 07:00–18:00, Asia/Bangkok). */
const OPEN = 7;
const CLOSE = 18;

function bangkokHour() {
  const parts = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Bangkok", hour: "numeric", minute: "numeric", hour12: false }).formatToParts(new Date());
  const h = Number(parts.find((p) => p.type === "hour")?.value ?? 0);
  const m = Number(parts.find((p) => p.type === "minute")?.value ?? 0);
  return h + m / 60;
}

export function OpenStatus({ lang, className = "" }: { lang: Locale; className?: string }) {
  const [open, setOpen] = useState<boolean | null>(null);
  useEffect(() => {
    const tick = () => {
      const h = bangkokHour();
      setOpen(h >= OPEN && h < CLOSE);
    };
    tick();
    const id = setInterval(tick, 60_000);
    return () => clearInterval(id);
  }, []);
  if (open === null) return null;
  const th = lang === "th";
  const text = open ? (th ? "เปิดอยู่ · ปิด 18:00" : "Open · until 6 PM") : th ? "ปิดแล้ว · เปิด 07:00" : "Closed · opens 7 AM";
  return (
    <span className={`inline-flex items-center gap-2 text-[12px] font-medium text-ink-soft ${className}`} title={th ? "เวลาตาม Google Maps" : "Hours per Google Maps"}>
      <span className="relative flex h-2 w-2">
        {open && <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-moss opacity-70" />}
        <span className={`relative inline-flex h-2 w-2 rounded-full ${open ? "bg-[#5f8a4a]" : "bg-persimmon"}`} />
      </span>
      {text}
    </span>
  );
}
