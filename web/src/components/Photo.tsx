"use client";
import Image from "next/image";
import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";

/**
 * Editorial photograph with a curtain reveal on scroll and an optional figure caption.
 * `illustrative` adds the honesty label (stock/editorial — not the market's own inventory).
 */
export function Photo({
  src,
  alt,
  caption,
  fig,
  illustrativeLabel,
  className = "",
  sizes = "(max-width:768px) 100vw, 50vw",
  priority,
  zoom = true,
  cover = false,
}: {
  src: string;
  alt: string;
  caption?: string;
  fig?: string;
  illustrativeLabel?: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  zoom?: boolean;
  /** fill the nearest positioned parent instead of sizing itself */
  cover?: boolean;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -40px 0px" });
  const shown = reduce || inView;
  return (
    <figure className={cover ? "absolute inset-0" : "group"}>
      <motion.div
        ref={ref}
        inherit={false}
        className={`${cover ? "absolute inset-0" : "relative"} overflow-hidden bg-clay ${className}`}
        initial={reduce ? false : { clipPath: "inset(0 0 100% 0)" }}
        animate={shown ? { clipPath: "inset(0 0 0% 0)" } : undefined}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.div
          className="absolute inset-0"
          inherit={false}
          initial={reduce ? false : { scale: 1.15 }}
          animate={shown ? { scale: 1 } : undefined}
          transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <Image
            src={`${src}?auto=format&fit=crop&w=1600&q=80`}
            alt={alt}
            fill
            sizes={sizes}
            priority={priority}
            className={`object-cover ${zoom ? "transition-transform duration-[1200ms] ease-organic group-hover:scale-[1.04]" : ""}`}
          />
        </motion.div>
      </motion.div>
      {(caption || fig || illustrativeLabel) && (
        <figcaption className="mt-2.5 flex items-baseline justify-between gap-4 text-[12px] text-muted">
          <span>
            {fig && <span className="eyebrow mr-2 !text-[10px] text-ink">{fig}</span>}
            {caption && <span className="font-serif text-[15px] italic">{caption}</span>}
          </span>
          {illustrativeLabel && <span className="eyebrow shrink-0 !text-[9px]">{illustrativeLabel}</span>}
        </figcaption>
      )}
    </figure>
  );
}
