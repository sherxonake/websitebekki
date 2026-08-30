"use client";

import {
  Boxes,
  ChevronDown,
  Eye,
  EyeOff,
  FileSearch,
  GitBranch,
  Route,
} from "lucide-react";
import { Fragment, useCallback, useState } from "react";
import {
  OPERATIONS_FILTER,
  OPERATIONS_STATUS,
  WAREHOUSE_STEP_ID,
  type OperationsFilter,
  type OperationsSharedCopy,
  type OperationsStatus,
  type WarehouseOperationsCopy,
  type WarehouseStepId,
  type WarehouseVerificationDemo,
  type WarehouseVerificationId,
  type WarehouseWorkflowStepDemo,
  type WarehouseZoneDemo,
} from "@/lib/backoffice/operations-types";

interface WarehouseOperationsProps {
  copy: WarehouseOperationsCopy;
  shared: OperationsSharedCopy;
  workflow: readonly Readonly<WarehouseWorkflowStepDemo>[];
  zones: readonly Readonly<WarehouseZoneDemo>[];
  verifications: readonly Readonly<WarehouseVerificationDemo>[];
}

interface OperationsStatusBadgeProps {
  copy: OperationsSharedCopy;
  status: OperationsStatus;
  inverse?: boolean;
}

const statusStyle = {
  [OPERATIONS_STATUS.AWAITING_SOURCE]: "border-orange/45 bg-orange/10 text-orange-dark",
  [OPERATIONS_STATUS.NOT_CONNECTED]: "border-ink/25 bg-ink/[0.04] text-steel",
  [OPERATIONS_STATUS.AWAITING_VERIFICATION]: "border-[#b49b62]/55 bg-[#b49b62]/10 text-[#765818]",
  [OPERATIONS_STATUS.AWAITING_ASSIGNMENT]: "border-line bg-paper text-steel",
} as const satisfies Record<OperationsStatus, string>;

const inverseStatusStyle = {
  [OPERATIONS_STATUS.AWAITING_SOURCE]: "border-orange-bright/55 bg-orange-bright/10 text-orange-bright",
  [OPERATIONS_STATUS.NOT_CONNECTED]: "border-white/20 bg-white/5 text-cream/65",
  [OPERATIONS_STATUS.AWAITING_VERIFICATION]: "border-[#e5c36f]/45 bg-[#e5c36f]/10 text-[#f0cf7f]",
  [OPERATIONS_STATUS.AWAITING_ASSIGNMENT]: "border-white/20 bg-white/5 text-cream/65",
} as const satisfies Record<OperationsStatus, string>;

const workflowButtonStyle = {
  active: "border-orange bg-orange text-white",
  inactive: "border-line bg-paper text-ink hover:border-orange hover:bg-white",
} as const;

const zoneCardStyle = {
  active: "border-orange bg-white shadow-[8px_8px_0_rgba(197,58,8,0.11)]",
  inactive: "border-line bg-paper",
} as const;

const filterButtonStyle = {
  active: "border-ink bg-ink text-cream",
  inactive: "border-line bg-paper text-steel hover:border-ink hover:text-ink",
} as const;

const filterOptions = [
  OPERATIONS_FILTER.ALL,
  OPERATIONS_FILTER.AWAITING_SOURCE,
  OPERATIONS_FILTER.NOT_CONNECTED,
  OPERATIONS_FILTER.AWAITING_VERIFICATION,
  OPERATIONS_FILTER.AWAITING_ASSIGNMENT,
] as const satisfies readonly OperationsFilter[];

export function WarehouseOperations({
  copy,
  shared,
  workflow,
  zones,
  verifications,
}: WarehouseOperationsProps) {
  const [activeStepId, setActiveStepId] = useState<WarehouseStepId>(
    WAREHOUSE_STEP_ID.RECEIVING,
  );
  const [isRouteVisible, setIsRouteVisible] = useState(true);
  const [filter, setFilter] = useState<OperationsFilter>(OPERATIONS_FILTER.ALL);
  const [expandedVerificationId, setExpandedVerificationId] =
    useState<WarehouseVerificationId | null>(null);

  const activeStep =
    workflow.find((step) => step.id === activeStepId) ?? workflow[0];
  const activeZone = activeStep
    ? zones.find((zone) => zone.id === activeStep.zoneId)
    : undefined;
  const filteredVerifications =
    filter === OPERATIONS_FILTER.ALL
      ? verifications
      : verifications.filter((verification) => verification.status === filter);
  const activeFilterLabel = getFilterLabel(shared, filter);

  const handleWorkflowSelect = useCallback((stepId: WarehouseStepId) => {
    setActiveStepId(stepId);
  }, []);

  const handleToggleRoute = useCallback(() => {
    setIsRouteVisible((isVisible) => !isVisible);
  }, []);

  const handleFilterSelect = useCallback((nextFilter: OperationsFilter) => {
    setFilter(nextFilter);
    setExpandedVerificationId(null);
  }, []);

  const handleToggleDetails = useCallback(
    (verificationId: WarehouseVerificationId) => {
      setExpandedVerificationId((currentId) =>
        currentId === verificationId ? null : verificationId,
      );
    },
    [],
  );

  if (!activeStep) {
    return (
      <section className="min-h-[60vh] bg-cream px-4 py-16 sm:px-6 lg:px-10">
        <p className="font-display text-4xl uppercase">{shared.noVerifiedData}</p>
      </section>
    );
  }

  return (
    <div className="site-grid min-h-screen overflow-hidden">
      <section className="border-b border-line bg-cream/90">
        <div className="mx-auto grid max-w-[1800px] gap-8 px-4 py-10 sm:px-6 sm:py-14 lg:grid-cols-[minmax(0,1.2fr)_minmax(18rem,0.8fr)] lg:px-8 lg:py-16 xl:px-10">
          <div className="min-w-0">
            <p className="font-mono text-[0.58rem] font-bold uppercase tracking-[0.16em] text-orange">
              {copy.eyebrow}
            </p>
            <h1 className="mt-5 max-w-5xl break-words font-display text-[clamp(3.4rem,8vw,7.6rem)] font-semibold uppercase leading-[0.8] tracking-[-0.055em]">
              {copy.title}
            </h1>
          </div>
          <div className="flex min-w-0 flex-col justify-end border-l-2 border-orange pl-5 sm:pl-7">
            <span className="font-mono text-[0.55rem] font-bold uppercase tracking-[0.14em] text-orange">
              {shared.fictionalLabel}
            </span>
            <p className="mt-5 text-sm leading-7 text-steel sm:text-base sm:leading-8">
              {copy.intro}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <OperationsStatusBadge
                copy={shared}
                status={OPERATIONS_STATUS.NOT_CONNECTED}
              />
              <span className="font-mono text-[0.55rem] uppercase tracking-[0.1em] text-steel">
                {copy.environmentLabel}
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-paper">
        <div className="mx-auto max-w-[1800px] px-4 py-10 sm:px-6 sm:py-14 lg:px-8 xl:px-10">
          <div className="flex flex-col gap-6 border-b border-line pb-7 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="font-mono text-[0.58rem] font-bold uppercase tracking-[0.16em] text-orange">
                {copy.workflowLabel}
              </p>
              <h2 className="mt-4 font-display text-[clamp(2.8rem,6vw,5.5rem)] font-semibold uppercase leading-[0.86] tracking-[-0.045em]">
                {copy.workflowTitle}
              </h2>
              <p className="mt-4 max-w-3xl text-sm leading-7 text-steel">
                {copy.workflowText}
              </p>
            </div>
            <button
              type="button"
              onClick={handleToggleRoute}
              aria-pressed={isRouteVisible}
              className="inline-flex min-h-12 w-full items-center justify-center gap-3 border border-ink bg-paper px-5 text-[0.62rem] font-extrabold uppercase tracking-[0.1em] transition-colors hover:bg-ink hover:text-cream sm:w-fit"
            >
              {isRouteVisible ? (
                <EyeOff size={17} aria-hidden="true" />
              ) : (
                <Eye size={17} aria-hidden="true" />
              )}
              {isRouteVisible ? copy.hideDemoRoute : copy.showDemoRoute}
            </button>
          </div>

          <ol className="mt-8 grid border-l border-t border-line sm:grid-cols-2 xl:grid-cols-7">
            {workflow.map((step, index) => {
              const stepCopy = copy.steps[step.id];
              const isActive = step.id === activeStep.id;
              const stateStyle = workflowButtonStyle[isActive ? "active" : "inactive"];

              return (
                <li key={step.id} className="min-w-0 border-b border-r border-line">
                  <button
                    type="button"
                    onClick={() => handleWorkflowSelect(step.id)}
                    aria-pressed={isActive}
                    className={`flex min-h-36 w-full flex-col items-start justify-between gap-5 border p-4 text-left transition-colors sm:p-5 ${stateStyle}`}
                  >
                    <span className="flex w-full items-start justify-between gap-3">
                      <span className="font-display text-4xl font-semibold leading-none">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <GitBranch size={18} strokeWidth={1.4} aria-hidden="true" />
                    </span>
                    <span className="min-w-0">
                      <strong className="block font-display text-xl uppercase leading-tight">
                        {stepCopy.shortTitle}
                      </strong>
                      <span className="mt-2 block break-all font-mono text-[0.5rem] uppercase tracking-[0.08em] opacity-65">
                        {step.reference}
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      <section className="border-b border-line bg-cream">
        <div className="mx-auto max-w-[1800px] px-4 py-10 sm:px-6 sm:py-14 lg:px-8 xl:px-10">
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="min-w-0 border border-line bg-paper p-5 sm:p-7 lg:col-span-8">
              <p className="font-mono text-[0.58rem] font-bold uppercase tracking-[0.16em] text-orange">
                {copy.zonesLabel}
              </p>
              <h2 className="mt-4 font-display text-[clamp(2.6rem,5vw,4.8rem)] font-semibold uppercase leading-[0.88] tracking-[-0.04em]">
                {copy.zonesTitle}
              </h2>
              <p className="mt-4 max-w-3xl text-sm leading-7 text-steel">
                {copy.zonesText}
              </p>

              <ul className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {zones.map((zone) => {
                  const zoneCopy = copy.zones[zone.id];
                  const isActive = zone.id === activeStep.zoneId;
                  const stateStyle = zoneCardStyle[isActive ? "active" : "inactive"];

                  return (
                    <li
                      key={zone.id}
                      className={`relative min-h-48 overflow-hidden border p-5 transition-[border-color,background-color,box-shadow] ${stateStyle}`}
                    >
                      <span
                        className={`absolute inset-x-0 top-0 h-1 transition-colors ${
                          isRouteVisible ? "bg-orange" : "bg-line"
                        }`}
                        aria-hidden="true"
                      />
                      <span className="flex items-start justify-between gap-3">
                        <Boxes
                          size={22}
                          strokeWidth={1.35}
                          className={isActive ? "text-orange" : "text-steel"}
                          aria-hidden="true"
                        />
                        <span className="break-all text-right font-mono text-[0.5rem] uppercase tracking-[0.08em] text-steel">
                          {zone.reference}
                        </span>
                      </span>
                      <strong className="mt-7 block font-display text-2xl uppercase leading-tight">
                        {zoneCopy.title}
                      </strong>
                      <p className="mt-3 text-xs leading-6 text-steel">
                        {zoneCopy.purpose}
                      </p>
                      <div className="mt-5">
                        <OperationsStatusBadge copy={shared} status={zone.status} />
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>

            <aside className="min-w-0 bg-[#171c1f] p-6 text-cream lg:col-span-4 lg:p-7">
              <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-5">
                <span className="font-mono text-[0.55rem] font-bold uppercase tracking-[0.14em] text-orange-bright">
                  {copy.selectedStepLabel}
                </span>
                <Route size={20} className="text-orange-bright" aria-hidden="true" />
              </div>
              <span className="mt-7 block break-all font-mono text-[0.54rem] uppercase tracking-[0.1em] text-cream/55">
                {activeStep.reference}
              </span>
              <h3 className="mt-4 font-display text-4xl uppercase leading-[0.9]">
                {copy.steps[activeStep.id].title}
              </h3>
              <p className="mt-5 text-sm leading-7 text-cream/60">
                {copy.steps[activeStep.id].description}
              </p>

              <dl className="mt-8 border-t border-white/10">
                <InspectorRow
                  label={copy.sourceStateLabel}
                  value={shared.statusLabel[activeStep.status]}
                />
                <InspectorRow
                  label={copy.connectionStateLabel}
                  value={shared.statusLabel[OPERATIONS_STATUS.NOT_CONNECTED]}
                />
                <InspectorRow
                  label={copy.routeStateLabel}
                  value={isRouteVisible ? copy.routeVisible : copy.routeHidden}
                />
                <InspectorRow
                  label={shared.referenceLabel}
                  value={activeZone?.reference ?? shared.noVerifiedData}
                />
              </dl>

              <div className="mt-7">
                <OperationsStatusBadge copy={shared} status={activeStep.status} inverse />
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-paper">
        <div className="mx-auto max-w-[1800px] px-4 py-10 sm:px-6 sm:py-14 lg:px-8 xl:px-10">
          <div className="grid gap-6 border-b border-line pb-7 lg:grid-cols-[minmax(0,1fr)_minmax(18rem,0.65fr)] lg:items-end">
            <div>
              <p className="font-mono text-[0.58rem] font-bold uppercase tracking-[0.16em] text-orange">
                {copy.queueLabel}
              </p>
              <h2 className="mt-4 font-display text-[clamp(2.8rem,6vw,5.4rem)] font-semibold uppercase leading-[0.86] tracking-[-0.045em]">
                {copy.queueTitle}
              </h2>
            </div>
            <p className="text-sm leading-7 text-steel">{copy.queueText}</p>
          </div>

          <div className="mt-7 flex flex-wrap gap-2" aria-label={shared.statusHeading}>
            {filterOptions.map((option) => {
              const isActive = filter === option;
              const stateStyle = filterButtonStyle[isActive ? "active" : "inactive"];
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => handleFilterSelect(option)}
                  aria-pressed={isActive}
                  className={`min-h-11 border px-3 text-[0.58rem] font-bold uppercase tracking-[0.08em] transition-colors ${stateStyle}`}
                >
                  {getFilterLabel(shared, option)}
                </button>
              );
            })}
          </div>

          <p className="sr-only" aria-live="polite">
            {shared.listUpdated}: {activeFilterLabel}
          </p>

          {filteredVerifications.length > 0 ? (
            <>
              <div className="mt-7 hidden overflow-hidden border border-line md:block">
                <table className="w-full table-fixed border-collapse text-left">
                  <caption className="sr-only">{copy.queueCaption}</caption>
                  <thead className="bg-ink text-cream">
                    <tr className="font-mono text-[0.53rem] uppercase tracking-[0.1em]">
                      <th scope="col" className="w-[17%] p-4">{shared.referenceLabel}</th>
                      <th scope="col" className="w-[28%] p-4">{copy.subjectHeading}</th>
                      <th scope="col" className="w-[19%] p-4">{copy.workflowHeading}</th>
                      <th scope="col" className="w-[21%] p-4">{shared.statusHeading}</th>
                      <th scope="col" className="w-[15%] p-4 text-right">{shared.detailsHeading}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredVerifications.map((verification) => {
                      const verificationCopy = copy.verifications[verification.id];
                      const isExpanded = expandedVerificationId === verification.id;
                      const detailId = `warehouse-detail-${verification.id}`;

                      return (
                        <Fragment key={verification.id}>
                          <tr className="border-t border-line bg-paper align-top">
                            <td className="break-all p-4 font-mono text-[0.58rem] uppercase tracking-[0.06em] text-steel">
                              {verification.reference}
                            </td>
                            <th scope="row" className="p-4 text-sm font-semibold leading-6">
                              {verificationCopy.subject}
                            </th>
                            <td className="p-4 text-xs leading-6 text-steel">
                              {copy.steps[verification.stepId].title}
                            </td>
                            <td className="p-4">
                              <OperationsStatusBadge copy={shared} status={verification.status} />
                            </td>
                            <td className="p-4 text-right">
                              <button
                                type="button"
                                onClick={() => handleToggleDetails(verification.id)}
                                aria-expanded={isExpanded}
                                aria-controls={detailId}
                                className="inline-flex min-h-11 items-center gap-2 text-[0.58rem] font-extrabold uppercase tracking-[0.08em] text-orange hover:text-orange-dark"
                              >
                                {isExpanded ? shared.hideDetails : shared.viewDetails}
                                <ChevronDown
                                  size={15}
                                  className={`transition-transform ${isExpanded ? "rotate-180" : ""}`}
                                  aria-hidden="true"
                                />
                              </button>
                            </td>
                          </tr>
                          {isExpanded ? (
                            <tr id={detailId} className="border-t border-line bg-cream/70">
                              <td colSpan={5} className="p-5">
                                <VerificationDetail copy={shared} item={verificationCopy} />
                              </td>
                            </tr>
                          ) : null}
                        </Fragment>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              <div className="mt-7 grid gap-4 md:hidden">
                {filteredVerifications.map((verification) => {
                  const verificationCopy = copy.verifications[verification.id];
                  const isExpanded = expandedVerificationId === verification.id;
                  const detailId = `warehouse-mobile-detail-${verification.id}`;

                  return (
                    <article key={verification.id} className="border border-line bg-cream p-5">
                      <span className="break-all font-mono text-[0.55rem] uppercase tracking-[0.08em] text-steel">
                        {verification.reference}
                      </span>
                      <h3 className="mt-4 font-display text-2xl uppercase leading-tight">
                        {verificationCopy.subject}
                      </h3>
                      <dl className="mt-5 grid gap-4 border-t border-line pt-5">
                        <MobileField label={copy.workflowHeading} value={copy.steps[verification.stepId].title} />
                        <div>
                          <dt className="font-mono text-[0.52rem] font-bold uppercase tracking-[0.1em] text-steel">
                            {shared.statusHeading}
                          </dt>
                          <dd className="mt-2">
                            <OperationsStatusBadge copy={shared} status={verification.status} />
                          </dd>
                        </div>
                      </dl>
                      <button
                        type="button"
                        onClick={() => handleToggleDetails(verification.id)}
                        aria-expanded={isExpanded}
                        aria-controls={detailId}
                        className="mt-5 flex min-h-11 w-full items-center justify-between border-t border-line pt-4 text-left text-[0.58rem] font-extrabold uppercase tracking-[0.08em] text-orange"
                      >
                        {isExpanded ? shared.hideDetails : shared.viewDetails}
                        <ChevronDown
                          size={16}
                          className={`transition-transform ${isExpanded ? "rotate-180" : ""}`}
                          aria-hidden="true"
                        />
                      </button>
                      {isExpanded ? (
                        <div id={detailId} className="mt-4 border-t border-line pt-4">
                          <VerificationDetail copy={shared} item={verificationCopy} />
                        </div>
                      ) : null}
                    </article>
                  );
                })}
              </div>
            </>
          ) : (
            <div className="mt-7 border border-line bg-cream p-8 sm:p-10">
              <FileSearch size={28} className="text-orange" aria-hidden="true" />
              <h3 className="mt-6 font-display text-3xl uppercase">{copy.emptyQueue}</h3>
              <p className="mt-3 text-sm text-steel">{shared.noVerifiedData}</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

function OperationsStatusBadge({
  copy,
  status,
  inverse = false,
}: OperationsStatusBadgeProps) {
  const styles = inverse ? inverseStatusStyle : statusStyle;

  return (
    <span className={`inline-flex min-h-7 items-center gap-2 border px-2.5 font-mono text-[0.55rem] font-bold uppercase tracking-[0.1em] ${styles[status]}`}>
      <span className="size-1.5 rounded-full bg-current" aria-hidden="true" />
      {copy.statusLabel[status]}
    </span>
  );
}

function InspectorRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid gap-2 border-b border-white/10 py-5 sm:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
      <dt className="font-mono text-[0.52rem] font-bold uppercase tracking-[0.1em] text-cream/55">
        {label}
      </dt>
      <dd className="break-words text-xs font-semibold leading-5 text-cream/80 sm:text-right">
        {value}
      </dd>
    </div>
  );
}

function VerificationDetail({
  copy,
  item,
}: {
  copy: OperationsSharedCopy;
  item: WarehouseOperationsCopy["verifications"][WarehouseVerificationId];
}) {
  return (
    <dl className="grid gap-5 sm:grid-cols-3">
      <MobileField label={copy.sourceHeading} value={item.source} />
      <MobileField label={copy.assigneeHeading} value={item.assignee} />
      <MobileField label={copy.detailsHeading} value={item.details} />
    </dl>
  );
}

function MobileField({ label, value }: { label: string; value: string }) {
  return (
    <div className="min-w-0">
      <dt className="font-mono text-[0.52rem] font-bold uppercase tracking-[0.1em] text-steel">
        {label}
      </dt>
      <dd className="mt-2 break-words text-xs font-semibold leading-6 text-ink">
        {value}
      </dd>
    </div>
  );
}

function getFilterLabel(
  copy: OperationsSharedCopy,
  filter: OperationsFilter,
): string {
  if (filter === OPERATIONS_FILTER.ALL) {
    return copy.allStates;
  }

  return copy.statusLabel[filter];
}
