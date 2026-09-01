import "server-only";

import type { Metadata } from "next";
import { localePath, type Locale } from "@/i18n/config";
import { getMobileDemoCopy } from "@/lib/mobile-demo/copy";
import { MOBILE_DEMO_PATH } from "@/lib/mobile-demo/types";

export function createMobileDemoMetadata(locale: Locale): Metadata {
  const copy = getMobileDemoCopy(locale).meta;

  return {
    title: copy.title,
    description: copy.description,
    alternates: {
      canonical: localePath(locale, MOBILE_DEMO_PATH),
    },
    robots: {
      index: false,
      follow: false,
      nocache: true,
      googleBot: {
        index: false,
        follow: false,
        noimageindex: true,
      },
    },
    openGraph: null,
    twitter: null,
  };
}
