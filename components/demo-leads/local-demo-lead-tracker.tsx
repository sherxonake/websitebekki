"use client";

import { ArrowRight, Clock3, History, Info, Search, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState, useSyncExternalStore, type FormEvent } from "react";
import { localeCode, localePath, type Locale } from "@/i18n/config";
import type { TrackCopy } from "@/i18n/page-copy";
import { DEMO_LEAD_ACTOR_TOKEN } from "@/lib/demo-leads/types";
import { useDemoLeads } from "@/lib/demo-leads/use-demo-leads";

interface LocalDemoLeadTrackerProps {
  locale: Locale;
  copy: TrackCopy;
  requestId?: string;
}

export function LocalDemoLeadTracker({
  locale,
  copy,
  requestId,
}: LocalDemoLeadTrackerProps) {
  const router = useRouter();
  const leads = useDemoLeads();
  const isReady = useHydrationReady();
  const [inputValue, setInputValue] = useState(requestId ?? "");
  const [searchedId, setSearchedId] = useState(requestId ?? "");
  const [hasSearched, setHasSearched] = useState(Boolean(requestId));
  const lead = useMemo(
    () => leads.find((candidate) => candidate.id === searchedId) ?? null,
    [leads, searchedId],
  );
  const panelTitle = !isReady || !hasSearched
    ? copy.idleTitle
    : lead
      ? copy.demoResult
      : copy.unknownTitle;
  const panelDetail = !isReady || !hasSearched
    ? copy.idleDetail
    : lead
      ? copy.demoDetail
      : copy.unknownText;
  const resultAnnouncement = !isReady || !hasSearched
    ? ""
    : lead
      ? `${copy.demoResult}. ${copy.currentStatusLabel}: ${copy.statusLabels[lead.currentStatus]}.`
      : `${copy.unknownTitle}. ${copy.unknownText}`;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const normalized = inputValue.trim().slice(0, 160);
    setInputValue(normalized);
    setSearchedId(normalized);
    setHasSearched(Boolean(normalized));
    router.replace(
      normalized
        ? `${localePath(locale, "/track")}?request=${encodeURIComponent(normalized)}`
        : localePath(locale, "/track"),
      { scroll: false },
    );
  }

  return (
    <div className="mx-auto grid min-w-0 max-w-6xl gap-7 px-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_390px] lg:px-10">
      <section className="min-w-0 border border-line bg-paper p-6 sm:p-10 lg:p-14">
        <p className="font-mono text-[0.62rem] font-bold uppercase tracking-[0.16em] text-orange">{copy.eyebrow}</p>
        <h1 className="mt-6 break-words font-display text-[2.8rem] font-semibold uppercase leading-[0.82] tracking-[-0.055em] sm:text-[clamp(4rem,9vw,8rem)] sm:leading-[0.78] sm:tracking-[-0.06em]">{copy.title}</h1>
        <p className="mt-7 max-w-2xl text-base leading-8 text-steel">{copy.text}</p>

        <form onSubmit={handleSubmit} className="mt-9 min-w-0 max-w-2xl" role="search">
          <label htmlFor="demo-order" className="font-mono text-[0.62rem] font-bold uppercase tracking-[0.12em] text-steel">{copy.inputLabel}</label>
          <div className="mt-2 grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,1fr)_auto]">
            <input
              id="demo-order"
              name="request"
              type="search"
              value={inputValue}
              onChange={(event) => setInputValue(event.target.value)}
              autoComplete="off"
              maxLength={160}
              placeholder={copy.inputPlaceholder}
              className="min-h-14 min-w-0 border border-line bg-cream px-4 font-mono text-sm text-ink outline-none placeholder:text-steel/60 focus:border-orange sm:border-r-0"
            />
            <button type="submit" className="inline-flex min-h-14 w-full items-center justify-center gap-2 bg-orange px-5 text-xs font-extrabold uppercase tracking-[0.08em] text-white hover:bg-orange-dark sm:w-auto">
              <Search size={16} aria-hidden="true" />
              {copy.button}
            </button>
          </div>
        </form>

        {!isReady ? (
          <div className="mt-8 min-h-56 animate-pulse border border-line bg-cream" aria-hidden="true" />
        ) : lead ? (
          <LeadHistory locale={locale} copy={copy} lead={lead} />
        ) : hasSearched ? (
          <div className="mt-8 border border-orange/35 bg-orange/5 p-5" role="status">
            <Info size={22} className="text-orange" aria-hidden="true" />
            <h2 className="mt-5 font-display text-4xl uppercase">{copy.unknownTitle}</h2>
            <p className="mt-3 max-w-xl text-sm leading-7 text-steel">{copy.unknownText}</p>
          </div>
        ) : null}
        <p className="sr-only" aria-live="polite" aria-atomic="true">
          {resultAnnouncement}
        </p>
      </section>

      <aside className="h-fit min-w-0 border border-ink bg-ink p-6 text-cream sm:p-8">
        <span className="inline-flex min-h-8 items-center gap-2 border border-orange/55 px-3 font-mono text-[0.55rem] font-bold uppercase tracking-[0.1em] text-orange-bright">
          <ShieldCheck size={14} aria-hidden="true" />
          {copy.localBadge}
        </span>
        <h2 className="mt-7 break-words font-display text-4xl uppercase">{panelTitle}</h2>
        <p className="mt-4 text-sm leading-7 text-cream/65">{panelDetail}</p>
        <Link href={localePath(locale, "/catalog")} className="mt-7 inline-flex min-h-12 w-full items-center justify-center gap-2 border border-cream px-5 text-xs font-extrabold uppercase tracking-[0.08em] text-cream hover:bg-cream hover:text-ink">
          {copy.catalog}<ArrowRight size={15} aria-hidden="true" />
        </Link>
      </aside>
    </div>
  );
}

function LeadHistory({
  locale,
  copy,
  lead,
}: {
  locale: Locale;
  copy: TrackCopy;
  lead: ReturnType<typeof useDemoLeads>[number];
}) {
  return (
    <div className="mt-8 border border-line bg-cream">
      <div className="border-b border-line p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="font-mono text-[0.58rem] font-bold uppercase tracking-[0.1em] text-steel">{copy.requestLabel}</span>
          <span className="border border-orange/35 bg-orange/5 px-3 py-2 font-mono text-[0.58rem] font-bold uppercase tracking-[0.08em] text-orange">{copy.statusLabels[lead.currentStatus]}</span>
        </div>
        <strong className="mt-3 block break-all font-mono text-sm text-ink">{lead.id}</strong>
        <dl className="mt-5 grid border-l border-t border-line sm:grid-cols-3">
          <LeadFact label={copy.currentStatusLabel} value={copy.statusLabels[lead.currentStatus]} />
          <LeadFact label={copy.audienceLabels[lead.audience]} value={copy.useCaseLabels[lead.useCase]} />
          <LeadFact label="ZETA / ITEMS" value={String(lead.productLines.length)} />
        </dl>
      </div>

      <div className="p-5">
        <h2 className="flex items-center gap-3 font-display text-3xl uppercase">
          <History size={22} className="text-orange" aria-hidden="true" />
          {copy.historyTitle}
        </h2>
        {lead.history.length > 0 ? (
          <ol className="mt-5 border-l border-line">
            {lead.history.map((event, index) => (
              <li key={event.id} className="relative grid gap-2 border-b border-line py-4 pl-8 last:border-b-0 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center">
                <span className="absolute -left-[0.45rem] top-5 size-3 border border-orange bg-cream" aria-hidden="true" />
                <div>
                  <strong className="block text-sm">{copy.statusLabels[event.status]}</strong>
                  <span className="mt-1 block text-xs text-steel">
                    {event.actorToken === DEMO_LEAD_ACTOR_TOKEN.CUSTOMER ? copy.actorCustomer : copy.actorOperator}
                  </span>
                </div>
                <span className="inline-flex items-center gap-2 font-mono text-[0.58rem] font-bold uppercase tracking-[0.06em] text-steel">
                  <Clock3 size={13} aria-hidden="true" />
                  {formatDemoTime(event.createdAt, locale)}
                  <span className="sr-only">{index + 1}</span>
                </span>
              </li>
            ))}
          </ol>
        ) : (
          <p className="mt-4 text-sm text-steel">{copy.historyEmpty}</p>
        )}
      </div>
    </div>
  );
}

function LeadFact({ label, value }: { label: string; value: string }) {
  return (
    <div className="border-b border-r border-line p-3">
      <dt className="font-mono text-[0.52rem] font-bold uppercase tracking-[0.08em] text-steel">{label}</dt>
      <dd className="mt-2 text-xs font-bold">{value}</dd>
    </div>
  );
}

function formatDemoTime(value: string, locale: Locale): string {
  return new Intl.DateTimeFormat(
    locale === localeCode.ru ? "ru-RU" : "uz-Latn-UZ",
    { dateStyle: "medium", timeStyle: "short" },
  ).format(new Date(value));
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
