import { BookOpenText, PhoneOff, RotateCcw } from "lucide-react";
import { OperatorCard } from "@/components/backoffice/sales/operator-card";
import { TaskList } from "@/components/backoffice/sales/task-list";
import type {
  SalesCallCopy,
  SalesDemoCaseDto,
  SalesOperatorCopy,
  SalesTaskId,
  SalesTasksCopy,
} from "@/lib/backoffice/sales-types";

interface CallPanelProps {
  callCopy: SalesCallCopy;
  tasksCopy: SalesTasksCopy;
  operatorCopy: SalesOperatorCopy;
  demoCase: SalesDemoCaseDto;
  isScriptOpen: boolean;
  completedTaskIds: ReadonlySet<SalesTaskId>;
  onScriptToggle: () => void;
  onTaskToggle: (taskId: SalesTaskId) => void;
}

export function CallPanel({
  callCopy,
  tasksCopy,
  operatorCopy,
  demoCase,
  isScriptOpen,
  completedTaskIds,
  onScriptToggle,
  onTaskToggle,
}: CallPanelProps) {
  return (
    <aside className="min-h-full min-w-0 bg-[#111517] p-4 text-cream sm:p-5" aria-labelledby="sales-call-title">
      <p className="font-mono text-[0.52rem] font-bold uppercase tracking-[0.16em] text-orange-bright">
        {callCopy.eyebrow}
      </p>
      <h2 id="sales-call-title" className="mt-3 font-display text-3xl uppercase text-white">
        {callCopy.title}
      </h2>

      <section className="mt-5 border border-white/15 bg-white/[0.035] p-4 text-center">
        <span className="mx-auto grid size-28 place-items-center rounded-full border border-orange/70 shadow-[0_0_0_10px_rgba(197,58,8,.09)] text-orange-bright" aria-hidden="true">
          <PhoneOff size={37} strokeWidth={1.25} />
        </span>
        <span className="mt-6 block font-mono text-[0.55rem] font-bold uppercase tracking-[0.14em] text-orange-bright">
          {callCopy.trainingLabel}
        </span>
        <strong className="mt-3 block break-words text-lg text-white">{demoCase.maskedPhone}</strong>
        <p className="mt-2 text-xs font-semibold leading-5 text-cream/55">{callCopy.noRealCall}</p>
        <button
          type="button"
          onClick={onScriptToggle}
          aria-expanded={isScriptOpen}
          aria-controls="sales-training-script"
          className="mt-5 inline-flex min-h-11 w-full items-center justify-center gap-2 border border-orange bg-orange px-4 text-[0.62rem] font-extrabold uppercase tracking-[0.09em] text-white transition-colors hover:border-orange-dark hover:bg-orange-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-bright"
        >
          {isScriptOpen ? <RotateCcw size={15} aria-hidden="true" /> : <BookOpenText size={15} aria-hidden="true" />}
          {isScriptOpen ? callCopy.closeScript : callCopy.openScript}
        </button>
      </section>

      {isScriptOpen ? (
        <section id="sales-training-script" className="border-x border-b border-white/15 bg-white/[0.025] p-4" aria-labelledby="sales-script-title">
          <h3 id="sales-script-title" className="font-display text-xl uppercase text-white">{callCopy.scriptTitle}</h3>
          <ol className="mt-4 grid gap-3">
            {callCopy.scriptSteps.map((step, index) => (
              <li key={step} className="grid grid-cols-[1.75rem_minmax(0,1fr)] gap-2 text-xs leading-5 text-cream/65">
                <span className="grid size-7 place-items-center border border-orange/50 font-mono text-[0.52rem] text-orange-bright">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </section>
      ) : null}

      <section className="mt-6 border-t border-white/10 pt-5" aria-labelledby="sales-call-history-title">
        <h3 id="sales-call-history-title" className="font-display text-2xl uppercase text-white">
          {callCopy.historyTitle}
        </h3>
        <p className="mt-3 border border-dashed border-white/15 p-4 text-xs leading-5 text-cream/55">
          {callCopy.historyEmpty}
        </p>
      </section>

      <div className="mt-6">
        <TaskList copy={tasksCopy} completedTaskIds={completedTaskIds} onTaskToggle={onTaskToggle} />
      </div>
      <div className="mt-6">
        <OperatorCard copy={operatorCopy} operatorToken={demoCase.operatorToken} />
      </div>
    </aside>
  );
}
