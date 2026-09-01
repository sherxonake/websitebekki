import {
  ArrowRight,
  Boxes,
  ChartNoAxesCombined,
  CheckCheck,
  ClipboardCheck,
  DatabaseZap,
  RadioTower,
  ShoppingCart,
  type LucideIcon,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BackofficeStatus, getStatusLabel } from "@/components/backoffice/backoffice-status";
import { isLocale, localePath, type Locale } from "@/i18n/config";
import { getBackofficeCopy } from "@/lib/backoffice/copy";
import {
  backofficeAreas,
  backofficeOperator,
  backofficeSnapshot,
} from "@/lib/backoffice/demo-data";
import {
  BACKOFFICE_AREA_ID,
  type BackofficeAreaId,
  type BackofficeCopy,
} from "@/lib/backoffice/types";
import { backofficePageMetadata } from "@/lib/backoffice/metadata";

interface BackofficeOverviewParams {
  locale: string;
}

interface BackofficeOverviewProps {
  params: Promise<BackofficeOverviewParams>;
}

const iconByArea = {
  [BACKOFFICE_AREA_ID.SALES]: ChartNoAxesCombined,
  [BACKOFFICE_AREA_ID.WAREHOUSE]: Boxes,
  [BACKOFFICE_AREA_ID.PROCUREMENT]: ShoppingCart,
  [BACKOFFICE_AREA_ID.CATALOG_QUALITY]: ClipboardCheck,
} as const satisfies Record<BackofficeAreaId, LucideIcon>;

export async function generateMetadata({
  params,
}: BackofficeOverviewProps): Promise<Metadata> {
  const { locale: localeParam } = await params;
  const locale = requireLocale(localeParam);

  return backofficePageMetadata.overview(locale);
}

export default async function BackofficeOverview({
  params,
}: BackofficeOverviewProps) {
  const { locale: localeParam } = await params;
  const locale = requireLocale(localeParam);
  const copy = getBackofficeCopy(locale);

  return (
    <div className="site-grid min-h-[calc(100vh-6.5rem)] overflow-hidden">
      <section className="border-b border-line bg-cream/90">
        <div className="mx-auto grid max-w-[1800px] gap-10 px-4 py-10 sm:px-6 sm:py-14 lg:grid-cols-[minmax(0,1.25fr)_minmax(18rem,0.75fr)] lg:px-8 lg:py-16 xl:px-10">
          <div className="min-w-0">
            <p className="font-mono text-[0.58rem] font-bold uppercase tracking-[0.16em] text-orange">{copy.overview.eyebrow}</p>
            <h1 className="mt-5 max-w-5xl break-words font-display text-[clamp(3.5rem,8vw,8rem)] font-semibold uppercase leading-[0.78] tracking-[-0.055em]">
              {copy.overview.title}
            </h1>
          </div>
          <div className="flex min-w-0 flex-col justify-end border-l-2 border-orange pl-5 sm:pl-7">
            <span className="font-mono text-[0.55rem] font-bold uppercase tracking-[0.14em] text-steel">ZETA / INTERNAL / 00</span>
            <p className="mt-5 text-sm leading-7 text-steel sm:text-base sm:leading-8">{copy.overview.intro}</p>
            <Link href={localePath(locale, "/")} className="mt-6 inline-flex min-h-11 w-fit items-center gap-2 text-[0.62rem] font-extrabold uppercase tracking-[0.1em] text-orange hover:text-orange-dark">
              {copy.overview.returnStorefront}<ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-paper">
        <div className="mx-auto max-w-[1800px] px-4 py-10 sm:px-6 sm:py-14 lg:px-8 xl:px-10">
          <div className="grid gap-7 border-b border-line pb-8 lg:grid-cols-[minmax(0,1fr)_minmax(18rem,0.7fr)] lg:items-end">
            <div>
              <p className="font-mono text-[0.58rem] font-bold uppercase tracking-[0.16em] text-orange">{copy.overview.topologyLabel}</p>
              <h2 className="mt-4 font-display text-[clamp(2.8rem,6vw,5.6rem)] font-semibold uppercase leading-[0.85] tracking-[-0.045em]">{copy.overview.topologyTitle}</h2>
            </div>
            <p className="text-sm leading-7 text-steel">{copy.overview.topologyText}</p>
          </div>

          <div className="mt-8 grid border border-line xl:grid-cols-[minmax(0,1fr)_22rem]">
            <ol className="relative min-w-0 bg-cream/45 before:absolute before:bottom-0 before:left-[2.1rem] before:top-0 before:hidden before:w-px before:bg-orange/45 before:content-[''] sm:before:block">
              {backofficeAreas.map((area) => {
                const Icon = iconByArea[area.id];
                const areaCopy = copy.areas[area.id];

                return (
                  <li key={area.id} className="relative border-b border-line last:border-b-0">
                    <Link href={localePath(locale, area.path)} className="group grid min-h-44 min-w-0 gap-5 p-5 transition-colors hover:bg-white sm:grid-cols-[3rem_minmax(0,1fr)] sm:p-6 lg:grid-cols-[3rem_3.5rem_minmax(0,1fr)_minmax(11rem,0.45fr)] lg:items-center">
                      <span className="relative z-10 grid size-10 place-items-center border border-orange bg-paper font-display text-xl text-orange sm:size-11">{area.sequence}</span>
                      <span className="grid size-12 place-items-center border border-line bg-paper text-ink transition-colors group-hover:border-orange group-hover:text-orange">
                        <Icon size={23} strokeWidth={1.35} aria-hidden="true" />
                      </span>
                      <span className="min-w-0">
                        <span className="flex flex-wrap items-center gap-3">
                          <strong className="font-display text-2xl uppercase tracking-[-0.025em] sm:text-3xl">{areaCopy.title}</strong>
                          <BackofficeStatus copy={copy.status} status={area.status} />
                        </span>
                        <span className="mt-3 block max-w-2xl text-sm leading-6 text-steel">{areaCopy.summary}</span>
                        <span className="mt-5 grid gap-3 text-[0.58rem] uppercase tracking-[0.08em] sm:grid-cols-2">
                          <span><b className="mr-2 font-mono text-steel">{copy.overview.sourceLabel}</b>{areaCopy.source}</span>
                          <span><b className="mr-2 font-mono text-steel">ID</b>{area.sourceId}</span>
                        </span>
                      </span>
                      <span className="min-w-0 border-t border-line pt-4 lg:border-l lg:border-t-0 lg:pl-5 lg:pt-0">
                        <span className="block font-mono text-[0.54rem] font-bold uppercase tracking-[0.13em] text-steel">{copy.overview.nextStepLabel}</span>
                        <span className="mt-2 block text-xs font-semibold leading-5">{areaCopy.nextStep}</span>
                        <span className="mt-4 inline-flex min-h-11 items-center gap-2 text-[0.58rem] font-extrabold uppercase tracking-[0.09em] text-orange">
                          {copy.overview.openAreaLabel}<ArrowRight size={14} aria-hidden="true" />
                        </span>
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ol>

            <ControlRail copy={copy} />
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-cream">
        <div className="mx-auto max-w-[1800px] px-4 py-12 sm:px-6 sm:py-16 lg:px-8 xl:px-10">
          <div className="grid gap-8 lg:grid-cols-[0.72fr_1.28fr] lg:items-end">
            <div>
              <p className="font-mono text-[0.58rem] font-bold uppercase tracking-[0.16em] text-orange">{copy.overview.activationLabel}</p>
              <h2 className="mt-4 font-display text-[clamp(2.8rem,6vw,5.4rem)] font-semibold uppercase leading-[0.86] tracking-[-0.045em]">{copy.overview.activationTitle}</h2>
            </div>
            <p className="max-w-3xl text-sm leading-7 text-steel lg:justify-self-end">{copy.overview.activationText}</p>
          </div>

          <ol className="mt-10 grid border-l border-t border-line sm:grid-cols-2 xl:grid-cols-4">
            {backofficeAreas.map((area) => {
              const areaCopy = copy.areas[area.id];
              return (
                <li key={area.id} className="relative min-h-48 border-b border-r border-line bg-paper p-5 sm:p-6">
                  <span className="font-display text-5xl font-semibold text-orange">{area.sequence}</span>
                  <strong className="mt-7 block font-display text-xl uppercase">{areaCopy.title}</strong>
                  <span className="mt-2 block font-mono text-[0.54rem] uppercase tracking-[0.1em] text-steel">{getStatusLabel(copy.status, area.status)}</span>
                  <span className="absolute bottom-5 right-5 size-3 border border-orange" aria-hidden="true" />
                </li>
              );
            })}
          </ol>
        </div>
      </section>
    </div>
  );
}

function ControlRail({ copy }: { copy: BackofficeCopy }) {
  const rows = [
    {
      label: copy.overview.snapshotLabel,
      value: backofficeSnapshot.id,
      status: backofficeSnapshot.persistence,
      icon: DatabaseZap,
    },
    {
      label: copy.overview.saveModeLabel,
      value: backofficeSnapshot.mode,
      status: backofficeSnapshot.persistence,
      icon: CheckCheck,
    },
    {
      label: copy.overview.syncModeLabel,
      value: backofficeSnapshot.synchronization,
      status: backofficeSnapshot.synchronization,
      icon: RadioTower,
    },
    {
      label: copy.overview.operatorLabel,
      value: backofficeOperator.id,
      status: backofficeOperator.status,
      icon: ChartNoAxesCombined,
    },
  ] as const;

  return (
    <aside className="min-w-0 border-t border-white/10 bg-[#171c1f] p-6 text-cream xl:border-l xl:border-t-0 xl:p-7" aria-label={copy.overview.controlRailTitle}>
      <p className="font-mono text-[0.55rem] font-bold uppercase tracking-[0.16em] text-orange-bright">{copy.overview.controlRailLabel}</p>
      <h3 className="mt-4 font-display text-3xl uppercase tracking-[-0.03em]">{copy.overview.controlRailTitle}</h3>
      <div className="mt-7 border-t border-white/10">
        {rows.map((row) => {
          const Icon = row.icon;
          return (
            <div key={row.label} className="grid min-h-28 grid-cols-[2.5rem_minmax(0,1fr)] gap-3 border-b border-white/10 py-5">
              <span className="grid size-10 place-items-center border border-white/15 text-orange-bright"><Icon size={18} strokeWidth={1.4} aria-hidden="true" /></span>
              <span className="min-w-0">
                <span className="block font-mono text-[0.52rem] font-bold uppercase tracking-[0.12em] text-cream/70">{row.label}</span>
                <strong className="mt-2 block break-all font-mono text-[0.64rem] tracking-[0.06em] text-cream/80">{row.value}</strong>
                <span className="mt-2 block text-[0.6rem] uppercase tracking-[0.08em] text-orange-bright">{getStatusLabel(copy.status, row.status)}</span>
              </span>
            </div>
          );
        })}
      </div>
    </aside>
  );
}

function requireLocale(value: string): Locale {
  if (!isLocale(value)) {
    notFound();
  }

  return value;
}
