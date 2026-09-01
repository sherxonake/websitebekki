export const BACKOFFICE_AREA_ID = {
  SALES: "sales",
  WAREHOUSE: "warehouse",
  PROCUREMENT: "procurement",
  CATALOG_QUALITY: "catalog-quality",
} as const;

export type BackofficeAreaId =
  (typeof BACKOFFICE_AREA_ID)[keyof typeof BACKOFFICE_AREA_ID];

export const BACKOFFICE_STATUS = {
  NOT_CONNECTED: "not-connected",
  AWAITING_VERIFICATION: "awaiting-verification",
  DEMO_ONLY: "demo-only",
} as const;

export type BackofficeStatus =
  (typeof BACKOFFICE_STATUS)[keyof typeof BACKOFFICE_STATUS];

export const BACKOFFICE_PATH = {
  OVERVIEW: "/backoffice",
  SALES: "/backoffice/sales",
  WAREHOUSE: "/backoffice/warehouse",
  PROCUREMENT: "/backoffice/procurement",
  CATALOG_QUALITY: "/backoffice/catalog-quality",
} as const;

export type BackofficePath =
  (typeof BACKOFFICE_PATH)[keyof typeof BACKOFFICE_PATH];

export interface BackofficeAreaDemo {
  id: BackofficeAreaId;
  code: string;
  path: BackofficePath;
  status: BackofficeStatus;
  sourceId: string;
  ownerId: string;
  sequence: string;
}

export interface BackofficeOperatorDemo {
  id: string;
  roleId: string;
  status: BackofficeStatus;
}

export interface BackofficeSnapshotDemo {
  id: string;
  mode: string;
  persistence: BackofficeStatus;
  synchronization: BackofficeStatus;
}

export interface BackofficeNavigationItem {
  id: string;
  code: string;
  href: string;
  label: string;
}

export interface BackofficeShellCopy {
  productName: string;
  workspace: string;
  workspaceCode: string;
  navigationLabel: string;
  mobileNavigationLabel: string;
  menuLabel: string;
  openMenuLabel: string;
  closeMenuLabel: string;
  openStorefront: string;
  languageLabel: string;
  switchToRussian: string;
  switchToUzbek: string;
  operatorLabel: string;
  environmentLabel: string;
  demoBannerTitle: string;
  demoBannerText: string;
}

export interface BackofficeNavigationCopy {
  overview: string;
  sales: string;
  warehouse: string;
  procurement: string;
  catalogQuality: string;
}

export interface BackofficeStatusCopy {
  notConnected: string;
  awaitingVerification: string;
  demoOnly: string;
}

export interface BackofficeOverviewCopy {
  eyebrow: string;
  title: string;
  intro: string;
  topologyLabel: string;
  topologyTitle: string;
  topologyText: string;
  sourceLabel: string;
  nextStepLabel: string;
  openAreaLabel: string;
  controlRailLabel: string;
  controlRailTitle: string;
  snapshotLabel: string;
  saveModeLabel: string;
  syncModeLabel: string;
  operatorLabel: string;
  activationLabel: string;
  activationTitle: string;
  activationText: string;
  returnStorefront: string;
}

export interface BackofficeAreaCopy {
  title: string;
  summary: string;
  source: string;
  nextStep: string;
}

export interface BackofficeCopy {
  shell: BackofficeShellCopy;
  navigation: BackofficeNavigationCopy;
  status: BackofficeStatusCopy;
  overview: BackofficeOverviewCopy;
  areas: Record<BackofficeAreaId, BackofficeAreaCopy>;
}
