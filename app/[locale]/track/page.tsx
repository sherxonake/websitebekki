import type { Metadata } from "next";
import { ArrowRight, Info, Search } from "lucide-react";
import Link from "next/link";
import { isLocale, localeCode, localePath } from "@/i18n/config";
import { getPrivatePageMetadata } from "@/i18n/metadata";
import { getPageCopy } from "@/i18n/page-copy";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const rawLocale = (await params).locale;
  const locale = isLocale(rawLocale) ? rawLocale : localeCode.ru;
  const copy = getPageCopy(locale).track;
  return getPrivatePageMetadata({ locale, path: "/track", title: copy.metaTitle, description: copy.metaDescription });
}

export default async function TrackPage({ params }: { params: Promise<{ locale: string }> }) {
  const rawLocale = (await params).locale;
  const locale = isLocale(rawLocale) ? rawLocale : localeCode.ru;
  const copy = getPageCopy(locale).track;
  return (
    <div className="site-grid min-w-0 border-b border-line py-12 sm:py-20">
      <div className="mx-auto grid min-w-0 max-w-6xl gap-7 px-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_360px] lg:px-10">
        <section className="min-w-0 border border-line bg-paper p-6 sm:p-10 lg:p-14">
          <p className="font-mono text-[0.62rem] font-bold uppercase tracking-[0.16em] text-orange">{copy.eyebrow}</p>
          <h1 className="mt-6 break-words font-display text-[2.8rem] font-semibold uppercase leading-[0.82] tracking-[-0.055em] sm:text-[clamp(4rem,9vw,8rem)] sm:leading-[0.78] sm:tracking-[-0.06em]">{copy.title}</h1>
          <p className="mt-7 max-w-2xl text-base leading-8 text-steel">{copy.text}</p>
          <div className="mt-9 min-w-0 max-w-xl" role="group" aria-describedby="tracking-demo-note">
            <label htmlFor="demo-order" className="font-mono text-[0.62rem] font-bold uppercase tracking-[0.12em] text-steel">{copy.inputLabel}</label>
            <div className="mt-2 grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,1fr)_auto]"><input id="demo-order" readOnly aria-readonly="true" autoComplete="off" placeholder={copy.inputPlaceholder} className="min-h-14 min-w-0 border border-line bg-cream px-4 font-mono text-sm text-steel outline-none sm:border-r-0" /><button type="button" disabled className="inline-flex min-h-14 w-full cursor-not-allowed items-center justify-center gap-2 bg-orange/55 px-5 text-xs font-extrabold uppercase tracking-[0.08em] text-white sm:w-auto"><Search size={16} aria-hidden="true" />{copy.button}</button></div>
          </div>
        </section>
        <aside className="h-fit min-w-0 border border-orange/45 bg-orange/5 p-6 sm:p-8"><Info size={24} className="text-orange" aria-hidden="true" /><h2 className="mt-6 break-words font-display text-4xl uppercase">{copy.demoResult}</h2><p id="tracking-demo-note" className="mt-4 text-sm leading-7 text-steel">{copy.demoDetail}</p><Link href={localePath(locale, "/catalog")} className="button-secondary mt-7 w-full px-5">{copy.catalog}<ArrowRight size={15} aria-hidden="true" /></Link></aside>
      </div>
    </div>
  );
}
