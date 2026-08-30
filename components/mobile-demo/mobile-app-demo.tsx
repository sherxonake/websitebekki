"use client";

import {
  Apple,
  BatteryMedium,
  Bot,
  CircleDot,
  Home,
  LayoutGrid,
  PackageCheck,
  RotateCcw,
  Signal,
  Wifi,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
  type RefObject,
} from "react";
import {
  CatalogScreen,
  HomeScreen,
  ProductScreen,
  RequestScreen,
  SelectionScreen,
  StatusScreen,
} from "@/components/mobile-demo/mobile-app-screens";
import { createDemoLead } from "@/lib/demo-leads/client-store";
import {
  DEMO_LEAD_AUDIENCE,
  DEMO_LEAD_CHANNEL,
  DEMO_LEAD_LOCALE,
  DEMO_LEAD_OWNER_TOKEN,
  DEMO_LEAD_USE_CASE,
} from "@/lib/demo-leads/types";
import {
  htmlLang,
  localeCode,
  localePath,
  type Locale,
} from "@/i18n/config";
import {
  MOBILE_AUDIENCE,
  MOBILE_DEMO_LEAD_QUERY_PARAM,
  MOBILE_NAV_SCREEN,
  MOBILE_PLATFORM,
  MOBILE_PRODUCT_GROUP,
  MOBILE_SCREEN,
  type MobileAudience,
  type MobileDemoCopy,
  type MobileNavScreen,
  type MobilePlatform,
  type MobileProductGroup,
  type MobileSafeProductDto,
  type MobileScreen,
} from "@/lib/mobile-demo/types";

interface MobileAppDemoProps {
  copy: MobileDemoCopy;
  locale: Locale;
  products: readonly MobileSafeProductDto[];
  totalProducts: number;
}

interface DeviceFrameProps {
  activeNavScreen: MobileNavScreen;
  copy: MobileDemoCopy;
  createdLeadId: string | null;
  locale: Locale;
  platform: MobilePlatform;
  screenContent: ReactNode;
  selectionCount: number;
  screenContainerRef: RefObject<HTMLDivElement | null>;
  onNavigate: (screen: MobileNavScreen) => void;
  onPlatformChange: (platform: MobilePlatform) => void;
  onReset: () => void;
}

interface PresentationPanelProps {
  copy: MobileDemoCopy;
  createdLeadId: string | null;
  locale: Locale;
  platform: MobilePlatform;
  onPlatformChange: (platform: MobilePlatform) => void;
  onReset: () => void;
}

interface PlatformToggleProps {
  copy: MobileDemoCopy;
  platform: MobilePlatform;
  onChange: (platform: MobilePlatform) => void;
  compact?: boolean;
}

interface NavItem {
  id: MobileNavScreen;
  label: string;
  Icon: LucideIcon;
}

interface MobileDemoLeadIdOverride {
  readonly id: string | null;
}

const mobileDemoUrlListeners = new Set<() => void>();

export function MobileAppDemo({
  copy,
  locale,
  products,
  totalProducts,
}: MobileAppDemoProps) {
  const firstProduct = products.at(0);

  if (!firstProduct) {
    return (
      <div className="grid min-h-svh place-items-center p-6" role="status">
        <p className="max-w-sm border border-line bg-paper p-6 text-sm leading-6 text-steel">
          {copy.catalog.intro}
        </p>
      </div>
    );
  }

  return (
    <MobileAppDemoReady
      copy={copy}
      locale={locale}
      products={products}
      totalProducts={totalProducts}
      firstProduct={firstProduct}
    />
  );
}

interface MobileAppDemoReadyProps extends MobileAppDemoProps {
  firstProduct: MobileSafeProductDto;
}

function MobileAppDemoReady({
  copy,
  locale,
  products,
  totalProducts,
  firstProduct,
}: MobileAppDemoReadyProps) {
  const [platform, setPlatform] = useState<MobilePlatform>(MOBILE_PLATFORM.IOS);
  const [screen, setScreen] = useState<MobileScreen>(MOBILE_SCREEN.HOME);
  const [selectedProductId, setSelectedProductId] = useState(firstProduct.id);
  const [selectionIds, setSelectionIds] = useState<readonly string[]>([]);
  const [productGroup, setProductGroup] = useState<MobileProductGroup>(
    MOBILE_PRODUCT_GROUP.ALL,
  );
  const [audience, setAudience] = useState<MobileAudience>(MOBILE_AUDIENCE.HOME);
  const [hasNavigated, setHasNavigated] = useState(false);
  const [requestError, setRequestError] = useState<string | null>(null);
  const [leadIdOverride, setLeadIdOverride] =
    useState<MobileDemoLeadIdOverride | null>(null);
  const [announcement, setAnnouncement] = useState(copy.shell.demoNote);
  const urlLeadId = useSyncExternalStore(
    subscribeMobileDemoLeadId,
    readMobileDemoLeadIdFromUrl,
    getMobileDemoLeadIdServerSnapshot,
  );
  const createdLeadId = leadIdOverride ? leadIdOverride.id : urlLeadId;
  const requestIdempotencyKeyRef = useRef<string | null>(null);
  const screenContainerRef = useRef<HTMLDivElement>(null);
  const renderedScreen = createdLeadId && !hasNavigated
    ? MOBILE_SCREEN.STATUS
    : screen;
  const previousScreenRef = useRef<MobileScreen>(renderedScreen);

  const selectedProduct = useMemo(
    () => products.find((product) => product.id === selectedProductId) ?? firstProduct,
    [firstProduct, products, selectedProductId],
  );
  const selectedProducts = useMemo(() => {
    const selectedIds = new Set(selectionIds);
    return products.filter((product) => selectedIds.has(product.id));
  }, [products, selectionIds]);

  useEffect(() => {
    if (previousScreenRef.current === renderedScreen) return;
    previousScreenRef.current = renderedScreen;

    const screenContainer = screenContainerRef.current;
    screenContainer?.scrollTo({ top: 0 });
    const frame = window.requestAnimationFrame(() => {
      screenContainer
        ?.querySelector<HTMLElement>("[data-mobile-screen-heading]")
        ?.focus({ preventScroll: true });
    });

    return () => window.cancelAnimationFrame(frame);
  }, [renderedScreen]);

  const handleScreenChange = useCallback((nextScreen: MobileScreen) => {
    setHasNavigated(true);
    setScreen(nextScreen);
  }, []);

  const handleNavigate = useCallback((nextScreen: MobileNavScreen) => {
    handleScreenChange(nextScreen);
    setAnnouncement(`${copy.announcement.screenChanged}: ${copy.nav[nextScreen]}.`);
  }, [copy.announcement.screenChanged, copy.nav, handleScreenChange]);

  const handleCatalogOpen = useCallback(() => {
    handleScreenChange(MOBILE_SCREEN.CATALOG);
    setAnnouncement(`${copy.announcement.screenChanged}: ${copy.catalog.title}.`);
  }, [copy.announcement.screenChanged, copy.catalog.title, handleScreenChange]);

  const handleSelectionOpen = useCallback(() => {
    handleScreenChange(MOBILE_SCREEN.SELECTION);
    setAnnouncement(`${copy.announcement.screenChanged}: ${copy.selection.title}.`);
  }, [copy.announcement.screenChanged, copy.selection.title, handleScreenChange]);

  const handleProductOpen = useCallback((productId: string) => {
    const product = products.find((candidate) => candidate.id === productId);
    if (!product) return;
    setSelectedProductId(productId);
    handleScreenChange(MOBILE_SCREEN.PRODUCT);
    setAnnouncement(`${copy.announcement.screenChanged}: ${product.brand} ${product.model}.`);
  }, [copy.announcement.screenChanged, handleScreenChange, products]);

  const handleProductAdd = useCallback((productId: string) => {
    if (selectionIds.includes(productId)) return;
    setSelectionIds((current) => [...current, productId]);
    setAnnouncement(copy.announcement.added);
  }, [copy.announcement.added, selectionIds]);

  const handleProductRemove = useCallback((productId: string) => {
    setSelectionIds((current) => current.filter((id) => id !== productId));
    setAnnouncement(copy.announcement.removed);
  }, [copy.announcement.removed]);

  const handleRequestOpen = useCallback(() => {
    if (selectedProducts.length === 0) {
      handleScreenChange(MOBILE_SCREEN.SELECTION);
      return;
    }
    requestIdempotencyKeyRef.current = createMobileDemoIdempotencyKey();
    setRequestError(null);
    handleScreenChange(MOBILE_SCREEN.REQUEST);
    setAnnouncement(`${copy.announcement.screenChanged}: ${copy.request.title}.`);
  }, [copy.announcement.screenChanged, copy.request.title, handleScreenChange, selectedProducts.length]);

  const handleRequestConfirm = useCallback(() => {
    if (selectedProducts.length === 0) return;

    const idempotencyKey = requestIdempotencyKeyRef.current ??
      createMobileDemoIdempotencyKey();
    requestIdempotencyKeyRef.current = idempotencyKey;
    setRequestError(null);

    let result: ReturnType<typeof createDemoLead>;

    try {
      result = createDemoLead({
        idempotencyKey,
        channel:
          platform === MOBILE_PLATFORM.IOS
            ? DEMO_LEAD_CHANNEL.IOS
            : DEMO_LEAD_CHANNEL.ANDROID,
        locale:
          locale === localeCode.ru
            ? DEMO_LEAD_LOCALE.RU
            : DEMO_LEAD_LOCALE.UZ,
        audience:
          audience === MOBILE_AUDIENCE.HOME
            ? DEMO_LEAD_AUDIENCE.PRIVATE
            : DEMO_LEAD_AUDIENCE.BUSINESS,
        useCase:
          audience === MOBILE_AUDIENCE.HOME
            ? DEMO_LEAD_USE_CASE.HOME
            : DEMO_LEAD_USE_CASE.OFFICE,
        ownerToken: DEMO_LEAD_OWNER_TOKEN.OPERATOR,
        productLines: selectedProducts.map((product) => ({
          productId: product.id,
          quantity: 1,
        })),
      });
    } catch {
      setRequestError(copy.request.saveError);
      setAnnouncement(copy.announcement.requestSaveFailed);
      return;
    }

    const didUpdateUrl = replaceMobileDemoLeadIdInUrl(result.lead.id);
    setLeadIdOverride(didUpdateUrl ? null : { id: result.lead.id });
    handleScreenChange(MOBILE_SCREEN.STATUS);
    setAnnouncement(copy.announcement.requestSaved);
  }, [
    audience,
    copy.announcement.requestSaveFailed,
    copy.announcement.requestSaved,
    copy.request.saveError,
    handleScreenChange,
    locale,
    platform,
    selectedProducts,
  ]);

  const handleBack = useCallback(() => {
    const nextScreen = getBackScreen(renderedScreen);
    handleScreenChange(nextScreen);
    setAnnouncement(
      `${copy.announcement.screenChanged}: ${getScreenLabel(copy, nextScreen)}.`,
    );
  }, [copy, handleScreenChange, renderedScreen]);

  const handleReset = useCallback(() => {
    setPlatform(MOBILE_PLATFORM.IOS);
    handleScreenChange(MOBILE_SCREEN.HOME);
    setSelectedProductId(firstProduct.id);
    setSelectionIds([]);
    setProductGroup(MOBILE_PRODUCT_GROUP.ALL);
    setAudience(MOBILE_AUDIENCE.HOME);
    requestIdempotencyKeyRef.current = null;
    setRequestError(null);
    const didUpdateUrl = replaceMobileDemoLeadIdInUrl(null);
    setLeadIdOverride(didUpdateUrl ? null : { id: null });
    setAnnouncement(copy.announcement.reset);
  }, [copy.announcement.reset, firstProduct.id, handleScreenChange]);

  const screenContent = (
    <ActiveMobileScreen
      audience={audience}
      copy={copy}
      createdLeadId={createdLeadId}
      requestError={requestError}
      productGroup={productGroup}
      products={products}
      screen={renderedScreen}
      selectedProduct={selectedProduct}
      selectedProducts={selectedProducts}
      selectionIds={selectionIds}
      totalProducts={totalProducts}
      onAudienceChange={setAudience}
      onBack={handleBack}
      onCatalogOpen={handleCatalogOpen}
      onGroupChange={setProductGroup}
      onProductAdd={handleProductAdd}
      onProductOpen={handleProductOpen}
      onProductRemove={handleProductRemove}
      onRequestOpen={handleRequestOpen}
      onSelectionOpen={handleSelectionOpen}
      onRequestConfirm={handleRequestConfirm}
    />
  );
  const activeNavScreen = getActiveNavScreen(renderedScreen);

  return (
    <div className="site-grid relative min-h-svh overflow-hidden px-4 py-6 max-[430px]:p-0 lg:px-8 lg:py-8">
      <div className="pointer-events-none absolute -left-44 top-1/2 size-[30rem] -translate-y-1/2 rounded-full border border-ink/10 max-lg:hidden" />
      <div className="pointer-events-none absolute -left-28 top-1/2 size-[22rem] -translate-y-1/2 rounded-full border border-dashed border-orange/25 max-lg:hidden" />
      <div className="relative mx-auto grid min-h-[calc(100svh-4rem)] max-w-[1420px] items-center gap-12 lg:grid-cols-[minmax(0,1fr)_430px] xl:gap-20">
        <PresentationPanel
          copy={copy}
          createdLeadId={createdLeadId}
          locale={locale}
          platform={platform}
          onPlatformChange={setPlatform}
          onReset={handleReset}
        />
        <div className="flex justify-center max-[430px]:block">
          <DeviceFrame
            activeNavScreen={activeNavScreen}
            copy={copy}
            createdLeadId={createdLeadId}
            locale={locale}
            platform={platform}
            screenContainerRef={screenContainerRef}
            screenContent={screenContent}
            selectionCount={selectionIds.length}
            onNavigate={handleNavigate}
            onPlatformChange={setPlatform}
            onReset={handleReset}
          />
        </div>
      </div>
      <p className="sr-only" aria-live="polite" aria-atomic="true">
        {announcement}
      </p>
    </div>
  );
}

interface RenderScreenInput {
  audience: MobileAudience;
  copy: MobileDemoCopy;
  createdLeadId: string | null;
  requestError: string | null;
  productGroup: MobileProductGroup;
  products: readonly MobileSafeProductDto[];
  screen: MobileScreen;
  selectedProduct: MobileSafeProductDto;
  selectedProducts: readonly MobileSafeProductDto[];
  selectionIds: readonly string[];
  totalProducts: number;
  onAudienceChange: (audience: MobileAudience) => void;
  onBack: () => void;
  onCatalogOpen: () => void;
  onGroupChange: (group: MobileProductGroup) => void;
  onProductAdd: (productId: string) => void;
  onProductOpen: (productId: string) => void;
  onProductRemove: (productId: string) => void;
  onRequestOpen: () => void;
  onSelectionOpen: () => void;
  onRequestConfirm: () => void;
}

function ActiveMobileScreen(input: RenderScreenInput): ReactNode {
  if (input.screen === MOBILE_SCREEN.CATALOG) {
    return (
      <CatalogScreen
        copy={input.copy}
        products={input.products}
        activeGroup={input.productGroup}
        onBack={input.onBack}
        onGroupChange={input.onGroupChange}
        onProductOpen={input.onProductOpen}
      />
    );
  }
  if (input.screen === MOBILE_SCREEN.PRODUCT) {
    return (
      <ProductScreen
        copy={input.copy}
        product={input.selectedProduct}
        isSelected={input.selectionIds.includes(input.selectedProduct.id)}
        onBack={input.onBack}
        onAdd={input.onProductAdd}
        onSelectionOpen={input.onSelectionOpen}
      />
    );
  }
  if (input.screen === MOBILE_SCREEN.SELECTION) {
    return (
      <SelectionScreen
        copy={input.copy}
        products={input.selectedProducts}
        onCatalogOpen={input.onCatalogOpen}
        onProductOpen={input.onProductOpen}
        onRemove={input.onProductRemove}
        onRequestOpen={input.onRequestOpen}
      />
    );
  }
  if (input.screen === MOBILE_SCREEN.REQUEST) {
    return (
      <RequestScreen
        copy={input.copy}
        products={input.selectedProducts}
        audience={input.audience}
        errorMessage={input.requestError}
        onAudienceChange={input.onAudienceChange}
        onBack={input.onBack}
        onRequestConfirm={input.onRequestConfirm}
      />
    );
  }
  if (input.screen === MOBILE_SCREEN.STATUS) {
    return (
      <StatusScreen
        copy={input.copy}
        leadId={input.createdLeadId}
        onCatalogOpen={input.onCatalogOpen}
      />
    );
  }
  return (
    <HomeScreen
      copy={input.copy}
      products={input.products}
      totalProducts={input.totalProducts}
      selectionCount={input.selectionIds.length}
      onCatalogOpen={input.onCatalogOpen}
      onProductOpen={input.onProductOpen}
      onSelectionOpen={input.onSelectionOpen}
    />
  );
}

function PresentationPanel({
  copy,
  createdLeadId,
  locale,
  platform,
  onPlatformChange,
  onReset,
}: PresentationPanelProps) {
  return (
    <section className="relative hidden lg:block" aria-labelledby="mobile-concept-title">
      <p className="flex items-center gap-3 font-mono text-[0.6875rem] font-bold uppercase tracking-[0.16em] text-orange">
        <span className="technical-cross size-5" aria-hidden="true" />
        {copy.shell.prototypeLabel}
      </p>
      <h2 id="mobile-concept-title" className="mt-7 max-w-3xl font-display text-[clamp(4.5rem,7vw,8rem)] font-semibold uppercase leading-[0.76] tracking-[-0.06em]">
        {copy.shell.presentationTitle}
      </h2>
      <p className="mt-7 max-w-2xl text-base font-semibold leading-8 text-steel">
        {copy.shell.presentationText}
      </p>

      <div className="mt-10 grid max-w-2xl gap-8 xl:grid-cols-2">
        <div>
          <p className="font-mono text-[0.625rem] font-bold uppercase tracking-[0.13em] text-steel">
            {copy.shell.flowLabel}
          </p>
          <ol className="mt-4 grid grid-cols-2 border-l border-t border-line">
            {copy.shell.flowSteps.map((step, index) => (
              <li key={step} className="flex min-h-14 items-center gap-3 border-b border-r border-line bg-paper/85 px-3">
                <span className="font-display text-xl text-orange">0{index + 1}</span>
                <span className="text-[0.6875rem] font-extrabold uppercase tracking-[0.05em]">{step}</span>
              </li>
            ))}
          </ol>
        </div>
        <div>
          <p className="font-mono text-[0.625rem] font-bold uppercase tracking-[0.13em] text-steel">
            {copy.shell.platformLabel}
          </p>
          <PlatformToggle
            copy={copy}
            platform={platform}
            onChange={onPlatformChange}
          />
          <nav className="mt-5 flex items-center gap-2" aria-label={copy.shell.localeLabel}>
            <LocaleLink
              locale={localeCode.ru}
              activeLocale={locale}
              label="RU"
              leadId={createdLeadId}
            />
            <LocaleLink
              locale={localeCode.uz}
              activeLocale={locale}
              label="UZ"
              leadId={createdLeadId}
            />
          </nav>
        </div>
      </div>

      <div className="mt-8 flex max-w-2xl items-start justify-between gap-5 border-l-2 border-orange bg-orange/5 p-4">
        <p className="max-w-xl text-xs font-semibold leading-6 text-steel">{copy.shell.demoNote}</p>
        <button
          type="button"
          onClick={onReset}
          className="inline-flex min-h-11 shrink-0 items-center gap-2 border border-ink px-3 text-[0.6875rem] font-extrabold uppercase tracking-[0.07em] transition-colors hover:bg-ink hover:text-cream"
        >
          <RotateCcw size={14} aria-hidden="true" />
          {copy.shell.reset}
        </button>
      </div>
    </section>
  );
}

function DeviceFrame({
  activeNavScreen,
  copy,
  createdLeadId,
  locale,
  platform,
  screenContainerRef,
  screenContent,
  selectionCount,
  onNavigate,
  onPlatformChange,
  onReset,
}: DeviceFrameProps) {
  const frameShape = platform === MOBILE_PLATFORM.IOS
    ? "rounded-[3.35rem]"
    : "rounded-[2.3rem]";

  return (
    <section
      className={`relative flex h-[min(844px,calc(100svh-3rem))] w-full max-w-[390px] flex-col overflow-hidden border-[8px] border-ink bg-paper shadow-[22px_28px_0_rgba(30,35,38,.13)] max-[430px]:h-svh max-[430px]:max-w-none max-[430px]:rounded-none max-[430px]:border-0 max-[430px]:shadow-none ${frameShape}`}
      aria-label={copy.shell.devicePreview}
    >
      <DeviceStatusBar platform={platform} />
      <div className="border-b border-line bg-paper px-3 pb-2">
        <div className="flex min-h-12 items-center justify-between gap-3 lg:justify-center">
          <div className="flex items-center gap-2 font-display text-xl font-bold tracking-[-0.04em]">
            <span className="grid size-7 place-items-center border border-ink font-body text-[0.625rem] font-extrabold">Z</span>
            ZETA.UZ
          </div>
          <nav className="flex lg:hidden" aria-label={copy.shell.localeLabel}>
            <LocaleLink
              locale={localeCode.ru}
              activeLocale={locale}
              label="RU"
              leadId={createdLeadId}
              compact
            />
            <LocaleLink
              locale={localeCode.uz}
              activeLocale={locale}
              label="UZ"
              leadId={createdLeadId}
              compact
            />
          </nav>
        </div>
        <PlatformToggle
          copy={copy}
          platform={platform}
          onChange={onPlatformChange}
          compact
        />
        <div className="mt-2 flex min-h-11 items-center gap-2 border border-orange/30 bg-orange/5 px-2">
          <span className="shrink-0 bg-orange px-2 py-1 font-mono text-[0.625rem] font-bold uppercase tracking-[0.08em] text-white">
            {copy.common.demoBadge}
          </span>
          <p className="min-w-0 flex-1 text-[0.625rem] font-semibold leading-4 text-steel">
            {copy.common.demoNotice}
          </p>
          <button
            type="button"
            onClick={onReset}
            className="grid size-11 shrink-0 place-items-center border-l border-line text-ink transition-colors hover:bg-ink hover:text-cream"
            aria-label={copy.shell.reset}
          >
            <RotateCcw size={16} aria-hidden="true" />
          </button>
        </div>
      </div>
      <div
        ref={screenContainerRef}
        id="mobile-app-screen"
        className="min-h-0 flex-1 overflow-y-auto overscroll-contain bg-cream"
      >
        {screenContent}
      </div>
      <BottomNavigation
        activeScreen={activeNavScreen}
        copy={copy}
        platform={platform}
        selectionCount={selectionCount}
        onNavigate={onNavigate}
      />
      <DeviceNavigationBar platform={platform} />
    </section>
  );
}

function PlatformToggle({
  copy,
  platform,
  onChange,
  compact = false,
}: PlatformToggleProps) {
  const marginClassName = compact ? "mt-0 lg:hidden" : "mt-4";

  return (
    <div
      className={`grid grid-cols-2 border border-line bg-paper p-1 ${marginClassName}`}
      role="group"
      aria-label={copy.shell.platformLabel}
    >
      <button
        type="button"
        onClick={() => onChange(MOBILE_PLATFORM.IOS)}
        aria-pressed={platform === MOBILE_PLATFORM.IOS}
        className={`inline-flex min-h-12 items-center justify-center gap-2 px-3 font-display text-sm uppercase transition-colors ${getPlatformStyle(platform === MOBILE_PLATFORM.IOS)}`}
      >
        <Apple size={15} aria-hidden="true" />
        iOS
      </button>
      <button
        type="button"
        onClick={() => onChange(MOBILE_PLATFORM.ANDROID)}
        aria-pressed={platform === MOBILE_PLATFORM.ANDROID}
        className={`inline-flex min-h-12 items-center justify-center gap-2 px-3 font-display text-sm uppercase transition-colors ${getPlatformStyle(platform === MOBILE_PLATFORM.ANDROID)}`}
      >
        <Bot size={15} aria-hidden="true" />
        Android
      </button>
    </div>
  );
}

function LocaleLink({
  locale,
  activeLocale,
  label,
  leadId,
  compact = false,
}: {
  locale: Locale;
  activeLocale: Locale;
  label: string;
  leadId: string | null;
  compact?: boolean;
}) {
  const isActive = locale === activeLocale;
  const sizeClassName = compact ? "min-w-11" : "min-w-12";

  return (
    <Link
      href={getMobileDemoLocaleHref(locale, leadId)}
      hrefLang={htmlLang(locale)}
      lang={locale === localeCode.ru ? "ru" : "uz-Latn"}
      aria-current={isActive ? "page" : undefined}
      className={`grid min-h-11 ${sizeClassName} place-items-center border border-ink font-mono text-[0.625rem] font-bold transition-colors ${getLocaleStyle(isActive)}`}
    >
      {label}
    </Link>
  );
}

function BottomNavigation({
  activeScreen,
  copy,
  platform,
  selectionCount,
  onNavigate,
}: {
  activeScreen: MobileNavScreen;
  copy: MobileDemoCopy;
  platform: MobilePlatform;
  selectionCount: number;
  onNavigate: (screen: MobileNavScreen) => void;
}) {
  const navItems: readonly NavItem[] = [
    { id: MOBILE_NAV_SCREEN.HOME, label: copy.nav.home, Icon: Home },
    { id: MOBILE_NAV_SCREEN.CATALOG, label: copy.nav.catalog, Icon: LayoutGrid },
    { id: MOBILE_NAV_SCREEN.SELECTION, label: copy.nav.selection, Icon: PackageCheck },
    { id: MOBILE_NAV_SCREEN.STATUS, label: copy.nav.status, Icon: CircleDot },
  ];

  return (
    <nav className="grid grid-cols-4 border-t border-line bg-paper" aria-label={copy.nav.label}>
      {navItems.map((item) => {
        const isActive = item.id === activeScreen;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onNavigate(item.id)}
            aria-current={isActive ? "page" : undefined}
            aria-controls="mobile-app-screen"
            className={`relative flex min-h-[4.1rem] flex-col items-center justify-center gap-1 px-1 transition-colors ${getNavStyle(isActive, platform)}`}
          >
            <item.Icon size={18} strokeWidth={isActive ? 2.2 : 1.6} aria-hidden="true" />
            <span className="max-w-full truncate text-[0.625rem] font-extrabold uppercase tracking-[0.03em]">
              {item.label}
            </span>
            {item.id === MOBILE_NAV_SCREEN.SELECTION && selectionCount > 0 ? (
              <span className="absolute right-3 top-1.5 grid size-5 place-items-center rounded-full bg-orange font-mono text-[0.625rem] font-bold text-white">
                {selectionCount}
              </span>
            ) : null}
          </button>
        );
      })}
    </nav>
  );
}

function DeviceStatusBar({ platform }: { platform: MobilePlatform }) {
  const isIos = platform === MOBILE_PLATFORM.IOS;

  return (
    <div className="relative flex h-8 shrink-0 items-center justify-between bg-paper px-5 font-mono text-[0.55rem] font-bold" aria-hidden="true">
      <span>{isIos ? "9:41" : "12:30"}</span>
      {isIos ? (
        <span className="absolute left-1/2 top-1 h-5 w-20 -translate-x-1/2 rounded-full bg-ink" />
      ) : (
        <span className="absolute left-1/2 top-2 size-3 -translate-x-1/2 rounded-full border-2 border-[#475054] bg-ink" />
      )}
      <span className="flex items-center gap-1">
        <Signal size={11} />
        <Wifi size={11} />
        <BatteryMedium size={13} />
      </span>
    </div>
  );
}

function DeviceNavigationBar({ platform }: { platform: MobilePlatform }) {
  if (platform === MOBILE_PLATFORM.IOS) {
    return (
      <div className="grid h-5 shrink-0 place-items-center bg-paper" aria-hidden="true">
        <span className="h-1 w-28 rounded-full bg-ink" />
      </div>
    );
  }

  return (
    <div className="flex h-6 shrink-0 items-center justify-center gap-8 bg-paper" aria-hidden="true">
      <span className="size-2 border border-ink" />
      <span className="size-2 rounded-full border border-ink" />
      <span className="h-0 w-0 border-y-[4px] border-r-[7px] border-y-transparent border-r-ink" />
    </div>
  );
}

function getBackScreen(screen: MobileScreen): MobileScreen {
  if (screen === MOBILE_SCREEN.PRODUCT) return MOBILE_SCREEN.CATALOG;
  if (screen === MOBILE_SCREEN.REQUEST) return MOBILE_SCREEN.SELECTION;
  if (screen === MOBILE_SCREEN.CATALOG) return MOBILE_SCREEN.HOME;
  return MOBILE_SCREEN.HOME;
}

function getScreenLabel(copy: MobileDemoCopy, screen: MobileScreen): string {
  if (screen === MOBILE_SCREEN.CATALOG) return copy.catalog.title;
  if (screen === MOBILE_SCREEN.SELECTION) return copy.selection.title;
  if (screen === MOBILE_SCREEN.REQUEST) return copy.request.title;
  if (screen === MOBILE_SCREEN.STATUS) return copy.status.title;
  if (screen === MOBILE_SCREEN.PRODUCT) return copy.product.modelLabel;
  return copy.nav.home;
}

function getActiveNavScreen(screen: MobileScreen): MobileNavScreen {
  if (screen === MOBILE_SCREEN.PRODUCT) return MOBILE_NAV_SCREEN.CATALOG;
  if (screen === MOBILE_SCREEN.REQUEST) return MOBILE_NAV_SCREEN.SELECTION;
  if (screen === MOBILE_SCREEN.CATALOG) return MOBILE_NAV_SCREEN.CATALOG;
  if (screen === MOBILE_SCREEN.SELECTION) return MOBILE_NAV_SCREEN.SELECTION;
  if (screen === MOBILE_SCREEN.STATUS) return MOBILE_NAV_SCREEN.STATUS;
  return MOBILE_NAV_SCREEN.HOME;
}

function getPlatformStyle(isActive: boolean): string {
  return isActive
    ? "bg-ink text-cream"
    : "bg-transparent text-steel hover:bg-cream hover:text-ink";
}

function getLocaleStyle(isActive: boolean): string {
  return isActive
    ? "bg-orange text-white"
    : "bg-transparent text-ink hover:bg-ink hover:text-cream";
}

function getNavStyle(
  isActive: boolean,
  platform: MobilePlatform,
): string {
  if (isActive && platform === MOBILE_PLATFORM.ANDROID) {
    return "bg-orange/10 text-orange-dark";
  }
  return isActive
    ? "bg-ink text-cream"
    : "bg-paper text-steel hover:bg-cream hover:text-ink";
}

function createMobileDemoIdempotencyKey(): string {
  const randomId = globalThis.crypto?.randomUUID?.() ??
    `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
  return `mobile-demo:${randomId}`;
}

function readMobileDemoLeadIdFromUrl(): string | null {
  const leadId = new URL(window.location.href).searchParams.get(
    MOBILE_DEMO_LEAD_QUERY_PARAM,
  );
  return leadId &&
    leadId.length <= 160 &&
    /^DEMO-LOCAL-LEAD-[A-Z0-9-]+$/.test(leadId)
    ? leadId
    : null;
}

function replaceMobileDemoLeadIdInUrl(leadId: string | null): boolean {
  try {
    const url = new URL(window.location.href);
    if (leadId) {
      url.searchParams.set(MOBILE_DEMO_LEAD_QUERY_PARAM, leadId);
    } else {
      url.searchParams.delete(MOBILE_DEMO_LEAD_QUERY_PARAM);
    }
    window.history.replaceState(
      window.history.state,
      "",
      `${url.pathname}${url.search}${url.hash}`,
    );
  } catch {
    return false;
  }

  mobileDemoUrlListeners.forEach((listener) => {
    try {
      listener();
    } catch {
      // The registry write has already succeeded; a UI subscriber must not
      // turn that persisted success into a failed-save message.
    }
  });
  return true;
}

function subscribeMobileDemoLeadId(listener: () => void): () => void {
  mobileDemoUrlListeners.add(listener);
  window.addEventListener("popstate", listener);
  return () => {
    mobileDemoUrlListeners.delete(listener);
    window.removeEventListener("popstate", listener);
  };
}

function getMobileDemoLeadIdServerSnapshot(): null {
  return null;
}

function getMobileDemoLocaleHref(
  locale: Locale,
  leadId: string | null,
): string {
  const pathname = localePath(locale, "/mobile-app");
  return leadId
    ? `${pathname}?${MOBILE_DEMO_LEAD_QUERY_PARAM}=${encodeURIComponent(leadId)}`
    : pathname;
}
