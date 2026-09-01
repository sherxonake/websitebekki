import type {
  DemoLeadAudience,
  DemoLeadRegionCode,
  DemoLeadUseCase,
} from "@/lib/demo-leads/types";

export const SALES_CHANNEL_ID = {
  SITE: "site-demo",
  IOS: "ios-mock",
  ANDROID: "android-mock",
} as const;

export type SalesChannelId =
  (typeof SALES_CHANNEL_ID)[keyof typeof SALES_CHANNEL_ID];

export const SALES_CHANNEL_FILTER_ID = {
  ALL: "all",
  SITE: SALES_CHANNEL_ID.SITE,
  IOS: SALES_CHANNEL_ID.IOS,
  ANDROID: SALES_CHANNEL_ID.ANDROID,
} as const;

export type SalesChannelFilterId =
  (typeof SALES_CHANNEL_FILTER_ID)[keyof typeof SALES_CHANNEL_FILTER_ID];

export const SALES_TIMELINE_STEP_ID = {
  NEW: "new",
  CONTACT: "contact",
  REQUEST_CONFIRMATION: "request-confirmation",
  AVAILABILITY_CHECK: "availability-check",
  DELIVERY_ALIGNMENT: "delivery-alignment",
  COMPLETE: "complete",
} as const;

export type SalesTimelineStepId =
  (typeof SALES_TIMELINE_STEP_ID)[keyof typeof SALES_TIMELINE_STEP_ID];

export const SALES_MOBILE_PANEL_ID = {
  QUEUE: "queue",
  CASE: "case",
  CALL: "call",
} as const;

export type SalesMobilePanelId =
  (typeof SALES_MOBILE_PANEL_ID)[keyof typeof SALES_MOBILE_PANEL_ID];

export const SALES_TASK_ID = {
  CLARIFY_NEED: "clarify-need",
  VERIFY_COMMERCIAL_FACTS: "verify-commercial-facts",
  ALIGN_NEXT_STEP: "align-next-step",
} as const;

export type SalesTaskId =
  (typeof SALES_TASK_ID)[keyof typeof SALES_TASK_ID];

export const SALES_CASE_ORIGIN = {
  FIXTURE: "fixture",
  BROWSER_LOCAL: "browser-local",
} as const;

export type SalesCaseOrigin =
  (typeof SALES_CASE_ORIGIN)[keyof typeof SALES_CASE_ORIGIN];

export const SALES_SAFE_PRODUCT_FIELDS = [
  "id",
  "brand",
  "model",
  "categoryId",
  "categoryNameRu",
  "categoryNameUzLatn",
] as const;

export interface SalesDemoLineReference {
  productId: string;
  quantity: number;
}

export interface SalesDemoCaseDto {
  id: string;
  customerToken: string;
  maskedPhone: string;
  channel: SalesChannelId;
  scenarioTime: string;
  initialStep: SalesTimelineStepId;
  operatorToken: string;
  productLines: readonly SalesDemoLineReference[];
}

export interface SalesCaseHistoryEventDto {
  id: string;
  status: SalesTimelineStepId;
  createdAt: string;
  actorToken: string;
}

export interface SalesCaseDto extends SalesDemoCaseDto {
  origin: SalesCaseOrigin;
  audience: DemoLeadAudience | null;
  useCase: DemoLeadUseCase | null;
  regionCode: DemoLeadRegionCode | null;
  history: readonly SalesCaseHistoryEventDto[];
}

export interface SalesSafeProductDto {
  id: string;
  brand: string;
  model: string;
  categoryId: string;
  categoryNameRu: string;
  categoryNameUzLatn: string;
}

export interface SalesWorkspaceDto {
  cases: readonly SalesDemoCaseDto[];
  products: readonly SalesSafeProductDto[];
}

export interface SalesPageCopy {
  eyebrow: string;
  title: string;
  intro: string;
  demoLabel: string;
  demoNotice: string;
  resetDemo: string;
  localChangeAnnouncement: string;
  fixtureCaseSelectionAnnouncement: string;
  localCaseSelectionAnnouncement: string;
  filtersResetAnnouncement: string;
  requestedLeadLoadingTitle: string;
  requestedLeadLoadingText: string;
  requestedLeadUnavailableTitle: string;
  requestedLeadUnavailableText: string;
  requestedLeadInvalidId: string;
  openQueue: string;
}

export interface SalesQueueCopy {
  eyebrow: string;
  title: string;
  searchLabel: string;
  searchPlaceholder: string;
  filterLabel: string;
  resultLabel: string;
  scenarioTimeLabel: string;
  selectedCaseLabel: string;
  emptyTitle: string;
  emptyText: string;
  clearFilters: string;
  demoRecordsLabel: string;
  localCaseLabel: string;
  filterLabels: Record<SalesChannelFilterId, string>;
  channelLabels: Record<SalesChannelId, string>;
}

export interface SalesMobileCopy {
  navigationLabel: string;
  panelLabels: Record<SalesMobilePanelId, string>;
}

export interface SalesCustomerCopy {
  eyebrow: string;
  title: string;
  customerNamePrefix: string;
  fictionalProfile: string;
  maskedPhoneLabel: string;
  regionLabel: string;
  regionValue: string;
  addressLabel: string;
  addressHidden: string;
  caseLabel: string;
  channelLabel: string;
  audienceLabel: string;
  useCaseLabel: string;
  localCustomerName: string;
  contactNotCollected: string;
  localCaseLabel: string;
  audienceLabels: Record<DemoLeadAudience, string>;
  useCaseLabels: Record<DemoLeadUseCase, string>;
  regionLabels: Record<DemoLeadRegionCode, string>;
}

export interface SalesProductCopy {
  eyebrow: string;
  title: string;
  productLabel: string;
  quantityLabel: string;
  priceLabel: string;
  availabilityLabel: string;
  verificationPending: string;
  commercialNotice: string;
  missingProduct: string;
}

export interface SalesTimelineCopy {
  eyebrow: string;
  title: string;
  localOnlyNotice: string;
  selectStepLabel: string;
  historyTitle: string;
  openedEvent: string;
  previewedEvent: string;
  localHistoryNotice: string;
  customerActor: string;
  operatorActor: string;
  transitionUnavailable: string;
  transitionError: string;
  stepLabels: Record<SalesTimelineStepId, string>;
}

export interface SalesCallCopy {
  eyebrow: string;
  title: string;
  trainingLabel: string;
  noRealCall: string;
  openScript: string;
  closeScript: string;
  scriptTitle: string;
  scriptSteps: readonly string[];
  historyTitle: string;
  historyEmpty: string;
}

export interface SalesTasksCopy {
  eyebrow: string;
  title: string;
  localOnlyNotice: string;
  taskLabels: Record<SalesTaskId, string>;
}

export interface SalesOperatorCopy {
  eyebrow: string;
  title: string;
  name: string;
  shiftLabel: string;
  shiftValue: string;
  statusLabel: string;
  statusValue: string;
}

export interface SalesCopy {
  page: SalesPageCopy;
  queue: SalesQueueCopy;
  mobile: SalesMobileCopy;
  customer: SalesCustomerCopy;
  product: SalesProductCopy;
  timeline: SalesTimelineCopy;
  call: SalesCallCopy;
  tasks: SalesTasksCopy;
  operator: SalesOperatorCopy;
}
