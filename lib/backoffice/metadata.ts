import "server-only";

import type { Metadata } from "next";
import { localePath, type Locale } from "@/i18n/config";
import { getBackofficeCopy } from "@/lib/backoffice/copy";
import { getCatalogQualityCopy } from "@/lib/backoffice/catalog-quality-copy";
import { getOperationsCopy } from "@/lib/backoffice/operations-copy";
import { getSalesCopy } from "@/lib/backoffice/sales-copy";
import {
  BACKOFFICE_PATH,
  type BackofficePath,
} from "@/lib/backoffice/types";

type BackofficeMetadataFactory = (locale: Locale) => Metadata;

interface BackofficePageMetadataInput {
  locale: Locale;
  path: BackofficePath;
  title: string;
  description: string;
}

export const backofficePageMetadata = {
  overview: (locale) => {
    const copy = getBackofficeCopy(locale);
    return createBackofficePageMetadata({
      locale,
      path: BACKOFFICE_PATH.OVERVIEW,
      title: copy.shell.workspace,
      description: copy.overview.intro,
    });
  },
  sales: (locale) => {
    const copy = getSalesCopy(locale).page;
    return createBackofficePageMetadata({
      locale,
      path: BACKOFFICE_PATH.SALES,
      title: copy.title,
      description: copy.intro,
    });
  },
  warehouse: (locale) => {
    const copy = getOperationsCopy(locale).warehouse;
    return createBackofficePageMetadata({
      locale,
      path: BACKOFFICE_PATH.WAREHOUSE,
      title: copy.metaTitle,
      description: copy.metaDescription,
    });
  },
  procurement: (locale) => {
    const copy = getOperationsCopy(locale).procurement;
    return createBackofficePageMetadata({
      locale,
      path: BACKOFFICE_PATH.PROCUREMENT,
      title: copy.metaTitle,
      description: copy.metaDescription,
    });
  },
  catalogQuality: (locale) => {
    const copy = getCatalogQualityCopy(locale).page;
    return createBackofficePageMetadata({
      locale,
      path: BACKOFFICE_PATH.CATALOG_QUALITY,
      title: copy.title,
      description: copy.intro,
    });
  },
} as const satisfies Record<string, BackofficeMetadataFactory>;

function createBackofficePageMetadata({
  locale,
  path,
  title,
  description,
}: BackofficePageMetadataInput): Metadata {
  return {
    title,
    description,
    alternates: {
      canonical: localePath(locale, path),
    },
  };
}
