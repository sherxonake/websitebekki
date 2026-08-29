import type { Metadata } from "next";
import { ArrowLeft, CheckCircle2, PackageSearch, Search, SlidersHorizontal } from "lucide-react";
import Link from "next/link";
import { ProductCard } from "@/components/product-card";
import { SectionMarker } from "@/components/section-marker";
import { isLocale, localeCode, localePath, type Locale } from "@/i18n/config";
import { getPageCopy } from "@/i18n/page-copy";
import {
  getProducts,
  productCategory,
  type Product,
  type ProductCategory,
} from "@/lib/products";
import { siteConfig } from "@/lib/site";

const sortValue = {
  featured: "featured",
  priceAscending: "price-asc",
  priceDescending: "price-desc",
} as const;

type SortValue = (typeof sortValue)[keyof typeof sortValue];

interface CatalogSearchParams {
  q?: string | string[];
  category?: string | string[];
  sort?: string | string[];
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const rawLocale = (await params).locale;
  const locale = isLocale(rawLocale) ? rawLocale : localeCode.ru;
  const copy = getPageCopy(locale).catalog;
  const canonical = localePath(locale, "/catalog");
  return {
    title: copy.metaTitle,
    description: copy.metaDescription,
    alternates: {
      canonical,
      languages: {
        "ru-UZ": localePath(localeCode.ru, "/catalog"),
        "uz-Latn-UZ": localePath(localeCode.uz, "/catalog"),
      },
    },
    openGraph: {
      type: "website",
      locale: locale === localeCode.uz ? "uz_UZ" : "ru_UZ",
      siteName: siteConfig.name,
      url: canonical,
      title: `${copy.metaTitle} · ZETA.UZ`,
      description: copy.metaDescription,
      images: [siteConfig.socialImage],
    },
    twitter: {
      card: "summary_large_image",
      title: `${copy.metaTitle} · ZETA.UZ`,
      description: copy.metaDescription,
      images: [siteConfig.socialImage.url],
    },
  };
}

function firstValue(value: string | string[] | undefined): string {
  return Array.isArray(value) ? (value[0] ?? "") : (value ?? "");
}

function isProductCategory(value: string): value is ProductCategory {
  return Object.values(productCategory).some((category) => category === value);
}

function isSortValue(value: string): value is SortValue {
  return Object.values(sortValue).some((option) => option === value);
}

function normalizeSearchValue(value: string, locale: Locale): string {
  const languageTag = locale === localeCode.uz ? "uz-UZ" : "ru-RU";
  return value
    .normalize("NFKC")
    .replace(/[ʻ‘’`ʼ]/g, "'")
    .toLocaleLowerCase(languageTag);
}

function categoryHref(locale: Locale, category: ProductCategory | "all", query: string, sort: SortValue): string {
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
  return localePath(locale, suffix ? `/catalog?${suffix}` : "/catalog");
}

function filterProducts(
  products: readonly Product[],
  query: string,
  category: ProductCategory | "all",
  sort: SortValue,
  locale: Locale,
): Product[] {
  const normalizedQuery = normalizeSearchValue(query.trim(), locale);
  const filteredProducts = products.filter((product) => {
    const matchesCategory = category === "all" || product.category === category;
    const searchTarget = normalizeSearchValue(
      `${product.name} ${product.model} ${product.sku} ${product.categoryLabel}`,
      locale,
    );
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
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<CatalogSearchParams>;
}) {
  const rawLocale = (await params).locale;
  const locale = isLocale(rawLocale) ? rawLocale : localeCode.ru;
  const copy = getPageCopy(locale).catalog;
  const products = getProducts(locale);
  const catalogCategories = [
    { value: "all" as const, label: copy.categories.all },
    { value: productCategory.cardio, label: copy.categories.cardio },
    { value: productCategory.strength, label: copy.categories.strength },
  ] as const;
  const resolvedSearchParams = await searchParams;
  const query = firstValue(resolvedSearchParams.q).slice(0, 80);
  const rawCategory = firstValue(resolvedSearchParams.category);
  const rawSort = firstValue(resolvedSearchParams.sort);
  const category: ProductCategory | "all" = isProductCategory(rawCategory) ? rawCategory : "all";
  const sort: SortValue = isSortValue(rawSort) ? rawSort : sortValue.featured;
  const visibleProducts = filterProducts(products, query, category, sort, locale);

  return (
    <div className="overflow-x-clip">
      <section className="site-grid border-b border-line">
        <div className="mx-auto max-w-[1600px] px-4 py-8 sm:px-6 sm:py-14 lg:px-10 lg:py-20">
          <Link
            href={localePath(locale, "/")}
            className="inline-flex items-center gap-2 text-[0.72rem] font-bold uppercase tracking-[0.09em] text-steel hover:text-orange"
          >
            <ArrowLeft size={15} aria-hidden="true" />
            {copy.home}
          </Link>
          <div className="mt-6 grid gap-6 sm:mt-8 lg:grid-cols-[1fr_390px] lg:items-end">
            <div>
              <SectionMarker index="01" label={copy.marker} />
              <h1 className="mt-5 break-words font-display text-[clamp(2.8rem,8vw,8.4rem)] font-semibold uppercase leading-[0.87] tracking-[-0.055em]">
                {copy.title}
                <span className="block text-orange">{copy.accent}</span>
              </h1>
            </div>
            <div className="border-l-2 border-orange pl-5">
              <p className="text-sm leading-7 text-steel">
                {copy.intro}
              </p>
              <p className="mt-3 font-mono text-[0.68rem] uppercase leading-5 tracking-[0.09em] text-orange">
                {copy.demo}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-paper">
        <div className="mx-auto flex max-w-[1600px] flex-nowrap items-center gap-6 overflow-x-auto px-4 py-4 font-mono text-[0.68rem] uppercase tracking-[0.08em] text-steel sm:flex-wrap sm:px-6 lg:px-10">
          <span className="flex shrink-0 items-center gap-2 text-ink">
            <CheckCircle2 size={15} className="text-orange" aria-hidden="true" /> {copy.warehouse}
          </span>
          <span className="flex shrink-0 items-center gap-2 text-ink">
            <CheckCircle2 size={15} className="text-orange" aria-hidden="true" /> {copy.delivery}
          </span>
          <span className="flex shrink-0 items-center gap-2 text-ink">
            <CheckCircle2 size={15} className="text-orange" aria-hidden="true" /> {copy.onlineOrder}
          </span>
        </div>
      </section>

      <section className="bg-cream py-6 sm:py-12 lg:py-20">
        <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-10">
          <div className="grid bg-paper lg:grid-cols-[300px_1fr] lg:border lg:border-line">
            <aside className="hidden border-r border-line p-7 lg:block" aria-label={copy.filtersAria}>
              <div className="flex items-center gap-3 border-b border-line pb-5">
                <SlidersHorizontal size={19} className="text-orange" aria-hidden="true" />
                <h2 className="font-display text-xl uppercase">{copy.filters}</h2>
              </div>

              <nav className="mt-5 grid gap-2" aria-label={copy.categoriesAria}>
                {catalogCategories.map((item) => {
                  const isActive = category === item.value;
                  return (
                    <Link
                      key={item.value}
                      href={categoryHref(locale, item.value, query, sort)}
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

              <form action={localePath(locale, "/catalog")} method="get" className="mt-7 grid gap-5">
                <div>
                  <label htmlFor="catalog-search" className="font-mono text-[0.7rem] font-semibold uppercase tracking-[0.09em] text-steel">
                    {copy.search}
                  </label>
                  <div className="relative mt-2">
                    <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-steel" size={17} aria-hidden="true" />
                    <input
                      id="catalog-search"
                      name="q"
                      type="search"
                      defaultValue={query}
                      maxLength={80}
                      placeholder={copy.searchPlaceholder}
                      className="min-h-12 w-full border border-line bg-cream py-3 pl-10 pr-3 text-sm outline-none transition-colors placeholder:text-steel/70 focus:border-orange"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="catalog-category" className="font-mono text-[0.7rem] font-semibold uppercase tracking-[0.09em] text-steel">
                    {copy.category}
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
                    {copy.sorting}
                  </label>
                  <select
                    id="catalog-sort"
                    name="sort"
                    defaultValue={sort}
                    className="mt-2 min-h-12 w-full border border-line bg-cream px-3 text-sm font-semibold outline-none focus:border-orange"
                  >
                    <option value={sortValue.featured}>{copy.featured}</option>
                    <option value={sortValue.priceAscending}>{copy.priceAscending}</option>
                    <option value={sortValue.priceDescending}>{copy.priceDescending}</option>
                  </select>
                </div>

                <button type="submit" className="button-primary w-full px-5">
                  {copy.showProducts}
                  <Search size={15} aria-hidden="true" />
                </button>
                {(query || category !== "all" || sort !== sortValue.featured) ? (
                  <Link href={localePath(locale, "/catalog")} className="text-center text-[0.62rem] font-bold uppercase tracking-[0.1em] text-steel underline underline-offset-4 hover:text-orange">
                    {copy.resetFilters}
                  </Link>
                ) : null}
              </form>
            </aside>

            <div className="min-w-0 sm:p-7 lg:p-8">
              <div className="border-b border-line pb-5 lg:hidden">
                <nav className="flex gap-2 overflow-x-auto pb-1" aria-label={copy.categoriesAria}>
                  {catalogCategories.map((item) => {
                    const isActive = category === item.value;
                    return (
                      <Link
                        key={item.value}
                        href={categoryHref(locale, item.value, query, sort)}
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
                      {copy.searchAndSort}
                    </span>
                    <span className="font-mono text-lg text-orange transition-transform group-open:rotate-45" aria-hidden="true">+</span>
                  </summary>
                  <form action={localePath(locale, "/catalog")} method="get" className="grid gap-4 border-t border-line p-4">
                    <input type="hidden" name="category" value={category} />
                    <div>
                      <label htmlFor="mobile-catalog-search" className="font-mono text-[0.72rem] font-bold uppercase tracking-[0.08em] text-steel">
                        {copy.search}
                      </label>
                      <div className="relative mt-2">
                        <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-steel" size={17} aria-hidden="true" />
                        <input
                          id="mobile-catalog-search"
                          name="q"
                          type="search"
                          defaultValue={query}
                          maxLength={80}
                          placeholder={copy.searchPlaceholder}
                          className="min-h-12 w-full border border-line bg-paper py-3 pl-10 pr-3 text-sm outline-none focus:border-orange"
                        />
                      </div>
                    </div>
                    <div>
                      <label htmlFor="mobile-catalog-sort" className="font-mono text-[0.72rem] font-bold uppercase tracking-[0.08em] text-steel">
                        {copy.sorting}
                      </label>
                      <select
                        id="mobile-catalog-sort"
                        name="sort"
                        defaultValue={sort}
                        className="mt-2 min-h-12 w-full border border-line bg-paper px-3 text-sm font-semibold outline-none focus:border-orange"
                      >
                        <option value={sortValue.featured}>{copy.featured}</option>
                        <option value={sortValue.priceAscending}>{copy.priceAscending}</option>
                        <option value={sortValue.priceDescending}>{copy.priceDescending}</option>
                      </select>
                    </div>
                    <button type="submit" className="button-primary w-full px-5">
                      {copy.showProducts} <Search size={15} aria-hidden="true" />
                    </button>
                    {(query || category !== "all" || sort !== sortValue.featured) ? (
                      <Link href={localePath(locale, "/catalog")} className="text-center text-xs font-bold uppercase tracking-[0.07em] text-steel underline underline-offset-4">
                        {copy.resetFilters}
                      </Link>
                    ) : null}
                  </form>
                </details>
              </div>

              <div className="flex flex-col gap-3 border-b border-line pb-5 pt-5 sm:flex-row sm:items-end sm:justify-between lg:pt-0">
                <div>
                  <span className="font-mono text-[0.7rem] uppercase tracking-[0.09em] text-orange">{copy.result}</span>
                  <h2 className="mt-1 font-display text-3xl uppercase sm:text-4xl">
                    {category === "all" ? copy.allModels : catalogCategories.find((item) => item.value === category)?.label}
                  </h2>
                </div>
                <p className="font-mono text-[0.72rem] uppercase tracking-[0.08em] text-steel">
                  {copy.found}: <span className="font-bold text-ink">{visibleProducts.length}</span>
                </p>
              </div>

              {visibleProducts.length > 0 ? (
                <div className="mt-5 grid gap-4 md:grid-cols-2 2xl:grid-cols-3">
                  {visibleProducts.map((product, index) => (
                    <ProductCard key={product.id} product={product} locale={locale} eager={index === 0} />
                  ))}
                </div>
              ) : (
                <div className="mt-6 grid min-h-80 place-items-center border border-dashed border-line bg-cream p-8 text-center">
                  <div>
                    <PackageSearch className="mx-auto text-orange" size={38} strokeWidth={1.4} aria-hidden="true" />
                    <h3 className="mt-5 font-display text-3xl uppercase">{copy.emptyTitle}</h3>
                    <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-steel">
                      {copy.emptyText}
                    </p>
                    <Link href={localePath(locale, "/catalog")} className="button-secondary mt-6 px-6">{copy.resetFilters}</Link>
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
