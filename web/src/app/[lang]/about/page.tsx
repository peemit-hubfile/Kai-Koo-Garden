import { notFound } from "next/navigation";
import { getDict, isLocale } from "@/i18n/dict";
import { FACTS, MARKET, PILLARS } from "@/data/market";
import { pageMeta } from "@/lib/seo";
import { formatDate, t } from "@/lib/format";
import { PageHead } from "@/components/PageHead";
import { Container, MarketContact, StatusPill } from "@/components/ui";
import { PlantArt } from "@/components/PlantArt";
import { Reveal } from "@/components/Reveal";

export async function generateMetadata({ params }: PageProps<"/[lang]/about">) {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const d = getDict(lang);
  return pageMeta(lang, "/about", d.about.title, d.about.sub);
}

export default async function AboutPage({ params }: PageProps<"/[lang]/about">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const d = getDict(lang);
  return (
    <>
      <PageHead title={d.about.title} sub={d.about.sub} crumbs={[{ href: `/${lang}`, label: d.common.breadcrumbHome }, { label: d.nav.about }]} />
      <Container>
        <div className="grid gap-10 lg:grid-cols-2">
          <PlantArt seed={0} label={d.home.photoSlot} className="aspect-[4/3] " />
          <Reveal>
            <p className=" border border-ink/20 p-5 text-muted">{d.about.story}</p>
            <ul className="mt-8 space-y-6">
              {PILLARS.map((p, i) => (
                <li key={i} className="flex gap-4">
                  <span className="font-serif text-3xl text-persimmon">0{i + 1}</span>
                  <div>
                    <h3 className="font-bold text-ink">{t(p.title, lang)}</h3>
                    <p className="text-muted">{t(p.body, lang)}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <section className="mt-20">
          <h2 className="text-3xl font-bold text-ink">{d.about.auditTitle}</h2>
          <p className="mt-2 text-muted">{d.about.auditSub}</p>
          <div className="mt-6 overflow-x-auto bg-paper-2">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="border-b border-ink/10 text-xs text-muted uppercase">
                <tr>
                  <th className="p-4">{lang === "th" ? "หัวข้อ" : "Item"}</th>
                  <th className="p-4">{lang === "th" ? "ข้อมูล" : "Value"}</th>
                  <th className="p-4">{lang === "th" ? "สถานะ" : "Status"}</th>
                  <th className="p-4">{d.common.source}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink/5">
                {FACTS.map((f) => (
                  <tr key={f.key}>
                    <td className="p-4 font-semibold text-ink">{t(f.label, lang)}</td>
                    <td className="p-4">{t(f.value, lang)}</td>
                    <td className="p-4">
                      <StatusPill status={f.status} label={d.status[f.status]} />
                    </td>
                    <td className="p-4 text-muted">
                      {f.ref.url ? (
                        <a href={f.ref.url} target="_blank" rel="noopener noreferrer" className="underline-offset-2 hover:underline">
                          {f.ref.source}
                        </a>
                      ) : (
                        f.ref.source
                      )}{" "}
                      · {formatDate(f.ref.checkedAt, lang)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="mt-20">
          <h2 className="mb-6 text-3xl font-bold text-ink">{d.about.contactTitle}</h2>
          <MarketContact d={d} />
          <p className="mt-4 text-sm text-muted">{MARKET.email}</p>
        </section>
      </Container>
    </>
  );
}
