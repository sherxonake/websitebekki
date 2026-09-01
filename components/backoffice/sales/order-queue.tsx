import { Filter, Search, ShieldCheck } from "lucide-react";
import {
  SALES_CASE_ORIGIN,
  SALES_CHANNEL_FILTER_ID,
  type SalesCaseDto,
  type SalesChannelFilterId,
  type SalesQueueCopy,
  type SalesTimelineStepId,
  type SalesTimelineCopy,
} from "@/lib/backoffice/sales-types";

interface OrderQueueProps {
  copy: SalesQueueCopy;
  timelineCopy: SalesTimelineCopy;
  customerNamePrefix: string;
  localCustomerName: string;
  cases: readonly SalesCaseDto[];
  statusByCase: Readonly<Record<string, SalesTimelineStepId>>;
  selectedCaseId: string;
  activeFilter: SalesChannelFilterId;
  query: string;
  onCaseSelect: (caseId: string) => void;
  onFilterChange: (filterId: SalesChannelFilterId) => void;
  onQueryChange: (query: string) => void;
  onClearFilters: () => void;
}

const filterIds = Object.values(SALES_CHANNEL_FILTER_ID);

export function OrderQueue({
  copy,
  timelineCopy,
  customerNamePrefix,
  localCustomerName,
  cases,
  statusByCase,
  selectedCaseId,
  activeFilter,
  query,
  onCaseSelect,
  onFilterChange,
  onQueryChange,
  onClearFilters,
}: OrderQueueProps) {
  return (
    <aside className="min-h-full min-w-0 bg-[#171c1f] text-cream" aria-labelledby="sales-queue-title">
      <div className="border-b border-white/10 p-4 sm:p-5">
        <p className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-orange-bright">
          {copy.eyebrow}
        </p>
        <div className="mt-3 flex items-end justify-between gap-3">
          <h2 id="sales-queue-title" className="font-display text-3xl uppercase text-white">
            {copy.title}
          </h2>
          <Filter size={18} className="mb-1 shrink-0 text-orange-bright" aria-hidden="true" />
        </div>

        <label className="mt-5 grid gap-2 font-mono text-xs font-bold uppercase tracking-[0.1em] text-cream/55">
          {copy.searchLabel}
          <span className="relative block">
            <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-cream/35" size={15} aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(event) => onQueryChange(event.target.value)}
              placeholder={copy.searchPlaceholder}
              className="min-h-11 w-full border border-white/15 bg-white/[0.04] pl-9 pr-3 text-sm font-medium normal-case tracking-normal text-white outline-none placeholder:text-cream/55 focus:border-orange"
            />
          </span>
        </label>

        <div className="mt-4 grid grid-cols-2 gap-1.5" role="group" aria-label={copy.filterLabel}>
          {filterIds.map((filterId) => {
            const isActive = activeFilter === filterId;
            const filterStyle = isActive
              ? "border-orange bg-orange text-white"
              : "border-white/15 bg-transparent text-cream/55 hover:border-white/35 hover:text-white";

            return (
              <button
                key={filterId}
                type="button"
                onClick={() => onFilterChange(filterId)}
                aria-pressed={isActive}
                className={`min-h-11 border px-2 font-mono text-xs font-bold uppercase tracking-[0.07em] transition-colors ${filterStyle}`}
              >
                {copy.filterLabels[filterId]}
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex min-h-0 flex-col">
        <div className="flex min-h-11 items-center justify-between gap-3 border-b border-white/10 px-4 font-mono text-xs uppercase tracking-[0.1em] text-cream/55 sm:px-5">
          <span>{cases.length} {copy.resultLabel}</span>
          <span className="inline-flex items-center gap-1.5 text-orange-bright">
            <ShieldCheck size={13} aria-hidden="true" />
            DEMO
          </span>
        </div>

        {cases.length > 0 ? (
          <ul className="divide-y divide-white/10">
            {cases.map((demoCase) => {
              const isSelected = demoCase.id === selectedCaseId;
              const rowStyle = isSelected
                ? "border-l-orange bg-[linear-gradient(100deg,rgba(197,58,8,.28),rgba(197,58,8,.07))] text-white"
                : "border-l-transparent text-cream/70 hover:bg-white/[0.04] hover:text-white";
              const isLocal = demoCase.origin === SALES_CASE_ORIGIN.BROWSER_LOCAL;
              const customerName = isLocal
                ? localCustomerName
                : `${customerNamePrefix} ${demoCase.customerToken}.`;
              const currentStep = statusByCase[demoCase.id] ?? demoCase.initialStep;

              return (
                <li key={demoCase.id}>
                  <button
                    type="button"
                    onClick={() => onCaseSelect(demoCase.id)}
                    aria-current={isSelected ? "true" : undefined}
                    className={`min-h-28 w-full min-w-0 border-l-2 p-4 text-left transition-colors sm:px-5 ${rowStyle}`}
                  >
                    <span className="flex items-center justify-between gap-3 font-mono text-xs uppercase tracking-[0.08em]">
                      <strong className="truncate text-orange-bright">{demoCase.id}</strong>
                      <span className="shrink-0 text-cream/55">{copy.scenarioTimeLabel} {demoCase.scenarioTime}</span>
                    </span>
                    <span className="mt-3 flex min-w-0 items-center gap-2">
                      <span className="min-w-0 truncate font-display text-xl uppercase">{customerName}</span>
                      {isLocal ? (
                        <span className="shrink-0 border border-orange/60 px-1.5 py-1 font-mono text-xs font-bold uppercase tracking-[0.05em] text-orange-bright">
                          {copy.localCaseLabel}
                        </span>
                      ) : null}
                    </span>
                    <span className="mt-2 flex min-w-0 items-center justify-between gap-3 text-xs">
                      <span className="truncate text-cream/55">{copy.channelLabels[demoCase.channel]}</span>
                      <span className="shrink-0 font-semibold text-orange-bright">
                        {timelineCopy.stepLabels[currentStep]}
                      </span>
                    </span>
                    {isSelected ? <span className="sr-only">{copy.selectedCaseLabel}</span> : null}
                  </button>
                </li>
              );
            })}
          </ul>
        ) : (
          <div className="p-5">
            <h3 className="font-display text-2xl uppercase text-white">{copy.emptyTitle}</h3>
            <p className="mt-3 text-xs leading-5 text-cream/55">{copy.emptyText}</p>
            <button
              type="button"
              onClick={onClearFilters}
              className="mt-5 min-h-11 border border-orange px-4 text-xs font-extrabold uppercase tracking-[0.08em] text-orange-bright hover:bg-orange hover:text-white"
            >
              {copy.clearFilters}
            </button>
          </div>
        )}

        <div className="mt-auto border-t border-white/10 p-4 font-mono text-xs uppercase tracking-[0.12em] text-cream/55 sm:px-5">
          {copy.demoRecordsLabel} · {cases.length.toString().padStart(2, "0")}
        </div>
      </div>
    </aside>
  );
}
