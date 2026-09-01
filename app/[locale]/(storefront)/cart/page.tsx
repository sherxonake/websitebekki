import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { CartPageClient } from "@/components/cart-page-client";
import { isLocale, localeCode, localePath } from "@/i18n/config";
import { getPrivatePageMetadata } from "@/i18n/metadata";
import { getPageCopy } from "@/i18n/page-copy";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const rawLocale = (await params).locale;
  const locale = isLocale(rawLocale) ? rawLocale : localeCode.ru;
  const copy = getPageCopy(locale).selection;
  return getPrivatePageMetadata({
    locale,
    path: "/cart",
    title: copy.metaTitle,
    description: copy.metaDescription,
  });
}

export default async function CartPage({ params }: { params: Promise<{ locale: string }> }) {
  const rawLocale = (await params).locale;
  const locale = isLocale(rawLocale) ? rawLocale : localeCode.ru;
  const copy = getPageCopy(locale).selection;
  return (
    <div className="site-grid min-h-[70vh] border-b border-line">
      <div className="mx-auto max-w-[1600px] px-4 pb-12 pt-10 sm:px-6 sm:pt-14 lg:px-10 lg:pt-16">
        <Link href={localePath(locale, "/catalog")} className="inline-flex items-center gap-2 text-[0.65rem] font-bold uppercase tracking-[0.12em] text-steel hover:text-orange">
          <ArrowLeft size={15} aria-hidden="true" /> {copy.openCatalog}
        </Link>
        <div className="mt-5 border-b border-line pb-5 sm:mt-8 sm:pb-8">
          <p className="font-mono text-[0.62rem] font-bold uppercase tracking-[0.16em] text-orange">{copy.eyebrow}</p>
          <h1 className="mt-4 break-words font-display text-[clamp(3rem,9vw,8rem)] font-semibold uppercase leading-[0.86] tracking-[-0.055em] sm:mt-5">
            {copy.title}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-8 text-steel">{copy.intro}</p>
        </div>
      </div>
      <CartPageClient locale={locale} copy={copy} />
    </div>
  );
}
