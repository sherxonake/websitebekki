import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { BrandMark } from "@/components/brand-mark";
import type {
  CommonDictionary,
  FooterDictionary,
} from "@/i18n/dictionary-types";
import { localePath, type Locale } from "@/i18n/config";

interface SiteFooterProps {
  locale: Locale;
  dictionary: FooterDictionary;
  common: CommonDictionary;
}

export function SiteFooter({ locale, dictionary, common }: SiteFooterProps) {
  return (
    <footer className="border-t border-white/15 bg-ink text-cream">
      <div className="mx-auto grid max-w-[1600px] gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.3fr_1fr_1fr] lg:px-10 lg:py-16">
        <div>
          <BrandMark inverse locale={locale} homeLabel={common.homeAriaLabel} />
          <p className="mt-5 max-w-sm text-sm leading-6 text-cream/60">
            {dictionary.description}
          </p>
        </div>

        <div>
          <p className="font-mono text-[0.65rem] uppercase tracking-[0.16em] text-cream/55">
            {dictionary.navigationHeading}
          </p>
          <div className="mt-4 grid gap-3 text-sm">
            <Link className="w-fit hover:text-orange-bright" href={localePath(locale, "/catalog")}>
              {dictionary.navigation.catalog}
            </Link>
            <Link className="w-fit hover:text-orange-bright" href={localePath(locale, "/catalog?department=dept-appliances")}>
              {dictionary.navigation.appliances}
            </Link>
            <Link className="w-fit hover:text-orange-bright" href={localePath(locale, "/catalog?department=dept-cleaning-care")}>
              {dictionary.navigation.cleaning}
            </Link>
            <Link className="w-fit hover:text-orange-bright" href={localePath(locale, "/#business")}>
              {dictionary.navigation.business}
            </Link>
            <Link className="w-fit hover:text-orange-bright" href={localePath(locale, "/catalog?department=dept-sport-fitness")}>
              {dictionary.navigation.sport}
            </Link>
          </div>
        </div>

        <div>
          <p className="font-mono text-[0.65rem] uppercase tracking-[0.16em] text-cream/55">
            {dictionary.nextStepHeading}
          </p>
          <Link
            href={localePath(locale, "/catalog")}
            className="mt-4 flex items-center justify-between border-b border-cream/30 pb-3 font-display text-xl uppercase hover:border-orange-bright hover:text-orange-bright"
          >
            {dictionary.selectEquipment}
            <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
          <p className="mt-5 font-mono text-[0.62rem] uppercase leading-5 tracking-[0.12em] text-cream/55">
            41.2995° N · 69.2401° E<br />{dictionary.location}
          </p>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1600px] flex-col gap-2 px-4 py-4 font-mono text-[0.58rem] uppercase tracking-[0.13em] text-cream/55 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-10">
          <span>© {new Date().getFullYear()} ZETA.UZ</span>
          <span>{dictionary.stagingNotice}</span>
          <span className="hidden md:inline">{dictionary.nationwideWork}</span>
        </div>
      </div>
    </footer>
  );
}
