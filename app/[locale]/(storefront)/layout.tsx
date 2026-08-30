import { notFound } from "next/navigation";
import { CartProvider } from "@/components/cart-provider";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { isLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";

interface StorefrontLayoutParams {
  locale: string;
}

interface StorefrontLayoutProps {
  children: React.ReactNode;
  params: Promise<StorefrontLayoutParams>;
}

export default async function StorefrontLayout({
  children,
  params,
}: StorefrontLayoutProps) {
  const { locale: localeParam } = await params;
  const locale = requireLocale(localeParam);
  const dictionary = await getDictionary(locale);

  return (
    <CartProvider>
      <div className="flex min-h-screen flex-col">
        <SiteHeader
          locale={locale}
          dictionary={dictionary.header}
          common={dictionary.common}
        />
        <main className="flex-1">{children}</main>
        <SiteFooter
          locale={locale}
          dictionary={dictionary.footer}
          common={dictionary.common}
        />
      </div>
    </CartProvider>
  );
}

function requireLocale(value: string): Locale {
  if (!isLocale(value)) {
    notFound();
  }

  return value;
}
