import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import { Manrope, Oswald } from "next/font/google";
import Link from "next/link";
import { headers } from "next/headers";
import { BrandMark } from "@/components/brand-mark";
import {
  htmlLang,
  isLocale,
  localeCode,
  localePath,
  localeRequestHeaderName,
  type Locale,
} from "@/i18n/config";
import { getPageCopy } from "@/i18n/page-copy";
import { getSiteUrl } from "@/lib/site";
import "./globals.css";

const manrope = Manrope({
  subsets: ["cyrillic", "latin"],
  variable: "--font-manrope",
  display: "swap",
});

const oswald = Oswald({
  subsets: ["cyrillic", "latin"],
  variable: "--font-oswald",
  display: "swap",
});

async function getRequestLocale(): Promise<Locale> {
  const locale = (await headers()).get(localeRequestHeaderName);
  return locale && isLocale(locale) ? locale : localeCode.ru;
}

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getRequestLocale();
  const copy = getPageCopy(locale).notFound;

  return {
    metadataBase: getSiteUrl(),
    title: `${copy.title} · ZETA.UZ`,
    description: copy.text,
  };
}

export default async function GlobalNotFound() {
  const locale = await getRequestLocale();
  const copy = getPageCopy(locale).notFound;

  return (
    <html lang={htmlLang(locale)} className={`${manrope.variable} ${oswald.variable}`}>
      <body>
        <main className="site-grid grid min-h-screen place-items-center bg-cream px-4 py-16">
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
        </main>
      </body>
    </html>
  );
}
