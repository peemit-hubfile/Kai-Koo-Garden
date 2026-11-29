import Link from "next/link";
import { PlantArt } from "@/components/PlantArt";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-lg flex-col items-center px-6 py-24 text-center">
      <PlantArt seed={1} className="h-48 w-48 rounded-[2px]" />
      <h1 className="mt-8 text-3xl font-bold text-ink">ไม่พบหน้านี้ · Page not found</h1>
      <p className="mt-3 text-muted">ต้นไม้ต้นนี้อาจถูกขายไปแล้ว หรือยังไม่ได้ลงทะเบียน · This plant may be sold or not listed yet.</p>
      <div className="mt-8 flex gap-3">
        <Link href="/th/plants" className="inline-flex min-h-12 items-center rounded-[2px] bg-ink px-6 font-semibold text-paper">
          ค้นหาต้นไม้
        </Link>
        <Link href="/en/plants" className="inline-flex min-h-12 items-center rounded-[2px] border border-ink/20 px-6 font-semibold text-ink">
          Explore plants
        </Link>
      </div>
    </div>
  );
}
