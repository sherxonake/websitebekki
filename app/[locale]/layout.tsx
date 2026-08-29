import type { Metadata } from "next";
import { Manrope, Oswald } from "next/font/google";
import { notFound } from "next/navigation";
import { CartProvider } from "@/components/cart-provider";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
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
      images: [{ ...siteConfig.socialImage, alt: dictionary.common.socialImageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: dictionary.common.siteTitle,
      description: dictionary.common.socialDescription,
      images: [siteConfig.socialImage.url],
    },
  };
}

export default async function RootLayout({ children, params }: LocaleLayoutProps) {
  const { locale: localeParam } = await params;
  const locale = requireLocale(localeParam);
  const dictionary = await getDictionary(locale);

  return (
    <html
      lang={htmlLang(locale)}
      data-scroll-behavior="smooth"
      className={`${manrope.variable} ${oswald.variable}`}
    >
      <body className="flex min-h-screen flex-col">
        <CartProvider>
          <SiteHeader
            locale={locale}
            dictionary={dictionary.header}
            common={dictionary.common}
          />
          <main className="flex-1">{children}</main>
          <SiteFooter
            locale={locale}
            dictionary={dictionary.footer}
            common={dictionary.common}
          />
        </CartProvider>
      </body>
    </html>
  );
}

function requireLocale(value: string): Locale {
  if (!isLocale(value)) {
    notFound();
  }

  return value;
}
