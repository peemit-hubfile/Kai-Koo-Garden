"use client";
import { useState } from "react";
import { Download, CheckCircle2, XCircle, FileUp } from "lucide-react";
import { PlantSchema, ShopSchema, parseCsv, csvRowToPlant, csvRowToShop, PLANT_CSV_HEADER, SHOP_CSV_HEADER } from "@/lib/schemas";

type Kind = "plants" | "shops";
type Row = { ok: boolean; value: unknown; errors: string[]; label: string };

export function DataImporter({ th }: { th: boolean }) {
  const [kind, setKind] = useState<Kind>("plants");
  const [text, setText] = useState("");
  const [rows, setRows] = useState<Row[] | null>(null);

  const validate = () => {
    let raw: unknown[] = [];
    const trimmed = text.trim();
    try {
      if (trimmed.startsWith("[") || trimmed.startsWith("{")) {
        const j = JSON.parse(trimmed);
        raw = Array.isArray(j) ? j : [j];
      } else {
        const csv = parseCsv(trimmed);
        raw = kind === "plants" ? csv.map(csvRowToPlant) : csv.map(csvRowToShop);
      }
    } catch (e) {
      setRows([{ ok: false, value: null, errors: [String(e)], label: "parse" }]);
      return;
    }
    const schema = kind === "plants" ? PlantSchema : ShopSchema;
    const seen = new Set<string>();
    setRows(
      raw.map((r, i) => {
        const res = schema.safeParse(r);
        const errors = res.success ? [] : res.error.issues.map((x) => `${x.path.join(".") || "(row)"}: ${x.message}`);
        const slug = (r as { slug?: string })?.slug;
        if (slug && seen.has(slug)) errors.push(`slug: duplicate "${slug}"`);
        if (slug) seen.add(slug);
        const v = r as { categories?: string[]; images?: { isActualPlant: boolean }[] };
        if (kind === "plants" && v.categories?.includes("variegated") && !v.images?.some((im) => im.isActualPlant))
          errors.push(th ? "ไม้ด่างต้องมีภาพต้นจริงอย่างน้อย 1 ภาพ" : "variegated plants need at least one actual-plant photo");
        const name = (r as { name?: { th?: string } })?.name?.th;
        return { ok: errors.length === 0, value: res.success ? res.data : r, errors, label: name || slug || `#${i + 1}` };
      }),
    );
  };

  const okRows = rows?.filter((r) => r.ok) ?? [];
  const download = () => {
    const blob = new Blob([JSON.stringify(okRows.map((r) => r.value), null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `${kind}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
  };

  return (
    <div className=" bg-paper-2 p-6 sm:p-8">
      <div className="flex flex-wrap gap-2">
        {(["plants", "shops"] as Kind[]).map((k) => (
          <button
            key={k}
            onClick={() => {
              setKind(k);
              setRows(null);
            }}
            aria-pressed={kind === k}
            className={`min-h-10 rounded-[2px] px-5 text-sm font-semibold ${kind === k ? "bg-ink text-paper" : "border border-ink/15"}`}
          >
            {k === "plants" ? (th ? "ต้นไม้" : "Plants") : th ? "ร้านค้า" : "Shops"}
          </button>
        ))}
      </div>
      <p className="mt-5 text-sm text-muted">{th ? "หัวคอลัมน์ CSV ที่รองรับ (ใช้ | คั่นหลายค่า):" : "Supported CSV header (use | for multiple values):"}</p>
      <code className="mt-1 block overflow-x-auto bg-paper p-3 text-xs whitespace-nowrap">{kind === "plants" ? PLANT_CSV_HEADER : SHOP_CSV_HEADER}</code>
      <label className="mt-5 flex cursor-pointer items-center gap-2 text-sm font-semibold text-ink">
        <FileUp size={18} /> {th ? "เลือกไฟล์ CSV / JSON" : "Choose CSV / JSON file"}
        <input type="file" accept=".csv,.json,text/csv,application/json" className="sr-only" onChange={async (e) => e.target.files?.[0] && setText(await e.target.files[0].text())} />
      </label>
      <label htmlFor="data" className="sr-only">
        data
      </label>
      <textarea
        id="data"
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows={8}
        placeholder={th ? "หรือวาง CSV / JSON ที่นี่" : "or paste CSV / JSON here"}
        className="mt-3 w-full border border-ink/15 bg-paper/50 p-4 font-mono text-xs focus:border-ink/40 focus:outline-none"
      />
      <div className="mt-4 flex flex-wrap gap-3">
        <button onClick={validate} disabled={!text.trim()} className="min-h-12 rounded-[2px] bg-ink px-6 font-semibold text-paper disabled:opacity-40">
          {th ? "ตรวจสอบข้อมูล" : "Validate"}
        </button>
        {okRows.length > 0 && (
          <button onClick={download} className="inline-flex min-h-12 items-center gap-2 rounded-[2px] bg-forest px-6 font-semibold text-white">
            <Download size={18} /> {th ? `ดาวน์โหลด ${kind}.json (${okRows.length} รายการที่ผ่าน)` : `Download ${kind}.json (${okRows.length} valid)`}
          </button>
        )}
      </div>
      {rows && (
        <ul className="mt-6 divide-y divide-ink/10 border border-ink/10" aria-live="polite">
          {rows.map((r, i) => (
            <li key={i} className="flex gap-3 p-4 text-sm">
              {r.ok ? <CheckCircle2 className="shrink-0 text-ink" size={18} /> : <XCircle className="shrink-0 text-persimmon-ink" size={18} />}
              <div>
                <p className="font-semibold">{r.label}</p>
                {r.errors.map((e) => (
                  <p key={e} className="text-persimmon-ink">
                    {e}
                  </p>
                ))}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
