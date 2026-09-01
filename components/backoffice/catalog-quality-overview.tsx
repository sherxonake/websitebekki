import {
  ArrowLeft,
  ArrowUpRight,
  Ban,
} from "lucide-react";
import Link from "next/link";
import { localeCode, localePath, type Locale } from "@/i18n/config";
import type { CatalogQualityCopy } from "@/lib/backoffice/catalog-quality-copy";
import {
  CATALOG_QUALITY_GATE_STATUS,
  type CatalogQualityGateStatus,
  type CatalogQualitySnapshotDto,
} from "@/lib/backoffice/catalog-quality-repository";

interface CatalogQualityOverviewProps {
  locale: Locale;
  copy: CatalogQualityCopy;
  snapshot: CatalogQualitySnapshotDto;
}

const PIPELINE_TONE = {
  READY: "ready",
  WAITING: "waiting",
  OUTSIDE: "outside",
  BLOCKED: "blocked",
} as const;

type PipelineTone = (typeof PIPELINE_TONE)[keyof typeof PIPELINE_TONE];

interface PipelineStage {
  code: string;
  title: string;
  text: string;
  status: string;
  tone: PipelineTone;
}

interface GateMetricProps {
  value: number;
  label: string;
  accent?: boolean;
}

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  intro: string;
}

interface BlockedStatusProps {
  label: string;
  count: number;
}

interface BreakdownRailRow {
  id: string;
  label: string;
  count: number;
}

interface BreakdownRailProps {
  title: string;
  rows: readonly BreakdownRailRow[];
}

const pipelineToneStyle = {
  [PIPELINE_TONE.READY]: "border-ink bg-ink text-cream",
  [PIPELINE_TONE.WAITING]: "border-[#b49b62] bg-[#b49b62]/10 text-[#7a5d1f]",
  [PIPELINE_TONE.OUTSIDE]: "border-line bg-cream text-steel",
  [PIPELINE_TONE.BLOCKED]: "border-orange bg-orange/10 text-orange-dark",
} as const satisfies Record<PipelineTone, string>;

export function CatalogQualityOverview({
  locale,
  copy,
  snapshot,
}: CatalogQualityOverviewProps) {
  const gateLabel = getGateLabel(copy, snapshot.gateStatus);
  const pipelineStages = buildPipelineStages(copy, gateLabel);

  return (
    <div className="site-grid min-h-[calc(100vh-6.5rem)] overflow-hidden">
      <section className="border-b border-line bg-paper/90">
        <div className="mx-auto grid max-w-[1800px] gap-8 px-4 py-10 sm:px-6 sm:py-14 lg:grid-cols-[minmax(0,1.2fr)_minmax(19rem,0.8fr)] lg:px-8 xl:px-10">
          <div className="min-w-0">
            <p className="font-mono text-[0.58rem] font-bold uppercase tracking-[0.16em] text-orange">{copy.page.eyebrow}</p>
            <h1 className="mt-5 max-w-5xl break-words font-display text-[clamp(3.5rem,8vw,7.8rem)] font-semibold uppercase leading-[0.78] tracking-[-0.055em]">
              {copy.page.title}
            </h1>
            <p className="mt-7 max-w-3xl text-sm leading-7 text-steel sm:text-base sm:leading-8">{copy.page.intro}</p>
            <div className="mt-7 flex flex-col gap-3 min-[420px]:flex-row">
              <Link href={localePath(locale, "/backoffice")} className="inline-flex min-h-11 items-center justify-center gap-2 border border-ink px-5 text-[0.62rem] font-extrabold uppercase tracking-[0.1em] text-ink hover:bg-ink hover:text-cream">
                <ArrowLeft size={15} aria-hidden="true" />{copy.page.backToOverview}
              </Link>
              <Link href={localePath(locale, "/catalog")} className="inline-flex min-h-11 items-center justify-center gap-2 border border-orange bg-orange px-5 text-[0.62rem] font-extrabold uppercase tracking-[0.1em] text-white hover:bg-orange-dark">
                {copy.page.openCatalog}<ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <aside className="flex min-w-0 flex-col justify-end border-l-2 border-orange pl-5 sm:pl-7" aria-label={copy.page.readOnlyTitle}>
            <span className="font-mono text-[0.58rem] font-bold uppercase tracking-[0.16em] text-orange">{copy.page.readOnlyTitle}</span>
            <strong className="mt-4 break-all font-mono text-[0.68rem] uppercase tracking-[0.1em]">{snapshot.snapshotKey}</strong>
            <p className="mt-5 text-sm leading-7 text-steel">{copy.page.readOnlyText}</p>
          </aside>
        </div>
      </section>

      <section className="border-b border-white/10 bg-[#171c1f] text-cream">
        <div className="mx-auto grid max-w-[1800px] lg:grid-cols-[minmax(0,1.15fr)_minmax(20rem,0.85fr)]">
          <div className="relative min-w-0 overflow-hidden border-b border-white/10 px-4 py-10 sm:px-6 sm:py-14 lg:border-b-0 lg:border-r lg:px-8 xl:px-10">
            <div className="absolute inset-0 opacity-15 [background-image:linear-gradient(to_right,currentColor_1px,transparent_1px),linear-gradient(to_bottom,currentColor_1px,transparent_1px)] [background-size:44px_44px]" aria-hidden="true" />
            <div className="relative">
              <p className="font-mono text-[0.58rem] font-bold uppercase tracking-[0.16em] text-orange-bright">{copy.gate.eyebrow}</p>
              <div className="mt-7 grid gap-6 sm:grid-cols-[auto_minmax(0,1fr)] sm:items-end">
                <strong className="font-display text-[clamp(7rem,18vw,13rem)] font-semibold leading-[0.68] tracking-[-0.075em] text-orange-bright">{snapshot.blockedRows}</strong>
                <div className="min-w-0 border-l border-white/15 pl-5">
                  <h2 className="font-display text-[clamp(2.8rem,6vw,5.2rem)] font-semibold uppercase leading-[0.82] tracking-[-0.045em]">{copy.gate.title}</h2>
                  <span className="mt-5 inline-flex min-h-8 items-center gap-2 border border-orange-bright/55 bg-orange-bright/10 px-3 font-mono text-[0.56rem] font-bold uppercase tracking-[0.11em] text-orange-bright">
                    <Ban size={14} aria-hidden="true" />{gateLabel}
                  </span>
                </div>
              </div>
              <p className="mt-8 max-w-3xl text-sm leading-7 text-cream/55">{copy.gate.gateExplanation}</p>
            </div>
          </div>

          <div className="grid min-w-0 grid-cols-2 border-l border-t border-white/10 sm:grid-cols-3 lg:grid-cols-2 lg:border-l-0 lg:border-t-0 xl:grid-cols-3">
            <GateMetric value={snapshot.totalRows} label={copy.gate.totalRows} />
            <GateMetric value={snapshot.blockedRows} label={copy.gate.blockedRows} accent />
            <GateMetric value={snapshot.publishableRows} label={copy.gate.publishableRows} />
            <GateMetric value={snapshot.manufacturerCount} label={copy.gate.manufacturers} />
            <GateMetric value={snapshot.departmentCount} label={copy.gate.departments} />
            <GateMetric value={snapshot.categoryCount} label={copy.gate.categories} />
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-cream">
        <div className="mx-auto max-w-[1800px] px-4 py-12 sm:px-6 sm:py-16 lg:px-8 xl:px-10">
          <SectionHeading eyebrow={copy.pipeline.eyebrow} title={copy.pipeline.title} intro={copy.pipeline.intro} />
          <ol className="mt-9 grid border-l border-t border-line md:grid-cols-2 xl:grid-cols-4">
            {pipelineStages.map((stage) => (
              <li key={stage.code} className="relative min-h-64 border-b border-r border-line bg-paper p-5 sm:p-6">
                <span className="font-display text-5xl font-semibold text-orange">{stage.code}</span>
                <h3 className="mt-7 font-display text-2xl uppercase leading-[0.92]">{stage.title}</h3>
                <p className="mt-4 text-sm leading-6 text-steel">{stage.text}</p>
                <span className={`mt-6 inline-flex min-h-8 items-center gap-2 border px-2.5 font-mono text-[0.54rem] font-bold uppercase tracking-[0.1em] ${pipelineToneStyle[stage.tone]}`}>
                  <span className="size-1.5 rounded-full bg-current" aria-hidden="true" />{stage.status}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-b border-line bg-paper">
        <div className="mx-auto max-w-[1800px] px-4 py-12 sm:px-6 sm:py-16 lg:px-8 xl:px-10">
          <SectionHeading eyebrow={copy.breakdown.eyebrow} title={copy.breakdown.title} intro={copy.breakdown.intro} />

          <div className="mt-9 grid border border-line xl:grid-cols-[minmax(0,1fr)_22rem]">
            <div className="min-w-0">
              <div className="hidden md:block">
                <table className="w-full border-collapse text-left">
                  <caption className="sr-only">{copy.breakdown.title}</caption>
                  <thead className="border-b border-line bg-cream font-mono text-[0.56rem] uppercase tracking-[0.11em] text-steel">
                    <tr>
                      <th scope="col" className="px-5 py-4 font-bold">{copy.breakdown.category}</th>
                      <th scope="col" className="px-5 py-4 font-bold">{copy.breakdown.department}</th>
                      <th scope="col" className="px-5 py-4 text-right font-bold">{copy.breakdown.previewRows}</th>
                      <th scope="col" className="px-5 py-4 font-bold">{copy.breakdown.publicationStatus}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {snapshot.categories.map((category) => (
                      <tr key={category.id} className="border-b border-line last:border-b-0">
                        <th scope="row" className="px-5 py-5 font-display text-xl uppercase">{localized(locale, category.labelRu, category.labelUzLatn)}</th>
                        <td className="px-5 py-5 text-sm text-steel">{localized(locale, category.departmentNameRu, category.departmentNameUzLatn)}</td>
                        <td className="px-5 py-5 text-right font-mono text-sm font-bold">{category.count}</td>
                        <td className="px-5 py-5"><BlockedStatus label={copy.breakdown.blocked} count={category.blockedCount} /></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <ol className="divide-y divide-line md:hidden">
                {snapshot.categories.map((category, index) => (
                  <li key={category.id} className="grid gap-4 p-5">
                    <div className="flex items-start justify-between gap-4">
                      <span className="font-mono text-[0.56rem] font-bold tracking-[0.12em] text-orange">{String(index + 1).padStart(2, "0")}</span>
                      <BlockedStatus label={copy.breakdown.blocked} count={category.blockedCount} />
                    </div>
                    <div>
                      <h3 className="font-display text-2xl uppercase">{localized(locale, category.labelRu, category.labelUzLatn)}</h3>
                      <p className="mt-2 text-xs leading-5 text-steel">{copy.breakdown.department}: {localized(locale, category.departmentNameRu, category.departmentNameUzLatn)}</p>
                    </div>
                    <div className="flex items-center justify-between border-t border-line pt-3 font-mono text-[0.56rem] uppercase tracking-[0.1em] text-steel">
                      <span>{copy.breakdown.previewRows}</span><strong className="text-base text-ink">{category.count}</strong>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <aside className="min-w-0 border-t border-line bg-cream xl:border-l xl:border-t-0">
              <BreakdownRail title={copy.breakdown.manufacturersTitle} rows={snapshot.manufacturers.map((row) => ({ id: row.id, label: row.label, count: row.count }))} />
              <BreakdownRail title={copy.breakdown.departmentsTitle} rows={snapshot.departments.map((row) => ({ id: row.id, label: localized(locale, row.labelRu, row.labelUzLatn), count: row.count }))} />
            </aside>
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-cream">
        <div className="mx-auto max-w-[1800px] px-4 py-12 sm:px-6 sm:py-16 lg:px-8 xl:px-10">
          <SectionHeading eyebrow={copy.references.eyebrow} title={copy.references.title} intro={copy.references.intro} />
          <ul className="mt-9 grid border-l border-t border-line md:grid-cols-2 xl:grid-cols-4">
            {snapshot.references.map((reference) => (
              <li key={reference.id} className="relative min-h-64 min-w-0 border-b border-r border-line bg-paper p-5 sm:p-6">
                <span className="font-mono text-[0.54rem] font-bold uppercase tracking-[0.12em] text-orange">{reference.brand}</span>
                <h3 className="mt-5 break-all font-display text-3xl uppercase leading-[0.9]">{reference.model}</h3>
                <p className="mt-4 text-xs leading-5 text-steel">{localized(locale, reference.categoryNameRu, reference.categoryNameUzLatn)} · {localized(locale, reference.departmentNameRu, reference.departmentNameUzLatn)}</p>
                <dl className="mt-7 grid gap-3 border-t border-line pt-4">
                  <div>
                    <dt className="font-mono text-[0.5rem] uppercase tracking-[0.11em] text-steel">{copy.references.safeReference}</dt>
                    <dd className="mt-1 break-all font-mono text-[0.6rem] font-bold">{reference.id}</dd>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <dt className="font-mono text-[0.5rem] uppercase tracking-[0.11em] text-steel">{copy.breakdown.publicationStatus}</dt>
                    <dd className="text-[0.58rem] font-bold uppercase tracking-[0.08em] text-orange">{copy.references.status}</dd>
                  </div>
                </dl>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-orange text-white">
        <div className="mx-auto grid max-w-[1800px] lg:grid-cols-[0.72fr_1.28fr]">
          <div className="border-b border-white/20 px-4 py-12 sm:px-6 sm:py-16 lg:border-b-0 lg:border-r lg:px-8 xl:px-10">
            <p className="font-mono text-[0.58rem] font-bold uppercase tracking-[0.16em] text-white/90">{copy.actions.eyebrow}</p>
            <h2 className="mt-5 font-display text-[clamp(3rem,7vw,6rem)] font-semibold uppercase leading-[0.82] tracking-[-0.05em]">{copy.actions.title}</h2>
            <p className="mt-6 max-w-xl text-sm leading-7 text-white/90">{copy.actions.intro}</p>
          </div>
          <ol className="grid border-l border-t border-white/20 sm:grid-cols-3 lg:border-l-0 lg:border-t-0">
            {buildActions(copy).map((action) => (
              <li key={action.code} className="relative min-h-64 border-b border-r border-white/20 p-5 sm:p-6 lg:border-b-0">
                <span className="font-display text-5xl font-semibold text-white/65">{action.code}</span>
                <h3 className="mt-8 font-display text-2xl uppercase leading-[0.92]">{action.title}</h3>
                <p className="mt-4 text-sm leading-6 text-white/90">{action.text}</p>
                <span className="absolute bottom-5 right-5 size-3 border border-white/60" aria-hidden="true" />
              </li>
            ))}
          </ol>
        </div>
      </section>
    </div>
  );
}

function GateMetric({ value, label, accent = false }: GateMetricProps) {
  return (
    <div className="min-h-36 border-b border-r border-white/10 p-5 sm:p-6">
      <strong className={`font-display text-5xl font-semibold ${accent ? "text-orange-bright" : "text-cream"}`}>{value}</strong>
      <span className="mt-4 block font-mono text-[0.54rem] font-bold uppercase leading-5 tracking-[0.11em] text-cream/55">{label}</span>
    </div>
  );
}

function SectionHeading({ eyebrow, title, intro }: SectionHeadingProps) {
  return (
    <div className="grid gap-6 border-b border-line pb-8 lg:grid-cols-[minmax(0,1fr)_minmax(19rem,0.72fr)] lg:items-end">
      <div>
        <p className="font-mono text-[0.58rem] font-bold uppercase tracking-[0.16em] text-orange">{eyebrow}</p>
        <h2 className="mt-4 font-display text-[clamp(2.8rem,6vw,5.6rem)] font-semibold uppercase leading-[0.84] tracking-[-0.045em]">{title}</h2>
      </div>
      <p className="text-sm leading-7 text-steel">{intro}</p>
    </div>
  );
}

function BlockedStatus({ label, count }: BlockedStatusProps) {
  return (
    <span className="inline-flex min-h-8 items-center gap-2 border border-orange/40 bg-orange/10 px-2.5 font-mono text-[0.54rem] font-bold uppercase tracking-[0.08em] text-orange-dark">
      <Ban size={13} aria-hidden="true" />{label} · {count}
    </span>
  );
}

function BreakdownRail({ title, rows }: BreakdownRailProps) {
  return (
    <section className="border-b border-line p-5 last:border-b-0 sm:p-6">
      <h3 className="font-display text-2xl uppercase">{title}</h3>
      <dl className="mt-5 divide-y divide-line border-t border-line">
        {rows.map((row) => (
          <div key={row.id} className="flex min-h-14 items-center justify-between gap-4 py-3">
            <dt className="text-sm font-semibold">{row.label}</dt>
            <dd className="font-display text-2xl text-orange">{row.count}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function buildPipelineStages(copy: CatalogQualityCopy, gateLabel: string): readonly PipelineStage[] {
  return [
    { code: "01", title: copy.pipeline.snapshotTitle, text: copy.pipeline.snapshotText, status: copy.pipeline.snapshotStatus, tone: PIPELINE_TONE.READY },
    { code: "02", title: copy.pipeline.reviewTitle, text: copy.pipeline.reviewText, status: copy.pipeline.reviewStatus, tone: PIPELINE_TONE.WAITING },
    { code: "03", title: copy.pipeline.evidenceTitle, text: copy.pipeline.evidenceText, status: copy.pipeline.evidenceStatus, tone: PIPELINE_TONE.OUTSIDE },
    { code: "04", title: copy.pipeline.publicationTitle, text: copy.pipeline.publicationText, status: gateLabel, tone: PIPELINE_TONE.BLOCKED },
  ];
}

function buildActions(copy: CatalogQualityCopy) {
  return [
    { code: "01", title: copy.actions.firstTitle, text: copy.actions.firstText },
    { code: "02", title: copy.actions.secondTitle, text: copy.actions.secondText },
    { code: "03", title: copy.actions.thirdTitle, text: copy.actions.thirdText },
  ] as const;
}

function getGateLabel(copy: CatalogQualityCopy, status: CatalogQualityGateStatus): string {
  const statusLabel = {
    [CATALOG_QUALITY_GATE_STATUS.BLOCKED]: copy.gate.blockedStatus,
    [CATALOG_QUALITY_GATE_STATUS.REVIEW_REQUIRED]: copy.gate.reviewStatus,
  } as const satisfies Record<CatalogQualityGateStatus, string>;
  return statusLabel[status];
}

function localized(locale: Locale, russian: string, uzbekLatin: string): string {
  return locale === localeCode.ru ? russian : uzbekLatin;
}
