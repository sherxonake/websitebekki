import { AlertTriangle, Box, ShieldAlert } from "lucide-react";
import { localeCode, type Locale } from "@/i18n/config";
import type {
  SalesDemoLineReference,
  SalesProductCopy,
  SalesSafeProductDto,
} from "@/lib/backoffice/sales-types";

interface OrderLinesProps {
  copy: SalesProductCopy;
  locale: Locale;
  lines: readonly SalesDemoLineReference[];
  products: readonly SalesSafeProductDto[];
}

export function OrderLines({
  copy,
  locale,
  lines,
  products,
}: OrderLinesProps) {
  return (
    <section className="border border-line bg-paper" aria-labelledby="sales-product-title">
      <div className="flex flex-col gap-4 border-b border-line px-4 py-4 sm:flex-row sm:items-end sm:justify-between sm:px-5">
        <div>
          <p className="font-mono text-[0.52rem] font-bold uppercase tracking-[0.16em] text-orange">
            {copy.eyebrow}
          </p>
          <h2 id="sales-product-title" className="mt-2 font-display text-2xl uppercase sm:text-3xl">
            {copy.title}
          </h2>
        </div>
        <span className="inline-flex min-h-8 w-fit items-center gap-2 border border-orange/35 bg-orange/5 px-3 font-mono text-[0.52rem] font-bold uppercase tracking-[0.1em] text-orange">
          <ShieldAlert size={14} aria-hidden="true" />
          {copy.verificationPending}
        </span>
      </div>

      <div className="divide-y divide-line">
        {lines.map((line) => {
          const product = products.find((candidate) => candidate.id === line.productId);
          if (!product) {
            return <MissingProduct key={line.productId} copy={copy} />;
          }

          const categoryName = locale === localeCode.ru
            ? product.categoryNameRu
            : product.categoryNameUzLatn;

          return (
            <article
              key={line.productId}
              className="grid min-w-0 gap-4 p-4 sm:grid-cols-[4.5rem_minmax(0,1fr)] sm:p-5 lg:grid-cols-[4.5rem_minmax(0,1fr)_7rem_8rem_8rem] lg:items-center"
            >
              <div className="site-grid grid size-[4.5rem] place-items-center border border-line bg-cream text-orange" aria-hidden="true">
                <Box size={28} strokeWidth={1.25} />
              </div>
              <div className="min-w-0">
                <span className="block font-mono text-[0.5rem] font-bold uppercase tracking-[0.11em] text-steel">
                  {categoryName}
                </span>
                <strong className="mt-2 block break-words font-display text-xl uppercase leading-tight sm:text-2xl">
                  <span className="text-steel">{product.brand}</span>{" "}
                  <span className="[overflow-wrap:anywhere]">{product.model}</span>
                </strong>
                <span className="mt-2 block font-mono text-[0.5rem] uppercase tracking-[0.08em] text-steel">
                  ZETA / {product.id.slice(-6).toUpperCase()}
                </span>
              </div>
              <ProductFact label={copy.quantityLabel} value={String(line.quantity)} />
              <ProductFact label={copy.priceLabel} value={copy.verificationPending} pending />
              <ProductFact label={copy.availabilityLabel} value={copy.verificationPending} pending />
            </article>
          );
        })}
      </div>

      <p className="flex gap-3 border-t border-orange/25 bg-orange/5 p-4 text-xs font-semibold leading-5 text-steel sm:px-5">
        <AlertTriangle className="mt-0.5 shrink-0 text-orange" size={16} aria-hidden="true" />
        {copy.commercialNotice}
      </p>
    </section>
  );
}

function ProductFact({
  label,
  value,
  pending = false,
}: {
  label: string;
  value: string;
  pending?: boolean;
}) {
  return (
    <dl className="min-w-0 border-l border-line pl-3 lg:border-l-0 lg:pl-0">
      <dt className="font-mono text-[0.5rem] font-bold uppercase tracking-[0.1em] text-steel">{label}</dt>
      <dd className={`mt-2 break-words text-xs font-bold ${pending ? "text-orange" : "text-ink"}`}>{value}</dd>
    </dl>
  );
}

function MissingProduct({ copy }: { copy: SalesProductCopy }) {
  return (
    <div className="flex min-h-24 items-center gap-3 p-4 text-sm text-steel sm:p-5" role="status">
      <AlertTriangle size={18} className="shrink-0 text-orange" aria-hidden="true" />
      {copy.missingProduct}
    </div>
  );
}
