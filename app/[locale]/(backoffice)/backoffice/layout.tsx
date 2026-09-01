import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BackofficeShell } from "@/components/backoffice/backoffice-shell";
import { isLocale, type Locale } from "@/i18n/config";
import { getBackofficeCopy } from "@/lib/backoffice/copy";

interface BackofficeLayoutParams {
  locale: string;
}

interface BackofficeLayoutProps {
  children: React.ReactNode;
  params: Promise<BackofficeLayoutParams>;
}

export async function generateMetadata({
  params,
}: Pick<BackofficeLayoutProps, "params">): Promise<Metadata> {
  const { locale: localeParam } = await params;
  const locale = requireLocale(localeParam);
  const copy = getBackofficeCopy(locale);

  return {
    title: copy.shell.workspace,
    description: copy.overview.intro,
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

export default async function BackofficeLayout({
  children,
  params,
}: BackofficeLayoutProps) {
  const { locale: localeParam } = await params;
  const locale = requireLocale(localeParam);
  const copy = getBackofficeCopy(locale);

  return (
    <BackofficeShell copy={copy} locale={locale}>
      {children}
    </BackofficeShell>
  );
}

function requireLocale(value: string): Locale {
  if (!isLocale(value)) {
    notFound();
  }

  return value;
}
