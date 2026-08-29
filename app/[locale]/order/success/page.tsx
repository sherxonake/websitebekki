import type { Metadata } from "next";
import { ArrowRight, Check, Info, PackageCheck, Truck } from "lucide-react";
import Link from "next/link";
import { SectionMarker } from "@/components/section-marker";
import { isLocale, localeCode, localePath } from "@/i18n/config";
import { getPrivatePageMetadata } from "@/i18n/metadata";
import { getPageCopy } from "@/i18n/page-copy";

interface SuccessSearchParams {
  id?: string | string[];
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const rawLocale = (await params).locale;
  const locale = isLocale(rawLocale) ? rawLocale : localeCode.ru;
  const copy = getPageCopy(locale).success;
  return getPrivatePageMetadata({
    locale,
    path: "/order/success",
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

export default async function OrderSuccessPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<SuccessSearchParams>;
}) {
  const rawLocale = (await params).locale;
  const locale = isLocale(rawLocale) ? rawLocale : localeCode.ru;
  const copy = getPageCopy(locale).success;
  const orderId = normalizeOrderId((await searchParams).id);

  return (
    <div className="site-grid border-b border-line py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-10">
        <div className="border border-line bg-paper">
          <div className="grid gap-8 p-6 sm:p-10 lg:grid-cols-[260px_1fr] lg:p-12">
            <div className="grid place-items-center border border-line bg-cream p-7">
              <div className="relative grid size-40 place-items-center rounded-full border-2 border-orange sm:size-48">
                <div className="absolute inset-3 rounded-full border border-line" />
                <Check size={76} strokeWidth={1.5} className="text-orange" aria-hidden="true" />
              </div>
            </div>

            <div className="min-w-0 flex flex-col justify-center">
              <SectionMarker index="05" label={copy.marker} />
              <h1 className="mt-6 break-words font-display text-[clamp(3.2rem,7vw,6.3rem)] font-semibold uppercase leading-[0.86] tracking-[-0.055em]">
                {copy.title}
                <span className="block text-orange">{copy.accent}</span>
              </h1>
              <p className="mt-5 font-display text-2xl uppercase">
                {copy.number}: <span className="text-orange">{orderId}</span>
              </p>
              <p className="mt-5 max-w-xl text-sm leading-7 text-steel">
                {copy.text}
              </p>
              <div className="mt-6 flex gap-3 border border-orange/50 bg-orange/5 p-4 text-sm leading-6">
                <Info size={19} className="mt-0.5 shrink-0 text-orange" aria-hidden="true" />
                <p>
                  {copy.crmBefore} <strong>{copy.crmStrong}</strong>{copy.crmAfter}
                </p>
              </div>
              <div className="mt-7 flex min-w-0 flex-col gap-3 sm:flex-row">
                <Link href={localePath(locale, `/track?order=${encodeURIComponent(orderId)}`)} className="button-primary min-w-0 w-full px-3 text-center whitespace-normal sm:w-auto sm:px-7">
                  <span className="min-w-0">{copy.tracking}</span>
                  <ArrowRight size={16} className="shrink-0" aria-hidden="true" />
                </Link>
                <Link href={localePath(locale, "/catalog")} className="button-secondary min-w-0 w-full px-3 text-center whitespace-normal sm:w-auto sm:px-7">{copy.backCatalog}</Link>
              </div>
            </div>
          </div>

          <div className="grid border-t border-line md:grid-cols-3">
            {[
              { icon: PackageCheck, ...copy.steps[0] },
              { icon: Truck, ...copy.steps[1] },
              { icon: Check, ...copy.steps[2] },
            ].map((step) => {
              const Icon = step.icon;
              return (
                <div key={step.title} className="flex items-center gap-4 border-b border-line p-5 last:border-b-0 md:border-b-0 md:border-r md:last:border-r-0 sm:p-6">
                  <Icon size={23} strokeWidth={1.4} className="shrink-0 text-orange" aria-hidden="true" />
                  <div>
                    <h2 className="font-display text-lg uppercase">{step.title}</h2>
                    <p className="mt-1 text-xs text-steel">{step.text}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
