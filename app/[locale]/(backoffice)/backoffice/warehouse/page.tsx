import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { WarehouseOperations } from "@/components/backoffice/warehouse-operations";
import { isLocale, type Locale } from "@/i18n/config";
import { backofficePageMetadata } from "@/lib/backoffice/metadata";
import { getOperationsCopy } from "@/lib/backoffice/operations-copy";
import {
  warehouseVerifications,
  warehouseWorkflow,
  warehouseZones,
} from "@/lib/backoffice/operations-demo-data";

interface WarehousePageParams {
  locale: string;
}

interface WarehousePageProps {
  params: Promise<WarehousePageParams>;
}

export async function generateMetadata({
  params,
}: WarehousePageProps): Promise<Metadata> {
  const { locale: localeParam } = await params;
  const locale = requireLocale(localeParam);

  return backofficePageMetadata.warehouse(locale);
}

export default async function WarehousePage({ params }: WarehousePageProps) {
  const { locale: localeParam } = await params;
  const locale = requireLocale(localeParam);
  const copy = getOperationsCopy(locale);

  return (
    <WarehouseOperations
      copy={copy.warehouse}
      shared={copy.shared}
      workflow={warehouseWorkflow}
      zones={warehouseZones}
      verifications={warehouseVerifications}
    />
  );
}

function requireLocale(value: string): Locale {
  if (!isLocale(value)) {
    notFound();
  }

  return value;
}
