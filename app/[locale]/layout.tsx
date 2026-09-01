import type { Metadata } from "next";
import { Manrope, Oswald } from "next/font/google";
import { notFound } from "next/navigation";
import {
  defaultLocale,
  htmlLang,
  isLocale,
  localeCode,
  localePath,
  locales,
  ogLocale,
  type Locale,
} from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { getSocialImageMetadata } from "@/i18n/metadata";
import { getSiteUrl, siteConfig } from "@/lib/site";
import "../globals.css";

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

interface LocaleRouteParams {
  locale: string;
}

interface LocaleLayoutProps {
  children: React.ReactNode;
  params: Promise<LocaleRouteParams>;
}

interface LocaleMetadataProps {
  params: Promise<LocaleRouteParams>;
}

export function generateStaticParams(): { locale: Locale }[] {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: LocaleMetadataProps): Promise<Metadata> {
  const { locale: localeParam } = await params;
  const locale = requireLocale(localeParam);
  const dictionary = await getDictionary(locale);
  const canonical = localePath(locale, "/");
  const alternateLocale = locale === localeCode.ru ? localeCode.uz : localeCode.ru;
  const socialImage = getSocialImageMetadata(dictionary.common.socialImageAlt);

  return {
    metadataBase: getSiteUrl(),
    title: {
      default: dictionary.common.siteTitle,
      template: "%s · ZETA.UZ",
    },
    description: dictionary.common.siteDescription,
    applicationName: siteConfig.name,
    alternates: {
      canonical,
      languages: {
        "ru-UZ": localePath(localeCode.ru, "/"),
        "uz-Latn-UZ": localePath(localeCode.uz, "/"),
        "x-default": localePath(defaultLocale, "/"),
      },
    },
    keywords: [...dictionary.common.keywords],
    openGraph: {
      type: "website",
      locale: ogLocale(locale),
      alternateLocale: [ogLocale(alternateLocale)],
      siteName: siteConfig.name,
      url: canonical,
      title: dictionary.common.siteTitle,
      description: dictionary.common.socialDescription,
      images: [socialImage],
    },
    twitter: {
      card: "summary_large_image",
      title: dictionary.common.siteTitle,
      description: dictionary.common.socialDescription,
      images: [socialImage],
    },
  };
}

export default async function RootLayout({ children, params }: LocaleLayoutProps) {
  const { locale: localeParam } = await params;
  const locale = requireLocale(localeParam);

  return (
    <html
      lang={htmlLang(locale)}
      data-scroll-behavior="smooth"
      className={`${manrope.variable} ${oswald.variable}`}
    >
      <body className="min-h-screen">{children}</body>
    </html>
  );
}

function requireLocale(value: string): Locale {
  if (!isLocale(value)) {
    notFound();
  }

  return value;
}
