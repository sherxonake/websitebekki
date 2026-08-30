export const OPERATIONS_STATUS = {
  AWAITING_SOURCE: "awaiting-source",
  NOT_CONNECTED: "not-connected",
  AWAITING_VERIFICATION: "awaiting-verification",
  AWAITING_ASSIGNMENT: "awaiting-assignment",
} as const;

export type OperationsStatus =
  (typeof OPERATIONS_STATUS)[keyof typeof OPERATIONS_STATUS];

export const OPERATIONS_FILTER = {
  ALL: "all",
  AWAITING_SOURCE: OPERATIONS_STATUS.AWAITING_SOURCE,
  NOT_CONNECTED: OPERATIONS_STATUS.NOT_CONNECTED,
  AWAITING_VERIFICATION: OPERATIONS_STATUS.AWAITING_VERIFICATION,
  AWAITING_ASSIGNMENT: OPERATIONS_STATUS.AWAITING_ASSIGNMENT,
} as const;

export type OperationsFilter =
  (typeof OPERATIONS_FILTER)[keyof typeof OPERATIONS_FILTER];

export const WAREHOUSE_STEP_ID = {
  RECEIVING: "receiving",
  QUALITY_CONTROL: "quality-control",
  PUTAWAY: "putaway",
  RESERVE: "reserve",
  PICKING: "picking",
  PACKING: "packing",
  SHIPPING: "shipping",
} as const;

export type WarehouseStepId =
  (typeof WAREHOUSE_STEP_ID)[keyof typeof WAREHOUSE_STEP_ID];

export const WAREHOUSE_ZONE_ID = {
  RECEIVING: "receiving-zone",
  QUALITY_CONTROL: "quality-control-zone",
  BULK: "bulk-zone",
  RESERVE: "reserve-zone",
  PICKING: "picking-zone",
  PACKING: "packing-zone",
  SHIPPING: "shipping-zone",
} as const;

export type WarehouseZoneId =
  (typeof WAREHOUSE_ZONE_ID)[keyof typeof WAREHOUSE_ZONE_ID];

export const WAREHOUSE_VERIFICATION_ID = {
  BIN_ASSIGNMENT: "bin-assignment",
  SERIAL_CHECK: "serial-check",
  HANDOFF_CHECK: "handoff-check",
  SOURCE_CHECK: "source-check",
} as const;

export type WarehouseVerificationId =
  (typeof WAREHOUSE_VERIFICATION_ID)[keyof typeof WAREHOUSE_VERIFICATION_ID];

export const PROCUREMENT_SUPPLIER_ID = {
  ALPHA: "supplier-alpha",
  BETA: "supplier-beta",
  GAMMA: "supplier-gamma",
} as const;

export type ProcurementSupplierId =
  (typeof PROCUREMENT_SUPPLIER_ID)[keyof typeof PROCUREMENT_SUPPLIER_ID];

export const PROCUREMENT_ORDER_ID = {
  ALPHA_PRIMARY: "order-alpha-primary",
  ALPHA_SECONDARY: "order-alpha-secondary",
  BETA_PRIMARY: "order-beta-primary",
  GAMMA_PRIMARY: "order-gamma-primary",
} as const;

export type ProcurementOrderId =
  (typeof PROCUREMENT_ORDER_ID)[keyof typeof PROCUREMENT_ORDER_ID];

export const PROCUREMENT_TIMELINE_ID = {
  DRAFT: "draft",
  SOURCE: "source",
  SUPPLIER_CONFIRMATION: "supplier-confirmation",
  RECEIVING_WINDOW: "receiving-window",
  WAREHOUSE_HANDOFF: "warehouse-handoff",
} as const;

export type ProcurementTimelineId =
  (typeof PROCUREMENT_TIMELINE_ID)[keyof typeof PROCUREMENT_TIMELINE_ID];

export const PROCUREMENT_VERIFICATION_ID = {
  SOURCE_DOCUMENTS: "source-documents",
  SUPPLIER_PROFILE: "supplier-profile",
  COMMERCIAL_TERMS: "commercial-terms",
  WAREHOUSE_HANDOFF: "warehouse-handoff",
} as const;

export type ProcurementVerificationId =
  (typeof PROCUREMENT_VERIFICATION_ID)[keyof typeof PROCUREMENT_VERIFICATION_ID];

export const PROCUREMENT_VIEW_MODE = {
  LIST: "list",
  PROCESS: "process",
} as const;

export type ProcurementViewMode =
  (typeof PROCUREMENT_VIEW_MODE)[keyof typeof PROCUREMENT_VIEW_MODE];

export interface WarehouseWorkflowStepDemo {
  id: WarehouseStepId;
  reference: string;
  zoneId: WarehouseZoneId;
  status: OperationsStatus;
}

export interface WarehouseZoneDemo {
  id: WarehouseZoneId;
  reference: string;
  status: OperationsStatus;
}

export interface WarehouseVerificationDemo {
  id: WarehouseVerificationId;
  reference: string;
  stepId: WarehouseStepId;
  status: OperationsStatus;
}

export interface ProcurementSupplierDemo {
  id: ProcurementSupplierId;
  reference: string;
  documentStatus: OperationsStatus;
  connectionStatus: OperationsStatus;
}

export interface ProcurementOrderDemo {
  id: ProcurementOrderId;
  reference: string;
  supplierId: ProcurementSupplierId;
  documentStatus: OperationsStatus;
  termsStatus: OperationsStatus;
  inboundStatus: OperationsStatus;
}

export interface ProcurementTimelineDemo {
  id: ProcurementTimelineId;
  reference: string;
  status: OperationsStatus;
}

export interface ProcurementVerificationDemo {
  id: ProcurementVerificationId;
  reference: string;
  status: OperationsStatus;
}

export interface OperationsSharedCopy {
  demoLabel: string;
  fictionalLabel: string;
  demoNotice: string;
  statusLabel: Record<OperationsStatus, string>;
  allStates: string;
  listUpdated: string;
  viewDetails: string;
  hideDetails: string;
  referenceLabel: string;
  statusHeading: string;
  sourceHeading: string;
  assigneeHeading: string;
  detailsHeading: string;
  noVerifiedData: string;
}

export interface WarehouseStepCopy {
  title: string;
  shortTitle: string;
  description: string;
}

export interface WarehouseZoneCopy {
  title: string;
  purpose: string;
}

export interface WarehouseVerificationCopy {
  subject: string;
  source: string;
  assignee: string;
  details: string;
}

export interface WarehouseOperationsCopy {
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  title: string;
  intro: string;
  environmentLabel: string;
  workflowLabel: string;
  workflowTitle: string;
  workflowText: string;
  showDemoRoute: string;
  hideDemoRoute: string;
  zonesLabel: string;
  zonesTitle: string;
  zonesText: string;
  selectedStepLabel: string;
  sourceStateLabel: string;
  connectionStateLabel: string;
  routeStateLabel: string;
  routeVisible: string;
  routeHidden: string;
  queueLabel: string;
  queueTitle: string;
  queueText: string;
  queueCaption: string;
  subjectHeading: string;
  workflowHeading: string;
  emptyQueue: string;
  steps: Record<WarehouseStepId, WarehouseStepCopy>;
  zones: Record<WarehouseZoneId, WarehouseZoneCopy>;
  verifications: Record<WarehouseVerificationId, WarehouseVerificationCopy>;
}

export interface ProcurementSupplierCopy {
  title: string;
  note: string;
}

export interface ProcurementOrderCopy {
  title: string;
  details: string;
}

export interface ProcurementTimelineCopy {
  title: string;
  details: string;
}

export interface ProcurementVerificationCopy {
  title: string;
  details: string;
}

export interface ProcurementOperationsCopy {
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  title: string;
  intro: string;
  environmentLabel: string;
  sourceStripLabel: string;
  supplierRegisterLabel: string;
  purchaseOrdersLabel: string;
  commercialTermsLabel: string;
  suppliersLabel: string;
  suppliersTitle: string;
  suppliersText: string;
  supplierSelectLabel: string;
  registerLabel: string;
  registerTitle: string;
  registerText: string;
  searchLabel: string;
  searchPlaceholder: string;
  listMode: string;
  processMode: string;
  registerCaption: string;
  supplierHeading: string;
  documentHeading: string;
  termsHeading: string;
  inboundHeading: string;
  emptyRegister: string;
  timelineLabel: string;
  timelineTitle: string;
  timelineText: string;
  verificationLabel: string;
  verificationTitle: string;
  verificationText: string;
  suppliers: Record<ProcurementSupplierId, ProcurementSupplierCopy>;
  orders: Record<ProcurementOrderId, ProcurementOrderCopy>;
  timeline: Record<ProcurementTimelineId, ProcurementTimelineCopy>;
  verifications: Record<ProcurementVerificationId, ProcurementVerificationCopy>;
}

export interface OperationsCopy {
  shared: OperationsSharedCopy;
  warehouse: WarehouseOperationsCopy;
  procurement: ProcurementOperationsCopy;
}
