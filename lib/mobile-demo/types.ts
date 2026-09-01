import type { DemoLeadStatus } from "@/lib/demo-leads/types";

export const MOBILE_DEMO_PATH = "/mobile-app" as const;
export const MOBILE_DEMO_LEAD_QUERY_PARAM = "demoLead" as const;

export const MOBILE_PLATFORM = {
  IOS: "ios",
  ANDROID: "android",
} as const;

export type MobilePlatform =
  (typeof MOBILE_PLATFORM)[keyof typeof MOBILE_PLATFORM];

export const MOBILE_SCREEN = {
  HOME: "home",
  CATALOG: "catalog",
  PRODUCT: "product",
  SELECTION: "selection",
  REQUEST: "request",
  STATUS: "status",
} as const;

export type MobileScreen =
  (typeof MOBILE_SCREEN)[keyof typeof MOBILE_SCREEN];

export const MOBILE_NAV_SCREEN = {
  HOME: MOBILE_SCREEN.HOME,
  CATALOG: MOBILE_SCREEN.CATALOG,
  SELECTION: MOBILE_SCREEN.SELECTION,
  STATUS: MOBILE_SCREEN.STATUS,
} as const;

export type MobileNavScreen =
  (typeof MOBILE_NAV_SCREEN)[keyof typeof MOBILE_NAV_SCREEN];

export const MOBILE_PRODUCT_GROUP = {
  ALL: "all",
  APPLIANCES: "dept-appliances",
  CLEANING: "dept-cleaning-care",
} as const;

export type MobileProductGroup =
  (typeof MOBILE_PRODUCT_GROUP)[keyof typeof MOBILE_PRODUCT_GROUP];

export const MOBILE_AUDIENCE = {
  HOME: "home",
  BUSINESS: "business",
} as const;

export type MobileAudience =
  (typeof MOBILE_AUDIENCE)[keyof typeof MOBILE_AUDIENCE];

export const MOBILE_SAFE_PRODUCT_FIELDS = [
  "id",
  "brand",
  "model",
  "categoryId",
  "categoryName",
] as const;

export interface MobileSafeProductDto {
  id: string;
  brand: string;
  model: string;
  categoryId: string;
  categoryName: string;
}

export interface MobileDemoWorkspaceDto {
  products: readonly MobileSafeProductDto[];
  totalProducts: number;
}

export interface MobileDemoMetaCopy {
  title: string;
  description: string;
}

export interface MobileDemoShellCopy {
  prototypeLabel: string;
  presentationTitle: string;
  presentationText: string;
  flowLabel: string;
  platformLabel: string;
  localeLabel: string;
  demoNote: string;
  reset: string;
  devicePreview: string;
  flowSteps: readonly string[];
}

export interface MobileDemoCommonCopy {
  back: string;
  open: string;
  add: string;
  added: string;
  remove: string;
  continue: string;
  priceAvailabilityPending: string;
  selectionCount: string;
  demoBadge: string;
  demoNotice: string;
}

export interface MobileDemoNavCopy {
  label: string;
  home: string;
  catalog: string;
  selection: string;
  status: string;
}

export interface MobileDemoHomeCopy {
  eyebrow: string;
  title: string;
  titleAccent: string;
  intro: string;
  primaryCta: string;
  secondaryCta: string;
  featuredTitle: string;
  featuredNote: string;
  sourceTotalLabel: string;
  coverageTitle: string;
  coverageText: string;
  serviceTitle: string;
  serviceText: string;
  sportTitle: string;
  sportText: string;
  comingSoon: string;
  skuZero: string;
}

export interface MobileDemoCatalogFilterCopy {
  all: string;
  appliances: string;
  cleaning: string;
}

export interface MobileDemoCatalogCopy {
  eyebrow: string;
  title: string;
  intro: string;
  filterLabel: string;
  resultLabel: string;
  filters: Record<MobileProductGroup, string>;
}

export interface MobileDemoProductCopy {
  eyebrow: string;
  modelLabel: string;
  categoryLabel: string;
  commercialTitle: string;
  commercialText: string;
  selectionCta: string;
  openSelection: string;
}

export interface MobileDemoSelectionCopy {
  eyebrow: string;
  title: string;
  intro: string;
  emptyTitle: string;
  emptyText: string;
  emptyCta: string;
  requestCta: string;
  localOnly: string;
}

export interface MobileDemoRequestCopy {
  eyebrow: string;
  title: string;
  intro: string;
  audienceLabel: string;
  audienceHome: string;
  audienceBusiness: string;
  contactLabel: string;
  contactValue: string;
  regionLabel: string;
  regionValue: string;
  commercialLabel: string;
  commercialValue: string;
  cta: string;
  submitNotice: string;
  saveError: string;
}

export interface MobileDemoStatusCopy {
  eyebrow: string;
  title: string;
  intro: string;
  idleValue: string;
  unavailableValue: string;
  localIdLabel: string;
  localIdIdle: string;
  localIdUnavailable: string;
  notOrder: string;
  paymentNotice: string;
  registryNotice: string;
  unavailableNotice: string;
  currentLabel: string;
  statusLabels: Record<DemoLeadStatus, string>;
  restart: string;
}

export interface MobileDemoAnnouncementCopy {
  screenChanged: string;
  added: string;
  removed: string;
  reset: string;
  requestSaved: string;
  requestSaveFailed: string;
}

export interface MobileDemoCopy {
  meta: MobileDemoMetaCopy;
  shell: MobileDemoShellCopy;
  common: MobileDemoCommonCopy;
  nav: MobileDemoNavCopy;
  home: MobileDemoHomeCopy;
  catalog: MobileDemoCatalogCopy;
  product: MobileDemoProductCopy;
  selection: MobileDemoSelectionCopy;
  request: MobileDemoRequestCopy;
  status: MobileDemoStatusCopy;
  announcement: MobileDemoAnnouncementCopy;
}
