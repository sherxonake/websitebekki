"use client";

import { ArrowRight, Check, CircleOff, Info, MonitorSmartphone } from "lucide-react";
import Link from "next/link";
import { useMemo, useSyncExternalStore } from "react";
import { localePath, type Locale } from "@/i18n/config";
import type { SuccessCopy } from "@/i18n/page-copy";
import { useDemoLeads } from "@/lib/demo-leads/use-demo-leads";

interface LocalDemoLeadSuccessProps {
  locale: Locale;
  copy: SuccessCopy;
  requestId?: string;
}

export function LocalDemoLeadSuccess({
  locale,
  copy,
  requestId,
}: LocalDemoLeadSuccessProps) {
  const leads = useDemoLeads();
  const isReady = useHydrationReady();
  const lead = useMemo(
    () => leads.find((candidate) => candidate.id === requestId) ?? null,
    [leads, requestId],
  );

  if (!isReady) {
    return <div className="min-h-[560px] animate-pulse border border-line bg-paper" aria-hidden="true" />;
  }

  if (!requestId || !lead) {
    return (
      <div className="grid border border-line bg-paper lg:grid-cols-[280px_minmax(0,1fr)]">
        <div className="grid min-h-72 place-items-center border-b border-line bg-ink text-cream lg:min-h-[560px] lg:border-b-0 lg:border-r">
          <div className="relative grid size-44 place-items-center rounded-full border border-orange-bright">
            <div className="absolute inset-4 rounded-full border border-white/20" />
            <CircleOff size={76} strokeWidth={1.2} className="text-orange-bright" aria-hidden="true" />
          </div>
        </div>
        <div className="flex flex-col justify-center p-6 sm:p-10 lg:p-14">
          <p className="font-mono text-[0.62rem] font-bold uppercase tracking-[0.16em] text-orange">DEMO / LOCAL</p>
          <h1 className="mt-6 font-display text-[clamp(3.5rem,8vw,7rem)] font-semibold uppercase leading-[0.8] tracking-[-0.06em]">{copy.missingTitle}</h1>
          <p className="mt-7 max-w-xl text-base leading-8 text-steel">{copy.missingText}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href={localePath(locale, "/catalog")} className="button-primary px-6">{copy.catalog}<ArrowRight size={16} aria-hidden="true" /></Link>
            <Link href={localePath(locale, "/cart")} className="button-secondary px-6">{copy.selection}</Link>
          </div>
        </div>
      </div>
    );
  }

  const requestQuery = `?request=${encodeURIComponent(lead.id)}`;

  return (
    <div className="grid border border-line bg-paper lg:grid-cols-[280px_minmax(0,1fr)]">
      <div className="relative grid min-h-72 place-items-center overflow-hidden border-b border-line bg-ink text-cream lg:min-h-[610px] lg:border-b-0 lg:border-r">
        <div className="absolute -left-16 -top-16 size-52 rounded-full border border-white/10" />
        <div className="absolute -bottom-20 -right-20 size-64 rounded-full border border-dashed border-orange/35" />
        <div className="relative grid size-44 place-items-center rounded-full border border-orange-bright">
          <div className="absolute inset-4 rounded-full border border-white/20" />
          <Check size={76} strokeWidth={1.2} className="text-orange-bright" aria-hidden="true" />
        </div>
      </div>

      <div className="flex min-w-0 flex-col justify-center p-6 sm:p-10 lg:p-14">
        <div className="flex flex-wrap items-center gap-3">
          <p className="font-mono text-[0.62rem] font-bold uppercase tracking-[0.16em] text-orange">{copy.eyebrow}</p>
          <span className="inline-flex min-h-8 items-center gap-2 border border-orange/35 bg-orange/5 px-3 font-mono text-[0.55rem] font-bold uppercase tracking-[0.1em] text-orange-dark">
            <MonitorSmartphone size={14} aria-hidden="true" />
            {copy.localBadge}
          </span>
        </div>
        <h1 className="mt-6 font-display text-[clamp(3.7rem,8vw,7.5rem)] font-semibold uppercase leading-[0.78] tracking-[-0.06em]">{copy.title}</h1>
        <p className="mt-7 max-w-xl text-base leading-8 text-steel">{copy.text}</p>

        <dl className="mt-7 grid border-l border-t border-line sm:grid-cols-2">
          <div className="min-w-0 border-b border-r border-line p-4">
            <dt className="font-mono text-[0.58rem] font-bold uppercase tracking-[0.1em] text-steel">{copy.requestLabel}</dt>
            <dd className="mt-2 break-all font-mono text-sm font-bold text-orange">{lead.id}</dd>
          </div>
          <div className="border-b border-r border-line p-4">
            <dt className="font-mono text-[0.58rem] font-bold uppercase tracking-[0.1em] text-steel">{copy.statusLabel}</dt>
            <dd className="mt-2 text-sm font-bold">{copy.statusLabels[lead.currentStatus]}</dd>
          </div>
        </dl>

        <div className="mt-7 flex gap-3 border border-orange/40 bg-orange/5 p-4 text-sm leading-6">
          <Info size={19} className="mt-0.5 shrink-0 text-orange" aria-hidden="true" />
          <p>{copy.notice}</p>
        </div>

        <div className="mt-8 grid gap-3 sm:grid-cols-2">
          <Link href={`${localePath(locale, "/track")}${requestQuery}`} className="button-primary px-5">{copy.tracking}<ArrowRight size={16} aria-hidden="true" /></Link>
          <Link href={`${localePath(locale, "/backoffice/sales")}${requestQuery}`} className="button-secondary px-5">{copy.crm}<ArrowRight size={16} aria-hidden="true" /></Link>
          <Link href={localePath(locale, "/catalog")} className="inline-flex min-h-11 items-center justify-center px-3 text-center text-xs font-bold uppercase tracking-[0.08em] text-steel hover:text-orange">{copy.catalog}</Link>
          <Link href={localePath(locale, "/cart")} className="inline-flex min-h-11 items-center justify-center px-3 text-center text-xs font-bold uppercase tracking-[0.08em] text-steel hover:text-orange">{copy.selection}</Link>
        </div>
      </div>
    </div>
  );
}

function useHydrationReady(): boolean {
  return useSyncExternalStore(
    subscribeToHydration,
    getHydratedSnapshot,
    getServerHydrationSnapshot,
  );
}

function subscribeToHydration(): () => void {
  return () => undefined;
}

function getHydratedSnapshot(): boolean {
  return true;
}

function getServerHydrationSnapshot(): boolean {
  return false;
}
