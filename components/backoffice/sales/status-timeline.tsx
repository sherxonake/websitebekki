import { Check, Circle, History } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { canTransitionDemoLeadStatus } from "@/lib/demo-leads/core";
import { DEMO_LEAD_ACTOR_TOKEN } from "@/lib/demo-leads/types";
import {
  SALES_CASE_ORIGIN,
  SALES_TIMELINE_STEP_ID,
  type SalesCaseHistoryEventDto,
  type SalesCaseOrigin,
  type SalesTimelineCopy,
  type SalesTimelineStepId,
} from "@/lib/backoffice/sales-types";

interface StatusTimelineProps {
  copy: SalesTimelineCopy;
  currentStep: SalesTimelineStepId;
  history: readonly SalesCaseHistoryEventDto[];
  locale: Locale;
  origin: SalesCaseOrigin;
  errorMessage: string | null;
  onStepSelect: (stepId: SalesTimelineStepId) => void;
}

const timelineSteps = Object.values(SALES_TIMELINE_STEP_ID);

export function StatusTimeline({
  copy,
  currentStep,
  history,
  locale,
  origin,
  errorMessage,
  onStepSelect,
}: StatusTimelineProps) {
  const currentIndex = timelineSteps.indexOf(currentStep);
  const isLocal = origin === SALES_CASE_ORIGIN.BROWSER_LOCAL;

  return (
    <section className="border border-line bg-cream" aria-labelledby="sales-timeline-title">
      <div className="border-b border-line px-4 py-4 sm:px-5">
        <p className="font-mono text-[0.52rem] font-bold uppercase tracking-[0.16em] text-orange">
          {copy.eyebrow}
        </p>
        <h2 id="sales-timeline-title" className="mt-2 font-display text-2xl uppercase sm:text-3xl">
          {copy.title}
        </h2>
        <p className="mt-3 max-w-3xl text-xs font-semibold leading-5 text-steel">
          {copy.localOnlyNotice}
        </p>
      </div>

      <ol className="grid border-l border-t border-line sm:grid-cols-2 md:grid-cols-3 2xl:grid-cols-6">
        {timelineSteps.map((stepId, index) => {
          const isCurrent = stepId === currentStep;
          const isBefore = index < currentIndex;
          const canSelect = !isLocal || isCurrent ||
            canTransitionDemoLeadStatus(currentStep, stepId);
          const markerStyle = isCurrent
            ? "border-orange bg-orange text-white"
            : isBefore
              ? "border-ink bg-ink text-cream"
              : "border-line bg-paper text-steel";

          return (
            <li key={stepId} className="min-w-0 border-b border-r border-line">
              <button
                type="button"
                onClick={() => onStepSelect(stepId)}
                disabled={!canSelect}
                aria-current={isCurrent ? "step" : undefined}
                aria-label={`${copy.selectStepLabel}: ${copy.stepLabels[stepId]}`}
                className="group flex min-h-28 w-full min-w-0 flex-col items-start justify-between gap-4 p-4 text-left transition-colors enabled:hover:bg-white disabled:cursor-not-allowed disabled:opacity-45 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-orange"
              >
                <span className={`grid size-9 place-items-center rounded-full border transition-colors ${markerStyle}`}>
                  {isBefore ? <Check size={15} aria-hidden="true" /> : <Circle size={12} fill="currentColor" aria-hidden="true" />}
                </span>
                <span className="break-words font-display text-lg uppercase leading-tight">
                  {copy.stepLabels[stepId]}
                </span>
              </button>
            </li>
          );
        })}
      </ol>

      {errorMessage ? (
        <p className="border-t border-red-800/25 bg-red-50 px-4 py-3 text-sm font-semibold leading-6 text-red-900" role="alert">
          {errorMessage}
        </p>
      ) : null}

      <div className="grid gap-3 border-t border-line p-4 sm:grid-cols-[2.5rem_minmax(0,1fr)] sm:p-5">
        <span className="grid size-10 place-items-center border border-line bg-paper text-orange">
          <History size={17} aria-hidden="true" />
        </span>
        <div>
          <h3 className="font-display text-xl uppercase">{copy.historyTitle}</h3>
          {origin === SALES_CASE_ORIGIN.BROWSER_LOCAL ? (
            <>
              <p className="mt-2 text-xs font-semibold leading-5 text-steel">
                {copy.localHistoryNotice}
              </p>
              <ol className="mt-3 grid gap-2">
                {history.map((event) => (
                  <li
                    key={event.id}
                    className="grid gap-1 border-l-2 border-orange/45 pl-3 text-xs sm:grid-cols-[8rem_minmax(0,1fr)] sm:gap-3"
                  >
                    <time className="font-mono text-[0.58rem] font-bold uppercase tracking-[0.06em] text-steel">
                      {formatHistoryTime(event.createdAt, locale)}
                    </time>
                    <span className="font-semibold leading-5">
                      {event.actorToken === DEMO_LEAD_ACTOR_TOKEN.CUSTOMER
                        ? copy.customerActor
                        : copy.operatorActor}
                      {" · "}
                      {copy.stepLabels[event.status]}
                    </span>
                  </li>
                ))}
              </ol>
            </>
          ) : (
            <p className="mt-2 text-xs leading-5 text-steel">
              {copy.openedEvent} · {copy.previewedEvent}: {copy.stepLabels[currentStep]}.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

function formatHistoryTime(value: string, locale: Locale): string {
  return new Intl.DateTimeFormat(locale === "ru" ? "ru-RU" : "uz-Latn-UZ", {
    day: "2-digit",
    month: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(new Date(value));
}
