import { notFound } from "next/navigation";
import { BookOpen } from "lucide-react";
import { getDict, isLocale } from "@/i18n/dict";
import { pageMeta } from "@/lib/seo";
import { PageHead } from "@/components/PageHead";
import { Container } from "@/components/ui";
import { Stagger, StaggerItem, Reveal } from "@/components/Reveal";

export async function generateMetadata({ params }: PageProps<"/[lang]/learn">) {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const d = getDict(lang);
  return pageMeta(lang, "/learn", d.learn.title, d.learn.sub);
}

export default async function LearnPage({ params }: PageProps<"/[lang]/learn">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const d = getDict(lang);
  return (
    <>
      <PageHead title={d.learn.title} sub={d.learn.sub} crumbs={[{ href: `/${lang}`, label: d.common.breadcrumbHome }, { label: d.nav.learn }]} />
      <Container>
        <Reveal>
          <section className="border-t border-ink bg-clay p-7 text-ink sm:p-10">
            <h2 className="text-2xl font-bold sm:text-3xl">{d.learn.lightTitle}</h2>
            <dl className="mt-6 grid gap-4 md:grid-cols-3">
              {d.learn.lightRows.map(([k, v]) => (
                <div key={k} className=" border-t border-ink/25 pt-4">
                  <dt className="display-th text-xl text-ink">{k}</dt>
                  <dd className="mt-2 text-sm text-ink-soft">{v}</dd>
                </div>
              ))}
            </dl>
          </section>
        </Reveal>
        <Stagger className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {d.learn.sections.map((s) => (
            <StaggerItem key={s.t}>
              <div className="h-full bg-paper-2 p-7">
                <div className="flex items-center justify-between">
                  <BookOpen className="text-moss" />
                  <span className="rounded-[2px] bg-persimmon/15 px-2.5 py-0.5 text-xs font-semibold text-persimmon-ink">{d.learn.pending}</span>
                </div>
                <h3 className="mt-6 text-xl font-bold text-ink">{s.t}</h3>
                <p className="mt-2 text-muted">{s.d}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </>
  );
}
