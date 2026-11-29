/**
 * Placeholder for slots that have no real photograph yet.
 * Deliberately typographic (no fake imagery, no vector leaves).
 */
export function PlantArt({ seed = 0, label, className = "" }: { seed?: number; label?: string; className?: string }) {
  const tones = ["bg-clay", "bg-paper-2", "bg-moss/35"];
  return (
    <div className={`relative overflow-hidden ${tones[seed % 3]} ${className}`}>
      <div className="absolute inset-3 border border-ink/15" aria-hidden="true" />
      <span className="display absolute top-5 left-5 text-4xl text-ink/25 italic" aria-hidden="true">
        No. {String(seed + 1).padStart(2, "0")}
      </span>
      {label && <span className="eyebrow absolute right-5 bottom-5 left-5 !text-[10px] text-ink/60">{label}</span>}
    </div>
  );
}
