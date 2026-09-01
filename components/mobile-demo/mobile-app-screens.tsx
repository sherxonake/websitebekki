import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  Check,
  CircleDot,
  Headphones,
  MapPinned,
  PackageCheck,
  Sparkles,
  Trash2,
} from "lucide-react";
import { MobileProductVisual } from "@/components/mobile-demo/mobile-product-visual";
import { useDemoLeads } from "@/lib/demo-leads/use-demo-leads";
import {
  DEMO_LEAD_STATUS,
  type DemoLeadStatus,
} from "@/lib/demo-leads/types";
import {
  MOBILE_AUDIENCE,
  MOBILE_PRODUCT_GROUP,
  type MobileAudience,
  type MobileDemoCopy,
  type MobileProductGroup,
  type MobileSafeProductDto,
} from "@/lib/mobile-demo/types";

interface HomeScreenProps {
  copy: MobileDemoCopy;
  products: readonly MobileSafeProductDto[];
  totalProducts: number;
  selectionCount: number;
  onCatalogOpen: () => void;
  onProductOpen: (productId: string) => void;
  onSelectionOpen: () => void;
}

interface CatalogScreenProps {
  copy: MobileDemoCopy;
  products: readonly MobileSafeProductDto[];
  activeGroup: MobileProductGroup;
  onBack: () => void;
  onGroupChange: (group: MobileProductGroup) => void;
  onProductOpen: (productId: string) => void;
}

interface ProductScreenProps {
  copy: MobileDemoCopy;
  product: MobileSafeProductDto;
  isSelected: boolean;
  onBack: () => void;
  onAdd: (productId: string) => void;
  onSelectionOpen: () => void;
}

interface SelectionScreenProps {
  copy: MobileDemoCopy;
  products: readonly MobileSafeProductDto[];
  onCatalogOpen: () => void;
  onProductOpen: (productId: string) => void;
  onRemove: (productId: string) => void;
  onRequestOpen: () => void;
}

interface RequestScreenProps {
  copy: MobileDemoCopy;
  products: readonly MobileSafeProductDto[];
  audience: MobileAudience;
  errorMessage: string | null;
  onAudienceChange: (audience: MobileAudience) => void;
  onBack: () => void;
  onRequestConfirm: () => void;
}

interface StatusScreenProps {
  copy: MobileDemoCopy;
  leadId: string | null;
  onCatalogOpen: () => void;
}

interface ProductCardButtonProps {
  copy: MobileDemoCopy;
  product: MobileSafeProductDto;
  onOpen: (productId: string) => void;
}

const catalogGroups = Object.values(MOBILE_PRODUCT_GROUP);
const cleaningCategoryIds = new Set([
  "cat-home-vacuums",
  "cat-professional-cleaning",
  "cat-floor-care",
  "cat-pressure-washers",
  "cat-cleaning-accessories",
  "cat-cleaning-chemicals",
]);
const demoLeadStatusOrder: readonly DemoLeadStatus[] = [
  DEMO_LEAD_STATUS.NEW,
  DEMO_LEAD_STATUS.CONTACT,
  DEMO_LEAD_STATUS.REQUEST_CONFIRMATION,
  DEMO_LEAD_STATUS.AVAILABILITY_CHECK,
  DEMO_LEAD_STATUS.DELIVERY_ALIGNMENT,
  DEMO_LEAD_STATUS.COMPLETE,
];

export function HomeScreen({
  copy,
  products,
  totalProducts,
  selectionCount,
  onCatalogOpen,
  onProductOpen,
  onSelectionOpen,
}: HomeScreenProps) {
  const featuredProducts = products.slice(0, 2);

  return (
    <div className="pb-6">
      <section className="relative overflow-hidden bg-orange px-5 pb-7 pt-6 text-white">
        <div className="absolute -right-14 -top-12 size-48 rounded-full border border-white/25" />
        <div className="absolute -right-5 top-2 size-28 rounded-full border border-dashed border-white/30" />
        <p className="relative font-mono text-[0.625rem] font-bold uppercase tracking-[0.14em] text-white">
          {copy.home.eyebrow}
        </p>
        <h1
          data-mobile-screen-heading
          tabIndex={-1}
          className="relative mt-4 max-w-[20rem] font-display text-[3rem] font-semibold uppercase leading-[0.86] tracking-[-0.045em] outline-none"
        >
          {copy.home.title}
          <span className="mt-2 block text-ink">{copy.home.titleAccent}</span>
        </h1>
        <p className="relative mt-5 max-w-[20rem] text-sm font-semibold leading-6 text-white">
          {copy.home.intro}
        </p>
        <div className="relative mt-6 flex gap-2">
          <button
            type="button"
            onClick={onCatalogOpen}
            className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 bg-ink px-4 text-[0.6875rem] font-extrabold uppercase tracking-[0.08em] text-cream transition-transform focus-visible:outline-white active:scale-[0.98]"
          >
            {copy.home.primaryCta}
            <ArrowRight size={15} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={onSelectionOpen}
            className="relative grid min-h-12 min-w-12 place-items-center border border-white/70 bg-white/10 focus-visible:outline-white"
            aria-label={`${copy.home.secondaryCta}: ${selectionCount}`}
          >
            <PackageCheck size={19} aria-hidden="true" />
            <span className="absolute -right-1 -top-1 grid size-5 place-items-center rounded-full bg-ink font-mono text-[0.625rem] font-bold">
              {selectionCount}
            </span>
          </button>
        </div>
      </section>

      <section className="px-4 pt-5" aria-labelledby="mobile-featured-title">
        <div className="flex items-end justify-between gap-3">
          <div>
            <h2 id="mobile-featured-title" className="font-display text-2xl font-semibold uppercase">
              {copy.home.featuredTitle}
            </h2>
            <p className="mt-1 text-xs font-semibold leading-5 text-steel">
              {copy.home.featuredNote}
            </p>
          </div>
          <div className="max-w-28 text-right">
            <strong className="block font-display text-3xl font-semibold text-orange">
              {totalProducts}
            </strong>
            <span className="mt-1 block text-[0.625rem] font-semibold leading-4 text-steel">
              {copy.home.sourceTotalLabel}
            </span>
          </div>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-3">
          {featuredProducts.map((product) => (
            <ProductCardButton
              key={product.id}
              copy={copy}
              product={product}
              onOpen={onProductOpen}
            />
          ))}
        </div>
      </section>

      <section className="grid grid-cols-2 gap-3 px-4 pt-5">
        <article className="min-h-32 bg-ink p-4 text-cream">
          <MapPinned size={20} className="text-orange-bright" aria-hidden="true" />
          <h2 className="mt-5 font-display text-xl uppercase leading-none">
            {copy.home.coverageTitle}
          </h2>
          <p className="mt-2 text-xs leading-5 text-cream/80">
            {copy.home.coverageText}
          </p>
        </article>
        <article className="min-h-32 border border-line bg-paper p-4">
          <Headphones size={20} className="text-orange" aria-hidden="true" />
          <h2 className="mt-5 font-display text-xl uppercase leading-none">
            {copy.home.serviceTitle}
          </h2>
          <p className="mt-2 text-xs leading-5 text-steel">
            {copy.home.serviceText}
          </p>
        </article>
      </section>

      <section className="mx-4 mt-5 grid grid-cols-[auto_1fr_auto] items-center gap-3 border border-ink bg-[#e2e6df] p-4">
        <div className="grid size-11 place-items-center rounded-full bg-orange text-white">
          <Sparkles size={19} aria-hidden="true" />
        </div>
        <div>
          <h2 className="font-display text-xl uppercase leading-none">
            {copy.home.sportTitle}
          </h2>
          <p className="mt-1 text-xs leading-5 text-steel">
            {copy.home.sportText}
          </p>
        </div>
        <div className="text-right">
          <span className="block font-mono text-[0.625rem] font-bold uppercase tracking-[0.08em] text-orange">
            {copy.home.comingSoon}
          </span>
          <span className="mt-1 block font-mono text-[0.625rem] leading-4 text-steel">
            {copy.home.skuZero}
          </span>
        </div>
      </section>
    </div>
  );
}

export function CatalogScreen({
  copy,
  products,
  activeGroup,
  onBack,
  onGroupChange,
  onProductOpen,
}: CatalogScreenProps) {
  const visibleProducts = products.filter((product) =>
    isProductInGroup(product, activeGroup),
  );

  return (
    <div className="px-4 pb-6 pt-4">
      <ScreenHeader
        eyebrow={copy.catalog.eyebrow}
        title={copy.catalog.title}
        intro={copy.catalog.intro}
        backLabel={copy.common.back}
        onBack={onBack}
      />
      <div
        className="mt-5 grid grid-cols-3 border border-line bg-paper p-1"
        role="group"
        aria-label={copy.catalog.filterLabel}
      >
        {catalogGroups.map((group) => {
          const isActive = group === activeGroup;
          return (
            <button
              key={group}
              type="button"
              onClick={() => onGroupChange(group)}
              aria-pressed={isActive}
              className={`min-h-11 px-2 font-display text-[0.72rem] uppercase transition-colors ${getSegmentStyle(isActive)}`}
            >
              {copy.catalog.filters[group]}
            </button>
          );
        })}
      </div>
      <p className="mt-4 font-mono text-[0.625rem] font-bold uppercase tracking-[0.1em] text-steel">
        {visibleProducts.length} {copy.catalog.resultLabel}
      </p>
      <div className="mt-3 grid grid-cols-2 gap-3">
        {visibleProducts.map((product) => (
          <ProductCardButton
            key={product.id}
            copy={copy}
            product={product}
            onOpen={onProductOpen}
          />
        ))}
      </div>
    </div>
  );
}

export function ProductScreen({
  copy,
  product,
  isSelected,
  onBack,
  onAdd,
  onSelectionOpen,
}: ProductScreenProps) {
  return (
    <div className="pb-6">
      <div className="px-4 pt-4">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex min-h-11 items-center gap-2 font-mono text-[0.6875rem] font-bold uppercase tracking-[0.09em]"
        >
          <ArrowLeft size={16} aria-hidden="true" />
          {copy.common.back}
        </button>
      </div>
      <div className="mx-4 mt-2 overflow-hidden border border-line">
        <MobileProductVisual product={product} />
      </div>
      <section className="px-4 pt-5">
        <p className="font-mono text-[0.625rem] font-bold uppercase tracking-[0.13em] text-orange">
          {copy.product.eyebrow}
        </p>
        <p className="mt-3 font-display text-xl uppercase text-steel">{product.brand}</p>
        <h1
          data-mobile-screen-heading
          tabIndex={-1}
          className="mt-1 break-words font-display text-[2.65rem] font-semibold uppercase leading-[0.86] tracking-[-0.04em] outline-none [overflow-wrap:anywhere]"
        >
          {product.model}
        </h1>
        <dl className="mt-5 grid grid-cols-2 border-l border-t border-line text-xs">
          <div className="border-b border-r border-line p-3">
            <dt className="font-mono text-[0.625rem] font-bold uppercase tracking-[0.08em] text-steel">
              {copy.product.modelLabel}
            </dt>
            <dd className="mt-2 break-words font-semibold [overflow-wrap:anywhere]">{product.model}</dd>
          </div>
          <div className="border-b border-r border-line p-3">
            <dt className="font-mono text-[0.625rem] font-bold uppercase tracking-[0.08em] text-steel">
              {copy.product.categoryLabel}
            </dt>
            <dd className="mt-2 font-semibold">{product.categoryName}</dd>
          </div>
        </dl>
        <div className="mt-4 border-l-2 border-orange bg-orange/5 p-4">
          <h2 className="font-display text-lg uppercase">{copy.product.commercialTitle}</h2>
          <strong className="mt-2 block text-xs text-orange">
            {copy.common.priceAvailabilityPending}
          </strong>
          <p className="mt-2 text-xs leading-5 text-steel">
            {copy.product.commercialText}
          </p>
        </div>
        <button
          type="button"
          onClick={() => onAdd(product.id)}
          disabled={isSelected}
          aria-pressed={isSelected}
          className="mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 bg-orange px-4 text-[0.6875rem] font-extrabold uppercase tracking-[0.08em] text-white transition-colors hover:bg-orange-dark disabled:cursor-default disabled:bg-ink disabled:text-cream"
        >
          {isSelected ? copy.common.added : copy.product.selectionCta}
          {isSelected ? <Check size={16} aria-hidden="true" /> : <ArrowRight size={16} aria-hidden="true" />}
        </button>
        {isSelected ? (
          <button
            type="button"
            onClick={onSelectionOpen}
            className="mt-2 inline-flex min-h-11 w-full items-center justify-center border border-ink px-4 text-[0.6875rem] font-extrabold uppercase tracking-[0.08em]"
          >
            {copy.product.openSelection}
          </button>
        ) : null}
      </section>
    </div>
  );
}

export function SelectionScreen({
  copy,
  products,
  onCatalogOpen,
  onProductOpen,
  onRemove,
  onRequestOpen,
}: SelectionScreenProps) {
  return (
    <div className="px-4 pb-6 pt-4">
      <ScreenHeading
        eyebrow={copy.selection.eyebrow}
        title={copy.selection.title}
        intro={copy.selection.intro}
      />
      {products.length === 0 ? (
        <div className="mt-7 border border-line bg-paper p-6 text-center">
          <div className="mx-auto grid size-16 place-items-center rounded-full bg-ink text-cream">
            <PackageCheck size={28} strokeWidth={1.3} aria-hidden="true" />
          </div>
          <h2 className="mt-5 font-display text-2xl uppercase">{copy.selection.emptyTitle}</h2>
          <p className="mt-2 text-xs leading-5 text-steel">{copy.selection.emptyText}</p>
          <button
            type="button"
            onClick={onCatalogOpen}
            className="mt-5 min-h-12 w-full bg-orange px-4 text-[0.6875rem] font-extrabold uppercase tracking-[0.08em] text-white"
          >
            {copy.selection.emptyCta}
          </button>
        </div>
      ) : (
        <>
          <div className="mt-5 space-y-3">
            {products.map((product) => (
              <article key={product.id} className="grid grid-cols-[6.5rem_minmax(0,1fr)_2.75rem] overflow-hidden border border-line bg-paper">
                <button
                  type="button"
                  onClick={() => onProductOpen(product.id)}
                  className="min-h-28 text-left"
                  aria-label={`${copy.common.open}: ${product.brand} ${product.model}`}
                >
                  <MobileProductVisual product={product} compact />
                </button>
                <button
                  type="button"
                  onClick={() => onProductOpen(product.id)}
                  className="min-h-28 min-w-0 px-3 py-3 text-left"
                >
                  <span className="block font-display text-lg uppercase text-steel">{product.brand}</span>
                  <strong className="mt-1 block break-words font-display text-xl uppercase leading-none [overflow-wrap:anywhere]">
                    {product.model}
                  </strong>
                  <span className="mt-2 block text-[0.6875rem] leading-5 text-steel">
                    {copy.common.priceAvailabilityPending}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => onRemove(product.id)}
                  className="grid min-h-11 place-items-center border-l border-line text-steel transition-colors hover:bg-ink hover:text-cream"
                  aria-label={`${copy.common.remove}: ${product.brand} ${product.model}`}
                >
                  <Trash2 size={16} aria-hidden="true" />
                </button>
              </article>
            ))}
          </div>
          <div className="mt-4 border-l-2 border-orange bg-orange/5 p-4 text-xs font-semibold leading-5 text-steel">
            {copy.selection.localOnly}
          </div>
          <button
            type="button"
            onClick={onRequestOpen}
            className="mt-4 inline-flex min-h-12 w-full items-center justify-center gap-2 bg-orange px-4 text-[0.6875rem] font-extrabold uppercase tracking-[0.08em] text-white"
          >
            {copy.selection.requestCta}
            <ArrowRight size={16} aria-hidden="true" />
          </button>
        </>
      )}
    </div>
  );
}

export function RequestScreen({
  copy,
  products,
  audience,
  errorMessage,
  onAudienceChange,
  onBack,
  onRequestConfirm,
}: RequestScreenProps) {
  return (
    <div className="px-4 pb-6 pt-4">
      <ScreenHeader
        eyebrow={copy.request.eyebrow}
        title={copy.request.title}
        intro={copy.request.intro}
        backLabel={copy.common.back}
        onBack={onBack}
      />
      <section className="mt-5 border border-line bg-paper p-4">
        <h2 className="font-mono text-[0.625rem] font-bold uppercase tracking-[0.11em] text-steel">
          {copy.request.audienceLabel}
        </h2>
        <div className="mt-3 grid grid-cols-2 border border-line p-1" role="group" aria-label={copy.request.audienceLabel}>
          {Object.values(MOBILE_AUDIENCE).map((audienceId) => {
            const isActive = audienceId === audience;
            const label = audienceId === MOBILE_AUDIENCE.HOME
              ? copy.request.audienceHome
              : copy.request.audienceBusiness;

            return (
              <button
                key={audienceId}
                type="button"
                onClick={() => onAudienceChange(audienceId)}
                aria-pressed={isActive}
                className={`min-h-11 px-3 font-display text-sm uppercase ${getSegmentStyle(isActive)}`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </section>

      <section className="mt-3 border border-line bg-paper">
        <div className="flex items-center justify-between gap-3 border-b border-line p-4">
          <span className="font-display text-lg uppercase">{copy.selection.title}</span>
          <strong className="font-display text-2xl text-orange">{products.length}</strong>
        </div>
        <dl>
          <RequestFact label={copy.request.contactLabel} value={copy.request.contactValue} />
          <RequestFact label={copy.request.regionLabel} value={copy.request.regionValue} />
          <RequestFact label={copy.request.commercialLabel} value={copy.request.commercialValue} />
        </dl>
      </section>

      <div className="mt-4 border border-orange/30 bg-orange/5 p-4">
        <div className="flex items-start gap-3">
          <BadgeCheck className="mt-0.5 shrink-0 text-orange" size={18} aria-hidden="true" />
          <p className="text-xs font-semibold leading-5 text-steel">
            {copy.request.submitNotice}
          </p>
        </div>
      </div>
      <button
        type="button"
        onClick={onRequestConfirm}
        className="mt-4 inline-flex min-h-12 w-full items-center justify-center gap-2 bg-orange px-4 text-[0.6875rem] font-extrabold uppercase tracking-[0.08em] text-white"
      >
        {copy.request.cta}
        <ArrowRight size={16} aria-hidden="true" />
      </button>
      {errorMessage ? (
        <p
          className="mt-3 border border-red-700/30 bg-red-700/5 p-4 text-xs font-semibold leading-5 text-red-800"
          role="alert"
        >
          {errorMessage}
        </p>
      ) : null}
    </div>
  );
}

export function StatusScreen({
  copy,
  leadId,
  onCatalogOpen,
}: StatusScreenProps) {
  const demoLeads = useDemoLeads();
  const lead = leadId
    ? demoLeads.find((candidate) => candidate.id === leadId) ?? null
    : null;
  const currentValue = lead
    ? copy.status.statusLabels[lead.currentStatus]
    : leadId
      ? copy.status.unavailableValue
      : copy.status.idleValue;
  const localIdValue = lead
    ? lead.id
    : leadId
      ? copy.status.localIdUnavailable
      : copy.status.localIdIdle;
  const activeStatusIndex = lead
    ? demoLeadStatusOrder.indexOf(lead.currentStatus)
    : -1;

  return (
    <div className="px-4 pb-6 pt-4">
      <ScreenHeading
        eyebrow={copy.status.eyebrow}
        title={copy.status.title}
        intro={copy.status.intro}
      />
      <section className="relative mt-6 overflow-hidden bg-ink p-5 text-cream">
        <div className="absolute -right-10 -top-12 size-40 rounded-full border border-cream/15" />
        <CircleDot className="relative text-orange-bright" size={25} aria-hidden="true" />
        <p className="relative mt-6 font-mono text-[0.625rem] font-bold uppercase tracking-[0.12em] text-cream/70">
          {copy.status.currentLabel}
        </p>
        <h2 className="relative mt-2 font-display text-3xl uppercase leading-[0.9]">
          {currentValue}
        </h2>
        <p className="relative mt-5 font-mono text-[0.625rem] font-bold uppercase tracking-[0.1em] text-cream/60">
          {copy.status.localIdLabel}
        </p>
        <p className="relative mt-1 break-all font-mono text-[0.6875rem] font-bold leading-5 text-orange-bright">
          {localIdValue}
        </p>
        <p className="relative mt-4 border-l-2 border-orange-bright pl-3 text-xs font-extrabold uppercase tracking-[0.05em] text-cream">
          {copy.status.notOrder}
        </p>
        <p className="relative mt-2 pl-[0.875rem] text-xs font-semibold leading-5 text-cream/80">
          {copy.status.paymentNotice}
        </p>
      </section>
      {lead || leadId ? (
        <div className="mt-3 border border-orange/30 bg-orange/5 p-4 text-xs font-semibold leading-5 text-steel">
          {lead ? copy.status.registryNotice : copy.status.unavailableNotice}
        </div>
      ) : null}
      <ol className="mt-5 border border-line bg-paper p-4">
        {demoLeadStatusOrder.map((status, index) => (
          <li key={status} className="grid grid-cols-[2.25rem_1fr] gap-3 pb-4 last:pb-0">
            <div className="relative flex justify-center">
              <span
                aria-current={index === activeStatusIndex ? "step" : undefined}
                className={`relative z-10 grid size-7 place-items-center rounded-full border font-mono text-[0.625rem] font-bold ${getStatusStepStyle(index, activeStatusIndex)}`}
              >
                {index + 1}
              </span>
              {index < demoLeadStatusOrder.length - 1 ? (
                <span className="absolute bottom-[-1rem] top-7 w-px bg-line" aria-hidden="true" />
              ) : null}
            </div>
            <div className="min-h-11 pt-1">
              <p className="text-xs font-bold leading-5">
                {copy.status.statusLabels[status]}
              </p>
              {status === DEMO_LEAD_STATUS.AVAILABILITY_CHECK ? (
                <span className="mt-1 block text-[0.6875rem] text-orange">
                  {copy.common.priceAvailabilityPending}
                </span>
              ) : null}
            </div>
          </li>
        ))}
      </ol>
      <button
        type="button"
        onClick={onCatalogOpen}
        className="mt-4 inline-flex min-h-12 w-full items-center justify-center gap-2 border border-ink px-4 text-[0.6875rem] font-extrabold uppercase tracking-[0.08em]"
      >
        {copy.status.restart}
        <ArrowRight size={16} aria-hidden="true" />
      </button>
    </div>
  );
}

function ProductCardButton({
  copy,
  product,
  onOpen,
}: ProductCardButtonProps) {
  return (
    <button
      type="button"
      onClick={() => onOpen(product.id)}
      className="group min-w-0 overflow-hidden border border-line bg-paper text-left transition-transform active:scale-[0.98]"
      aria-label={`${copy.common.open}: ${product.brand} ${product.model}`}
    >
      <MobileProductVisual product={product} compact />
      <span className="block p-3">
        <span className="block font-mono text-[0.625rem] font-bold uppercase tracking-[0.08em] text-orange">
          {product.categoryName}
        </span>
        <span className="mt-2 block font-display text-base uppercase text-steel">
          {product.brand}
        </span>
        <strong className="mt-0.5 block break-words font-display text-lg uppercase leading-none [overflow-wrap:anywhere]">
          {product.model}
        </strong>
        <span className="mt-3 flex items-end justify-between gap-2 border-t border-line pt-2">
          <span className="text-[0.6875rem] font-semibold leading-5 text-steel">
            {copy.common.priceAvailabilityPending}
          </span>
          <span className="inline-flex shrink-0 items-center gap-1 font-mono text-[0.625rem] font-bold uppercase tracking-[0.06em] text-orange">
            {copy.common.open}
            <ArrowRight size={13} aria-hidden="true" />
          </span>
        </span>
      </span>
    </button>
  );
}

function ScreenHeader({
  eyebrow,
  title,
  intro,
  backLabel,
  onBack,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  backLabel: string;
  onBack: () => void;
}) {
  return (
    <header>
      <button
        type="button"
        onClick={onBack}
        className="inline-flex min-h-11 items-center gap-2 font-mono text-[0.6875rem] font-bold uppercase tracking-[0.09em]"
      >
        <ArrowLeft size={16} aria-hidden="true" />
        {backLabel}
      </button>
      <ScreenHeading eyebrow={eyebrow} title={title} intro={intro} />
    </header>
  );
}

function ScreenHeading({
  eyebrow,
  title,
  intro,
}: {
  eyebrow: string;
  title: string;
  intro: string;
}) {
  return (
    <div>
      <p className="font-mono text-[0.625rem] font-bold uppercase tracking-[0.13em] text-orange">
        {eyebrow}
      </p>
      <h1
        data-mobile-screen-heading
        tabIndex={-1}
        className="mt-3 font-display text-[3.1rem] font-semibold uppercase leading-[0.8] tracking-[-0.045em] outline-none"
      >
        {title}
      </h1>
      <p className="mt-3 text-sm font-semibold leading-6 text-steel">{intro}</p>
    </div>
  );
}

function RequestFact({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid grid-cols-[1fr_1.1fr] gap-3 border-b border-line p-4 last:border-b-0">
      <dt className="font-mono text-[0.625rem] font-bold uppercase tracking-[0.08em] text-steel">
        {label}
      </dt>
      <dd className="text-right text-xs font-bold leading-5">{value}</dd>
    </div>
  );
}

function isProductInGroup(
  product: MobileSafeProductDto,
  group: MobileProductGroup,
): boolean {
  if (group === MOBILE_PRODUCT_GROUP.ALL) return true;
  const isCleaning = cleaningCategoryIds.has(product.categoryId);
  if (group === MOBILE_PRODUCT_GROUP.CLEANING) return isCleaning;
  return !isCleaning;
}

function getSegmentStyle(isActive: boolean): string {
  return isActive
    ? "bg-ink text-cream"
    : "bg-transparent text-steel hover:bg-cream hover:text-ink";
}

function getStatusStepStyle(index: number, activeIndex: number): string {
  if (index === activeIndex) return "border-orange bg-orange text-white";
  if (activeIndex >= 0 && index < activeIndex) {
    return "border-orange/50 bg-orange/10 text-orange-dark";
  }
  return "border-line bg-paper text-steel";
}
