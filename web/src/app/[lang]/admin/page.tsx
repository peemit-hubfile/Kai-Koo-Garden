import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { isLocale } from "@/i18n/dict";
import { getPlants, getShops, DEMO_MODE } from "@/lib/db";
import { FACTS } from "@/data/market";
import { PageHead } from "@/components/PageHead";
import { Container } from "@/components/ui";
import { DataImporter } from "@/components/DataImporter";
import candidates from "../../../../data/shop-candidates.json";

export const metadata: Metadata = { title: "Admin", robots: { index: false, follow: false } };

export default async function AdminPage({ params }: PageProps<"/[lang]/admin">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const th = lang === "th";
  const plants = getPlants().filter((p) => !p.demo);
  const shops = getShops().filter((s) => !s.demo);
  const stats = [
    [th ? "ร้านค้าที่ยืนยันแล้ว" : "Verified shops", shops.filter((s) => s.verified).length],
    [th ? "รายการต้นไม้" : "Plant listings", plants.length],
    [th ? "มีภาพต้นจริง" : "With actual photos", plants.filter((p) => p.images.some((i) => i.isActualPlant)).length],
    [th ? "ข้อมูลตลาดรอยืนยัน" : "Market facts pending", FACTS.filter((f) => f.status !== "verified").length],
  ];
  const needs = th
    ? [
        "รายชื่อร้านค้าทั้งหมด (ร้านของตลาด + ร้านเช่า) พร้อม LINE / เบอร์ / Facebook ที่ร้านยินยอมให้เผยแพร่",
        "แผนผังตลาด: ทางเข้า ที่จอดรถ ห้องน้ำ ร้านกาแฟ โซน และเลขแผง",
        "ยืนยันเวลาเปิด 07:00–18:00 น. ตาม Google Maps (รวมวันหยุดนักขัตฤกษ์)",
        "ภาพถ่ายจริงคุณภาพสูง: ซุ้มประตู บรรยากาศตลาด โซนต่าง ๆ และไฟล์โลโก้ Duoo Chickz",
        "ต้นไม้เด่น/สต็อกปัจจุบัน พร้อมราคา หรือระบุว่า “สอบถาม”",
        "ประวัติตลาดจากเจ้าของ (สำหรับหน้า About)",
      ]
    : [
        "Full shop list (market-owned + tenants) with LINE / phone / Facebook each shop agrees to publish",
        "Market site plan: entrances, parking, restrooms, coffee, zones and stall numbers",
        "Confirm the 7 AM – 6 PM hours shown on Google Maps (incl. public holidays)",
        "High-quality real photos: entrance arch, atmosphere, zones, and the Duoo Chickz logo file",
        "Featured plants / current stock with prices or “ask”",
        "Market history from the owner (for the About page)",
      ];
  return (
    <>
      <PageHead
        title={th ? "หลังบ้าน: ข้อมูลตลาด" : "Admin: market data"}
        sub={
          th
            ? "เวอร์ชันแรก (Admin-assisted): ทีมตลาดตรวจและนำเข้าข้อมูลเอง ระบบสิทธิ์ SUPER ADMIN / SHOP OWNER / CONTENT ADMIN อยู่ในเฟสถัดไป"
            : "Phase 1 (admin-assisted): the market team validates and imports data. SUPER ADMIN / SHOP OWNER / CONTENT ADMIN roles come next."
        }
        crumbs={[{ href: `/${lang}`, label: th ? "หน้าแรก" : "Home" }, { label: "Admin" }]}
      />
      <Container>
        {DEMO_MODE && <p className="mb-6 bg-persimmon/10 p-4 text-sm text-persimmon-ink">{th ? "เปิดโหมดเดโมอยู่ ตัวเลขด้านล่างไม่นับข้อมูลเดโม" : "Demo mode is on — the numbers below exclude demo data."}</p>}
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {stats.map(([k, v]) => (
            <div key={k as string} className=" bg-paper-2 p-6">
              <p className="text-sm text-muted">{k}</p>
              <p className="mt-2 text-4xl font-bold text-ink">{v}</p>
            </div>
          ))}
        </div>
        <section className="mt-12 grid gap-8 lg:grid-cols-[1fr_1.4fr]">
          <div className="border-t border-ink bg-clay p-7 text-ink">
            <h2 className="text-xl font-bold">{th ? "ข้อมูลที่ต้องขอจากเจ้าของตลาด" : "Data needed from the market owner"}</h2>
            <ol className="mt-5 list-decimal space-y-3 pl-5 text-sm text-ink-soft">
              {needs.map((n) => (
                <li key={n}>{n}</li>
              ))}
            </ol>
          </div>
          <div>
            <h2 className="mb-4 text-xl font-bold text-ink">{th ? "นำเข้าและตรวจสอบข้อมูล" : "Import & validate"}</h2>
            <DataImporter th={th} />
            <p className="mt-3 text-xs text-muted">
              {th ? "ไฟล์ที่ผ่านการตรวจ ให้นำไปแทนที่ web/data/plants.json หรือ shops.json แล้ว deploy ใหม่" : "Replace web/data/plants.json or shops.json with the validated file and redeploy."}
            </p>
          </div>
        </section>

        <section className="mt-16">
          <div className="flex flex-wrap items-baseline justify-between gap-3 border-t border-ink pt-3">
            <h2 className="text-xl font-bold text-ink">
              {th ? "ร้านที่พบบน Google Maps — รอร้านยืนยันก่อนเผยแพร่" : "Shops found on Google Maps — awaiting shop confirmation"}
            </h2>
            <a href={candidates.url} target="_blank" rel="noopener noreferrer" className="eyebrow !text-[10px] text-muted underline">
              {candidates.source} · {candidates.checkedAt}
            </a>
          </div>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="eyebrow border-b border-ink/30 !text-[10px] text-muted">
                <tr>
                  <th className="py-3 pr-4">#</th>
                  <th className="py-3 pr-4">{th ? "ชื่อบน Google" : "Name on Google"}</th>
                  <th className="py-3 pr-4">{th ? "ประเภท" : "Type"}</th>
                  <th className="py-3 pr-4">{th ? "คะแนน" : "Rating"}</th>
                  <th className="py-3 pr-4">{th ? "เวลา" : "Hours"}</th>
                  <th className="py-3">{th ? "โทร (บน Google)" : "Phone (on Google)"}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink/10">
                {candidates.candidates.map((c, i) => (
                  <tr key={c.name}>
                    <td className="num py-3 pr-4 text-muted">{String(i + 1).padStart(2, "0")}</td>
                    <td className="py-3 pr-4 font-semibold text-ink">{c.name}</td>
                    <td className="py-3 pr-4 text-muted">{c.type}</td>
                    <td className="num py-3 pr-4">{c.rating ? `${c.rating} (${c.reviews})` : "—"}</td>
                    <td className="py-3 pr-4 text-muted">{c.hours ?? "—"}</td>
                    <td className="num py-3">{c.phone ?? "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-muted">{candidates._note}</p>
        </section>
      </Container>
    </>
  );
}
