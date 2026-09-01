"use client";

import {
  ChevronDown,
  ClipboardList,
  FileSearch,
  GitBranch,
  LibraryBig,
  Network,
  Search,
  Workflow,
} from "lucide-react";
import {
  Fragment,
  useCallback,
  useState,
  type ChangeEvent,
} from "react";
import {
  OPERATIONS_STATUS,
  PROCUREMENT_SUPPLIER_ID,
  PROCUREMENT_VIEW_MODE,
  type OperationsSharedCopy,
  type OperationsStatus,
  type ProcurementOperationsCopy,
  type ProcurementOrderDemo,
  type ProcurementOrderId,
  type ProcurementSupplierDemo,
  type ProcurementSupplierId,
  type ProcurementTimelineDemo,
  type ProcurementVerificationDemo,
  type ProcurementViewMode,
} from "@/lib/backoffice/operations-types";

interface ProcurementOperationsProps {
  copy: ProcurementOperationsCopy;
  shared: OperationsSharedCopy;
  suppliers: readonly Readonly<ProcurementSupplierDemo>[];
  orders: readonly Readonly<ProcurementOrderDemo>[];
  timeline: readonly Readonly<ProcurementTimelineDemo>[];
  verifications: readonly Readonly<ProcurementVerificationDemo>[];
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

const supplierButtonStyle = {
  active: "border-orange bg-white shadow-[7px_7px_0_rgba(197,58,8,0.11)]",
  inactive: "border-line bg-paper hover:border-orange hover:bg-white",
} as const;

const modeButtonStyle = {
  active: "border-ink bg-ink text-cream",
  inactive: "border-line bg-paper text-steel hover:border-ink hover:text-ink",
} as const;

const supplierIdSet = new Set<string>(Object.values(PROCUREMENT_SUPPLIER_ID));

export function ProcurementOperations({
  copy,
  shared,
  suppliers,
  orders,
  timeline,
  verifications,
}: ProcurementOperationsProps) {
  const [selectedSupplierId, setSelectedSupplierId] =
    useState<ProcurementSupplierId>(PROCUREMENT_SUPPLIER_ID.ALPHA);
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<ProcurementViewMode>(
    PROCUREMENT_VIEW_MODE.LIST,
  );
  const [expandedOrderId, setExpandedOrderId] =
    useState<ProcurementOrderId | null>(null);

  const selectedSupplier =
    suppliers.find((supplier) => supplier.id === selectedSupplierId) ?? suppliers[0];
  const normalizedQuery = searchQuery.trim().toLocaleLowerCase();
  const filteredOrders = orders.filter((order) => {
    const matchesSupplier = order.supplierId === selectedSupplierId;
    const matchesQuery =
      normalizedQuery.length === 0 ||
      order.reference.toLocaleLowerCase().includes(normalizedQuery);
    return matchesSupplier && matchesQuery;
  });
  const processOrder =
    filteredOrders.find((order) => order.id === expandedOrderId) ?? filteredOrders[0];
  const selectedSupplierLabel = selectedSupplier
    ? copy.suppliers[selectedSupplier.id].title
    : shared.noVerifiedData;
  const viewModeLabel =
    viewMode === PROCUREMENT_VIEW_MODE.LIST ? copy.listMode : copy.processMode;

  const handleSupplierSelect = useCallback((supplierId: ProcurementSupplierId) => {
    setSelectedSupplierId(supplierId);
    setExpandedOrderId(null);
  }, []);

  const handleSupplierChange = useCallback(
    (event: ChangeEvent<HTMLSelectElement>) => {
      const supplierId = event.target.value;
      if (isProcurementSupplierId(supplierId)) {
        handleSupplierSelect(supplierId);
      }
    },
    [handleSupplierSelect],
  );

  const handleSearchChange = useCallback((event: ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(event.target.value);
    setExpandedOrderId(null);
  }, []);

  const handleViewModeSelect = useCallback((nextMode: ProcurementViewMode) => {
    setViewMode(nextMode);
  }, []);

  const handleToggleOrder = useCallback((orderId: ProcurementOrderId) => {
    setExpandedOrderId((currentId) => (currentId === orderId ? null : orderId));
  }, []);

  return (
    <div className="site-grid min-h-screen overflow-hidden">
      <section className="border-b border-line bg-cream/90">
        <div className="mx-auto grid max-w-[1800px] gap-8 px-4 py-10 sm:px-6 sm:py-14 lg:grid-cols-[minmax(0,1.2fr)_minmax(18rem,0.8fr)] lg:px-8 lg:py-16 xl:px-10">
          <div className="min-w-0">
            <p className="font-mono text-[0.58rem] font-bold uppercase tracking-[0.16em] text-orange">
              {copy.eyebrow}
            </p>
            <h1 className="mt-5 max-w-5xl break-words font-display text-[clamp(3.8rem,9vw,8rem)] font-semibold uppercase leading-[0.8] tracking-[-0.055em]">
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
                status={OPERATIONS_STATUS.AWAITING_SOURCE}
              />
              <span className="font-mono text-[0.55rem] uppercase tracking-[0.1em] text-steel">
                {copy.environmentLabel}
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-paper">
        <div className="mx-auto max-w-[1800px] px-4 py-8 sm:px-6 lg:px-8 xl:px-10">
          <p className="font-mono text-[0.58rem] font-bold uppercase tracking-[0.16em] text-orange">
            {copy.sourceStripLabel}
          </p>
          <div className="mt-5 grid border-l border-t border-line md:grid-cols-3">
            <SourceStateCard
              icon={LibraryBig}
              label={copy.supplierRegisterLabel}
              status={OPERATIONS_STATUS.NOT_CONNECTED}
              shared={shared}
            />
            <SourceStateCard
              icon={ClipboardList}
              label={copy.purchaseOrdersLabel}
              status={OPERATIONS_STATUS.AWAITING_SOURCE}
              shared={shared}
            />
            <SourceStateCard
              icon={Network}
              label={copy.commercialTermsLabel}
              status={OPERATIONS_STATUS.AWAITING_VERIFICATION}
              shared={shared}
            />
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-cream">
        <div className="mx-auto grid max-w-[1800px] gap-6 px-4 py-10 sm:px-6 sm:py-14 lg:grid-cols-12 lg:px-8 xl:px-10">
          <aside className="min-w-0 border border-line bg-paper p-5 [container-type:inline-size] sm:p-6 lg:col-span-4">
            <p className="font-mono text-[0.58rem] font-bold uppercase tracking-[0.16em] text-orange">
              {copy.suppliersLabel}
            </p>
            <h2 className="mt-4 max-w-full break-normal font-display text-[clamp(1.5rem,14cqw,2.65rem)] font-semibold uppercase leading-[0.9] tracking-[-0.04em]">
              {copy.suppliersTitle}
            </h2>
            <p className="mt-4 text-sm leading-7 text-steel">{copy.suppliersText}</p>

            <label className="mt-7 grid gap-2 md:hidden">
              <span className="font-mono text-[0.55rem] font-bold uppercase tracking-[0.1em] text-steel">
                {copy.supplierSelectLabel}
              </span>
              <select
                value={selectedSupplierId}
                onChange={handleSupplierChange}
                className="min-h-12 w-full border border-line bg-cream px-3 text-sm font-semibold outline-none focus:border-orange"
              >
                {suppliers.map((supplier) => (
                  <option key={supplier.id} value={supplier.id}>
                    {copy.suppliers[supplier.id].title} · {supplier.reference}
                  </option>
                ))}
              </select>
            </label>

            <div className="mt-7 hidden gap-3 md:grid">
              {suppliers.map((supplier) => {
                const supplierCopy = copy.suppliers[supplier.id];
                const isActive = supplier.id === selectedSupplierId;
                const stateStyle = supplierButtonStyle[isActive ? "active" : "inactive"];

                return (
                  <button
                    key={supplier.id}
                    type="button"
                    onClick={() => handleSupplierSelect(supplier.id)}
                    aria-pressed={isActive}
                    className={`min-h-36 w-full border p-4 text-left transition-[border-color,background-color,box-shadow] ${stateStyle}`}
                  >
                    <span className="flex items-start justify-between gap-3">
                      <span className="break-all font-mono text-[0.52rem] uppercase tracking-[0.08em] text-steel">
                        {supplier.reference}
                      </span>
                      <GitBranch size={17} className="text-orange" aria-hidden="true" />
                    </span>
                    <strong className="mt-5 block font-display text-2xl uppercase leading-tight">
                      {supplierCopy.title}
                    </strong>
                    <span className="mt-2 block text-xs leading-6 text-steel">
                      {supplierCopy.note}
                    </span>
                  </button>
                );
              })}
            </div>

            {selectedSupplier ? (
              <div className="mt-5 border-t border-line pt-5">
                <span className="block break-all font-mono text-[0.55rem] uppercase tracking-[0.08em] text-steel">
                  {selectedSupplier.reference}
                </span>
                <div className="mt-3 flex flex-wrap gap-2">
                  <OperationsStatusBadge copy={shared} status={selectedSupplier.documentStatus} />
                  <OperationsStatusBadge copy={shared} status={selectedSupplier.connectionStatus} />
                </div>
              </div>
            ) : null}
          </aside>

          <div className="min-w-0 border border-line bg-paper p-5 sm:p-7 lg:col-span-8">
            <div className="grid gap-6 border-b border-line pb-6 xl:grid-cols-[minmax(0,1fr)_auto] xl:items-end">
              <div>
                <p className="font-mono text-[0.58rem] font-bold uppercase tracking-[0.16em] text-orange">
                  {copy.registerLabel}
                </p>
                <h2 className="mt-4 font-display text-[clamp(2.7rem,5vw,4.9rem)] font-semibold uppercase leading-[0.88] tracking-[-0.04em]">
                  {copy.registerTitle}
                </h2>
                <p className="mt-4 max-w-2xl text-sm leading-7 text-steel">
                  {copy.registerText}
                </p>
              </div>
              <div className="inline-grid min-h-12 grid-cols-2 border border-line" aria-label={copy.registerTitle}>
                {[PROCUREMENT_VIEW_MODE.LIST, PROCUREMENT_VIEW_MODE.PROCESS].map((mode) => {
                  const isActive = viewMode === mode;
                  const stateStyle = modeButtonStyle[isActive ? "active" : "inactive"];
                  return (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => handleViewModeSelect(mode)}
                      aria-pressed={isActive}
                      className={`min-h-11 px-4 text-[0.58rem] font-bold uppercase tracking-[0.09em] transition-colors ${stateStyle}`}
                    >
                      {mode === PROCUREMENT_VIEW_MODE.LIST ? copy.listMode : copy.processMode}
                    </button>
                  );
                })}
              </div>
            </div>

            <label className="mt-6 grid gap-2">
              <span className="font-mono text-[0.55rem] font-bold uppercase tracking-[0.1em] text-steel">
                {copy.searchLabel}
              </span>
              <span className="relative block">
                <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-steel" size={17} aria-hidden="true" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={handleSearchChange}
                  placeholder={copy.searchPlaceholder}
                  className="min-h-12 w-full border border-line bg-cream pl-10 pr-3 text-sm font-semibold outline-none focus:border-orange"
                />
              </span>
            </label>

            <p className="sr-only" aria-live="polite">
              {shared.listUpdated}: {selectedSupplierLabel}, {viewModeLabel}
            </p>

            {viewMode === PROCUREMENT_VIEW_MODE.LIST ? (
              <OrderRegister
                copy={copy}
                shared={shared}
                orders={filteredOrders}
                expandedOrderId={expandedOrderId}
                onToggleOrder={handleToggleOrder}
              />
            ) : (
              <OrderProcess
                copy={copy}
                shared={shared}
                order={processOrder}
                timeline={timeline}
              />
            )}
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-paper">
        <div className="mx-auto grid max-w-[1800px] gap-6 px-4 py-10 sm:px-6 sm:py-14 lg:grid-cols-12 lg:px-8 xl:px-10">
          <div className="min-w-0 border border-line bg-cream p-5 sm:p-7 lg:col-span-8">
            <p className="font-mono text-[0.58rem] font-bold uppercase tracking-[0.16em] text-orange">
              {copy.timelineLabel}
            </p>
            <h2 className="mt-4 font-display text-[clamp(2.7rem,5vw,4.9rem)] font-semibold uppercase leading-[0.88] tracking-[-0.04em]">
              {copy.timelineTitle}
            </h2>
            <p className="mt-4 max-w-3xl text-sm leading-7 text-steel">
              {copy.timelineText}
            </p>
            <InboundTimeline copy={copy} shared={shared} timeline={timeline} />
          </div>

          <aside className="min-w-0 bg-[#171c1f] p-6 text-cream lg:col-span-4 lg:p-7">
            <p className="font-mono text-[0.58rem] font-bold uppercase tracking-[0.16em] text-orange-bright">
              {copy.verificationLabel}
            </p>
            <h2 className="mt-4 font-display text-4xl uppercase leading-[0.9]">
              {copy.verificationTitle}
            </h2>
            <p className="mt-4 text-sm leading-7 text-cream/55">
              {copy.verificationText}
            </p>
            <div className="mt-7 border-t border-white/10">
              {verifications.map((verification) => {
                const itemCopy = copy.verifications[verification.id];
                return (
                  <article key={verification.id} className="border-b border-white/10 py-5">
                    <span className="block break-all font-mono text-[0.5rem] uppercase tracking-[0.08em] text-cream/70">
                      {verification.reference}
                    </span>
                    <h3 className="mt-3 font-display text-xl uppercase">
                      {itemCopy.title}
                    </h3>
                    <p className="mt-2 text-xs leading-6 text-cream/50">
                      {itemCopy.details}
                    </p>
                    <div className="mt-4">
                      <OperationsStatusBadge copy={shared} status={verification.status} inverse />
                    </div>
                  </article>
                );
              })}
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}

function SourceStateCard({
  icon: Icon,
  label,
  status,
  shared,
}: {
  icon: typeof LibraryBig;
  label: string;
  status: OperationsStatus;
  shared: OperationsSharedCopy;
}) {
  return (
    <article className="min-h-40 border-b border-r border-line bg-cream p-5 sm:p-6">
      <Icon size={22} strokeWidth={1.35} className="text-orange" aria-hidden="true" />
      <h2 className="mt-6 font-display text-2xl uppercase">{label}</h2>
      <div className="mt-4">
        <OperationsStatusBadge copy={shared} status={status} />
      </div>
    </article>
  );
}

function OrderRegister({
  copy,
  shared,
  orders,
  expandedOrderId,
  onToggleOrder,
}: {
  copy: ProcurementOperationsCopy;
  shared: OperationsSharedCopy;
  orders: readonly Readonly<ProcurementOrderDemo>[];
  expandedOrderId: ProcurementOrderId | null;
  onToggleOrder: (orderId: ProcurementOrderId) => void;
}) {
  if (orders.length === 0) {
    return (
      <div className="mt-7 border border-line bg-cream p-8 sm:p-10">
        <FileSearch size={28} className="text-orange" aria-hidden="true" />
        <h3 className="mt-6 font-display text-3xl uppercase">{copy.emptyRegister}</h3>
        <p className="mt-3 text-sm text-steel">{shared.noVerifiedData}</p>
      </div>
    );
  }

  return (
    <>
      <div className="mt-7 hidden overflow-hidden border border-line md:block">
        <table className="w-full table-fixed border-collapse text-left">
          <caption className="sr-only">{copy.registerCaption}</caption>
          <thead className="bg-ink text-cream">
            <tr className="font-mono text-[0.5rem] uppercase tracking-[0.08em]">
              <th scope="col" className="w-[17%] p-3">{shared.referenceLabel}</th>
              <th scope="col" className="w-[21%] p-3">{copy.supplierHeading}</th>
              <th scope="col" className="w-[17%] p-3">{copy.documentHeading}</th>
              <th scope="col" className="w-[15%] p-3">{copy.termsHeading}</th>
              <th scope="col" className="w-[17%] p-3">{copy.inboundHeading}</th>
              <th scope="col" className="w-[13%] p-3 text-right">{shared.detailsHeading}</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => {
              const orderCopy = copy.orders[order.id];
              const supplierCopy = copy.suppliers[order.supplierId];
              const isExpanded = expandedOrderId === order.id;
              const detailId = `procurement-detail-${order.id}`;

              return (
                <Fragment key={order.id}>
                  <tr className="border-t border-line bg-paper align-top">
                    <td className="break-all p-3 font-mono text-[0.54rem] uppercase tracking-[0.05em] text-steel">
                      {order.reference}
                    </td>
                    <th scope="row" className="p-3 text-xs font-semibold leading-5">
                      {supplierCopy.title}
                    </th>
                    <td className="p-3"><OperationsStatusBadge copy={shared} status={order.documentStatus} /></td>
                    <td className="p-3"><OperationsStatusBadge copy={shared} status={order.termsStatus} /></td>
                    <td className="p-3"><OperationsStatusBadge copy={shared} status={order.inboundStatus} /></td>
                    <td className="p-3 text-right">
                      <button
                        type="button"
                        onClick={() => onToggleOrder(order.id)}
                        aria-expanded={isExpanded}
                        aria-controls={detailId}
                        className="inline-flex min-h-11 items-center gap-2 text-[0.55rem] font-extrabold uppercase tracking-[0.07em] text-orange hover:text-orange-dark"
                      >
                        {isExpanded ? shared.hideDetails : shared.viewDetails}
                        <ChevronDown size={14} className={`transition-transform ${isExpanded ? "rotate-180" : ""}`} aria-hidden="true" />
                      </button>
                    </td>
                  </tr>
                  {isExpanded ? (
                    <tr id={detailId} className="border-t border-line bg-cream/70">
                      <td colSpan={6} className="p-5">
                        <span className="font-display text-2xl uppercase">{orderCopy.title}</span>
                        <p className="mt-3 max-w-3xl text-sm leading-7 text-steel">{orderCopy.details}</p>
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
        {orders.map((order) => {
          const orderCopy = copy.orders[order.id];
          const supplierCopy = copy.suppliers[order.supplierId];
          const isExpanded = expandedOrderId === order.id;
          const detailId = `procurement-mobile-detail-${order.id}`;

          return (
            <article key={order.id} className="border border-line bg-cream p-5">
              <span className="break-all font-mono text-[0.55rem] uppercase tracking-[0.08em] text-steel">
                {order.reference}
              </span>
              <h3 className="mt-4 font-display text-2xl uppercase">{orderCopy.title}</h3>
              <dl className="mt-5 grid gap-4 border-t border-line pt-5">
                <MobileTextField label={copy.supplierHeading} value={supplierCopy.title} />
                <MobileStatusField label={copy.documentHeading} status={order.documentStatus} shared={shared} />
                <MobileStatusField label={copy.termsHeading} status={order.termsStatus} shared={shared} />
                <MobileStatusField label={copy.inboundHeading} status={order.inboundStatus} shared={shared} />
              </dl>
              <button
                type="button"
                onClick={() => onToggleOrder(order.id)}
                aria-expanded={isExpanded}
                aria-controls={detailId}
                className="mt-5 flex min-h-11 w-full items-center justify-between border-t border-line pt-4 text-left text-[0.58rem] font-extrabold uppercase tracking-[0.08em] text-orange"
              >
                {isExpanded ? shared.hideDetails : shared.viewDetails}
                <ChevronDown size={16} className={`transition-transform ${isExpanded ? "rotate-180" : ""}`} aria-hidden="true" />
              </button>
              {isExpanded ? (
                <p id={detailId} className="mt-4 border-t border-line pt-4 text-sm leading-7 text-steel">
                  {orderCopy.details}
                </p>
              ) : null}
            </article>
          );
        })}
      </div>
    </>
  );
}

function OrderProcess({
  copy,
  shared,
  order,
  timeline,
}: {
  copy: ProcurementOperationsCopy;
  shared: OperationsSharedCopy;
  order: Readonly<ProcurementOrderDemo> | undefined;
  timeline: readonly Readonly<ProcurementTimelineDemo>[];
}) {
  if (!order) {
    return (
      <div className="mt-7 border border-line bg-cream p-8">
        <FileSearch size={28} className="text-orange" aria-hidden="true" />
        <h3 className="mt-5 font-display text-3xl uppercase">{copy.emptyRegister}</h3>
      </div>
    );
  }

  const orderCopy = copy.orders[order.id];

  return (
    <div className="mt-7 border border-line bg-cream p-5 sm:p-7">
      <span className="break-all font-mono text-[0.55rem] uppercase tracking-[0.08em] text-orange">
        {order.reference}
      </span>
      <h3 className="mt-4 font-display text-3xl uppercase">{orderCopy.title}</h3>
      <p className="mt-3 max-w-3xl text-sm leading-7 text-steel">{orderCopy.details}</p>
      <InboundTimeline copy={copy} shared={shared} timeline={timeline} compact />
    </div>
  );
}

function InboundTimeline({
  copy,
  shared,
  timeline,
  compact = false,
}: {
  copy: ProcurementOperationsCopy;
  shared: OperationsSharedCopy;
  timeline: readonly Readonly<ProcurementTimelineDemo>[];
  compact?: boolean;
}) {
  return (
    <ol className={`mt-7 grid border-l border-t border-line ${compact ? "lg:grid-cols-5" : "xl:grid-cols-5"}`}>
      {timeline.map((entry, index) => {
        const entryCopy = copy.timeline[entry.id];
        return (
          <li key={entry.id} className="relative min-h-48 border-b border-r border-line bg-paper p-5">
            <span className="flex items-start justify-between gap-3">
              <span className="font-display text-4xl font-semibold text-orange">
                {String(index + 1).padStart(2, "0")}
              </span>
              <Workflow size={18} className="text-steel" aria-hidden="true" />
            </span>
            <span className="mt-5 block break-all font-mono text-[0.5rem] uppercase tracking-[0.07em] text-steel">
              {entry.reference}
            </span>
            <h3 className="mt-3 font-display text-xl uppercase leading-tight">{entryCopy.title}</h3>
            <p className="mt-2 text-xs leading-6 text-steel">{entryCopy.details}</p>
            <div className="mt-4">
              <OperationsStatusBadge copy={shared} status={entry.status} />
            </div>
          </li>
        );
      })}
    </ol>
  );
}

function OperationsStatusBadge({
  copy,
  status,
  inverse = false,
}: OperationsStatusBadgeProps) {
  const styles = inverse ? inverseStatusStyle : statusStyle;

  return (
    <span className={`inline-flex min-h-7 items-center gap-2 border px-2.5 font-mono text-[0.53rem] font-bold uppercase tracking-[0.08em] ${styles[status]}`}>
      <span className="size-1.5 rounded-full bg-current" aria-hidden="true" />
      {copy.statusLabel[status]}
    </span>
  );
}

function MobileTextField({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="font-mono text-[0.52rem] font-bold uppercase tracking-[0.1em] text-steel">{label}</dt>
      <dd className="mt-2 text-xs font-semibold leading-6 text-ink">{value}</dd>
    </div>
  );
}

function MobileStatusField({
  label,
  status,
  shared,
}: {
  label: string;
  status: OperationsStatus;
  shared: OperationsSharedCopy;
}) {
  return (
    <div>
      <dt className="font-mono text-[0.52rem] font-bold uppercase tracking-[0.1em] text-steel">{label}</dt>
      <dd className="mt-2"><OperationsStatusBadge copy={shared} status={status} /></dd>
    </div>
  );
}

function isProcurementSupplierId(value: string): value is ProcurementSupplierId {
  return supplierIdSet.has(value);
}
