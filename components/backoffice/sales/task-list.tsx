import { Check } from "lucide-react";
import {
  SALES_TASK_ID,
  type SalesTaskId,
  type SalesTasksCopy,
} from "@/lib/backoffice/sales-types";

interface TaskListProps {
  copy: SalesTasksCopy;
  completedTaskIds: ReadonlySet<SalesTaskId>;
  onTaskToggle: (taskId: SalesTaskId) => void;
}

const taskIds = Object.values(SALES_TASK_ID);

export function TaskList({
  copy,
  completedTaskIds,
  onTaskToggle,
}: TaskListProps) {
  return (
    <section className="border-t border-white/10 pt-5" aria-labelledby="sales-task-title">
      <p className="font-mono text-[0.52rem] font-bold uppercase tracking-[0.16em] text-orange-bright">
        {copy.eyebrow}
      </p>
      <h3 id="sales-task-title" className="mt-3 font-display text-2xl uppercase text-white">
        {copy.title}
      </h3>
      <p id="sales-task-note" className="mt-2 text-xs leading-5 text-cream/55">
        {copy.localOnlyNotice}
      </p>
      <div className="mt-4 border-t border-white/10">
        {taskIds.map((taskId) => {
          const isCompleted = completedTaskIds.has(taskId);
          const markerStyle = isCompleted
            ? "border-orange bg-orange text-white"
            : "border-white/25 bg-transparent text-transparent";

          return (
            <label
              key={taskId}
              className="grid min-h-14 cursor-pointer grid-cols-[2.75rem_minmax(0,1fr)] items-center border-b border-white/10 text-sm text-cream/75 transition-colors hover:bg-white/[0.04] hover:text-white"
            >
              <span className={`grid size-6 place-items-center border transition-colors focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-orange-bright ${markerStyle}`}>
                <input
                  type="checkbox"
                  checked={isCompleted}
                  onChange={() => onTaskToggle(taskId)}
                  aria-describedby="sales-task-note"
                  className="sr-only"
                />
                <Check size={14} strokeWidth={2.4} aria-hidden="true" />
              </span>
              <span className={isCompleted ? "line-through opacity-55" : undefined}>
                {copy.taskLabels[taskId]}
              </span>
            </label>
          );
        })}
      </div>
    </section>
  );
}
