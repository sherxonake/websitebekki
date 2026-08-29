import type { MetadataRoute } from "next";
import { products } from "@/lib/products";
import { getSiteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getSiteUrl().toString().replace(/\/$/, "");

  const productPages: MetadataRoute.Sitemap = products.map((product) => ({
    url: `${baseUrl}/catalog/${product.slug}`,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  return [
    {
      url: baseUrl,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${baseUrl}/catalog`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    ...productPages,
  ];
}
