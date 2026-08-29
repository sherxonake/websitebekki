"use client";

import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { BrandMark } from "@/components/brand-mark";
import { isLocale, localeCode, localePath } from "@/i18n/config";
import { getPageCopy } from "@/i18n/page-copy";

export default function NotFound() {
  const params = useParams<{ locale?: string }>();
  const locale = params.locale && isLocale(params.locale) ? params.locale : localeCode.ru;
  const copy = getPageCopy(locale).notFound;

  return (
    <div className="site-grid grid min-h-[70vh] place-items-center bg-cream px-4 py-16">
      <div className="w-full max-w-2xl border border-line bg-paper p-8 sm:p-12">
        <BrandMark locale={locale} />
        <p className="mt-16 font-mono text-xs font-semibold tracking-[0.16em] text-orange">404 · ROUTE NOT FOUND</p>
        <h1 className="mt-5 font-display text-6xl uppercase leading-none sm:text-8xl">{copy.title}</h1>
        <p className="mt-6 max-w-lg text-sm leading-7 text-steel">{copy.text}</p>
        <Link href={localePath(locale, "/")} className="button-primary mt-8 px-6">
          <ArrowLeft size={16} />
          {copy.home}
        </Link>
      </div>
    </div>
  );
}
