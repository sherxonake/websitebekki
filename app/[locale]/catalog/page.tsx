import type { Metadata } from "next";
import { ArrowLeft, ArrowRight, Search, SlidersHorizontal, X } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductCard } from "@/components/product-card";
import { isLocale, localeCode, localePath, type Locale } from "@/i18n/config";
import { getPageCopy } from "@/i18n/page-copy";
import {
  queryStorefrontProducts,
  type StorefrontAppliedFiltersDto,
  type StorefrontFacetOptionDto,
  type StorefrontFacetsDto,
} from "@/lib/storefront/repository";

interface CatalogPageParams {
  locale: string;
}

interface CatalogSearchParams {
  q?: string | string[];
  department?: string | string[];
  category?: string | string[];
  brand?: string | string[];
  page?: string | string[];
}

interface CatalogPageProps {
  params: Promise<CatalogPageParams>;
  searchParams: Promise<CatalogSearchParams>;
}

interface CatalogMetadataProps {
  params: Promise<CatalogPageParams>;
}

interface FilterPanelProps {
  locale: Locale;
  facets: StorefrontFacetsDto;
  filters: StorefrontAppliedFiltersDto;
  mobile?: boolean;
}

export async function generateMetadata({ params }: CatalogMetadataProps): Promise<Metadata> {
  const { locale: localeValue } = await params;
  if (!isLocale(localeValue)) notFound();
  const copy = getPageCopy(localeValue).catalog;
  return {
    title: copy.metaTitle,
    description: copy.metaDescription,
    alternates: { canonical: localePath(localeValue, "/catalog") },
  };
}

export default async function CatalogPage({ params, searchParams }: CatalogPageProps) {
  const [{ locale: localeValue }, rawSearchParams] = await Promise.all([params, searchParams]);
  if (!isLocale(localeValue)) notFound();
  const locale = localeValue;
  const copy = getPageCopy(locale).catalog;
  const result = queryStorefrontProducts({
    q: firstValue(rawSearchParams.q),
    department: firstValue(rawSearchParams.department),
    category: firstValue(rawSearchParams.category),
    brand: firstValue(rawSearchParams.brand),
    page: parsePage(firstValue(rawSearchParams.page)),
  });
  const activeFilters = getActiveFilters(result.filters, result.facets, locale);
  const isSportOnly = result.filters.department === "sport-i-fitnes";

  return (
    <div className="min-h-screen">
      <section className="site-grid border-b border-line py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-10">
          <p className="font-mono text-[0.62rem] font-bold uppercase tracking-[0.16em] text-orange">{copy.eyebrow}</p>
          <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_0.72fr] lg:items-end">
            <h1 className="max-w-5xl font-display text-[clamp(4.5rem,11vw,10rem)] font-semibold uppercase leading-[0.77] tracking-[-0.065em]">{copy.title}</h1>
            <div className="lg:pb-2">
              <p className="max-w-xl text-base leading-8 text-steel">{copy.intro}</p>
              <p className="mt-5 border-l-2 border-orange pl-4 text-xs font-semibold leading-6 text-steel">{copy.stagingNotice}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-paper py-5 lg:hidden">
        <div className="px-4 sm:px-6">
          <details className="group border border-line bg-cream">
            <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-4 font-display text-xl uppercase [&::-webkit-details-marker]:hidden">
              <span className="flex items-center gap-3"><SlidersHorizontal size={18} aria-hidden="true" />{copy.filters}</span>
              <span className="font-mono text-xs text-orange">{activeFilters.length}</span>
            </summary>
            <div className="border-t border-line p-4"><FilterPanel locale={locale} facets={result.facets} filters={result.filters} mobile /></div>
          </details>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1600px] lg:grid-cols-[290px_minmax(0,1fr)] xl:grid-cols-[320px_minmax(0,1fr)]">
        <aside className="hidden border-r border-line bg-cream p-6 lg:block lg:p-8" aria-label={copy.filters}>
          <div className="sticky top-32">
            <div className="flex items-center justify-between gap-4 border-b border-line pb-5">
              <h2 className="font-display text-2xl uppercase">{copy.filters}</h2>
              <SlidersHorizontal size={18} className="text-orange" aria-hidden="true" />
            </div>
            <FilterPanel locale={locale} facets={result.facets} filters={result.filters} />
          </div>
        </aside>

        <div className="min-w-0 px-4 py-10 sm:px-6 lg:px-8 lg:py-12 xl:px-10">
          <div className="flex flex-col gap-6 border-b border-line pb-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-[0.6rem] font-bold uppercase tracking-[0.14em] text-orange">{copy.results}</p>
              <p className="mt-2 font-display text-4xl uppercase sm:text-5xl">
                {result.totalItems} <span className="text-[0.46em] text-steel">{copy.resultCount}</span>
              </p>
            </div>
            <p className="font-mono text-[0.62rem] font-bold uppercase tracking-[0.12em] text-steel">{copy.page} {result.page} / {Math.max(result.totalPages, 1)}</p>
          </div>

          {activeFilters.length > 0 ? (
            <div className="mt-5 flex flex-wrap items-center gap-2" aria-label={copy.activeFilters}>
              {activeFilters.map((filter) => (
                <Link key={filter.key} href={catalogHref(locale, result.filters, 1, filter.key)} className="inline-flex min-h-11 items-center gap-2 border border-ink bg-paper px-3 text-[0.66rem] font-bold uppercase tracking-[0.08em] hover:bg-ink hover:text-cream" aria-label={`${copy.removeFilter}: ${filter.label}`}>
                  {filter.label}<X size={13} aria-hidden="true" />
                </Link>
              ))}
              <Link href={localePath(locale, "/catalog")} className="inline-flex min-h-11 items-center px-3 text-[0.66rem] font-bold uppercase tracking-[0.08em] text-orange hover:text-orange-dark">{copy.reset}</Link>
            </div>
          ) : null}

          {result.items.length > 0 ? (
            <>
              <div className="mt-12 grid gap-x-5 gap-y-12 md:grid-cols-2 xl:grid-cols-3">
                {result.items.map((product, index) => <ProductCard key={product.id} product={product} locale={locale} index={(result.page - 1) * result.pageSize + index} />)}
              </div>
              <Pagination locale={locale} filters={result.filters} currentPage={result.page} totalPages={result.totalPages} previousLabel={copy.previous} nextLabel={copy.next} navigationLabel={copy.paginationLabel} />
            </>
          ) : (
            <div className="my-16 border border-line bg-cream p-7 sm:p-12">
              <span className="technical-cross block size-10" aria-hidden="true" />
              <h2 className="mt-8 max-w-3xl font-display text-4xl uppercase leading-[0.95] sm:text-6xl">{isSportOnly ? copy.sportEmptyTitle : copy.emptyTitle}</h2>
              <p className="mt-5 max-w-xl text-base leading-8 text-steel">{isSportOnly ? copy.sportEmptyText : copy.emptyText}</p>
              <Link href={localePath(locale, "/catalog")} className="button-primary mt-8 px-6">{copy.reset}<ArrowRight size={16} aria-hidden="true" /></Link>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

function FilterPanel({ locale, facets, filters, mobile = false }: FilterPanelProps) {
  const copy = getPageCopy(locale).catalog;
  return (
    <form action={localePath(locale, "/catalog")} method="get" className={mobile ? "grid gap-5" : "mt-6 grid gap-6"}>
      <label className="grid gap-2 text-[0.65rem] font-extrabold uppercase tracking-[0.1em]">
        {copy.search}
        <span className="relative block">
          <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-steel" size={16} aria-hidden="true" />
          <input name="q" defaultValue={filters.q ?? ""} placeholder={copy.searchPlaceholder} className="min-h-12 w-full border border-line bg-paper pl-10 pr-3 text-sm font-medium normal-case tracking-normal outline-none focus:border-orange" />
        </span>
      </label>
      <FilterSelect name="department" label={copy.department} allLabel={copy.all} options={facets.departments} value={filters.department} locale={locale} />
      <FilterSelect name="category" label={copy.category} allLabel={copy.all} options={facets.categories} value={filters.category} locale={locale} />
      <FilterSelect name="brand" label={copy.brand} allLabel={copy.all} options={facets.brands} value={filters.brand} locale={locale} />
      <div className="grid gap-2 pt-1">
        <button type="submit" className="button-primary min-h-12 px-5">{copy.apply}<ArrowRight size={15} aria-hidden="true" /></button>
        <Link href={localePath(locale, "/catalog")} className="button-secondary min-h-12 px-5">{copy.reset}</Link>
      </div>
    </form>
  );
}

function FilterSelect({ name, label, allLabel, options, value, locale }: { name: string; label: string; allLabel: string; options: StorefrontFacetOptionDto[]; value: string | null; locale: Locale }) {
  return (
    <label className="grid gap-2 text-[0.65rem] font-extrabold uppercase tracking-[0.1em]">
      {label}
      <select name={name} defaultValue={value ?? ""} className="min-h-12 w-full border border-line bg-paper px-3 text-sm font-semibold normal-case tracking-normal outline-none focus:border-orange">
        <option value="">{allLabel}</option>
        {options.map((option) => <option key={option.value} value={option.value}>{locale === localeCode.ru ? option.labelRu : option.labelUzLatn ?? option.labelRu} · {option.count}</option>)}
      </select>
    </label>
  );
}

function Pagination({ locale, filters, currentPage, totalPages, previousLabel, nextLabel, navigationLabel }: { locale: Locale; filters: StorefrontAppliedFiltersDto; currentPage: number; totalPages: number; previousLabel: string; nextLabel: string; navigationLabel: string }) {
  if (totalPages <= 1) return null;
  return (
    <nav className="mt-14 flex items-center justify-between gap-4 border-t border-line pt-6" aria-label={navigationLabel}>
      {currentPage > 1 ? <Link href={catalogHref(locale, filters, currentPage - 1)} className="button-secondary min-h-12 px-4"><ArrowLeft size={15} aria-hidden="true" />{previousLabel}</Link> : <span />}
      <div className="hidden items-center gap-2 sm:flex">
        {Array.from({ length: totalPages }, (_, index) => index + 1).map((page) => <Link key={page} href={catalogHref(locale, filters, page)} aria-current={page === currentPage ? "page" : undefined} className={`grid size-11 place-items-center border text-xs font-extrabold ${page === currentPage ? "border-ink bg-ink text-cream" : "border-line bg-paper hover:border-ink"}`}>{page}</Link>)}
      </div>
      {currentPage < totalPages ? <Link href={catalogHref(locale, filters, currentPage + 1)} className="button-secondary min-h-12 px-4">{nextLabel}<ArrowRight size={15} aria-hidden="true" /></Link> : <span />}
    </nav>
  );
}

function firstValue(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

function parsePage(value: string | undefined): number {
  const page = Number.parseInt(value ?? "1", 10);
  return Number.isSafeInteger(page) && page > 0 ? page : 1;
}

function catalogHref(locale: Locale, filters: StorefrontAppliedFiltersDto, page: number, omit?: keyof StorefrontAppliedFiltersDto): string {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(filters)) {
    if (key !== omit && value) params.set(key, value);
  }
  if (page > 1) params.set("page", String(page));
  const query = params.toString();
  return `${localePath(locale, "/catalog")}${query ? `?${query}` : ""}`;
}

function getActiveFilters(filters: StorefrontAppliedFiltersDto, facets: StorefrontFacetsDto, locale: Locale): { key: keyof StorefrontAppliedFiltersDto; label: string }[] {
  const entries: { key: keyof StorefrontAppliedFiltersDto; value: string | null; options?: StorefrontFacetOptionDto[] }[] = [
    { key: "q", value: filters.q },
    { key: "department", value: filters.department, options: facets.departments },
    { key: "category", value: filters.category, options: facets.categories },
    { key: "brand", value: filters.brand, options: facets.brands },
  ];
  return entries.flatMap((entry) => {
    if (!entry.value) return [];
    const option = entry.options?.find((candidate) => candidate.value === entry.value);
    const label = option ? (locale === localeCode.ru ? option.labelRu : option.labelUzLatn ?? option.labelRu) : entry.value;
    return [{ key: entry.key, label }];
  });
}
