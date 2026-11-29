import Image from "next/image";

export const LOGO_SRC = "/brand/duochick-logo.png";
/** Simplified golden-rooster pair — used where the logo is small (header, menu, favicon). */
export const MARK_SRC = "/brand/rooster-mark.png";

/** Official Duo Chick · ตลาดต้นไม้ไก่คู่ badge + editorial wordmark. */
export function Logo({ light = false, size = "md" }: { light?: boolean; size?: "md" | "lg" }) {
  const c = light ? "text-paper" : "text-ink";
  if (size === "lg") {
    return (
      <span className={`flex items-end gap-4 sm:gap-8 ${c}`}>
        <Image src={LOGO_SRC} alt="Duo Chick · ตลาดต้นไม้ไก่คู่" width={320} height={320} className="h-auto w-[26vw] max-w-[220px] shrink-0" />
        <span className="display block whitespace-nowrap text-[16vw] leading-[0.8] italic sm:text-[13vw] lg:text-[10rem]">Kai Koo</span>
      </span>
    );
  }
  return (
    <span className={`inline-flex items-center gap-2.5 ${c}`}>
      <Image src={MARK_SRC} alt="" width={1157} height={945} priority sizes="80px" className="h-10 w-auto shrink-0 sm:h-12 lg:h-[52px]" />
      <span className="leading-none">
        <span className="display block whitespace-nowrap text-[24px] italic sm:text-[26px]">Kai Koo</span>
        <span className="eyebrow mt-0.5 block !text-[9px] !tracking-[0.3em] whitespace-nowrap">
          Garden<span className="hidden sm:inline"> · ไก่คู่</span>
        </span>
      </span>
    </span>
  );
}
