"use client";

import { RotateCcw, ShieldAlert } from "lucide-react";
import { useCallback, useMemo, useState } from "react";
import { CallPanel } from "@/components/backoffice/sales/call-panel";
import { CustomerSummary } from "@/components/backoffice/sales/customer-summary";
import { OrderLines } from "@/components/backoffice/sales/order-lines";
import { OrderQueue } from "@/components/backoffice/sales/order-queue";
import { StatusTimeline } from "@/components/backoffice/sales/status-timeline";
import type { Locale } from "@/i18n/config";
import {
  SALES_CHANNEL_FILTER_ID,
  SALES_MOBILE_PANEL_ID,
  type SalesChannelFilterId,
  type SalesCopy,
  type SalesDemoCaseDto,
  type SalesMobilePanelId,
  type SalesSafeProductDto,
  type SalesTaskId,
  type SalesTimelineStepId,
} from "@/lib/backoffice/sales-types";

interface SalesWorkspaceProps {
  cases: readonly SalesDemoCaseDto[];
  products: readonly SalesSafeProductDto[];
  copy: SalesCopy;
  locale: Locale;
}

interface SalesWorkspaceReadyProps extends SalesWorkspaceProps {
  initialCase: SalesDemoCaseDto;
}

export function SalesWorkspace({
  cases,
  products,
  copy,
  locale,
}: SalesWorkspaceProps) {
  const initialCase = cases.at(0);

  if (!initialCase) {
    return (
      <section className="site-grid min-h-[32rem] p-5 sm:p-8" role="status">
        <div className="mx-auto max-w-2xl border border-line bg-paper p-6 sm:p-10">
          <ShieldAlert size={28} className="text-orange" aria-hidden="true" />
          <h1 className="mt-6 font-display text-4xl uppercase">{copy.queue.emptyTitle}</h1>
          <p className="mt-3 text-sm leading-7 text-steel">{copy.queue.emptyText}</p>
        </div>
      </section>
    );
  }

  return (
    <SalesWorkspaceReady
      cases={cases}
      products={products}
      copy={copy}
      locale={locale}
      initialCase={initialCase}
    />
  );
}

function SalesWorkspaceReady({
  cases,
  products,
  copy,
  locale,
  initialCase,
}: SalesWorkspaceReadyProps) {
  const [selectedCaseId, setSelectedCaseId] = useState(initialCase.id);
  const [channelFilter, setChannelFilter] = useState<SalesChannelFilterId>(
    SALES_CHANNEL_FILTER_ID.ALL,
  );
  const [query, setQuery] = useState("");
  const [mobilePanel, setMobilePanel] = useState<SalesMobilePanelId>(
    SALES_MOBILE_PANEL_ID.CASE,
  );
  const [timelineByCase, setTimelineByCase] = useState<
    Readonly<Record<string, SalesTimelineStepId>>
  >(() => createInitialTimelineState(cases));
  const [tasksByCase, setTasksByCase] = useState<
    Readonly<Record<string, readonly SalesTaskId[]>>
  >(() => createInitialTaskState(cases));
  const [isScriptOpen, setIsScriptOpen] = useState(false);
  const [announcement, setAnnouncement] = useState(copy.page.demoNotice);

  const selectedCase = useMemo(
    () => cases.find((demoCase) => demoCase.id === selectedCaseId) ?? initialCase,
    [cases, initialCase, selectedCaseId],
  );
  const filteredCases = useMemo(
    () => filterDemoCases(cases, channelFilter, query, copy.customer.customerNamePrefix),
    [cases, channelFilter, query, copy.customer.customerNamePrefix],
  );
  const completedTaskIds = useMemo(
    () => new Set(tasksByCase[selectedCase.id] ?? []),
    [selectedCase.id, tasksByCase],
  );
  const currentStep = timelineByCase[selectedCase.id] ?? selectedCase.initialStep;

  const handleCaseSelect = useCallback((caseId: string) => {
    setSelectedCaseId(caseId);
    setMobilePanel(SALES_MOBILE_PANEL_ID.CASE);
    setIsScriptOpen(false);
    setAnnouncement(`${copy.page.caseSelectionAnnouncement}: ${caseId}.`);
  }, [copy.page.caseSelectionAnnouncement]);

  const handleFilterChange = useCallback((filterId: SalesChannelFilterId) => {
    setChannelFilter(filterId);
    setAnnouncement(copy.page.localChangeAnnouncement);
  }, [copy.page.localChangeAnnouncement]);

  const handleQueryChange = useCallback((nextQuery: string) => {
    setQuery(nextQuery);
  }, []);

  const handleClearFilters = useCallback(() => {
    setChannelFilter(SALES_CHANNEL_FILTER_ID.ALL);
    setQuery("");
    setAnnouncement(copy.page.filtersResetAnnouncement);
  }, [copy.page.filtersResetAnnouncement]);

  const handleMobilePanelChange = useCallback((panelId: SalesMobilePanelId) => {
    setMobilePanel(panelId);
  }, []);

  const handleTimelineStepSelect = useCallback((stepId: SalesTimelineStepId) => {
    setTimelineByCase((current) => ({ ...current, [selectedCase.id]: stepId }));
    setAnnouncement(
      `${copy.page.localChangeAnnouncement} ${copy.timeline.stepLabels[stepId]}`,
    );
  }, [copy.page.localChangeAnnouncement, copy.timeline.stepLabels, selectedCase.id]);

  const handleTaskToggle = useCallback((taskId: SalesTaskId) => {
    setTasksByCase((current) => {
      const currentTasks = current[selectedCase.id] ?? [];
      const nextTasks = currentTasks.includes(taskId)
        ? currentTasks.filter((candidate) => candidate !== taskId)
        : [...currentTasks, taskId];

      return { ...current, [selectedCase.id]: nextTasks };
    });
    setAnnouncement(copy.page.localChangeAnnouncement);
  }, [copy.page.localChangeAnnouncement, selectedCase.id]);

  const handleScriptToggle = useCallback(() => {
    setIsScriptOpen((current) => !current);
    setAnnouncement(copy.page.localChangeAnnouncement);
  }, [copy.page.localChangeAnnouncement]);

  const handleReset = useCallback(() => {
    setSelectedCaseId(initialCase.id);
    setChannelFilter(SALES_CHANNEL_FILTER_ID.ALL);
    setQuery("");
    setMobilePanel(SALES_MOBILE_PANEL_ID.CASE);
    setTimelineByCase(createInitialTimelineState(cases));
    setTasksByCase(createInitialTaskState(cases));
    setIsScriptOpen(false);
    setAnnouncement(copy.page.filtersResetAnnouncement);
  }, [cases, copy.page.filtersResetAnnouncement, initialCase.id]);

  const panelIds = Object.values(SALES_MOBILE_PANEL_ID);
  const channelLabel = copy.queue.channelLabels[selectedCase.channel];

  return (
    <div className="min-w-0 overflow-x-clip bg-cream xl:h-[calc(100dvh-6.75rem)] xl:min-h-[42rem] xl:overflow-hidden">
      <div
        className="sticky top-0 z-30 grid grid-cols-3 border-b border-line bg-paper/95 p-2 backdrop-blur xl:hidden"
        role="group"
        aria-label={copy.mobile.navigationLabel}
      >
        {panelIds.map((panelId) => {
          const isActive = panelId === mobilePanel;
          const tabStyle = isActive
            ? "border-ink bg-ink text-cream"
            : "border-transparent text-steel hover:border-line hover:text-ink";

          return (
            <button
              key={panelId}
              type="button"
              onClick={() => handleMobilePanelChange(panelId)}
              aria-pressed={isActive}
              aria-controls={`sales-panel-${panelId}`}
              className={`min-h-11 border px-2 font-display text-sm uppercase transition-colors ${tabStyle}`}
            >
              {copy.mobile.panelLabels[panelId]}
            </button>
          );
        })}
      </div>

      <div className="min-w-0 xl:grid xl:h-full xl:grid-cols-[15.5rem_minmax(0,1fr)_17.5rem] 2xl:grid-cols-[18rem_minmax(0,1fr)_21rem]">
        <div
          id="sales-panel-queue"
          className={`${getResponsivePanelClass(mobilePanel, SALES_MOBILE_PANEL_ID.QUEUE)} min-w-0 xl:overflow-y-auto`}
        >
          <OrderQueue
            copy={copy.queue}
            timelineCopy={copy.timeline}
            customerNamePrefix={copy.customer.customerNamePrefix}
            cases={filteredCases}
            selectedCaseId={selectedCase.id}
            activeFilter={channelFilter}
            query={query}
            onCaseSelect={handleCaseSelect}
            onFilterChange={handleFilterChange}
            onQueryChange={handleQueryChange}
            onClearFilters={handleClearFilters}
          />
        </div>

        <section
          id="sales-panel-case"
          className={`${getResponsivePanelClass(mobilePanel, SALES_MOBILE_PANEL_ID.CASE)} site-grid min-w-0 bg-paper xl:overflow-y-auto`}
          aria-labelledby="sales-page-title"
        >
          <header className="border-b border-line bg-cream/95 px-4 py-6 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <div className="min-w-0">
                <p className="font-mono text-[0.55rem] font-bold uppercase tracking-[0.16em] text-orange">
                  {copy.page.eyebrow}
                </p>
                <h1 id="sales-page-title" className="mt-3 break-words font-display text-[clamp(3.2rem,6vw,5.5rem)] font-semibold uppercase leading-[0.8] tracking-[-0.05em]">
                  {copy.page.title}
                </h1>
                <p className="mt-4 max-w-2xl text-sm leading-6 text-steel">{copy.page.intro}</p>
              </div>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 border border-ink px-4 text-[0.6rem] font-extrabold uppercase tracking-[0.08em] transition-colors hover:bg-ink hover:text-cream"
              >
                <RotateCcw size={15} aria-hidden="true" />
                {copy.page.resetDemo}
              </button>
            </div>
            <div className="mt-5 grid gap-2 border-l-2 border-orange bg-orange/5 px-4 py-3 sm:grid-cols-[auto_minmax(0,1fr)] sm:items-center sm:gap-4">
              <strong className="font-mono text-[0.55rem] uppercase tracking-[0.12em] text-orange">{copy.page.demoLabel}</strong>
              <span className="text-xs font-semibold leading-5 text-steel">{copy.page.demoNotice}</span>
            </div>
          </header>

          <div className="grid gap-5 p-4 sm:p-6 lg:p-8">
            <CustomerSummary copy={copy.customer} demoCase={selectedCase} channelLabel={channelLabel} />
            <OrderLines
              copy={copy.product}
              locale={locale}
              lines={selectedCase.productLines}
              products={products}
            />
            <StatusTimeline
              copy={copy.timeline}
              currentStep={currentStep}
              onStepSelect={handleTimelineStepSelect}
            />
          </div>
        </section>

        <div
          id="sales-panel-call"
          className={`${getResponsivePanelClass(mobilePanel, SALES_MOBILE_PANEL_ID.CALL)} min-w-0 xl:overflow-y-auto`}
        >
          <CallPanel
            callCopy={copy.call}
            tasksCopy={copy.tasks}
            operatorCopy={copy.operator}
            demoCase={selectedCase}
            isScriptOpen={isScriptOpen}
            completedTaskIds={completedTaskIds}
            onScriptToggle={handleScriptToggle}
            onTaskToggle={handleTaskToggle}
          />
        </div>
      </div>

      <p className="sr-only" aria-live="polite" aria-atomic="true">
        {announcement}
      </p>
    </div>
  );
}

function createInitialTimelineState(
  cases: readonly SalesDemoCaseDto[],
): Readonly<Record<string, SalesTimelineStepId>> {
  return Object.fromEntries(
    cases.map((demoCase) => [demoCase.id, demoCase.initialStep]),
  );
}

function createInitialTaskState(
  cases: readonly SalesDemoCaseDto[],
): Readonly<Record<string, readonly SalesTaskId[]>> {
  return Object.fromEntries(cases.map((demoCase) => [demoCase.id, []]));
}

function filterDemoCases(
  cases: readonly SalesDemoCaseDto[],
  channelFilter: SalesChannelFilterId,
  query: string,
  customerNamePrefix: string,
): SalesDemoCaseDto[] {
  const normalizedQuery = normalizeSearchText(query);

  return cases.filter((demoCase) => {
    const matchesChannel = channelFilter === SALES_CHANNEL_FILTER_ID.ALL ||
      demoCase.channel === channelFilter;
    if (!matchesChannel) return false;
    if (!normalizedQuery) return true;

    const searchText = normalizeSearchText(
      `${demoCase.id} ${customerNamePrefix} ${demoCase.customerToken}`,
    );
    return searchText.includes(normalizedQuery);
  });
}

function normalizeSearchText(value: string): string {
  return value.trim().toLocaleLowerCase();
}

function getResponsivePanelClass(
  activePanel: SalesMobilePanelId,
  panelId: SalesMobilePanelId,
): string {
  return activePanel === panelId ? "block xl:block" : "hidden xl:block";
}
