import type { Metadata } from "next";
import { Check, Circle, Info, MapPin, PackageCheck, Search, Truck } from "lucide-react";
import Link from "next/link";
import { SectionMarker } from "@/components/section-marker";

interface TrackSearchParams {
  order?: string | string[];
}

export const metadata: Metadata = {
  title: "Отслеживание заказа",
  description: "Демонстрационный экран отслеживания заказа ZETA.UZ.",
  robots: {
    index: false,
    follow: false,
  },
};

function normalizeOrderId(value: string | string[] | undefined): string {
  const rawValue = Array.isArray(value) ? value[0] : value;
  if (!rawValue || !/^ZT-[A-Z0-9-]{4,24}$/.test(rawValue)) {
    return "ZT-DEMO-0000";
  }
  return rawValue;
}

const trackingSteps = [
  { title: "Заказ сформирован", note: "Сценарий оформления завершён", icon: PackageCheck, active: true },
  { title: "Подтверждение менеджером", note: "Будет активно после подключения CRM", icon: Check, active: false },
  { title: "Комплектация на складе", note: "Ташкент", icon: Circle, active: false },
  { title: "Передано в доставку", note: "Маршрут по Узбекистану", icon: Truck, active: false },
  { title: "Доставлено", note: "Монтаж и сервис", icon: MapPin, active: false },
] as const;

export default async function TrackPage({
  searchParams,
}: {
  searchParams: Promise<TrackSearchParams>;
}) {
  const orderId = normalizeOrderId((await searchParams).order);

  return (
    <div className="site-grid border-b border-line py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-10">
        <SectionMarker index="06" label="Личный кабинет · прототип" />
        <div className="mt-6 grid gap-7 lg:grid-cols-[1fr_390px] lg:items-end">
          <div>
            <h1 className="break-words font-display text-[clamp(3.2rem,8vw,7.6rem)] font-semibold uppercase leading-[0.86] tracking-[-0.06em]">
              Отследить
              <span className="block text-orange">заказ</span>
            </h1>
            <p className="mt-5 font-display text-2xl uppercase">
              Заказ № <span className="text-orange">{orderId}</span>
            </p>
          </div>
          <form action="/track" method="get" className="border border-line bg-paper p-4">
            <label htmlFor="order-number" className="font-mono text-[0.58rem] font-bold uppercase tracking-[0.12em] text-steel">
              Номер заказа
            </label>
            <div className="mt-2 grid grid-cols-[1fr_48px]">
              <input id="order-number" name="order" defaultValue={orderId} maxLength={32} className="min-h-12 min-w-0 border border-r-0 border-line bg-cream px-3 font-mono text-xs font-bold uppercase outline-none focus:border-orange" />
              <button type="submit" aria-label="Найти заказ" className="grid min-h-12 place-items-center bg-orange text-white hover:bg-orange-dark">
                <Search size={18} aria-hidden="true" />
              </button>
            </div>
          </form>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-[1fr_330px]">
          <ol className="border border-line bg-paper">
            {trackingSteps.map((step, index) => {
              const Icon = step.icon;
              return (
                <li key={step.title} className="grid grid-cols-[64px_1fr] border-b border-line last:border-b-0 sm:grid-cols-[90px_1fr_auto]">
                  <div className={`grid min-h-28 place-items-center border-r border-line ${step.active ? "bg-orange text-white" : "bg-cream text-steel"}`}>
                    <span className="font-mono text-xs font-bold">{String(index + 1).padStart(2, "0")}</span>
                  </div>
                  <div className="flex items-center gap-4 p-5 sm:p-6">
                    <span className={`grid size-10 shrink-0 place-items-center border ${step.active ? "border-orange text-orange" : "border-line text-steel"}`}>
                      <Icon size={19} strokeWidth={1.5} aria-hidden="true" />
                    </span>
                    <div>
                      <h2 className="font-display text-xl uppercase sm:text-2xl">{step.title}</h2>
                      <p className="mt-1 text-xs leading-5 text-steel">{step.note}</p>
                    </div>
                  </div>
                  <div className="hidden items-center px-6 sm:flex">
                    <span className={`font-mono text-[0.56rem] font-bold uppercase tracking-[0.11em] ${step.active ? "text-orange" : "text-steel"}`}>
                      {step.active ? "Текущий этап" : "Ожидает"}
                    </span>
                  </div>
                </li>
              );
            })}
          </ol>

          <aside className="space-y-5">
            <div className="border border-orange/50 bg-orange/5 p-5">
              <Info size={21} className="text-orange" aria-hidden="true" />
              <h2 className="mt-4 font-display text-2xl uppercase">Демо-статус</h2>
              <p className="mt-3 text-sm leading-6 text-steel">
                Сейчас отображается проект интерфейса. Реальные этапы начнут обновляться после интеграции сайта с CRM, ERP, складом и службой доставки.
              </p>
            </div>
            <div className="border border-line bg-paper p-5">
              <span className="font-mono text-[0.58rem] font-bold uppercase tracking-[0.12em] text-orange">География</span>
              <h2 className="mt-3 font-display text-2xl uppercase">Весь Узбекистан</h2>
              <p className="mt-3 text-sm leading-6 text-steel">
                Один номер заказа будет связывать клиента, колл-центр, склад и доставку.
              </p>
              <Link href="/catalog" className="button-secondary mt-6 w-full px-5">Вернуться в каталог</Link>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
