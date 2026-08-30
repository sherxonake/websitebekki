export const siteConfig = {
  name: "ZETA.UZ",
  title: "ZETA.UZ — техника для дома и бизнеса по Узбекистану",
  description:
    "Бытовая и профессиональная техника. Большой склад в Ташкенте и поставки по всему Узбекистану.",
  socialDescription: "Большой склад в Ташкенте. Подбор техники для дома и бизнеса по всей стране.",
  socialImage: {
    url: "/opengraph-image",
    width: 1200,
    height: 630,
    alt: "ZETA.UZ — техника для дома и бизнеса",
  },
} as const;

export function getSiteUrl(): URL {
  const fallbackUrl = new URL(
    process.env.NODE_ENV === "production" ? "https://zeta.uz" : "http://localhost:3000",
  );
  const configuredHost =
    process.env.NEXT_PUBLIC_SITE_URL ??
    process.env.VERCEL_PROJECT_PRODUCTION_URL ??
    process.env.VERCEL_URL;

  if (!configuredHost) {
    return fallbackUrl;
  }

  const normalizedUrl = configuredHost.startsWith("http")
    ? configuredHost
    : `https://${configuredHost}`;

  try {
    return new URL(normalizedUrl);
  } catch {
    return fallbackUrl;
  }
}
