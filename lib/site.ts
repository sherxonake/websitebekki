export const siteConfig = {
  name: "ZETA.UZ",
  title: "ZETA.UZ — фитнес-оборудование по всему Узбекистану",
  description:
    "Фитнес-оборудование для дома, бизнеса и профессиональных залов. Большой склад в Ташкенте, доставка, монтаж и сервис по всему Узбекистану.",
  socialDescription: "Склад в Ташкенте. Подбор, доставка, монтаж и сервис по всей стране.",
  socialImage: {
    url: "/og.png",
    width: 1731,
    height: 909,
    alt: "ZETA.UZ — фитнес-оборудование со склада в Ташкенте",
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
