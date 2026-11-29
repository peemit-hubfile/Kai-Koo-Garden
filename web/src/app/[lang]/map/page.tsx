import { notFound } from "next/navigation";
import { ExternalLink, MapPin, Upload } from "lucide-react";
import { getDict, isLocale } from "@/i18n/dict";
import { FACTS, MARKET } from "@/data/market";
import { pageMeta } from "@/lib/seo";
import { t } from "@/lib/format";
import { PageHead } from "@/components/PageHead";
import { Button, Container, MarketContact, StatusPill } from "@/components/ui";
import { Reveal } from "@/components/Reveal";

export async function generateMetadata({ params }: PageProps<"/[lang]/map">) {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const d = getDict(lang);
  return pageMeta(lang, "/map", d.map.title, d.map.sub);
}

export default async function MapPage({ params }: PageProps<"/[lang]/map">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const d = getDict(lang);
  return (
    <>
      <PageHead title={d.map.title} sub={d.map.sub} crumbs={[{ href: `/${lang}`, label: d.common.breadcrumbHome }, { label: d.nav.map }]} />
      <Container>
        <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr]">
          <Reveal>
            <div className="relative aspect-[4/3] overflow-hidden bg-clay lg:aspect-auto lg:h-full lg:min-h-[480px]">
              <iframe title={d.map.title} src={MARKET.mapsEmbed} className="absolute inset-0 h-full w-full border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className=" bg-paper-2 p-7">
              <p className="flex gap-2 text-lg font-semibold text-ink">
                <MapPin className="mt-1 shrink-0 text-persimmon" size={20} /> {MARKET.address[lang]}
              </p>
              <dl className="mt-6 divide-y divide-ink/10">
                {FACTS.filter((f) => ["open", "google", "parking", "coffee", "cafe-amazon", "services"].includes(f.key)).map((f) => (
                  <div key={f.key} className="py-3">
                    <dt className="text-xs text-muted">{t(f.label, lang)}</dt>
                    <dd className="mt-0.5 flex flex-wrap items-center gap-2 font-semibold text-ink">
                      {t(f.value, lang)} <StatusPill status={f.status} label={d.status[f.status]} />
                    </dd>
                  </div>
                ))}
              </dl>
              <div className="mt-6 space-y-3">
                <Button href={MARKET.mapsUrl} external className="w-full">
                  <ExternalLink size={18} /> {d.map.open}
                </Button>
                <MarketContact d={d} compact />
              </div>
            </div>
          </Reveal>
        </div>

        {/* Internal market plan — placeholder until the market provides a verified plan */}
        <section className="mt-16">
          <h2 className="text-3xl font-bold text-ink">{d.map.planTitle}</h2>
          <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_320px]">
            <div className="relative flex aspect-[16/10] items-center justify-center overflow-hidden border-2 border-ink/20 bg-[repeating-linear-gradient(45deg,transparent,transparent_14px,rgba(23,61,50,0.035)_14px,rgba(23,61,50,0.035)_28px)]">
              <div className="max-w-md p-6 text-center">
                <Upload className="mx-auto text-moss" size={40} />
                <p className="mt-4 font-semibold text-ink">{d.map.planPending}</p>
                <p className="mt-2 text-sm text-muted">{d.map.planNeed}</p>
              </div>
            </div>
            <ul className="space-y-2" aria-label="layers">
              {d.map.layers.map((l) => (
                <li key={l} className="flex items-center justify-between bg-paper-2 px-5 py-4 text-muted">
                  <span>{l}</span>
                  <span className="text-xs">{d.status.unverified}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </Container>
    </>
  );
}
