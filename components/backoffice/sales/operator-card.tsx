import { CircleUserRound } from "lucide-react";
import type { SalesOperatorCopy } from "@/lib/backoffice/sales-types";

interface OperatorCardProps {
  copy: SalesOperatorCopy;
  operatorToken: string;
}

export function OperatorCard({ copy, operatorToken }: OperatorCardProps) {
  return (
    <section className="border border-white/15 bg-white/[0.035] p-4" aria-labelledby="sales-operator-title">
      <p className="font-mono text-[0.52rem] font-bold uppercase tracking-[0.16em] text-orange-bright">
        {copy.eyebrow}
      </p>
      <div className="mt-4 grid grid-cols-[3rem_minmax(0,1fr)] items-center gap-3">
        <span className="grid size-12 place-items-center rounded-full border border-orange/70 text-orange-bright">
          <CircleUserRound size={24} strokeWidth={1.35} aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <h3 id="sales-operator-title" className="font-display text-xl uppercase text-white">
            {copy.title}
          </h3>
          <p className="mt-1 text-sm font-semibold text-cream/80">{copy.name}</p>
          <p className="mt-1 font-mono text-[0.54rem] uppercase tracking-[0.1em] text-cream/55">
            {operatorToken}
          </p>
        </div>
      </div>
      <dl className="mt-5 grid grid-cols-2 border-l border-t border-white/10 text-xs">
        <div className="border-b border-r border-white/10 p-3">
          <dt className="font-mono text-[0.5rem] uppercase tracking-[0.1em] text-cream/55">{copy.shiftLabel}</dt>
          <dd className="mt-2 font-semibold text-cream/75">{copy.shiftValue}</dd>
        </div>
        <div className="border-b border-r border-white/10 p-3">
          <dt className="font-mono text-[0.5rem] uppercase tracking-[0.1em] text-cream/55">{copy.statusLabel}</dt>
          <dd className="mt-2 font-semibold text-orange-bright">{copy.statusValue}</dd>
        </div>
      </dl>
    </section>
  );
}
