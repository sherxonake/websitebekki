import type { MetadataRoute } from "next";
import { localeCode, localePath, locales } from "@/i18n/config";
import { getSiteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getSiteUrl().toString().replace(/\/$/, "");
  const publicPaths = ["/", "/catalog"];

  return locales.flatMap((locale) =>
    publicPaths.map((path) => ({
      url: `${baseUrl}${localePath(locale, path)}`,
      changeFrequency: "weekly" as const,
      priority: path === "/" ? 1 : 0.9,
      alternates: {
        languages: {
          "ru-UZ": `${baseUrl}${localePath(localeCode.ru, path)}`,
          "uz-Latn-UZ": `${baseUrl}${localePath(localeCode.uz, path)}`,
        },
      },
    })),
  );
}
