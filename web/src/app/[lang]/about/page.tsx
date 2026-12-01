import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Eye, Globe, Leaf, Mail, MapPin, MessageCircle, MessagesSquare, Phone, Star } from "lucide-react";
import { getDict, isLocale } from "@/i18n/dict";
import { FACTS, MARKET, PILLARS } from "@/data/market";
import { PHOTOS } from "@/data/photos";
import { pageMeta } from "@/lib/seo";
import { formatDate, t } from "@/lib/format";
import { Container, StatusPill } from "@/components/ui";
import { Photo } from "@/components/Photo";
import { EditorialHead, HeadFact, HeadSep } from "@/components/EditorialHead";

export async function generateMetadata({ params }: PageProps<"/[lang]/about">) {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const d = getDict(lang);
  return pageMeta(lang, "/about", d.about.title, d.about.sub);
}

const PILLAR_ICON = [Leaf, MessagesSquare, Eye];

export default async function AboutPage({ params }: PageProps<"/[lang]/about">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const d = getDict(lang);
  const A = d.about;
  const fact = (k: string) => FACTS.find((f) => f.key === k);
  const followers = fact("followers");
  const area = fact("area");

  return (
    <>
      <EditorialHead lang={lang} crumb={d.nav.about} title={A.title} sub={A.sub}>
        <HeadFact
          icon={<Star size={14} className="fill-persimmon text-persimmon" />}
          value={MARKET.google.rating.toFixed(1)}
          label={`· ${MARKET.google.reviews.toLocaleString()} ${d.shops.reviews}`}
        />
        {followers && (
          <>
            <HeadSep />
            <HeadFact value={t(followers.value, lang)} label={A.followers} />
          </>
        )}
        {area && (
          <>
            <HeadSep />
            <HeadFact value={t(area.value, lang)} label={A.area} />
          </>
        )}
      </EditorialHead>

      <section className="border-t border-ink/8 pt-10 pb-16 sm:pt-12 sm:pb-24">
        <Container>
          {/* photo + story + pillars */}
          <div className="grid gap-4 lg:grid-cols-12">
            <div className="relative min-h-[320px] overflow-hidden rounded-[22px] bg-clay sm:min-h-[440px] lg:col-span-7">
              <Photo cover src={PHOTOS.nursery} alt="" sizes="(max-width:1024px) 100vw, 60vw" illustrativeLabel={d.home.illustrative} />
            </div>
            <div className="flex flex-col gap-4 lg:col-span-5">
              <div className="rounded-[22px] bg-white p-6 ring-1 ring-ink/8 sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-[20px] font-bold text-ink">{A.storyTitle}</h2>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-paper-2 px-3 py-1 text-[12px] font-semibold text-ink-soft">
                    <span className="h-1.5 w-1.5 rounded-full bg-persimmon" />
                    {A.storyPending}
                  </span>
                </div>
                <p className="mt-3 text-[15px] leading-relaxed text-muted">{A.story}</p>
              </div>
              <div className="flex-1 rounded-[22px] bg-white p-6 ring-1 ring-ink/8 sm:p-7">
                <h2 className="text-[20px] font-bold text-ink">{d.home.pillarsTitle}</h2>
                <ul className="mt-5 space-y-5">
                  {PILLARS.map((p, i) => {
                    const Icon = PILLAR_ICON[i] ?? Leaf;
                    return (
                      <li key={i} className="flex gap-4">
                        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-paper-2 text-forest">
                          <Icon size={19} strokeWidth={1.8} />
                        </span>
                        <div>
                          <h3 className="font-semibold text-ink">{t(p.title, lang)}</h3>
                          <p className="mt-0.5 text-[14px] text-muted">{t(p.body, lang)}</p>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </div>

          {/* sourced facts */}
          <div className="mt-14 mb-5 flex flex-wrap items-end justify-between gap-3">
            <h2 className="text-[24px] font-bold text-ink sm:text-[28px]">{A.auditTitle}</h2>
            <p className="text-[14px] text-muted">{A.auditSub}</p>
          </div>
          <ul className="overflow-hidden rounded-[22px] bg-white ring-1 ring-ink/8">
            {FACTS.map((f, i) => (
              <li
                key={f.key}
                className={`grid gap-x-6 gap-y-1.5 px-5 py-4 sm:px-7 md:grid-cols-[180px_1fr_auto] md:items-center ${i ? "border-t border-ink/6" : ""}`}
              >
                <span className="text-[13px] text-muted">{t(f.label, lang)}</span>
                <span className="text-[15px] font-semibold text-ink">{t(f.value, lang)}</span>
                <span className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] text-muted md:justify-end">
                  <StatusPill status={f.status} label={d.status[f.status]} />
                  <span>
                    {f.ref.url ? (
                      <a href={f.ref.url} target="_blank" rel="noopener noreferrer" className="underline-offset-2 hover:text-ink hover:underline">
                        {f.ref.source}
                      </a>
                    ) : (
                      f.ref.source
                    )}{" "}
                    · {formatDate(f.ref.checkedAt, lang)}
                  </span>
                </span>
              </li>
            ))}
          </ul>

          {/* contact */}
          <div className="mt-14 grid gap-6 rounded-[22px] bg-forest p-6 text-white sm:p-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <h2 className="display-th text-[30px] sm:text-[38px]">{A.contactTitle}</h2>
              <p className="mt-2 text-[15px] text-white/75">{A.contactBody}</p>
            </div>
            <div className="flex flex-wrap gap-2 lg:col-span-7 lg:justify-end">
              <a
                href={MARKET.lineUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-5 text-[14px] font-semibold text-forest transition-colors hover:bg-lime"
              >
                <MessageCircle size={16} /> {d.common.contactLine}
              </a>
              <a href={`tel:${MARKET.phoneTel}`} className={pill}>
                <Phone size={16} /> <span className="tabular-nums">{MARKET.phone}</span>
              </a>
              <a href={MARKET.facebook} target="_blank" rel="noopener noreferrer" className={pill}>
                <Globe size={16} /> Facebook
              </a>
              <a href={`mailto:${MARKET.email}`} className={pill}>
                <Mail size={16} /> {MARKET.email}
              </a>
              <Link href={`/${lang}/map`} className={pill}>
                <MapPin size={16} /> {d.nav.map}
                <ArrowUpRight size={15} />
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}

const pill = "inline-flex min-h-11 items-center gap-2 rounded-full bg-white/10 px-5 text-[14px] font-semibold ring-1 ring-white/25 transition-colors hover:bg-white/20";
