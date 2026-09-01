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
  searchParams: Promise<{ request?: string | string[] }>;
}

export async function generateMetadata({
  params,
}: SalesPageProps): Promise<Metadata> {
  const { locale: localeParam } = await params;
  const locale = requireLocale(localeParam);

  return backofficePageMetadata.sales(locale);
}

export default async function SalesPage({ params, searchParams }: SalesPageProps) {
  const { locale: localeParam } = await params;
  const { request } = await searchParams;
  const locale = requireLocale(localeParam);
  const copy = getSalesCopy(locale);
  const workspace = getSalesDemoWorkspace();
  const requestedLeadId = normalizeRequestedLeadId(request);
  const hasRequestedLead = request !== undefined;

  return (
    <SalesWorkspace
      key={requestedLeadId ?? (hasRequestedLead ? "invalid-request" : "queue")}
      cases={workspace.cases}
      products={workspace.products}
      copy={copy}
      locale={locale}
      requestedLeadId={requestedLeadId}
      hasRequestedLead={hasRequestedLead}
    />
  );
}

function normalizeRequestedLeadId(
  value: string | string[] | undefined,
): string | null {
  const candidate = typeof value === "string" ? value : undefined;
  if (
    !candidate ||
    candidate.length > 160 ||
    !/^DEMO-LOCAL-LEAD-[A-Z0-9-]+$/.test(candidate)
  ) {
    return null;
  }

  return candidate;
}

function requireLocale(value: string): Locale {
  if (!isLocale(value)) {
    notFound();
  }

  return value;
}
