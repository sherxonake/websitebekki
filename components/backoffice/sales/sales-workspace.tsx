"use client";

import { RotateCcw, ShieldAlert } from "lucide-react";
import Link from "next/link";
import { useCallback, useMemo, useState, useSyncExternalStore } from "react";
import { CallPanel } from "@/components/backoffice/sales/call-panel";
import { CustomerSummary } from "@/components/backoffice/sales/customer-summary";
import { OrderLines } from "@/components/backoffice/sales/order-lines";
import { OrderQueue } from "@/components/backoffice/sales/order-queue";
import { StatusTimeline } from "@/components/backoffice/sales/status-timeline";
import { localePath, type Locale } from "@/i18n/config";
import { transitionDemoLead } from "@/lib/demo-leads/client-store";
import { canTransitionDemoLeadStatus } from "@/lib/demo-leads/core";
import {
  DEMO_LEAD_ACTOR_TOKEN,
  type DemoLead,
} from "@/lib/demo-leads/types";
import { useDemoLeads } from "@/lib/demo-leads/use-demo-leads";
import {
  SALES_CASE_ORIGIN,
  SALES_CHANNEL_FILTER_ID,
  SALES_MOBILE_PANEL_ID,
  type SalesCaseDto,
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
  requestedLeadId?: string | null;
  hasRequestedLead?: boolean;
}

interface SalesWorkspaceReadyProps extends SalesWorkspaceProps {
  initialCase: SalesCaseDto;
}

export function SalesWorkspace({
  cases,
  products,
  copy,
  locale,
  requestedLeadId = null,
  hasRequestedLead = false,
}: SalesWorkspaceProps) {
  const firstFixture = cases.at(0);

  if (!firstFixture) {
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
      requestedLeadId={requestedLeadId}
      hasRequestedLead={hasRequestedLead}
      initialCase={toFixtureSalesCase(firstFixture)}
    />
  );
}

function SalesWorkspaceReady({
  cases,
  products,
  copy,
  locale,
  initialCase,
  requestedLeadId = null,
  hasRequestedLead = false,
}: SalesWorkspaceReadyProps) {
  const hasExplicitRequest = hasRequestedLead || requestedLeadId !== null;
  const localLeads = useDemoLeads();
  const isHydrated = useSyncExternalStore(
    subscribeToHydration,
    getHydratedClientSnapshot,
    getHydratedServerSnapshot,
  );
  const fixtureCases = useMemo(
    () => cases.map(toFixtureSalesCase),
    [cases],
  );
  const localCases = useMemo(
    () => localLeads.map((lead) => toLocalSalesCase(lead, locale)),
    [localLeads, locale],
  );
  const workspaceCases = useMemo(
    () => [...localCases, ...fixtureCases],
    [fixtureCases, localCases],
  );
  const [selectedCaseId, setSelectedCaseId] = useState(
    hasExplicitRequest ? requestedLeadId ?? "" : initialCase.id,
  );
  const [channelFilter, setChannelFilter] = useState<SalesChannelFilterId>(
    SALES_CHANNEL_FILTER_ID.ALL,
  );
  const [query, setQuery] = useState("");
  const [mobilePanel, setMobilePanel] = useState<SalesMobilePanelId>(
    SALES_MOBILE_PANEL_ID.CASE,
  );
  const [timelineByCase, setTimelineByCase] = useState<
    Readonly<Record<string, SalesTimelineStepId>>
  >(() => createInitialTimelineState(fixtureCases));
  const [tasksByCase, setTasksByCase] = useState<
    Readonly<Record<string, readonly SalesTaskId[]>>
  >(() => createInitialTaskState(cases));
  const [isScriptOpen, setIsScriptOpen] = useState(false);
  const [announcement, setAnnouncement] = useState(copy.page.demoNotice);
  const [transitionError, setTransitionError] = useState<string | null>(null);

  const requestedCase = useMemo(
    () => requestedLeadId
      ? workspaceCases.find((demoCase) => demoCase.id === requestedLeadId) ?? null
      : null,
    [requestedLeadId, workspaceCases],
  );
  const selectedCase = useMemo(
    () => workspaceCases.find((demoCase) => demoCase.id === selectedCaseId) ??
      (hasExplicitRequest ? requestedCase : initialCase),
    [hasExplicitRequest, initialCase, requestedCase, selectedCaseId, workspaceCases],
  );
  const filteredCases = useMemo(
    () => filterDemoCases(
      workspaceCases,
      channelFilter,
      query,
      copy.customer.customerNamePrefix,
      copy.customer.localCustomerName,
    ),
    [
      workspaceCases,
      channelFilter,
      query,
      copy.customer.customerNamePrefix,
      copy.customer.localCustomerName,
    ],
  );
  const completedTaskIds = useMemo(
    () => new Set(selectedCase ? tasksByCase[selectedCase.id] ?? [] : []),
    [selectedCase, tasksByCase],
  );
  const currentStep = selectedCase
    ? selectedCase.origin === SALES_CASE_ORIGIN.BROWSER_LOCAL
      ? selectedCase.initialStep
      : timelineByCase[selectedCase.id] ?? selectedCase.initialStep
    : initialCase.initialStep;
  const statusByCase = useMemo(
    () => Object.fromEntries(
      workspaceCases.map((demoCase) => [
        demoCase.id,
        demoCase.origin === SALES_CASE_ORIGIN.BROWSER_LOCAL
          ? demoCase.initialStep
          : timelineByCase[demoCase.id] ?? demoCase.initialStep,
      ]),
    ) as Readonly<Record<string, SalesTimelineStepId>>,
    [timelineByCase, workspaceCases],
  );

  const handleCaseSelect = useCallback((caseId: string) => {
    const nextCase = workspaceCases.find((demoCase) => demoCase.id === caseId);
    const selectionAnnouncement = nextCase?.origin === SALES_CASE_ORIGIN.BROWSER_LOCAL
      ? copy.page.localCaseSelectionAnnouncement
      : copy.page.fixtureCaseSelectionAnnouncement;

    setSelectedCaseId(caseId);
    setTransitionError(null);
    setMobilePanel(SALES_MOBILE_PANEL_ID.CASE);
    setIsScriptOpen(false);
    setAnnouncement(`${selectionAnnouncement}: ${caseId}.`);
  }, [
    copy.page.fixtureCaseSelectionAnnouncement,
    copy.page.localCaseSelectionAnnouncement,
    workspaceCases,
  ]);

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
    if (!selectedCase) return;

    if (selectedCase.origin === SALES_CASE_ORIGIN.BROWSER_LOCAL) {
      const isCurrentStep = selectedCase.initialStep === stepId;
      if (
        !isCurrentStep &&
        !canTransitionDemoLeadStatus(selectedCase.initialStep, stepId)
      ) {
        setTransitionError(copy.timeline.transitionUnavailable);
        setAnnouncement(copy.timeline.transitionUnavailable);
        return;
      }

      try {
        transitionDemoLead({
          leadId: selectedCase.id,
          status: stepId,
          actorToken: DEMO_LEAD_ACTOR_TOKEN.OPERATOR,
        });
        setTransitionError(null);
        setAnnouncement(
          `${copy.page.localChangeAnnouncement} ${copy.timeline.stepLabels[stepId]}`,
        );
      } catch {
        setTransitionError(copy.timeline.transitionError);
        setAnnouncement(copy.timeline.transitionError);
      }
      return;
    }

    setTransitionError(null);
    setTimelineByCase((current) => ({ ...current, [selectedCase.id]: stepId }));
    setAnnouncement(
      `${copy.page.localChangeAnnouncement} ${copy.timeline.stepLabels[stepId]}`,
    );
  }, [
    copy.page.localChangeAnnouncement,
    copy.timeline.stepLabels,
    copy.timeline.transitionError,
    copy.timeline.transitionUnavailable,
    selectedCase,
  ]);

  const handleTaskToggle = useCallback((taskId: SalesTaskId) => {
    if (!selectedCase) return;

    setTasksByCase((current) => {
      const currentTasks = current[selectedCase.id] ?? [];
      const nextTasks = currentTasks.includes(taskId)
        ? currentTasks.filter((candidate) => candidate !== taskId)
        : [...currentTasks, taskId];

      return { ...current, [selectedCase.id]: nextTasks };
    });
    setAnnouncement(copy.page.localChangeAnnouncement);
  }, [copy.page.localChangeAnnouncement, selectedCase]);

  const handleScriptToggle = useCallback(() => {
    setIsScriptOpen((current) => !current);
    setAnnouncement(copy.page.localChangeAnnouncement);
  }, [copy.page.localChangeAnnouncement]);

  const handleReset = useCallback(() => {
    setSelectedCaseId(initialCase.id);
    setChannelFilter(SALES_CHANNEL_FILTER_ID.ALL);
    setQuery("");
    setMobilePanel(SALES_MOBILE_PANEL_ID.CASE);
    setTimelineByCase(createInitialTimelineState(fixtureCases));
    setTasksByCase(createInitialTaskState(cases));
    setIsScriptOpen(false);
    setTransitionError(null);
    setAnnouncement(copy.page.filtersResetAnnouncement);
  }, [cases, copy.page.filtersResetAnnouncement, fixtureCases, initialCase.id]);

  const panelIds = Object.values(SALES_MOBILE_PANEL_ID);
  const channelLabel = selectedCase
    ? copy.queue.channelLabels[selectedCase.channel]
    : "";

  if (hasExplicitRequest && !isHydrated) {
    return (
      <RequestedLeadState
        title={copy.page.requestedLeadLoadingTitle}
        text={copy.page.requestedLeadLoadingText}
        requestId={requestedLeadId ?? copy.page.requestedLeadInvalidId}
      />
    );
  }

  if (hasExplicitRequest && !requestedCase) {
    return (
      <RequestedLeadState
        title={copy.page.requestedLeadUnavailableTitle}
        text={copy.page.requestedLeadUnavailableText}
        requestId={requestedLeadId ?? copy.page.requestedLeadInvalidId}
        queueHref={localePath(locale, "/backoffice/sales")}
        queueLabel={copy.page.openQueue}
      />
    );
  }

  if (!selectedCase) return null;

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
            statusByCase={statusByCase}
            selectedCaseId={selectedCase.id}
            activeFilter={channelFilter}
            query={query}
            onCaseSelect={handleCaseSelect}
            onFilterChange={handleFilterChange}
            onQueryChange={handleQueryChange}
            onClearFilters={handleClearFilters}
            localCustomerName={copy.customer.localCustomerName}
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
              history={selectedCase.history}
              locale={locale}
              origin={selectedCase.origin}
              errorMessage={transitionError}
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
  cases: readonly SalesCaseDto[],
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
  cases: readonly SalesCaseDto[],
  channelFilter: SalesChannelFilterId,
  query: string,
  customerNamePrefix: string,
  localCustomerName: string,
): SalesCaseDto[] {
  const normalizedQuery = normalizeSearchText(query);

  return cases.filter((demoCase) => {
    const matchesChannel = channelFilter === SALES_CHANNEL_FILTER_ID.ALL ||
      demoCase.channel === channelFilter;
    if (!matchesChannel) return false;
    if (!normalizedQuery) return true;

    const searchText = normalizeSearchText(
      demoCase.origin === SALES_CASE_ORIGIN.BROWSER_LOCAL
        ? `${demoCase.id} ${localCustomerName}`
        : `${demoCase.id} ${customerNamePrefix} ${demoCase.customerToken}`,
    );
    return searchText.includes(normalizedQuery);
  });
}

function toFixtureSalesCase(demoCase: SalesDemoCaseDto): SalesCaseDto {
  return {
    ...demoCase,
    origin: SALES_CASE_ORIGIN.FIXTURE,
    audience: null,
    useCase: null,
    regionCode: null,
    history: [],
  };
}

function toLocalSalesCase(lead: DemoLead, locale: Locale): SalesCaseDto {
  return {
    id: lead.id,
    customerToken: "LOCAL",
    maskedPhone: "—",
    channel: lead.channel,
    scenarioTime: formatScenarioTime(lead.createdAt, locale),
    initialStep: lead.currentStatus,
    operatorToken: lead.ownerToken,
    productLines: lead.productLines,
    origin: SALES_CASE_ORIGIN.BROWSER_LOCAL,
    audience: lead.audience,
    useCase: lead.useCase,
    regionCode: lead.regionCode ?? null,
    history: lead.history,
  };
}

function formatScenarioTime(value: string, locale: Locale): string {
  return new Intl.DateTimeFormat(locale === "ru" ? "ru-RU" : "uz-Latn-UZ", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(new Date(value));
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

interface RequestedLeadStateProps {
  title: string;
  text: string;
  requestId: string;
  queueHref?: string;
  queueLabel?: string;
}

function RequestedLeadState({
  title,
  text,
  requestId,
  queueHref,
  queueLabel,
}: RequestedLeadStateProps) {
  return (
    <section className="site-grid min-h-[32rem] p-5 sm:p-8" role="status">
      <div className="mx-auto max-w-2xl border border-line bg-paper p-6 sm:p-10">
        <ShieldAlert size={28} className="text-orange" aria-hidden="true" />
        <h1 className="mt-6 font-display text-4xl uppercase">{title}</h1>
        <p className="mt-3 text-sm leading-7 text-steel">{text}</p>
        <p className="mt-4 break-all font-mono text-xs font-semibold text-ink">
          {requestId}
        </p>
        {queueHref && queueLabel ? (
          <Link
            href={queueHref}
            className="mt-6 inline-flex min-h-11 items-center justify-center border border-ink px-5 text-xs font-extrabold uppercase tracking-[0.08em] text-ink hover:bg-ink hover:text-cream"
          >
            {queueLabel}
          </Link>
        ) : null}
      </div>
    </section>
  );
}

function subscribeToHydration(): () => void {
  return () => undefined;
}

function getHydratedClientSnapshot(): boolean {
  return true;
}

function getHydratedServerSnapshot(): boolean {
  return false;
}
