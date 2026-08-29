import type { Metadata } from "next";
import { Check, Circle, Info, MapPin, PackageCheck, Search, Truck } from "lucide-react";
import Link from "next/link";
import { SectionMarker } from "@/components/section-marker";
import { isLocale, localeCode, localePath } from "@/i18n/config";
import { getPrivatePageMetadata } from "@/i18n/metadata";
import { getPageCopy } from "@/i18n/page-copy";

interface TrackSearchParams {
  order?: string | string[];
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const rawLocale = (await params).locale;
  const locale = isLocale(rawLocale) ? rawLocale : localeCode.ru;
  const copy = getPageCopy(locale).track;
  return getPrivatePageMetadata({
    locale,
    path: "/track",
    title: copy.metaTitle,
    description: copy.metaDescription,
  });
}

function normalizeOrderId(value: string | string[] | undefined): string {
  const rawValue = Array.isArray(value) ? value[0] : value;
  if (!rawValue || !/^ZT-[A-Z0-9-]{4,24}$/.test(rawValue)) {
    return "ZT-DEMO-0000";
  }
  return rawValue;
}

export default async function TrackPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<TrackSearchParams>;
}) {
  const rawLocale = (await params).locale;
  const locale = isLocale(rawLocale) ? rawLocale : localeCode.ru;
  const copy = getPageCopy(locale).track;
  const trackingSteps = [
    { ...copy.steps[0], icon: PackageCheck, active: true },
    { ...copy.steps[1], icon: Check, active: false },
    { ...copy.steps[2], icon: Circle, active: false },
    { ...copy.steps[3], icon: Truck, active: false },
    { ...copy.steps[4], icon: MapPin, active: false },
  ] as const;
  const orderId = normalizeOrderId((await searchParams).order);

  return (
    <div className="site-grid border-b border-line py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-10">
        <SectionMarker index="06" label={copy.marker} />
        <div className="mt-6 grid gap-7 lg:grid-cols-[1fr_390px] lg:items-end">
          <div>
            <h1 className="break-words font-display text-[clamp(3.2rem,8vw,7.6rem)] font-semibold uppercase leading-[0.86] tracking-[-0.06em]">
              {copy.title}
              <span className="block text-orange">{copy.accent}</span>
            </h1>
            <p className="mt-5 font-display text-2xl uppercase">
              {copy.orderNumberPrefix} <span className="text-orange">{orderId}</span>
            </p>
          </div>
          <form action={localePath(locale, "/track")} method="get" className="border border-line bg-paper p-4">
            <label htmlFor="order-number" className="font-mono text-[0.58rem] font-bold uppercase tracking-[0.12em] text-steel">
              {copy.orderNumber}
            </label>
            <div className="mt-2 grid grid-cols-[1fr_48px]">
              <input id="order-number" name="order" defaultValue={orderId} maxLength={32} className="min-h-12 min-w-0 border border-r-0 border-line bg-cream px-3 font-mono text-xs font-bold uppercase outline-none focus:border-orange" />
              <button type="submit" aria-label={copy.findOrder} className="grid min-h-12 place-items-center bg-orange text-white hover:bg-orange-dark">
                <Search size={18} aria-hidden="true" />
              </button>
            </div>
          </form>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-[1fr_330px]">
          <ol className="border border-line bg-paper">
            {trackingSteps.map((step, index) => {
              const Icon = step.icon;
              return (
                <li key={step.title} className="grid grid-cols-[64px_1fr] border-b border-line last:border-b-0 sm:grid-cols-[90px_1fr_auto]">
                  <div className={`grid min-h-28 place-items-center border-r border-line ${step.active ? "bg-orange text-white" : "bg-cream text-steel"}`}>
                    <span className="font-mono text-xs font-bold">{String(index + 1).padStart(2, "0")}</span>
                  </div>
                  <div className="flex items-center gap-4 p-5 sm:p-6">
                    <span className={`grid size-10 shrink-0 place-items-center border ${step.active ? "border-orange text-orange" : "border-line text-steel"}`}>
                      <Icon size={19} strokeWidth={1.5} aria-hidden="true" />
                    </span>
                    <div>
                      <h2 className="font-display text-xl uppercase sm:text-2xl">{step.title}</h2>
                      <p className="mt-1 text-xs leading-5 text-steel">{step.note}</p>
                    </div>
                  </div>
                  <div className="hidden items-center px-6 sm:flex">
                    <span className={`font-mono text-[0.56rem] font-bold uppercase tracking-[0.11em] ${step.active ? "text-orange" : "text-steel"}`}>
                      {step.active ? copy.current : copy.waiting}
                    </span>
                  </div>
                </li>
              );
            })}
          </ol>

          <aside className="space-y-5">
            <div className="border border-orange/50 bg-orange/5 p-5">
              <Info size={21} className="text-orange" aria-hidden="true" />
              <h2 className="mt-4 font-display text-2xl uppercase">{copy.demoTitle}</h2>
              <p className="mt-3 text-sm leading-6 text-steel">
                {copy.demoText}
              </p>
            </div>
            <div className="border border-line bg-paper p-5">
              <span className="font-mono text-[0.58rem] font-bold uppercase tracking-[0.12em] text-orange">{copy.geography}</span>
              <h2 className="mt-3 font-display text-2xl uppercase">{copy.allUzbekistan}</h2>
              <p className="mt-3 text-sm leading-6 text-steel">
                {copy.connectionText}
              </p>
              <Link href={localePath(locale, "/catalog")} className="button-secondary mt-6 w-full px-5">{copy.backCatalog}</Link>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
