import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProcurementOperations } from "@/components/backoffice/procurement-operations";
import { isLocale, type Locale } from "@/i18n/config";
import { backofficePageMetadata } from "@/lib/backoffice/metadata";
import { getOperationsCopy } from "@/lib/backoffice/operations-copy";
import {
  procurementOrders,
  procurementSuppliers,
  procurementTimeline,
  procurementVerifications,
} from "@/lib/backoffice/operations-demo-data";

interface ProcurementPageParams {
  locale: string;
}

interface ProcurementPageProps {
  params: Promise<ProcurementPageParams>;
}

export async function generateMetadata({
  params,
}: ProcurementPageProps): Promise<Metadata> {
  const { locale: localeParam } = await params;
  const locale = requireLocale(localeParam);

  return backofficePageMetadata.procurement(locale);
}

export default async function ProcurementPage({ params }: ProcurementPageProps) {
  const { locale: localeParam } = await params;
  const locale = requireLocale(localeParam);
  const copy = getOperationsCopy(locale);

  return (
    <ProcurementOperations
      copy={copy.procurement}
      shared={copy.shared}
      suppliers={procurementSuppliers}
      orders={procurementOrders}
      timeline={procurementTimeline}
      verifications={procurementVerifications}
    />
  );
}

function requireLocale(value: string): Locale {
  if (!isLocale(value)) {
    notFound();
  }

  return value;
}
