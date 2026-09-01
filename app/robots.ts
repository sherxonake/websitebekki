import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = getSiteUrl().toString().replace(/\/$/, "");

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [
        "/ru/backoffice",
        "/uz/backoffice",
        "/ru/mobile-app",
        "/uz/mobile-app",
      ],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
