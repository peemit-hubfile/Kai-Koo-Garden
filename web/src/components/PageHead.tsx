import Link from "next/link";
import { Container } from "./ui";
import { Reveal } from "./Reveal";

export function PageHead({ title, sub, crumbs }: { title: string; sub?: string; crumbs: { href?: string; label: string }[] }) {
  return (
    <Container className="pt-6 pb-10 sm:pt-10 sm:pb-16">
      <nav aria-label="Breadcrumb" className="border-b border-ink pb-3">
        <ol className="eyebrow flex flex-wrap items-center gap-2 !text-[10px] text-muted">
          {crumbs.map((c, i) => (
            <li key={i} className="flex items-center gap-2">
              {i > 0 && <span aria-hidden="true">/</span>}
              {c.href ? (
                <Link href={c.href} className="hover:text-ink">
                  {c.label}
                </Link>
              ) : (
                <span aria-current="page" className="text-ink">
                  {c.label}
                </span>
              )}
            </li>
          ))}
        </ol>
      </nav>
      <Reveal>
        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          <h1 className="display-th text-[44px] text-ink sm:text-7xl lg:col-span-8">{title}</h1>
          {sub && <p className="max-w-md text-[17px] text-ink-soft lg:col-span-4 lg:self-end">{sub}</p>}
        </div>
      </Reveal>
    </Container>
  );
}
