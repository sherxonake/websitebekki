import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CatalogQualityOverview } from "@/components/backoffice/catalog-quality-overview";
import { isLocale, type Locale } from "@/i18n/config";
import { getCatalogQualityCopy } from "@/lib/backoffice/catalog-quality-copy";
import { getCatalogQualitySnapshot } from "@/lib/backoffice/catalog-quality-repository";
import { backofficePageMetadata } from "@/lib/backoffice/metadata";

interface CatalogQualityPageParams {
  locale: string;
}

interface CatalogQualityPageProps {
  params: Promise<CatalogQualityPageParams>;
}

export async function generateMetadata({
  params,
}: CatalogQualityPageProps): Promise<Metadata> {
  const { locale: localeParam } = await params;
  const locale = requireLocale(localeParam);

  return backofficePageMetadata.catalogQuality(locale);
}

export default async function CatalogQualityPage({
  params,
}: CatalogQualityPageProps) {
  const { locale: localeParam } = await params;
  const locale = requireLocale(localeParam);
  const copy = getCatalogQualityCopy(locale);
  const snapshot = getCatalogQualitySnapshot();

  return <CatalogQualityOverview locale={locale} copy={copy} snapshot={snapshot} />;
}

function requireLocale(value: string): Locale {
  if (!isLocale(value)) {
    notFound();
  }

  return value;
}
