export const DEMO_LEAD_STORAGE = {
  KEY: "zeta.demo.leads.v1",
  VERSION: 1,
  MAX_LEADS: 50,
  MAX_PRODUCT_LINES: 12,
  MIN_QUANTITY: 1,
  MAX_QUANTITY: 20,
  MAX_HISTORY_EVENTS: 64,
  MAX_IDEMPOTENCY_KEY_LENGTH: 160,
  MAX_PRODUCT_ID_LENGTH: 80,
} as const;

export const DEMO_LEAD_CHANNEL = {
  SITE: "site-demo",
  IOS: "ios-mock",
  ANDROID: "android-mock",
} as const;

export type DemoLeadChannel =
  (typeof DEMO_LEAD_CHANNEL)[keyof typeof DEMO_LEAD_CHANNEL];

export const DEMO_LEAD_LOCALE = {
  RU: "ru",
  UZ: "uz",
} as const;

export type DemoLeadLocale =
  (typeof DEMO_LEAD_LOCALE)[keyof typeof DEMO_LEAD_LOCALE];

export const DEMO_LEAD_AUDIENCE = {
  PRIVATE: "private",
  BUSINESS: "business",
} as const;

export type DemoLeadAudience =
  (typeof DEMO_LEAD_AUDIENCE)[keyof typeof DEMO_LEAD_AUDIENCE];

export const DEMO_LEAD_USE_CASE = {
  HOME: "home",
  OFFICE: "office",
  HOTEL: "hotel",
  RETAIL: "retail",
  CLEANING: "cleaning",
  SPORT: "sport",
  OTHER: "other",
} as const;

export type DemoLeadUseCase =
  (typeof DEMO_LEAD_USE_CASE)[keyof typeof DEMO_LEAD_USE_CASE];

export const DEMO_LEAD_REGION_CODE = {
  ANDIJAN: "UZ-AN",
  BUKHARA: "UZ-BU",
  FERGANA: "UZ-FA",
  JIZZAKH: "UZ-JI",
  NAMANGAN: "UZ-NG",
  NAVOIY: "UZ-NW",
  QASHQADARYO: "UZ-QA",
  QORAQALPOGISTON: "UZ-QR",
  SAMARKAND: "UZ-SA",
  SIRDARYO: "UZ-SI",
  SURXONDARYO: "UZ-SU",
  TASHKENT_CITY: "UZ-TK",
  TASHKENT_REGION: "UZ-TO",
  XORAZM: "UZ-XO",
} as const;

export type DemoLeadRegionCode =
  (typeof DEMO_LEAD_REGION_CODE)[keyof typeof DEMO_LEAD_REGION_CODE];

export const DEMO_LEAD_OWNER_TOKEN = {
  OPERATOR: "D-01",
} as const;

export type DemoLeadOwnerToken =
  (typeof DEMO_LEAD_OWNER_TOKEN)[keyof typeof DEMO_LEAD_OWNER_TOKEN];

export const DEMO_LEAD_STATUS = {
  NEW: "new",
  CONTACT: "contact",
  REQUEST_CONFIRMATION: "request-confirmation",
  AVAILABILITY_CHECK: "availability-check",
  DELIVERY_ALIGNMENT: "delivery-alignment",
  COMPLETE: "complete",
} as const;

export type DemoLeadStatus =
  (typeof DEMO_LEAD_STATUS)[keyof typeof DEMO_LEAD_STATUS];

export const DEMO_LEAD_STATUS_FLOW = [
  DEMO_LEAD_STATUS.NEW,
  DEMO_LEAD_STATUS.CONTACT,
  DEMO_LEAD_STATUS.REQUEST_CONFIRMATION,
  DEMO_LEAD_STATUS.AVAILABILITY_CHECK,
  DEMO_LEAD_STATUS.DELIVERY_ALIGNMENT,
  DEMO_LEAD_STATUS.COMPLETE,
] as const satisfies readonly DemoLeadStatus[];

export const DEMO_LEAD_ACTOR_TOKEN = {
  CUSTOMER: "CUSTOMER-DEMO",
  OPERATOR: DEMO_LEAD_OWNER_TOKEN.OPERATOR,
} as const;

export type DemoLeadActorToken =
  (typeof DEMO_LEAD_ACTOR_TOKEN)[keyof typeof DEMO_LEAD_ACTOR_TOKEN];

export const DEMO_LOCAL_ID_KIND = {
  LEAD: "LEAD",
  EVENT: "EVENT",
} as const;

export type DemoLocalIdKind =
  (typeof DEMO_LOCAL_ID_KIND)[keyof typeof DEMO_LOCAL_ID_KIND];

export interface DemoLeadProductLine {
  readonly productId: string;
  readonly quantity: number;
}

export interface DemoLeadHistoryEvent {
  readonly id: string;
  readonly status: DemoLeadStatus;
  readonly createdAt: string;
  readonly actorToken: DemoLeadActorToken;
}

export interface DemoLead {
  readonly id: string;
  readonly idempotencyKey: string;
  readonly channel: DemoLeadChannel;
  readonly locale: DemoLeadLocale;
  readonly audience: DemoLeadAudience;
  readonly useCase: DemoLeadUseCase;
  readonly regionCode?: DemoLeadRegionCode;
  readonly ownerToken: DemoLeadOwnerToken;
  readonly createdAt: string;
  readonly updatedAt: string;
  readonly currentStatus: DemoLeadStatus;
  readonly productLines: readonly DemoLeadProductLine[];
  readonly history: readonly DemoLeadHistoryEvent[];
}

export interface DemoLeadRegistry {
  readonly version: typeof DEMO_LEAD_STORAGE.VERSION;
  readonly leads: readonly DemoLead[];
}

export interface DemoLeadCreateInput {
  readonly idempotencyKey: string;
  readonly channel: DemoLeadChannel;
  readonly locale: DemoLeadLocale;
  readonly audience: DemoLeadAudience;
  readonly useCase: DemoLeadUseCase;
  readonly regionCode?: DemoLeadRegionCode;
  readonly ownerToken: DemoLeadOwnerToken;
  readonly productLines: readonly DemoLeadProductLine[];
}

export interface DemoLeadTransitionInput {
  readonly leadId: string;
  readonly status: DemoLeadStatus;
  readonly actorToken: DemoLeadActorToken;
}

export interface DemoLeadCreateResult {
  readonly registry: DemoLeadRegistry;
  readonly lead: DemoLead;
  readonly replayed: boolean;
}

export interface DemoLeadTransitionResult {
  readonly registry: DemoLeadRegistry;
  readonly lead: DemoLead;
  readonly changed: boolean;
}

export interface DemoLeadRuntime {
  readonly now: () => string;
  readonly createId: (kind: DemoLocalIdKind) => string;
}
