import { MapPin, ShieldCheck, UserRound } from "lucide-react";
import {
  SALES_CASE_ORIGIN,
  type SalesCaseDto,
  type SalesCustomerCopy,
} from "@/lib/backoffice/sales-types";

interface CustomerSummaryProps {
  copy: SalesCustomerCopy;
  demoCase: SalesCaseDto;
  channelLabel: string;
}

export function CustomerSummary({
  copy,
  demoCase,
  channelLabel,
}: CustomerSummaryProps) {
  const isLocal = demoCase.origin === SALES_CASE_ORIGIN.BROWSER_LOCAL;
  const customerName = isLocal
    ? copy.localCustomerName
    : `${copy.customerNamePrefix} ${demoCase.customerToken}.`;
  const contactValue = isLocal ? copy.contactNotCollected : demoCase.maskedPhone;
  const regionValue = isLocal
    ? demoCase.regionCode
      ? copy.regionLabels[demoCase.regionCode]
      : copy.contactNotCollected
    : copy.regionValue;
  const audienceValue = isLocal && demoCase.audience
    ? copy.audienceLabels[demoCase.audience]
    : null;
  const useCaseValue = isLocal && demoCase.useCase
    ? copy.useCaseLabels[demoCase.useCase]
    : null;

  return (
    <section className="border border-line bg-cream" aria-labelledby="sales-customer-title">
      <div className="flex flex-col gap-3 border-b border-line px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
        <div>
          <p className="font-mono text-[0.52rem] font-bold uppercase tracking-[0.16em] text-orange">
            {copy.eyebrow}
          </p>
          <h2 id="sales-customer-title" className="mt-2 font-display text-2xl uppercase sm:text-3xl">
            {copy.title}
          </h2>
        </div>
        <span className="inline-flex min-h-8 w-fit items-center gap-2 border border-orange/35 bg-orange/5 px-3 font-mono text-[0.55rem] font-bold uppercase tracking-[0.1em] text-orange-dark">
          <ShieldCheck size={14} aria-hidden="true" />
          {isLocal ? copy.localCaseLabel : copy.fictionalProfile}
        </span>
      </div>

      <div className="grid min-w-0 md:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
        <div className="grid min-w-0 grid-cols-[3.5rem_minmax(0,1fr)] gap-4 border-b border-line p-4 sm:p-5 md:border-b-0 md:border-r">
          <span className="grid size-14 place-items-center rounded-full border border-line bg-paper text-orange">
            <UserRound size={25} strokeWidth={1.35} aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <strong className="block break-words font-display text-2xl uppercase sm:text-3xl">
              {customerName}
            </strong>
            <span className="mt-2 block font-mono text-[0.52rem] font-bold uppercase tracking-[0.1em] text-steel">
              {copy.maskedPhoneLabel}
            </span>
            <span className="mt-1 block break-words text-sm font-semibold">{contactValue}</span>
          </div>
        </div>

        <dl className="grid min-w-0 grid-cols-2">
          <SummaryFact icon={MapPin} label={copy.regionLabel} value={regionValue} />
          <SummaryFact label={copy.addressLabel} value={isLocal ? copy.contactNotCollected : copy.addressHidden} />
          <SummaryFact label={copy.caseLabel} value={demoCase.id} mono />
          <SummaryFact label={copy.channelLabel} value={channelLabel} />
          {audienceValue ? (
            <SummaryFact label={copy.audienceLabel} value={audienceValue} />
          ) : null}
          {useCaseValue ? (
            <SummaryFact label={copy.useCaseLabel} value={useCaseValue} />
          ) : null}
        </dl>
      </div>
    </section>
  );
}

function SummaryFact({
  icon: Icon,
  label,
  value,
  mono = false,
}: {
  icon?: typeof MapPin;
  label: string;
  value: string;
  mono?: boolean;
}) {
  return (
    <div className="min-w-0 border-b border-r border-line p-3.5 last:border-b-0 sm:p-4">
      <dt className="flex items-center gap-2 font-mono text-[0.5rem] font-bold uppercase tracking-[0.1em] text-steel">
        {Icon ? <Icon size={13} aria-hidden="true" /> : null}
        {label}
      </dt>
      <dd className={`mt-2 break-words text-xs font-semibold leading-5 ${mono ? "font-mono" : ""}`}>
        {value}
      </dd>
    </div>
  );
}
