import {
  ArrowDownRight,
  ArrowRight,
  Box,
  Check,
  Headphones,
  MapPinned,
  PackageCheck,
  Ruler,
  ShieldCheck,
  Truck,
  Wrench,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ProductCard } from "@/components/product-card";
import { SectionMarker } from "@/components/section-marker";
import { equipmentGroups } from "@/lib/catalog";
import { products } from "@/lib/products";

const advantages = [
  { label: "Большой склад", note: "в Ташкенте", icon: Box },
  { label: "По всей стране", note: "доставка и монтаж", icon: Truck },
  { label: "Поддержка", note: "подбор и сервис", icon: Headphones },
] as const;

const projectSteps = [
  { title: "Аудит пространства", text: "Изучаем площадь, задачи и формат вашего объекта.", icon: Ruler },
  { title: "Подбор оборудования", text: "Формируем комплект под бюджет и поток клиентов.", icon: PackageCheck },
  { title: "Монтаж и запуск", text: "Доставляем, устанавливаем и готовим зал к работе.", icon: Wrench },
] as const;

const cities = ["Ташкент", "Самарканд", "Бухара", "Фергана", "Наманган", "Андижан", "Карши", "Нукус"] as const;

function catalogGroupHref(slug: string): string {
  if (slug === "cardio" || slug === "strength") {
    return `/catalog?category=${slug}`;
  }
  return "/catalog";
}

export default function HomePage() {
  return (
    <div className="overflow-x-hidden">
      <section className="site-grid border-b border-line">
        <div className="mx-auto grid max-w-[1600px] lg:min-h-[690px] lg:grid-cols-[0.92fr_1.08fr]">
          <div className="relative flex flex-col justify-between border-line px-4 py-8 sm:px-6 sm:py-12 lg:border-r lg:px-10 lg:py-16">
            <div className="absolute left-4 top-5 size-12 opacity-70 technical-cross sm:left-6 lg:left-10" />

            <div className="relative z-10 pt-9 sm:pt-12">
              <SectionMarker index="01" label="Склад · Ташкент" />
              <h1 className="mt-6 max-w-[760px] break-words font-display text-[clamp(2.55rem,7.4vw,7.6rem)] font-semibold uppercase leading-[0.91] tracking-[-0.05em]">
                Фитнес-оборудование
                <span className="block text-orange">для всего</span>
                Узбекистана
              </h1>
              <p className="mt-5 max-w-xl text-[0.95rem] leading-7 text-steel sm:mt-7 sm:text-lg sm:leading-8">
                Подбираем оборудование для дома, фитнес-клубов и бизнеса. Доставляем, монтируем и обслуживаем по всей стране.
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:mt-9 sm:flex-row">
                <Link href="/catalog" className="button-primary px-7">
                  Смотреть каталог
                  <ArrowRight size={17} />
                </Link>
                <Link href="#business" className="button-secondary px-7">
                  Оснастить зал
                  <ArrowDownRight size={17} />
                </Link>
              </div>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-5 border-t border-line pt-5 sm:mt-14 sm:grid-cols-3 lg:mt-10">
              <div>
                <span className="font-mono text-[0.58rem] uppercase tracking-[0.14em] text-steel">География</span>
                <p className="mt-1 text-xs font-bold uppercase">Весь Узбекистан</p>
              </div>
              <div>
                <span className="font-mono text-[0.58rem] uppercase tracking-[0.14em] text-steel">Формат</span>
                <p className="mt-1 text-xs font-bold uppercase">Дом · Зал · Бизнес</p>
              </div>
              <div className="hidden sm:block">
                <span className="font-mono text-[0.58rem] uppercase tracking-[0.14em] text-steel">Сервис</span>
                <p className="mt-1 text-xs font-bold uppercase">Под ключ</p>
              </div>
            </div>
          </div>

          <div className="relative min-h-[330px] overflow-hidden bg-[#d9d6ce] sm:min-h-[430px] lg:min-h-full">
            <Image
              src="/og.png"
              alt="Склад фитнес-оборудования ZETA.UZ в Ташкенте"
              fill
              loading="eager"
              sizes="(min-width: 1600px) 864px, (min-width: 1024px) 54vw, 100vw"
              className="object-cover object-[76%_50%]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/65 via-transparent to-ink/5" />
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5 text-white sm:p-8">
              <div>
                <span className="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-white">Логистический центр</span>
                <p className="mt-2 font-display text-2xl uppercase sm:text-3xl">Ташкент · UZ</p>
              </div>
              <span className="grid size-12 place-items-center border border-white/50 bg-ink/25 backdrop-blur">
                <MapPinned size={22} />
              </span>
            </div>
            <div className="absolute right-0 top-0 bg-orange px-4 py-3 font-mono text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-white">
              Nationwide supply
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-paper">
        <div className="mx-auto grid max-w-[1600px] md:grid-cols-3">
          {advantages.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="flex items-center gap-3 border-b border-line px-4 py-4 last:border-b-0 sm:gap-4 sm:px-8 sm:py-6 md:border-b-0 md:border-r md:last:border-r-0"
              >
                <span className="grid size-10 shrink-0 place-items-center border border-line bg-cream sm:size-12">
                  <Icon size={22} strokeWidth={1.6} />
                </span>
                <div>
                  <span className="font-mono text-[0.58rem] tracking-[0.15em] text-orange">0{index + 1}</span>
                  <p className="font-display text-xl uppercase leading-none">{item.label}</p>
                  <p className="mt-1 text-xs text-steel">{item.note}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="site-grid border-b border-line py-12 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-7 md:flex-row md:items-end">
            <div>
              <SectionMarker index="02" label="Стартовая витрина · 3 модели" />
              <h2 className="mt-5 max-w-4xl font-display text-[clamp(2.4rem,5vw,5.3rem)] font-semibold uppercase leading-[0.93] tracking-[-0.045em]">
                Товары со склада
                <span className="block text-orange">в Ташкенте</span>
              </h2>
            </div>
            <div className="max-w-md">
              <p className="text-sm leading-6 text-steel">
                Первые модели уже можно открыть, добавить в корзину и провести через весь путь оформления заказа.
              </p>
              <p className="mt-3 font-mono text-[0.58rem] uppercase leading-5 tracking-[0.11em] text-orange">
                Демо-данные · цены и наличие подтвердим по базе склада
              </p>
            </div>
          </div>

          <div className="-mx-4 mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 md:mx-0 md:grid md:grid-cols-2 md:overflow-visible md:px-0 md:pb-0 xl:grid-cols-3">
            {products.map((product, index) => (
              <div key={product.id} className="w-[86vw] max-w-[360px] shrink-0 snap-start md:w-auto md:max-w-none">
                <ProductCard product={product} eager={index === 0} />
              </div>
            ))}
          </div>

          <div className="mt-5 flex justify-end sm:mt-8">
            <Link href="/catalog" className="button-secondary w-full px-7 sm:w-auto">
              Перейти в каталог
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <section id="catalog" className="site-grid border-b border-line py-16 sm:py-20 lg:py-28">
        <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div>
              <SectionMarker index="03" label="Основные направления" />
              <h2 className="mt-5 max-w-3xl font-display text-[clamp(2.8rem,5vw,5.2rem)] font-semibold uppercase leading-[0.94] tracking-[-0.045em]">
                Оборудование под вашу задачу
              </h2>
            </div>
            <Link href="/catalog" className="button-secondary w-fit px-6">
              Весь каталог
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="mt-10 grid border-l border-t border-line md:grid-cols-3">
            {equipmentGroups.slice(0, 3).map((group) => {
              const Icon = group.icon;
              return (
                <Link
                  key={group.slug}
                  href={catalogGroupHref(group.slug)}
                  className="group relative min-h-[330px] overflow-hidden border-b border-r border-line bg-paper p-6 transition-colors hover:bg-white sm:p-8"
                >
                  <span className="font-mono text-[0.62rem] font-semibold tracking-[0.16em] text-orange">{group.code}</span>
                  <Icon
                    aria-hidden="true"
                    strokeWidth={1.05}
                    className="absolute -right-6 top-12 size-44 text-line transition-transform duration-300 group-hover:-translate-x-3 group-hover:text-orange/30 sm:size-52"
                  />
                  <div className="relative z-10 flex h-full flex-col justify-end pt-32">
                    <h3 className="max-w-xs font-display text-4xl uppercase leading-none tracking-[-0.03em]">{group.title}</h3>
                    <p className="mt-4 max-w-sm text-sm leading-6 text-steel">{group.description}</p>
                    <span className="mt-7 flex items-center gap-2 text-[0.68rem] font-extrabold uppercase tracking-[0.12em] group-hover:text-orange">
                      Смотреть раздел
                      <ArrowRight size={15} />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section id="business" className="relative overflow-hidden bg-ink text-cream">
        <div className="absolute inset-0 opacity-[0.08] site-grid" />
        <div className="relative mx-auto grid max-w-[1600px] lg:grid-cols-[0.9fr_1.1fr]">
          <div className="border-b border-white/15 px-4 py-16 sm:px-6 lg:border-b-0 lg:border-r lg:px-10 lg:py-24">
            <SectionMarker index="04" label="Для бизнеса" inverse />
            <h2 className="mt-6 max-w-2xl font-display text-[clamp(3rem,6vw,6.4rem)] font-semibold uppercase leading-[0.9] tracking-[-0.05em]">
              Оснащение залов
              <span className="block text-orange-bright">под ключ</span>
            </h2>
            <p className="mt-7 max-w-xl text-base leading-7 text-cream/60">
              От планировки и подбора оборудования до монтажа, запуска и дальнейшего сервисного сопровождения.
            </p>
            <Link href="#process" className="mt-9 inline-flex items-center gap-3 border-b border-orange-bright pb-2 text-xs font-bold uppercase tracking-[0.12em] text-orange-bright">
              Как проходит проект
              <ArrowDownRight size={16} />
            </Link>
          </div>

          <div id="process" className="grid sm:grid-cols-3">
            {projectSteps.map((step, index) => {
              const Icon = step.icon;
              return (
                <article key={step.title} className="flex min-h-[260px] flex-col justify-between border-b border-white/15 p-6 last:border-b-0 sm:min-h-full sm:border-b-0 sm:border-r sm:last:border-r-0 lg:p-8">
                  <div className="flex items-start justify-between">
                    <Icon size={27} strokeWidth={1.35} className="text-orange-bright" />
                    <span className="font-mono text-[0.6rem] tracking-[0.14em] text-cream/55">0{index + 1}</span>
                  </div>
                  <div className="mt-16">
                    <h3 className="font-display text-2xl uppercase leading-tight">{step.title}</h3>
                    <p className="mt-3 text-sm leading-6 text-cream/50">{step.text}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section id="delivery" className="border-b border-line bg-paper py-16 sm:py-20 lg:py-28">
        <div className="mx-auto grid max-w-[1600px] gap-12 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-end lg:px-10">
          <div>
            <SectionMarker index="05" label="Республика · 14 регионов" />
            <h2 className="mt-6 font-display text-[clamp(3rem,5.8vw,6.2rem)] font-semibold uppercase leading-[0.91] tracking-[-0.05em]">
              Из Ташкента —
              <span className="block text-orange">по всей стране</span>
            </h2>
            <p className="mt-7 max-w-xl text-base leading-7 text-steel">
              Организуем доставку до вашего города, согласуем монтаж и остаёмся на связи после запуска оборудования.
            </p>
          </div>

          <div className="border border-line bg-cream">
            <div className="flex items-center justify-between border-b border-line px-5 py-4 sm:px-7">
              <span className="font-mono text-[0.62rem] font-semibold uppercase tracking-[0.16em]">Маршрутная сеть</span>
              <Truck size={20} strokeWidth={1.5} className="text-orange" />
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4">
              {cities.map((city, index) => (
                <div key={city} className="border-b border-r border-line p-4 last:border-b-0 sm:p-5">
                  <span className="font-mono text-[0.55rem] text-orange">{String(index + 1).padStart(2, "0")}</span>
                  <p className="mt-1 text-xs font-bold uppercase tracking-[0.04em]">{city}</p>
                </div>
              ))}
            </div>
            <div className="flex items-center gap-3 px-5 py-5 text-sm font-semibold sm:px-7">
              <Check size={18} className="text-orange" />
              Доставка действует по всей территории Узбекистана
            </div>
          </div>
        </div>
      </section>

      <section id="service" className="site-grid bg-cream py-16 sm:py-20">
        <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-10">
          <div className="grid border border-line bg-paper md:grid-cols-[1fr_auto]">
            <div className="p-6 sm:p-10 lg:p-12">
              <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
                <span className="grid size-12 place-items-center border border-line bg-cream text-orange">
                  <ShieldCheck size={24} strokeWidth={1.5} />
                </span>
                <SectionMarker index="06" label="Сервис и поддержка" />
              </div>
              <h2 className="mt-8 max-w-4xl break-words font-display text-[clamp(2.2rem,5vw,5.2rem)] font-semibold uppercase leading-[0.93] tracking-[-0.045em]">
                Оборудование должно работать. Мы остаёмся рядом.
              </h2>
              <p className="mt-6 max-w-2xl text-base leading-7 text-steel">
                Помогаем с запуском, консультируем команду и организуем сервисное сопровождение оборудования.
              </p>
            </div>
            <div className="grid min-h-52 place-items-center border-t border-line bg-orange p-8 text-white md:w-64 md:border-l md:border-t-0">
              <div className="text-center">
                <Wrench className="mx-auto" size={34} strokeWidth={1.4} />
                <p className="mt-5 font-display text-2xl uppercase">ZETA Service</p>
                <p className="mt-2 font-mono text-[0.58rem] uppercase tracking-[0.14em] text-white">Монтаж · Поддержка</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
