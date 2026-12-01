import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight, CloudSun, Lamp, Sparkles, Sun } from "lucide-react";
import { getDict, isLocale } from "@/i18n/dict";
import { pageMeta } from "@/lib/seo";
import { Container } from "@/components/ui";
import { EditorialHead, HeadFact, HeadSep } from "@/components/EditorialHead";

export async function generateMetadata({ params }: PageProps<"/[lang]/learn">) {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const d = getDict(lang);
  return pageMeta(lang, "/learn", d.learn.title, d.learn.sub);
}

/** bright → dim, with the explorer filter each level maps to */
const LIGHT = [
  { Icon: Sun, level: 3, q: "light=full" },
  { Icon: CloudSun, level: 2, q: "light=partial" },
  { Icon: Lamp, level: 1, q: "light=shade" },
];

export default async function LearnPage({ params }: PageProps<"/[lang]/learn">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const d = getDict(lang);
  const L = d.learn;

  return (
    <>
      <EditorialHead lang={lang} crumb={d.nav.learn} title={L.title} sub={L.sub}>
        <HeadFact value={L.sections.length} label={L.topics} />
        <HeadSep />
        <span className="inline-flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-ink/40" />
          {L.reviewing}
        </span>
      </EditorialHead>

      <section className="border-t border-ink/8 pt-10 pb-16 sm:pt-12 sm:pb-24">
        <Container>
          {/* light guide — one continuous scale, bright → dim */}
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2 className="text-[24px] font-bold text-ink sm:text-[30px]">{L.lightTitle}</h2>
            <span className="text-[13px] text-muted">{L.lightShort}</span>
          </div>

          <div className="mt-6 overflow-hidden rounded-[22px] ring-1 ring-ink/10">
            {/* the scale itself */}
            <div className="flex h-2" aria-hidden="true">
              <span className="flex-1 bg-ink" />
              <span className="flex-1 bg-ink/45" />
              <span className="flex-1 bg-ink/12" />
            </div>
            <div className="grid divide-y divide-ink/10 md:grid-cols-3 md:divide-x md:divide-y-0">
              {L.lightRows.map(([k, v], i) => {
                const { Icon, level, q } = LIGHT[i];
                return (
                  <Link key={k} href={`/${lang}/plants?${q}`} className="group flex flex-col p-6 transition-colors duration-300 hover:bg-paper-2/60 sm:p-8">
                    <div className="flex items-center gap-3">
                      <Icon size={22} strokeWidth={1.6} className="text-ink" />
                      <span className="flex items-end gap-[3px]" aria-hidden="true">
                        {[1, 2, 3].map((n) => (
                          <span key={n} className={`w-[5px] rounded-full ${n <= level ? "bg-ink" : "bg-ink/15"}`} style={{ height: 5 + n * 4 }} />
                        ))}
                      </span>
                    </div>
                    <h3 className="display-th mt-5 text-[28px] text-ink">{k}</h3>
                    <p className="mt-2 flex-1 text-[14px] leading-relaxed text-ink-soft">{v}</p>
                    <span className="mt-6 inline-flex items-center gap-2 text-[14px] font-semibold text-ink">
                      {L.lightMatch}
                      <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>

          {/* topics — a contents list, not a card grid */}
          <div className="mt-16 grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className="text-[24px] font-bold text-ink sm:text-[30px]">{L.topicsTitle}</h2>
              <p className="mt-3 max-w-sm text-[15px] text-muted">{L.topicsNote}</p>
            </div>
            <ol className="border-t border-ink/15 lg:col-span-8">
              {L.sections.map((s, i) => (
                <li key={s.t} className="grid grid-cols-[48px_1fr] items-baseline gap-x-4 border-b border-ink/10 py-5 sm:grid-cols-[64px_1fr_auto] sm:py-6">
                  <span className="font-sans text-[15px] font-semibold text-muted tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="text-[19px] font-bold text-ink sm:text-[21px]">{s.t}</h3>
                    <p className="mt-1 text-[14px] text-muted">{s.d}</p>
                  </div>
                  <span className="col-start-2 mt-3 text-[12px] font-medium text-muted sm:col-start-3 sm:mt-0">{L.pending}</span>
                </li>
              ))}
            </ol>
          </div>

          {/* ask AI — one quiet line */}
          <Link
            href={`/${lang}/ai?tab=chat`}
            className="group mt-12 flex flex-col gap-4 rounded-[22px] bg-paper-2 p-6 sm:flex-row sm:items-center sm:p-7 lg:ml-[calc(33.333%+0.666rem)]"
          >
            <Sparkles size={22} strokeWidth={1.6} className="shrink-0 text-ink" />
            <span className="flex-1">
              <span className="block text-[17px] font-bold text-ink">{L.askTitle}</span>
              <span className="mt-0.5 block text-[14px] text-muted">{L.askBody}</span>
            </span>
            <span className="inline-flex min-h-11 shrink-0 items-center gap-2 self-start rounded-full bg-forest px-5 text-[14px] font-semibold text-white transition-colors group-hover:bg-forest-dark sm:self-auto">
              {L.askCta}
              <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:rotate-45" />
            </span>
          </Link>
        </Container>
      </section>
    </>
  );
}
