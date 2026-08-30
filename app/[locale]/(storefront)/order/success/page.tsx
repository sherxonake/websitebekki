import type { Metadata } from "next";
import { ArrowRight, CircleOff, Info } from "lucide-react";
import Link from "next/link";
import { isLocale, localeCode, localePath } from "@/i18n/config";
import { getPrivatePageMetadata } from "@/i18n/metadata";
import { getPageCopy } from "@/i18n/page-copy";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const rawLocale = (await params).locale;
  const locale = isLocale(rawLocale) ? rawLocale : localeCode.ru;
  const copy = getPageCopy(locale).success;
  return getPrivatePageMetadata({ locale, path: "/order/success", title: copy.metaTitle, description: copy.metaDescription });
}

export default async function OrderSuccessPage({ params }: { params: Promise<{ locale: string }> }) {
  const rawLocale = (await params).locale;
  const locale = isLocale(rawLocale) ? rawLocale : localeCode.ru;
  const copy = getPageCopy(locale).success;
  return (
    <div className="site-grid border-b border-line py-12 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-10">
        <div className="grid border border-line bg-paper lg:grid-cols-[280px_minmax(0,1fr)]">
          <div className="grid min-h-72 place-items-center border-b border-line bg-ink text-cream lg:min-h-[560px] lg:border-b-0 lg:border-r">
            <div className="relative grid size-44 place-items-center rounded-full border border-orange-bright"><div className="absolute inset-4 rounded-full border border-white/20" /><CircleOff size={76} strokeWidth={1.2} className="text-orange-bright" aria-hidden="true" /></div>
          </div>
          <div className="flex flex-col justify-center p-6 sm:p-10 lg:p-14">
            <p className="font-mono text-[0.62rem] font-bold uppercase tracking-[0.16em] text-orange">{copy.eyebrow}</p>
            <h1 className="mt-6 font-display text-[clamp(4rem,9vw,8rem)] font-semibold uppercase leading-[0.78] tracking-[-0.06em]">{copy.title}</h1>
            <p className="mt-7 max-w-xl text-base leading-8 text-steel">{copy.text}</p>
            <div className="mt-7 flex gap-3 border border-orange/40 bg-orange/5 p-4 text-sm leading-6"><Info size={19} className="mt-0.5 shrink-0 text-orange" aria-hidden="true" /><p>{copy.notice}</p></div>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row"><Link href={localePath(locale, "/catalog")} className="button-primary px-6">{copy.catalog}<ArrowRight size={16} aria-hidden="true" /></Link><Link href={localePath(locale, "/cart")} className="button-secondary px-6">{copy.selection}</Link></div>
          </div>
        </div>
      </div>
    </div>
  );
}
