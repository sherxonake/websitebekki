import type { Metadata } from "next";
import { ArrowLeft, ArrowRight, Boxes, MapPinned, Tag } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AddToCartButton } from "@/components/add-to-cart-button";
import { ProductCard } from "@/components/product-card";
import { ProductStage } from "@/components/product-stage";
import { isLocale, localeCode, localePath, type Locale } from "@/i18n/config";
import { getPageCopy } from "@/i18n/page-copy";
import {
  getRelatedStorefrontProducts,
  getStorefrontProductBySlug,
  type StorefrontProductDto,
} from "@/lib/storefront/repository";

interface ProductPageParams {
  locale: string;
  slug: string;
}

interface ProductPageProps {
  params: Promise<ProductPageParams>;
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { locale: localeValue, slug } = await params;
  if (!isLocale(localeValue)) notFound();
  const product = getStorefrontProductBySlug(slug);
  if (!product) notFound();
  const categoryName = getCategoryName(product, localeValue);
  return {
    title: `${product.brand} ${product.model}`,
    description: `${product.brand} ${product.model} · ${categoryName} · ZETA.UZ`,
    robots: { index: false, follow: false },
    alternates: { canonical: localePath(localeValue, `/catalog/${product.slug}`) },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { locale: localeValue, slug } = await params;
  if (!isLocale(localeValue)) notFound();
  const locale = localeValue;
  const product = getStorefrontProductBySlug(slug);
  if (!product) notFound();
  const related = getRelatedStorefrontProducts(slug, 4);
  const copy = getPageCopy(locale).product;
  const categoryName = getCategoryName(product, locale);
  const departmentName = locale === localeCode.ru ? product.departmentNameRu : product.departmentNameUzLatn;
  const categoryDescription = getCategoryDescription(product.categoryId, locale);
  const safeTitle = `${product.brand} ${product.model}`;
  const showDraftName = locale === localeCode.ru && product.nameRu.toLocaleLowerCase("ru") !== safeTitle.toLocaleLowerCase("ru");

  return (
    <div className="pb-20 md:pb-0">
      <nav className="border-b border-line bg-paper" aria-label={locale === localeCode.ru ? "Хлебные крошки" : "Navigatsiya yo‘li"}>
        <div className="mx-auto flex min-h-12 max-w-[1600px] items-center gap-2 overflow-x-auto px-4 font-mono text-[0.58rem] font-bold uppercase tracking-[0.12em] text-steel sm:px-6 lg:px-10">
          <Link href={localePath(locale, "/catalog")} className="inline-flex items-center gap-2 hover:text-orange"><ArrowLeft size={13} aria-hidden="true" />{departmentName}</Link>
          <span>/</span><span>{categoryName}</span><span>/</span><span className="text-ink">{product.model}</span>
        </div>
      </nav>

      <section className="border-b border-line">
        <div className="mx-auto grid min-w-0 max-w-[1600px] lg:grid-cols-[1.08fr_0.92fr]">
          <div className="min-w-0 border-line lg:border-r">
            <ProductStage brand={product.brand} model={product.model} categoryId={product.categoryId} categoryName={categoryName} />
          </div>
          <div className="flex min-w-0 flex-col justify-between bg-paper p-5 sm:p-8 lg:p-10 xl:p-14">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-[0.58rem] font-bold uppercase tracking-[0.14em]">
                <span className="text-orange">{copy.preview}</span>
                <span className="border border-line px-3 py-2 text-steel">ZETA / {product.id.slice(-6).toUpperCase()}</span>
              </div>
              <p className="mt-10 font-mono text-[0.62rem] font-bold uppercase tracking-[0.15em] text-steel">{categoryName}</p>
              <h1 className="mt-4 font-display text-[clamp(4.4rem,9vw,8.8rem)] font-semibold uppercase leading-[0.76] tracking-[-0.065em]">
                <span className="block text-[0.56em] text-steel">{product.brand}</span>
                <span className="mt-2 block break-all">{product.model}</span>
              </h1>
              {showDraftName ? <p className="mt-7 max-w-xl border-l-2 border-line pl-4 text-xs leading-6 text-steel"><span className="block font-mono text-[0.56rem] font-bold uppercase tracking-[0.12em] text-orange">{copy.draftLabel}</span>{product.nameRu}</p> : null}
            </div>

            <div className="mt-10">
              <div className="border-y border-line py-5">
                <strong className="font-display text-3xl uppercase text-orange sm:text-4xl">{copy.priceStatus}</strong>
              </div>
              <div className="mt-5 grid gap-3 sm:grid-cols-[1fr_auto]">
                <AddToCartButton productId={product.id} productName={safeTitle} locale={locale} className="min-h-14 w-full px-6" />
                <Link href={localePath(locale, "/cart")} className="button-secondary min-h-14 px-6">{copy.collectionLink}<ArrowRight size={16} aria-hidden="true" /></Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="site-grid border-b border-line py-14 sm:py-20 lg:py-24">
        <div className="mx-auto grid max-w-[1600px] gap-10 px-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-10">
          <div>
            <p className="font-mono text-[0.62rem] font-bold uppercase tracking-[0.15em] text-orange">{copy.aboutEyebrow}</p>
            <h2 className="mt-5 font-display text-[clamp(3rem,6vw,6rem)] font-semibold uppercase leading-[0.86] tracking-[-0.05em]">{categoryName}</h2>
            <p className="mt-7 max-w-2xl text-base leading-8 text-steel sm:text-lg">{categoryDescription}</p>
            <p className="mt-7 max-w-xl border border-orange/30 bg-orange/5 p-4 text-xs leading-6 text-steel">{copy.blockedNotice}</p>
          </div>
          <dl className="grid border-l border-t border-line bg-paper sm:grid-cols-2">
            {[
              { icon: Tag, label: copy.brand, value: product.brand },
              { icon: Boxes, label: copy.model, value: product.model },
              { icon: MapPinned, label: copy.warehouseLabel, value: copy.warehouseText },
              { icon: ArrowRight, label: copy.coverageLabel, value: copy.coverageText },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="min-h-40 border-b border-r border-line p-5 sm:p-6">
                  <Icon size={20} className="text-orange" strokeWidth={1.5} aria-hidden="true" />
                  <dt className="mt-6 font-mono text-[0.58rem] font-bold uppercase tracking-[0.13em] text-steel">{item.label}</dt>
                  <dd className="mt-2 break-words font-display text-2xl font-semibold uppercase">{item.value}</dd>
                </div>
              );
            })}
          </dl>
        </div>
      </section>

      <section className="bg-paper py-16 sm:py-24">
        <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col gap-6 border-b border-line pb-7 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-[0.62rem] font-bold uppercase tracking-[0.15em] text-orange">{copy.relatedEyebrow}</p>
              <h2 className="mt-4 font-display text-4xl uppercase sm:text-6xl">{copy.relatedTitle}</h2>
            </div>
            <Link href={localePath(locale, "/catalog")} className="inline-flex min-h-11 items-center gap-2 text-xs font-extrabold uppercase tracking-[0.1em] text-orange hover:text-orange-dark">{copy.allProducts}<ArrowRight size={15} aria-hidden="true" /></Link>
          </div>
          <div className="mt-12 grid gap-x-5 gap-y-12 md:grid-cols-2 xl:grid-cols-4">
            {related.map((item, index) => <ProductCard key={item.id} product={item} locale={locale} index={index} />)}
          </div>
        </div>
      </section>

      <div className="fixed inset-x-0 bottom-0 z-[60] border-t border-ink/15 bg-paper/95 px-3 pt-3 shadow-[0_-16px_45px_rgba(30,35,38,0.14)] backdrop-blur-xl pb-[max(0.75rem,env(safe-area-inset-bottom))] md:hidden">
        <div className="mx-auto grid max-w-xl grid-cols-[1fr_auto] items-center gap-3">
          <div className="min-w-0"><span className="block truncate font-display text-lg font-semibold uppercase">{product.brand} {product.model}</span><span className="mt-1 block text-[0.62rem] font-semibold text-orange">{copy.priceStatus}</span></div>
          <AddToCartButton productId={product.id} productName={safeTitle} locale={locale} compact announce={false} className="min-h-12" />
        </div>
      </div>
    </div>
  );
}

function getCategoryName(product: StorefrontProductDto, locale: Locale): string {
  return locale === localeCode.ru ? product.categoryNameRu : product.categoryNameUzLatn;
}

function getCategoryDescription(categoryId: string, locale: Locale): string {
  const descriptions = {
    "cat-laundry": ["Техника для ежедневного ухода за одеждой в доме, апартаментах и коммерческих объектах.", "Uy, apartament va tijorat obyektlarida kiyimlarni kundalik parvarishlash texnikasi."],
    "cat-refrigeration": ["Холодильное оборудование для хранения продуктов и организации современной кухни.", "Mahsulotlarni saqlash va zamonaviy oshxonani tashkil qilish uchun sovutish texnikasi."],
    "cat-tv-video": ["Экраны для дома, переговорных, гостиниц и общественных пространств.", "Uy, muzokara xonalari, mehmonxonalar va jamoat joylari uchun ekranlar."],
    "cat-kitchen": ["Встраиваемая и отдельностоящая техника для кухни и пищевых зон.", "Oshxona va ovqatlanish hududlari uchun o‘rnatiladigan va alohida turadigan texnika."],
    "cat-climate": ["Климатическая техника для управляемого комфорта в жилых и рабочих помещениях.", "Turar va ish joylarida boshqariladigan qulaylik uchun iqlim texnikasi."],
    "cat-home-vacuums": ["Решения для регулярной сухой и влажной уборки дома и небольших объектов.", "Uy va kichik obyektlarda muntazam quruq hamda nam tozalash yechimlari."],
    "cat-professional-cleaning": ["Профессиональная техника для клининговых команд и интенсивной эксплуатации.", "Klining jamoalari va intensiv foydalanish uchun professional texnika."],
    "cat-pressure-washers": ["Оборудование высокого давления для наружных поверхностей, транспорта и хозяйственных задач.", "Tashqi yuzalar, transport va xo‘jalik vazifalari uchun yuqori bosimli uskunalar."],
    "cat-floor-care": ["Техника для системного ухода за твёрдыми и текстильными напольными покрытиями.", "Qattiq va to‘qimachilik pol qoplamalarini tizimli parvarishlash texnikasi."],
    "cat-air-treatment": ["Оборудование для работы с качеством воздуха в жилых и коммерческих помещениях.", "Turar va tijorat xonalarida havo sifati bilan ishlash uchun uskunalar."],
    "cat-cleaning-accessories": ["Дополнения и расходные компоненты для уборочной техники.", "Tozalash texnikasi uchun qo‘shimcha va sarflanadigan qismlar."],
    "cat-cleaning-chemicals": ["Специализированные средства для разных поверхностей и задач уборки.", "Turli yuzalar va tozalash vazifalari uchun maxsus vositalar."],
  } as const;
  const fallback = ["Модель из рабочего каталога ZETA.UZ. Подробные характеристики будут добавлены после проверки данных.", "ZETA.UZ ishchi katalogidagi model. Batafsil xususiyatlar ma’lumotlar tekshirilgach qo‘shiladi."] as const;
  const copy = descriptions[categoryId as keyof typeof descriptions] ?? fallback;
  return locale === localeCode.ru ? copy[0] : copy[1];
}
