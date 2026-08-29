import type { Metadata } from "next";
import { ArrowLeft, CheckCircle2, PackageSearch, Search, SlidersHorizontal } from "lucide-react";
import Link from "next/link";
import { ProductCard } from "@/components/product-card";
import { SectionMarker } from "@/components/section-marker";
import {
  productCategory,
  products,
  type Product,
  type ProductCategory,
} from "@/lib/products";
import { siteConfig } from "@/lib/site";

const catalogTitle = "Каталог оборудования";
const catalogDescription =
  "Тренажёры ZETA.UZ со склада в Ташкенте: карточки товаров, цены, корзина и доставка по Узбекистану.";

const sortValue = {
  featured: "featured",
  priceAscending: "price-asc",
  priceDescending: "price-desc",
} as const;

type SortValue = (typeof sortValue)[keyof typeof sortValue];

const catalogCategories = [
  { value: "all" as const, label: "Все товары" },
  { value: productCategory.cardio, label: "Кардио" },
  { value: productCategory.strength, label: "Силовые" },
] as const;

interface CatalogSearchParams {
  q?: string | string[];
  category?: string | string[];
  sort?: string | string[];
}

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

function firstValue(value: string | string[] | undefined): string {
  return Array.isArray(value) ? (value[0] ?? "") : (value ?? "");
}

function isProductCategory(value: string): value is ProductCategory {
  return Object.values(productCategory).some((category) => category === value);
}

function isSortValue(value: string): value is SortValue {
  return Object.values(sortValue).some((option) => option === value);
}

function categoryHref(category: ProductCategory | "all", query: string, sort: SortValue): string {
  const search = new URLSearchParams();
  if (category !== "all") {
    search.set("category", category);
  }
  if (query) {
    search.set("q", query);
  }
  if (sort !== sortValue.featured) {
    search.set("sort", sort);
  }

  const suffix = search.toString();
  return suffix ? `/catalog?${suffix}` : "/catalog";
}

function filterProducts(
  query: string,
  category: ProductCategory | "all",
  sort: SortValue,
): Product[] {
  const normalizedQuery = query.trim().toLocaleLowerCase("ru-RU");
  const filteredProducts = products.filter((product) => {
    const matchesCategory = category === "all" || product.category === category;
    const searchTarget = `${product.name} ${product.model} ${product.sku} ${product.categoryLabel}`.toLocaleLowerCase("ru-RU");
    const matchesQuery = !normalizedQuery || searchTarget.includes(normalizedQuery);
    return matchesCategory && matchesQuery;
  });

  if (sort === sortValue.priceAscending) {
    return [...filteredProducts].sort((left, right) => left.price - right.price);
  }
  if (sort === sortValue.priceDescending) {
    return [...filteredProducts].sort((left, right) => right.price - left.price);
  }

  return [...filteredProducts];
}

export default async function CatalogPage({
  searchParams,
}: {
  searchParams: Promise<CatalogSearchParams>;
}) {
  const resolvedSearchParams = await searchParams;
  const query = firstValue(resolvedSearchParams.q).slice(0, 80);
  const rawCategory = firstValue(resolvedSearchParams.category);
  const rawSort = firstValue(resolvedSearchParams.sort);
  const category: ProductCategory | "all" = isProductCategory(rawCategory) ? rawCategory : "all";
  const sort: SortValue = isSortValue(rawSort) ? rawSort : sortValue.featured;
  const visibleProducts = filterProducts(query, category, sort);

  return (
    <div className="overflow-x-clip">
      <section className="site-grid border-b border-line">
        <div className="mx-auto max-w-[1600px] px-4 py-8 sm:px-6 sm:py-14 lg:px-10 lg:py-20">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-[0.72rem] font-bold uppercase tracking-[0.09em] text-steel hover:text-orange"
          >
            <ArrowLeft size={15} aria-hidden="true" />
            На главную
          </Link>
          <div className="mt-6 grid gap-6 sm:mt-8 lg:grid-cols-[1fr_390px] lg:items-end">
            <div>
              <SectionMarker index="01" label="Товары ZETA.UZ" />
              <h1 className="mt-5 break-words font-display text-[clamp(2.8rem,8vw,8.4rem)] font-semibold uppercase leading-[0.87] tracking-[-0.055em]">
                Каталог
                <span className="block text-orange">тренажёров</span>
              </h1>
            </div>
            <div className="border-l-2 border-orange pl-5">
              <p className="text-sm leading-7 text-steel">
                Откройте модель, проверьте характеристики, добавьте её в корзину и оформите доставку в любой регион Узбекистана.
              </p>
              <p className="mt-3 font-mono text-[0.68rem] uppercase leading-5 tracking-[0.09em] text-orange">
                Демо-каталог · цены и наличие уточняются по складу
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-paper">
        <div className="mx-auto flex max-w-[1600px] flex-nowrap items-center gap-6 overflow-x-auto px-4 py-4 font-mono text-[0.68rem] uppercase tracking-[0.08em] text-steel sm:flex-wrap sm:px-6 lg:px-10">
          <span className="flex shrink-0 items-center gap-2 text-ink">
            <CheckCircle2 size={15} className="text-orange" aria-hidden="true" /> Склад в Ташкенте
          </span>
          <span className="flex shrink-0 items-center gap-2 text-ink">
            <CheckCircle2 size={15} className="text-orange" aria-hidden="true" /> Доставка по Узбекистану
          </span>
          <span className="flex shrink-0 items-center gap-2 text-ink">
            <CheckCircle2 size={15} className="text-orange" aria-hidden="true" /> Заказ через сайт
          </span>
        </div>
      </section>

      <section className="bg-cream py-6 sm:py-12 lg:py-20">
        <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-10">
          <div className="grid bg-paper lg:grid-cols-[300px_1fr] lg:border lg:border-line">
            <aside className="hidden border-r border-line p-7 lg:block" aria-label="Фильтры каталога">
              <div className="flex items-center gap-3 border-b border-line pb-5">
                <SlidersHorizontal size={19} className="text-orange" aria-hidden="true" />
                <h2 className="font-display text-xl uppercase">Фильтры</h2>
              </div>

              <nav className="mt-5 grid gap-2" aria-label="Категории товаров">
                {catalogCategories.map((item) => {
                  const isActive = category === item.value;
                  return (
                    <Link
                      key={item.value}
                      href={categoryHref(item.value, query, sort)}
                      aria-current={isActive ? "page" : undefined}
                      className={`flex min-h-11 items-center justify-between border px-3 text-xs font-bold uppercase tracking-[0.06em] transition-colors ${
                        isActive
                          ? "border-ink bg-ink text-cream"
                          : "border-line bg-cream text-ink hover:border-ink"
                      }`}
                    >
                      {item.label}
                      <span className={isActive ? "text-orange-bright" : "text-orange"}>→</span>
                    </Link>
                  );
                })}
              </nav>

              <form action="/catalog" method="get" className="mt-7 grid gap-5">
                <div>
                  <label htmlFor="catalog-search" className="font-mono text-[0.7rem] font-semibold uppercase tracking-[0.09em] text-steel">
                    Поиск
                  </label>
                  <div className="relative mt-2">
                    <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-steel" size={17} aria-hidden="true" />
                    <input
                      id="catalog-search"
                      name="q"
                      type="search"
                      defaultValue={query}
                      maxLength={80}
                      placeholder="Модель или артикул"
                      className="min-h-12 w-full border border-line bg-cream py-3 pl-10 pr-3 text-sm outline-none transition-colors placeholder:text-steel/70 focus:border-orange"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="catalog-category" className="font-mono text-[0.7rem] font-semibold uppercase tracking-[0.09em] text-steel">
                    Категория
                  </label>
                  <select
                    id="catalog-category"
                    name="category"
                    defaultValue={category}
                    className="mt-2 min-h-12 w-full border border-line bg-cream px-3 text-sm font-semibold outline-none focus:border-orange"
                  >
                    {catalogCategories.map((item) => (
                      <option key={item.value} value={item.value}>{item.label}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="catalog-sort" className="font-mono text-[0.7rem] font-semibold uppercase tracking-[0.09em] text-steel">
                    Сортировка
                  </label>
                  <select
                    id="catalog-sort"
                    name="sort"
                    defaultValue={sort}
                    className="mt-2 min-h-12 w-full border border-line bg-cream px-3 text-sm font-semibold outline-none focus:border-orange"
                  >
                    <option value={sortValue.featured}>Сначала рекомендуемые</option>
                    <option value={sortValue.priceAscending}>Цена: по возрастанию</option>
                    <option value={sortValue.priceDescending}>Цена: по убыванию</option>
                  </select>
                </div>

                <button type="submit" className="button-primary w-full px-5">
                  Показать товары
                  <Search size={15} aria-hidden="true" />
                </button>
                {(query || category !== "all" || sort !== sortValue.featured) ? (
                  <Link href="/catalog" className="text-center text-[0.62rem] font-bold uppercase tracking-[0.1em] text-steel underline underline-offset-4 hover:text-orange">
                    Сбросить фильтры
                  </Link>
                ) : null}
              </form>
            </aside>

            <div className="min-w-0 sm:p-7 lg:p-8">
              <div className="border-b border-line pb-5 lg:hidden">
                <nav className="flex gap-2 overflow-x-auto pb-1" aria-label="Категории товаров">
                  {catalogCategories.map((item) => {
                    const isActive = category === item.value;
                    return (
                      <Link
                        key={item.value}
                        href={categoryHref(item.value, query, sort)}
                        aria-current={isActive ? "page" : undefined}
                        className={`flex min-h-11 shrink-0 items-center border px-4 text-xs font-bold uppercase tracking-[0.05em] ${
                          isActive
                            ? "border-ink bg-ink text-cream"
                            : "border-line bg-cream text-ink"
                        }`}
                      >
                        {item.label}
                      </Link>
                    );
                  })}
                </nav>

                <details className="group mt-3 border border-line bg-cream">
                  <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between px-4 text-xs font-extrabold uppercase tracking-[0.07em] [&::-webkit-details-marker]:hidden">
                    <span className="flex items-center gap-2">
                      <SlidersHorizontal size={17} className="text-orange" aria-hidden="true" />
                      Поиск и сортировка
                    </span>
                    <span className="font-mono text-lg text-orange transition-transform group-open:rotate-45" aria-hidden="true">+</span>
                  </summary>
                  <form action="/catalog" method="get" className="grid gap-4 border-t border-line p-4">
                    <input type="hidden" name="category" value={category} />
                    <div>
                      <label htmlFor="mobile-catalog-search" className="font-mono text-[0.72rem] font-bold uppercase tracking-[0.08em] text-steel">
                        Поиск
                      </label>
                      <div className="relative mt-2">
                        <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-steel" size={17} aria-hidden="true" />
                        <input
                          id="mobile-catalog-search"
                          name="q"
                          type="search"
                          defaultValue={query}
                          maxLength={80}
                          placeholder="Модель или артикул"
                          className="min-h-12 w-full border border-line bg-paper py-3 pl-10 pr-3 text-sm outline-none focus:border-orange"
                        />
                      </div>
                    </div>
                    <div>
                      <label htmlFor="mobile-catalog-sort" className="font-mono text-[0.72rem] font-bold uppercase tracking-[0.08em] text-steel">
                        Сортировка
                      </label>
                      <select
                        id="mobile-catalog-sort"
                        name="sort"
                        defaultValue={sort}
                        className="mt-2 min-h-12 w-full border border-line bg-paper px-3 text-sm font-semibold outline-none focus:border-orange"
                      >
                        <option value={sortValue.featured}>Сначала рекомендуемые</option>
                        <option value={sortValue.priceAscending}>Цена: по возрастанию</option>
                        <option value={sortValue.priceDescending}>Цена: по убыванию</option>
                      </select>
                    </div>
                    <button type="submit" className="button-primary w-full px-5">
                      Показать товары <Search size={15} aria-hidden="true" />
                    </button>
                    {(query || category !== "all" || sort !== sortValue.featured) ? (
                      <Link href="/catalog" className="text-center text-xs font-bold uppercase tracking-[0.07em] text-steel underline underline-offset-4">
                        Сбросить фильтры
                      </Link>
                    ) : null}
                  </form>
                </details>
              </div>

              <div className="flex flex-col gap-3 border-b border-line pb-5 pt-5 sm:flex-row sm:items-end sm:justify-between lg:pt-0">
                <div>
                  <span className="font-mono text-[0.7rem] uppercase tracking-[0.09em] text-orange">Результат</span>
                  <h2 className="mt-1 font-display text-3xl uppercase sm:text-4xl">
                    {category === "all" ? "Все модели" : catalogCategories.find((item) => item.value === category)?.label}
                  </h2>
                </div>
                <p className="font-mono text-[0.72rem] uppercase tracking-[0.08em] text-steel">
                  Найдено: <span className="font-bold text-ink">{visibleProducts.length}</span>
                </p>
              </div>

              {visibleProducts.length > 0 ? (
                <div className="mt-5 grid gap-4 md:grid-cols-2 2xl:grid-cols-3">
                  {visibleProducts.map((product, index) => (
                    <ProductCard key={product.id} product={product} eager={index === 0} />
                  ))}
                </div>
              ) : (
                <div className="mt-6 grid min-h-80 place-items-center border border-dashed border-line bg-cream p-8 text-center">
                  <div>
                    <PackageSearch className="mx-auto text-orange" size={38} strokeWidth={1.4} aria-hidden="true" />
                    <h3 className="mt-5 font-display text-3xl uppercase">Ничего не найдено</h3>
                    <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-steel">
                      Попробуйте изменить запрос или сбросить фильтры каталога.
                    </p>
                    <Link href="/catalog" className="button-secondary mt-6 px-6">Сбросить фильтры</Link>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
