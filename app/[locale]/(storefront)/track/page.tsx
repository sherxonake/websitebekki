import type { Metadata } from "next";
import { LocalDemoLeadTracker } from "@/components/demo-leads/local-demo-lead-tracker";
import { isLocale, localeCode } from "@/i18n/config";
import { getPrivatePageMetadata } from "@/i18n/metadata";
import { getPageCopy } from "@/i18n/page-copy";

interface TrackPageProps {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ request?: string | string[] }>;
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const rawLocale = (await params).locale;
  const locale = isLocale(rawLocale) ? rawLocale : localeCode.ru;
  const copy = getPageCopy(locale).track;
  return getPrivatePageMetadata({ locale, path: "/track", title: copy.metaTitle, description: copy.metaDescription });
}

export default async function TrackPage({ params, searchParams }: TrackPageProps) {
  const rawLocale = (await params).locale;
  const locale = isLocale(rawLocale) ? rawLocale : localeCode.ru;
  const requestId = normalizeQueryValue((await searchParams).request);
  const copy = getPageCopy(locale).track;
  return (
    <div className="site-grid min-w-0 border-b border-line py-12 sm:py-20">
      <LocalDemoLeadTracker
        key={requestId ?? "empty"}
        locale={locale}
        copy={copy}
        requestId={requestId}
      />
    </div>
  );
}

function normalizeQueryValue(value: string | string[] | undefined): string | undefined {
  const firstValue = Array.isArray(value) ? value[0] : value;
  const normalized = firstValue?.trim();
  return normalized ? normalized.slice(0, 160) : undefined;
}
