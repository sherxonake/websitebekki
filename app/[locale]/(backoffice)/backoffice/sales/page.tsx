import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SalesWorkspace } from "@/components/backoffice/sales/sales-workspace";
import { isLocale, type Locale } from "@/i18n/config";
import { backofficePageMetadata } from "@/lib/backoffice/metadata";
import { getSalesCopy } from "@/lib/backoffice/sales-copy";
import { getSalesDemoWorkspace } from "@/lib/backoffice/sales-repository";

interface SalesPageParams {
  locale: string;
}

interface SalesPageProps {
  params: Promise<SalesPageParams>;
}

export async function generateMetadata({
  params,
}: SalesPageProps): Promise<Metadata> {
  const { locale: localeParam } = await params;
  const locale = requireLocale(localeParam);

  return backofficePageMetadata.sales(locale);
}

export default async function SalesPage({ params }: SalesPageProps) {
  const { locale: localeParam } = await params;
  const locale = requireLocale(localeParam);
  const copy = getSalesCopy(locale);
  const workspace = getSalesDemoWorkspace();

  return (
    <SalesWorkspace
      cases={workspace.cases}
      products={workspace.products}
      copy={copy}
      locale={locale}
    />
  );
}

function requireLocale(value: string): Locale {
  if (!isLocale(value)) {
    notFound();
  }

  return value;
}
