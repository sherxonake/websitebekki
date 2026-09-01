import { ExternalLink } from "lucide-react";
import Link from "next/link";
import { BackofficeLanguageSwitcher } from "@/components/backoffice/backoffice-language-switcher";
import { BackofficeMobileMenu } from "@/components/backoffice/backoffice-mobile-menu";
import { BackofficeNavigation } from "@/components/backoffice/backoffice-navigation";
import { BackofficeStatus } from "@/components/backoffice/backoffice-status";
import { localePath, type Locale } from "@/i18n/config";
import { backofficeAreas, backofficeOperator } from "@/lib/backoffice/demo-data";
import {
  BACKOFFICE_PATH,
  BACKOFFICE_STATUS,
  type BackofficeCopy,
  type BackofficeNavigationItem,
} from "@/lib/backoffice/types";

interface BackofficeShellProps {
  children: React.ReactNode;
  copy: BackofficeCopy;
  locale: Locale;
}

export function BackofficeShell({
  children,
  copy,
  locale,
}: BackofficeShellProps) {
  const navigationItems = getNavigationItems(copy, locale);
  const overviewHref = localePath(locale, BACKOFFICE_PATH.OVERVIEW);
  const storefrontHref = localePath(locale, "/");

  return (
    <div className="min-h-screen bg-[#111517] lg:grid lg:grid-cols-[17.5rem_minmax(0,1fr)]">
      <aside className="relative hidden h-screen flex-col overflow-hidden border-r border-white/10 bg-[#111517] text-cream lg:sticky lg:top-0 lg:flex">
        <div className="absolute inset-y-0 left-0 w-[3px] bg-[linear-gradient(to_bottom,var(--orange)_0_18%,transparent_18%_100%)]" aria-hidden="true" />
        <div className="border-b border-white/10 px-6 py-7">
          <Link href={overviewHref} className="inline-flex min-h-11 items-center gap-3" aria-label={copy.navigation.overview}>
            <span className="grid size-9 place-items-center border border-orange text-[0.62rem] font-extrabold text-orange-bright">Z</span>
            <span>
              <strong className="block font-display text-2xl uppercase leading-none tracking-[-0.035em]">{copy.shell.productName}</strong>
              <span className="mt-1.5 block font-mono text-[0.52rem] uppercase tracking-[0.14em] text-cream/55">{copy.shell.workspaceCode}</span>
            </span>
          </Link>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto px-3 py-6">
          <p className="mb-4 px-3 font-mono text-[0.54rem] font-bold uppercase tracking-[0.16em] text-cream/55">00 / {copy.shell.workspace}</p>
          <BackofficeNavigation items={navigationItems} label={copy.shell.navigationLabel} />
        </div>

        <div className="border-t border-white/10 px-6 py-5">
          <div className="grid grid-cols-[2.5rem_minmax(0,1fr)] items-center gap-3">
            <span className="grid size-10 place-items-center rounded-full border border-orange/70 font-mono text-[0.58rem] font-bold text-orange-bright">D-01</span>
            <div className="min-w-0">
              <span className="block truncate text-xs font-semibold text-cream/85">{copy.shell.operatorLabel}</span>
              <span className="mt-1 block font-mono text-[0.5rem] uppercase tracking-[0.11em] text-cream/55">{backofficeOperator.id}</span>
            </div>
          </div>
          <Link href={storefrontHref} className="mt-5 flex min-h-11 items-center justify-between border-t border-white/10 pt-4 text-[0.64rem] font-bold uppercase tracking-[0.1em] text-cream/55 hover:text-orange-bright">
            {copy.shell.openStorefront}
            <ExternalLink size={15} aria-hidden="true" />
          </Link>
        </div>
      </aside>

      <div className="min-w-0 bg-cream">
        <header className="border-b border-white/10 bg-[#171c1f] text-cream">
          <div className="mx-auto flex min-h-[4.5rem] max-w-[1800px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-8 xl:px-10">
            <div className="min-w-0">
              <span className="block truncate font-display text-xl uppercase sm:text-2xl">{copy.shell.workspace}</span>
              <span className="mt-1 hidden font-mono text-[0.52rem] uppercase tracking-[0.14em] text-cream/55 sm:block">{copy.shell.workspaceCode} · {backofficeOperator.id}</span>
            </div>
            <div className="flex shrink-0 items-center gap-2 sm:gap-4">
              <BackofficeStatus copy={copy.status} status={BACKOFFICE_STATUS.NOT_CONNECTED} inverse />
              <div className="hidden sm:block">
                <BackofficeLanguageSwitcher locale={locale} label={copy.shell.languageLabel} switchToRussian={copy.shell.switchToRussian} switchToUzbek={copy.shell.switchToUzbek} />
              </div>
            </div>
          </div>

          <div className="border-t border-white/10 lg:hidden">
            <BackofficeMobileMenu
              locale={locale}
              items={navigationItems}
              menuLabel={copy.shell.menuLabel}
              openMenuLabel={copy.shell.openMenuLabel}
              closeMenuLabel={copy.shell.closeMenuLabel}
              navigationLabel={copy.shell.mobileNavigationLabel}
              languageLabel={copy.shell.languageLabel}
              switchToRussian={copy.shell.switchToRussian}
              switchToUzbek={copy.shell.switchToUzbek}
              storefrontHref={storefrontHref}
              storefrontLabel={copy.shell.openStorefront}
            />
          </div>
        </header>

        <div role="status" className="border-b border-orange-dark bg-orange px-4 py-2 text-white sm:px-6 lg:px-8 xl:px-10">
          <div className="mx-auto flex max-w-[1800px] flex-col gap-0.5 font-mono uppercase sm:flex-row sm:items-center sm:gap-4">
            <strong className="text-[0.62rem] tracking-[0.16em]">{copy.shell.demoBannerTitle}</strong>
            <span className="text-[0.56rem] tracking-[0.08em] text-white/90">{copy.shell.demoBannerText}</span>
          </div>
        </div>

        <main>{children}</main>
      </div>
    </div>
  );
}

function getNavigationItems(
  copy: BackofficeCopy,
  locale: Locale,
): readonly BackofficeNavigationItem[] {
  const areaLabel = {
    sales: copy.navigation.sales,
    warehouse: copy.navigation.warehouse,
    procurement: copy.navigation.procurement,
    "catalog-quality": copy.navigation.catalogQuality,
  } as const;

  return [
    {
      id: "overview",
      code: "00",
      href: localePath(locale, BACKOFFICE_PATH.OVERVIEW),
      label: copy.navigation.overview,
    },
    ...backofficeAreas.map((area) => ({
      id: area.id,
      code: area.code,
      href: localePath(locale, area.path),
      label: areaLabel[area.id],
    })),
  ];
}
