import {
  ArrowDownRight,
  ArrowUpRight,
  Building2,
  MapPinned,
  PackageSearch,
  Warehouse,
} from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductCard } from "@/components/product-card";
import { isLocale, localeCode, localePath, type Locale } from "@/i18n/config";
import { getPageCopy } from "@/i18n/page-copy";
import {
  getFeaturedStorefrontProducts,
  queryStorefrontProducts,
} from "@/lib/storefront/repository";

interface HomePageParams {
  locale: string;
}

interface HomePageProps {
  params: Promise<HomePageParams>;
}

interface DirectionCard {
  code: string;
  labelRu: string;
  labelUz: string;
  noteRu: string;
  noteUz: string;
  href: string;
  count: number;
  sport?: boolean;
}

export default async function HomePage({ params }: HomePageProps) {
  const { locale: localeValue } = await params;
  if (!isLocale(localeValue)) notFound();
  const locale = localeValue;
  const copy = getPageCopy(locale).home;
  const featured = getFeaturedStorefrontProducts(8);
  const allCatalog = queryStorefrontProducts();
  const applianceCount = queryStorefrontProducts({ department: "dept-appliances" }).totalItems;
  const cleaningCount = queryStorefrontProducts({ department: "dept-cleaning-care" }).totalItems;
  const professionalCount = queryStorefrontProducts({ category: "cat-professional-cleaning" }).totalItems;
  const directions: readonly DirectionCard[] = [
    {
      code: "01",
      labelRu: "Бытовая техника",
      labelUz: "Maishiy texnika",
      noteRu: "Стирка · холод · кухня · климат",
      noteUz: "Kir yuvish · sovutish · oshxona · iqlim",
      href: "/catalog?department=dept-appliances",
      count: applianceCount,
    },
    {
      code: "02",
      labelRu: "Уборка и уход",
      labelUz: "Tozalash va parvarish",
      noteRu: "Пылесосы · пол · воздух · аксессуары",
      noteUz: "Changyutgich · pol · havo · aksessuarlar",
      href: "/catalog?department=dept-cleaning-care",
      count: cleaningCount,
    },
    {
      code: "03",
      labelRu: "Профессиональная техника",
      labelUz: "Professional texnika",
      noteRu: "Для клининга и объектов",
      noteUz: "Klining va obyektlar uchun",
      href: "/catalog?category=professionalnaya-uborka",
      count: professionalCount,
    },
    {
      code: "04",
      labelRu: "Спорт и фитнес",
      labelUz: "Sport va fitnes",
      noteRu: "Постоянное направление ZETA",
      noteUz: "ZETA’ning doimiy yo‘nalishi",
      href: "/catalog?department=dept-sport-fitness",
      count: 0,
      sport: true,
    },
  ];

  return (
    <div className="overflow-hidden">
      <section className="site-grid relative border-b border-line">
        <div className="mx-auto grid min-h-[calc(100svh-6rem)] max-w-[1600px] lg:grid-cols-[1.12fr_0.88fr]">
          <div className="relative flex flex-col justify-between border-line px-4 pb-10 pt-12 sm:px-6 sm:pb-14 sm:pt-16 lg:border-r lg:px-10 lg:pb-16 lg:pt-20">
            <div>
              <p className="flex items-center gap-3 font-mono text-[0.62rem] font-bold uppercase tracking-[0.16em] text-orange">
                <span className="technical-cross size-5" aria-hidden="true" />
                {copy.eyebrow}
              </p>
              <h1 className="mt-8 max-w-5xl font-display text-[clamp(4.6rem,12vw,10.5rem)] font-semibold uppercase leading-[0.76] tracking-[-0.065em]">
                <span className="block">{copy.titleTop}</span>
                <span className="block pl-[10vw] text-orange lg:pl-[5vw]">{copy.titleAccent}</span>
                <span className="block">{copy.titleBottom}</span>
              </h1>
            </div>

            <div className="mt-14 grid gap-8 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end">
              <div>
                <p className="max-w-xl text-base leading-8 text-steel sm:text-lg">{copy.intro}</p>
                <div className="mt-7 flex flex-col gap-3 min-[430px]:flex-row">
                  <Link href={localePath(locale, "/catalog")} className="button-primary min-h-14 px-7">
                    {copy.catalogCta}<ArrowUpRight size={17} aria-hidden="true" />
                  </Link>
                  <Link href="#business" className="button-secondary min-h-14 px-7">
                    {copy.businessCta}<ArrowDownRight size={17} aria-hidden="true" />
                  </Link>
                </div>
              </div>
              <div className="w-full border-l-2 border-orange pl-4 sm:w-48">
                <span className="font-mono text-[0.58rem] font-bold uppercase tracking-[0.14em] text-steel">{copy.previewLabel}</span>
                <strong className="mt-2 block font-display text-4xl uppercase">{copy.previewValue}</strong>
                <p className="mt-2 text-xs leading-5 text-steel">{copy.previewNote}</p>
              </div>
            </div>
          </div>

          <HomeControlPanel locale={locale} productCount={allCatalog.totalItems} />
        </div>
      </section>

      <section className="border-b border-line bg-ink text-cream">
        <div className="mx-auto grid max-w-[1600px] md:grid-cols-3">
          {copy.features.map((feature, index) => {
            const Icon = [Warehouse, MapPinned, PackageSearch][index] ?? PackageSearch;
            return (
              <article key={feature.title} className="grid grid-cols-[auto_1fr] gap-4 border-b border-white/15 p-6 last:border-b-0 md:border-b-0 md:border-r md:last:border-r-0 lg:p-9">
                <Icon className="text-orange-bright" size={25} strokeWidth={1.4} aria-hidden="true" />
                <div>
                  <h2 className="font-display text-2xl uppercase">{feature.title}</h2>
                  <p className="mt-2 text-sm leading-6 text-cream/60">{feature.text}</p>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="site-grid border-b border-line py-16 sm:py-24 lg:py-32">
        <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-10">
          <div className="grid gap-7 lg:grid-cols-[0.78fr_1.22fr] lg:items-end">
            <div>
              <p className="font-mono text-[0.62rem] font-bold uppercase tracking-[0.16em] text-orange">{copy.categoryEyebrow}</p>
              <h2 className="mt-5 font-display text-[clamp(3rem,7vw,6.7rem)] font-semibold uppercase leading-[0.84] tracking-[-0.05em]">{copy.categoryTitle}</h2>
            </div>
            <p className="max-w-2xl justify-self-end text-base leading-8 text-steel lg:text-lg">{copy.categoryText}</p>
          </div>

          <div className="mt-14 grid border-l border-t border-line md:grid-cols-2">
            {directions.map((direction) => (
              <DirectionCardView key={direction.code} direction={direction} locale={locale} openLabel={copy.openCategory} noSkuLabel={copy.noSku} />
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-paper py-16 sm:py-24 lg:py-32">
        <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col gap-7 border-b border-line pb-9 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="font-mono text-[0.62rem] font-bold uppercase tracking-[0.16em] text-orange">{copy.featuredEyebrow}</p>
              <h2 className="mt-5 max-w-4xl font-display text-[clamp(3rem,7vw,6.3rem)] font-semibold uppercase leading-[0.85] tracking-[-0.05em]">{copy.featuredTitle}</h2>
            </div>
            <div className="max-w-md">
              <p className="text-sm leading-7 text-steel">{copy.featuredText}</p>
              <Link href={localePath(locale, "/catalog")} className="mt-5 inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.1em] text-orange hover:text-orange-dark">
                {copy.allProducts}<ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
          <div className="mt-12 grid gap-x-5 gap-y-12 md:grid-cols-2 xl:grid-cols-4">
            {featured.map((product, index) => <ProductCard key={product.id} product={product} locale={locale} index={index} />)}
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-cream py-14 sm:py-20">
        <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-10">
          <p className="font-mono text-[0.62rem] font-bold uppercase tracking-[0.16em] text-orange">{copy.brandsEyebrow}</p>
          <div className="mt-7 grid border-l border-t border-line sm:grid-cols-3">
            {["SAMSUNG", "KÄRCHER", "TOSHIBA"].map((brand, index) => (
              <div key={brand} className="relative grid min-h-40 place-items-center overflow-hidden border-b border-r border-line bg-paper p-8">
                <span className="absolute left-4 top-4 font-mono text-[0.58rem] text-steel">0{index + 1}</span>
                <strong className="font-display text-[clamp(2.7rem,6vw,5.4rem)] font-semibold tracking-[-0.05em]">{brand}</strong>
              </div>
            ))}
          </div>
          <h2 className="mt-8 max-w-4xl font-display text-4xl uppercase leading-[0.95] sm:text-6xl">{copy.brandsTitle}</h2>
        </div>
      </section>

      <section id="business" className="relative overflow-hidden bg-orange py-16 text-white sm:py-24 lg:py-32">
        <div className="absolute inset-0 opacity-15 [background-image:linear-gradient(to_right,currentColor_1px,transparent_1px),linear-gradient(to_bottom,currentColor_1px,transparent_1px)] [background-size:48px_48px]" />
        <div className="relative mx-auto grid max-w-[1600px] gap-12 px-4 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:px-10">
          <div>
            <p className="font-mono text-[0.62rem] font-bold uppercase tracking-[0.16em] text-white/75">{copy.businessEyebrow}</p>
            <h2 className="mt-6 max-w-5xl font-display text-[clamp(3.6rem,9vw,8.5rem)] font-semibold uppercase leading-[0.79] tracking-[-0.055em]">{copy.businessTitle}</h2>
          </div>
          <div className="flex flex-col justify-end border-l border-white/35 pl-6 sm:pl-9">
            <Building2 size={36} strokeWidth={1.3} aria-hidden="true" />
            <p className="mt-7 max-w-xl text-base leading-8 text-white/80">{copy.businessText}</p>
            <Link href={localePath(locale, "/catalog")} className="mt-8 inline-flex min-h-14 w-fit items-center gap-3 border border-white bg-white px-7 text-xs font-extrabold uppercase tracking-[0.1em] text-ink transition-transform hover:-translate-y-1">
              {copy.businessCtaText}<ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

function HomeControlPanel({ locale, productCount }: { locale: Locale; productCount: number }) {
  const labels = locale === localeCode.ru
    ? { title: "Складской контур", city: "Ташкент", coverage: "14 регионов", state: "Предпросмотр", models: "моделей" }
    : { title: "Ombor konturi", city: "Toshkent", coverage: "14 hudud", state: "Ko‘rib chiqish", models: "ta model" };

  return (
    <div className="relative min-h-[520px] overflow-hidden bg-[#daddd8] px-4 py-8 sm:px-8 lg:min-h-full lg:px-10 lg:py-12">
      <div className="absolute inset-0 opacity-70 [background-image:linear-gradient(to_right,rgba(30,35,38,.09)_1px,transparent_1px),linear-gradient(to_bottom,rgba(30,35,38,.09)_1px,transparent_1px)] [background-size:40px_40px]" />
      <div className="relative flex h-full min-h-[460px] flex-col justify-between border border-ink/35 bg-paper/75 p-5 shadow-[18px_22px_0_rgba(30,35,38,.11)] backdrop-blur-[2px] sm:p-7">
        <div className="flex items-center justify-between gap-4 border-b border-ink/25 pb-4 font-mono text-[0.58rem] font-bold uppercase tracking-[0.14em]">
          <span>{labels.title}</span><span className="text-orange">ZETA / 01</span>
        </div>
        <div className="relative my-8 flex flex-1 items-center justify-center">
          <div className="relative aspect-square w-[min(72vw,360px)] rounded-full border border-ink/30">
            <div className="absolute inset-[13%] rounded-full border border-dashed border-ink/35" />
            <div className="absolute inset-[27%] grid place-items-center rounded-full bg-ink text-cream shadow-[0_0_0_16px_rgba(197,58,8,.12)]">
              <span className="font-display text-7xl font-semibold tracking-[-0.06em]">{productCount}</span>
              <span className="font-mono text-[0.58rem] uppercase tracking-[0.14em] text-cream/55">{labels.models}</span>
            </div>
            {["SAMSUNG", "KÄRCHER", "TOSHIBA", "SPORT"].map((label, index) => (
              <span key={label} className={`absolute font-mono text-[0.52rem] font-bold tracking-[0.12em] ${index === 0 ? "left-1/2 top-2 -translate-x-1/2" : index === 1 ? "right-0 top-1/2 -translate-y-1/2" : index === 2 ? "bottom-2 left-1/2 -translate-x-1/2" : "left-0 top-1/2 -translate-y-1/2"}`}>{label}</span>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-3 border-l border-t border-ink/25 font-mono text-[0.56rem] font-bold uppercase tracking-[0.1em]">
          {[labels.city, labels.coverage, labels.state].map((label, index) => (
            <span key={label} className={`border-b border-r border-ink/25 p-3 ${index === 2 ? "text-orange" : ""}`}>{label}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

function DirectionCardView({ direction, locale, openLabel, noSkuLabel }: { direction: DirectionCard; locale: Locale; openLabel: string; noSkuLabel: string }) {
  const label = locale === localeCode.ru ? direction.labelRu : direction.labelUz;
  const note = locale === localeCode.ru ? direction.noteRu : direction.noteUz;
  return (
    <Link href={localePath(locale, direction.href)} className={`group relative min-h-72 overflow-hidden border-b border-r border-line p-6 transition-colors sm:p-8 lg:min-h-80 ${direction.sport ? "bg-ink text-cream hover:bg-[#292f32]" : "bg-paper hover:bg-white"}`}>
      <div className="flex items-start justify-between gap-4">
        <span className={`font-display text-6xl font-semibold leading-none ${direction.sport ? "text-orange-bright" : "text-orange"}`}>{direction.code}</span>
        <ArrowUpRight className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" size={22} aria-hidden="true" />
      </div>
      <div className="absolute inset-x-6 bottom-6 sm:inset-x-8 sm:bottom-8">
        <p className="font-mono text-[0.6rem] font-bold uppercase tracking-[0.13em] opacity-60">{note}</p>
        <h3 className="mt-3 font-display text-4xl font-semibold uppercase leading-[0.92] sm:text-5xl">{label}</h3>
        <div className="mt-6 flex items-center justify-between gap-4 border-t border-current/20 pt-4 font-mono text-[0.58rem] font-bold uppercase tracking-[0.1em]">
          <span>{direction.sport ? noSkuLabel : `${direction.count} / ${openLabel}`}</span>
        </div>
      </div>
    </Link>
  );
}
