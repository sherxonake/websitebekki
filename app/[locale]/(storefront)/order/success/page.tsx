import type { Metadata } from "next";
import { LocalDemoLeadSuccess } from "@/components/demo-leads/local-demo-lead-success";
import { isLocale, localeCode } from "@/i18n/config";
import { getPrivatePageMetadata } from "@/i18n/metadata";
import { getPageCopy } from "@/i18n/page-copy";

interface OrderSuccessPageProps {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ request?: string | string[] }>;
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const rawLocale = (await params).locale;
  const locale = isLocale(rawLocale) ? rawLocale : localeCode.ru;
  const copy = getPageCopy(locale).success;
  return getPrivatePageMetadata({ locale, path: "/order/success", title: copy.metaTitle, description: copy.metaDescription });
}

export default async function OrderSuccessPage({ params, searchParams }: OrderSuccessPageProps) {
  const rawLocale = (await params).locale;
  const locale = isLocale(rawLocale) ? rawLocale : localeCode.ru;
  const requestId = normalizeQueryValue((await searchParams).request);
  const copy = getPageCopy(locale).success;
  return (
    <div className="site-grid border-b border-line py-12 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-10">
        <LocalDemoLeadSuccess locale={locale} copy={copy} requestId={requestId} />
      </div>
    </div>
  );
}

function normalizeQueryValue(value: string | string[] | undefined): string | undefined {
  const firstValue = Array.isArray(value) ? value[0] : value;
  const normalized = firstValue?.trim();
  return normalized ? normalized.slice(0, 160) : undefined;
}
