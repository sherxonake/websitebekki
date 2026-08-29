import type { MetadataRoute } from "next";
import { localeCode, localePath, locales } from "@/i18n/config";
import { getProducts } from "@/lib/products";
import { getSiteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getSiteUrl().toString().replace(/\/$/, "");
  const productPaths = getProducts(localeCode.ru).map((product) => `/catalog/${product.slug}`);
  const publicPaths = ["/", "/catalog", ...productPaths];

  return locales.flatMap((locale) =>
    publicPaths.map((path) => ({
      url: `${baseUrl}${localePath(locale, path)}`,
      changeFrequency: "weekly" as const,
      priority: path === "/" ? 1 : path === "/catalog" ? 0.9 : 0.8,
      alternates: {
        languages: {
          "ru-UZ": `${baseUrl}${localePath(localeCode.ru, path)}`,
          "uz-Latn-UZ": `${baseUrl}${localePath(localeCode.uz, path)}`,
        },
      },
    })),
  );
}
