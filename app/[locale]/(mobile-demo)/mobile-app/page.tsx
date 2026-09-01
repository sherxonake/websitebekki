import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MobileAppDemo } from "@/components/mobile-demo/mobile-app-demo";
import { isLocale, type Locale } from "@/i18n/config";
import { getMobileDemoCopy } from "@/lib/mobile-demo/copy";
import { createMobileDemoMetadata } from "@/lib/mobile-demo/metadata";
import { getMobileDemoWorkspace } from "@/lib/mobile-demo/repository";

interface MobileDemoPageParams {
  locale: string;
}

interface MobileDemoPageProps {
  params: Promise<MobileDemoPageParams>;
}

export async function generateMetadata({
  params,
}: MobileDemoPageProps): Promise<Metadata> {
  const { locale: localeParam } = await params;
  const locale = requireLocale(localeParam);

  return createMobileDemoMetadata(locale);
}

export default async function MobileDemoPage({ params }: MobileDemoPageProps) {
  const { locale: localeParam } = await params;
  const locale = requireLocale(localeParam);
  const workspace = getMobileDemoWorkspace(locale);

  return (
    <MobileAppDemo
      copy={getMobileDemoCopy(locale)}
      locale={locale}
      products={workspace.products}
      totalProducts={workspace.totalProducts}
    />
  );
}

function requireLocale(value: string): Locale {
  if (!isLocale(value)) {
    notFound();
  }

  return value;
}
