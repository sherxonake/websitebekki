import type { Metadata } from "next";
import { ArrowLeft, ArrowRight, CheckCircle2, PackageSearch } from "lucide-react";
import Link from "next/link";
import { SectionMarker } from "@/components/section-marker";
import { equipmentGroups } from "@/lib/catalog";
import { siteConfig } from "@/lib/site";

const catalogTitle = "Каталог оборудования";
const catalogDescription =
  "Каталог фитнес-оборудования ZETA.UZ для дома, бизнеса и профессиональных залов.";

export const metadata: Metadata = {
  title: catalogTitle,
  description: catalogDescription,
  alternates: {
    canonical: "/catalog",
  },
  openGraph: {
    type: "website",
    locale: "ru_UZ",
    siteName: siteConfig.name,
    url: "/catalog",
    title: `${catalogTitle} · ZETA.UZ`,
    description: catalogDescription,
    images: [siteConfig.socialImage],
  },
  twitter: {
    card: "summary_large_image",
    title: `${catalogTitle} · ZETA.UZ`,
    description: catalogDescription,
    images: [siteConfig.socialImage.url],
  },
};

export default function CatalogPage() {
  return (
    <div className="overflow-x-clip">
      <section className="site-grid border-b border-line">
        <div className="mx-auto max-w-[1600px] px-4 py-14 sm:px-6 sm:py-20 lg:px-10">
          <Link href="/" className="inline-flex items-center gap-2 text-[0.65rem] font-bold uppercase tracking-[0.12em] text-steel hover:text-orange">
            <ArrowLeft size={15} />
            На главную
          </Link>
          <div className="mt-10 flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div>
              <SectionMarker index="01" label="Каталог ZETA.UZ" />
              <h1 className="mt-6 break-words font-display text-[clamp(3rem,9vw,9rem)] font-semibold uppercase leading-[0.82] tracking-[-0.06em]">
                Выберите
                <span className="block text-orange">направление</span>
              </h1>
            </div>
            <p className="max-w-md text-sm leading-7 text-steel">
              Здесь формируется рабочая структура каталога. Модели, цены, наличие и фильтры подключим после получения товарной базы со склада.
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-paper">
        <div className="mx-auto flex max-w-[1600px] flex-wrap items-center gap-x-8 gap-y-3 px-4 py-5 font-mono text-[0.6rem] uppercase tracking-[0.12em] text-steel sm:px-6 lg:px-10">
          <span className="flex items-center gap-2 text-ink"><CheckCircle2 size={15} className="text-orange" /> Склад в Ташкенте</span>
          <span className="flex items-center gap-2 text-ink"><CheckCircle2 size={15} className="text-orange" /> Доставка по Узбекистану</span>
          <span className="flex items-center gap-2 text-ink"><CheckCircle2 size={15} className="text-orange" /> Подбор под задачу</span>
        </div>
      </section>

      <section className="bg-cream py-14 sm:py-20">
        <div className="mx-auto grid max-w-[1600px] border-l border-t border-line px-4 sm:mx-6 sm:px-0 lg:mx-auto lg:grid-cols-2 lg:px-10 xl:grid-cols-3 xl:border-l-0 xl:border-t-0">
          {equipmentGroups.map((group) => {
            const Icon = group.icon;
            return (
              <article id={group.slug} key={group.slug} className="group relative min-h-[390px] overflow-hidden border-b border-r border-line bg-paper p-6 sm:p-8 lg:p-9">
                <div className="flex items-start justify-between">
                  <span className="font-mono text-[0.62rem] font-semibold tracking-[0.16em] text-orange">{group.code}</span>
                  <Icon size={30} strokeWidth={1.3} />
                </div>
                <h2 className="mt-12 max-w-sm font-display text-4xl uppercase leading-[0.95] tracking-[-0.035em] sm:text-5xl">{group.title}</h2>
                <p className="mt-4 max-w-md text-sm leading-6 text-steel">{group.description}</p>
                <ul className="mt-7 grid gap-2 border-t border-line pt-5">
                  {group.items.map((item) => (
                    <li key={item} className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.04em]">
                      {item}
                      <ArrowRight size={14} className="text-line transition-colors group-hover:text-orange" />
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </section>

      <section className="border-y border-line bg-orange text-white">
        <div className="mx-auto flex max-w-[1600px] flex-col gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-10">
          <div className="flex items-center gap-4">
            <PackageSearch size={34} strokeWidth={1.4} />
            <div>
              <h2 className="font-display text-2xl uppercase">Не нашли нужную категорию?</h2>
              <p className="mt-1 text-sm text-white">Расширим каталог вместе с реальным ассортиментом склада.</p>
            </div>
          </div>
          <Link href="/#business" className="inline-flex min-h-12 items-center justify-center gap-3 border border-white px-6 text-xs font-bold uppercase tracking-[0.1em] transition-colors hover:bg-white hover:text-orange">
            Подбор для бизнеса
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  );
}
