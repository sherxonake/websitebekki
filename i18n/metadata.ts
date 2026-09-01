import type { Metadata } from "next";
import {
  defaultLocale,
  localeCode,
  localePath,
  ogLocale,
  type Locale,
} from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { siteConfig } from "@/lib/site";

interface PrivatePageMetadataOptions {
  locale: Locale;
  path: string;
  title: string;
  description: string;
}

export function getSocialImageMetadata(alt: string) {
  return { ...siteConfig.socialImage, alt };
}

export async function getPrivatePageMetadata({
  locale,
  path,
  title,
  description,
}: PrivatePageMetadataOptions): Promise<Metadata> {
  const dictionary = await getDictionary(locale);
  const canonical = localePath(locale, path);
  const socialImage = getSocialImageMetadata(dictionary.common.socialImageAlt);

  return {
    title,
    description,
    robots: { index: false, follow: false },
    alternates: {
      canonical,
      languages: {
        "ru-UZ": localePath(localeCode.ru, path),
        "uz-Latn-UZ": localePath(localeCode.uz, path),
        "x-default": localePath(defaultLocale, path),
      },
    },
    openGraph: {
      type: "website",
      locale: ogLocale(locale),
      siteName: siteConfig.name,
      url: canonical,
      title: `${title} · ZETA.UZ`,
      description,
      images: [socialImage],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} · ZETA.UZ`,
      description,
      images: [socialImage],
    },
  };
}
