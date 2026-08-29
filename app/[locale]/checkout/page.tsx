import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { CheckoutForm } from "@/components/checkout-form";
import { SectionMarker } from "@/components/section-marker";
import { isLocale, localeCode, localePath } from "@/i18n/config";
import { getPrivatePageMetadata } from "@/i18n/metadata";
import { getPageCopy } from "@/i18n/page-copy";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const rawLocale = (await params).locale;
  const locale = isLocale(rawLocale) ? rawLocale : localeCode.ru;
  const copy = getPageCopy(locale).checkout;
  return getPrivatePageMetadata({
    locale,
    path: "/checkout",
    title: copy.metaTitle,
    description: copy.metaDescription,
  });
}

export default async function CheckoutPage({ params }: { params: Promise<{ locale: string }> }) {
  const rawLocale = (await params).locale;
  const locale = isLocale(rawLocale) ? rawLocale : localeCode.ru;
  const copy = getPageCopy(locale).checkout;
  return (
    <div className="site-grid min-h-[70vh] border-b border-line py-7 sm:py-14 lg:py-16">
      <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-10">
        <Link href={localePath(locale, "/cart")} className="inline-flex items-center gap-2 text-[0.65rem] font-bold uppercase tracking-[0.12em] text-steel hover:text-orange">
          <ArrowLeft size={15} aria-hidden="true" /> {copy.cart}
        </Link>
        <div className="mt-5 border-b border-line pb-5 sm:mt-8 sm:pb-8">
          <SectionMarker index="04" label={copy.marker} />
          <h1 className="mt-4 break-words font-display text-[clamp(2.65rem,8vw,7.2rem)] font-semibold uppercase leading-[0.88] tracking-[-0.055em] sm:mt-5">
            {copy.title}
            <span className="block text-orange">{copy.accent}</span>
          </h1>
        </div>
        <div className="mt-5 sm:mt-8">
          <CheckoutForm locale={locale} />
        </div>
      </div>
    </div>
  );
}
