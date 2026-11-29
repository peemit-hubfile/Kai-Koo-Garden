"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { Locale, PlantImage } from "@/lib/types";
import { daysSince, t } from "@/lib/format";
import { KEYS, useList } from "@/lib/store";
import { PlantArt } from "./PlantArt";

export function PlantGallery({ images, lang, noPhoto, exactLabel, sampleLabel }: { images: PlantImage[]; lang: Locale; noPhoto: string; exactLabel: string; sampleLabel: string }) {
  const [i, setI] = useState(0);
  if (!images.length) return <PlantArt seed={2} label={noPhoto} className="aspect-[4/5] " />;
  const img = images[i];
  return (
    <div>
      <div className="relative aspect-[4/5] overflow-hidden bg-paper-2">
        <AnimatePresence mode="wait">
          <motion.div key={img.src} className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
            <Image src={img.src.includes("unsplash") ? `${img.src}?auto=format&fit=crop&w=1400&q=80` : img.src} alt={t(img.alt, lang)} fill priority sizes="(max-width:1024px) 100vw, 50vw" className="object-cover" />
          </motion.div>
        </AnimatePresence>
        <span className={`absolute bottom-3 left-3 rounded-[2px] px-3 py-1 text-xs font-semibold ${img.isActualPlant ? "bg-ink text-paper" : "bg-persimmon text-white"}`}>
          {img.isActualPlant ? exactLabel : sampleLabel}
        </span>
      </div>
      {images.length > 1 && (
        <div className="mt-3 flex gap-2 overflow-x-auto">
          {images.map((im, k) => (
            <button key={im.src} onClick={() => setI(k)} aria-label={`${k + 1}`} aria-current={k === i} className={`relative h-20 w-16 shrink-0 overflow-hidden ring-2 ${k === i ? "ring-ink" : "ring-transparent"}`}>
              <Image src={im.src} alt="" fill sizes="64px" className="object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export function TrackRecent({ id }: { id: string }) {
  const { push } = useList(KEYS.recent);
  useEffect(() => push(id), [id, push]);
  return null;
}

/** Client-side freshness warning (needs the current time, so it can't be prerendered). */
export function StaleNote({ updatedAt, ask, text }: { updatedAt: string; ask: boolean; text: string }) {
  const [stale, setStale] = useState(ask);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (!ask && daysSince(updatedAt) > 14) setStale(true);
  }, [updatedAt, ask]);
  return stale ? <p className="mt-3 text-sm text-muted">{text}</p> : null;
}
