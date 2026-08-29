import type { Metadata } from "next";
import { Manrope, Oswald } from "next/font/google";
import { CartProvider } from "@/components/cart-provider";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getSiteUrl, siteConfig } from "@/lib/site";
import "./globals.css";

const manrope = Manrope({
  subsets: ["cyrillic", "latin"],
  variable: "--font-manrope",
  display: "swap",
});

const oswald = Oswald({
  subsets: ["cyrillic", "latin"],
  variable: "--font-oswald",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: getSiteUrl(),
  title: {
    default: siteConfig.title,
    template: "%s · ZETA.UZ",
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  alternates: {
    canonical: "/",
  },
  keywords: [
    "фитнес оборудование Узбекистан",
    "тренажеры Ташкент",
    "оборудование для спортзала",
    "ZETA.UZ",
  ],
  openGraph: {
    type: "website",
    locale: "ru_UZ",
    siteName: siteConfig.name,
    url: "/",
    title: "ZETA.UZ — фитнес-оборудование для всего Узбекистана",
    description: siteConfig.socialDescription,
    images: [siteConfig.socialImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "ZETA.UZ — фитнес-оборудование для всего Узбекистана",
    description: siteConfig.socialDescription,
    images: [siteConfig.socialImage.url],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru" data-scroll-behavior="smooth" className={`${manrope.variable} ${oswald.variable}`}>
      <body className="flex min-h-screen flex-col">
        <CartProvider>
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
        </CartProvider>
      </body>
    </html>
  );
}
