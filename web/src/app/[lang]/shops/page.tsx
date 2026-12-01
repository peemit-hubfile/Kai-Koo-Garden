import { notFound } from "next/navigation";
import { Store, MessageCircle } from "lucide-react";
import { getDict, isLocale } from "@/i18n/dict";
import { getPlants, getShops } from "@/lib/db";
import { MARKET } from "@/data/market";
import { pageMeta } from "@/lib/seo";
import { ShopsHero } from "@/components/ShopsHero";
import { ShopDirectory } from "@/components/ShopDirectory";
import { Button, Container, EmptyState } from "@/components/ui";

export async function generateMetadata({ params }: PageProps<"/[lang]/shops">) {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const d = getDict(lang);
  return pageMeta(lang, "/shops", d.shops.title, d.shops.sub);
}

export default async function ShopsPage({ params }: PageProps<"/[lang]/shops">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const d = getDict(lang);
  const shops = getShops();
  const counts = Object.fromEntries(shops.map((s) => [s.id, getPlants().filter((p) => p.shopId === s.id).length]));
  return (
    <>
      <ShopsHero lang={lang} shops={shops} />
      <section id="directory" className="scroll-mt-24 border-t border-ink/8 pt-10 pb-16 sm:pt-12 sm:pb-24">
        <Container>
          {shops.length === 0 ? (
            <EmptyState title={d.shops.emptyTitle} body={d.shops.emptyBody} icon={<Store size={40} />}>
              <Button href={MARKET.lineUrl} external variant="accent">
                <MessageCircle size={18} /> {d.shops.register}
              </Button>
            </EmptyState>
          ) : (
            <ShopDirectory lang={lang} shops={shops} counts={counts} />
          )}
        </Container>
      </section>
    </>
  );
}
