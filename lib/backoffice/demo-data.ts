import {
  BACKOFFICE_AREA_ID,
  BACKOFFICE_PATH,
  BACKOFFICE_STATUS,
  type BackofficeAreaDemo,
  type BackofficeOperatorDemo,
  type BackofficeSnapshotDemo,
} from "@/lib/backoffice/types";

const areaData: readonly BackofficeAreaDemo[] = [
  {
    id: BACKOFFICE_AREA_ID.SALES,
    code: "SYS-01",
    path: BACKOFFICE_PATH.SALES,
    status: BACKOFFICE_STATUS.NOT_CONNECTED,
    sourceId: "DEMO-SOURCE-WEB",
    ownerId: "DEMO-OP-01",
    sequence: "01",
  },
  {
    id: BACKOFFICE_AREA_ID.WAREHOUSE,
    code: "SYS-02",
    path: BACKOFFICE_PATH.WAREHOUSE,
    status: BACKOFFICE_STATUS.NOT_CONNECTED,
    sourceId: "DEMO-SOURCE-WMS",
    ownerId: "DEMO-OP-02",
    sequence: "02",
  },
  {
    id: BACKOFFICE_AREA_ID.PROCUREMENT,
    code: "SYS-03",
    path: BACKOFFICE_PATH.PROCUREMENT,
    status: BACKOFFICE_STATUS.NOT_CONNECTED,
    sourceId: "DEMO-SOURCE-SUPPLIER",
    ownerId: "DEMO-OP-03",
    sequence: "03",
  },
  {
    id: BACKOFFICE_AREA_ID.CATALOG_QUALITY,
    code: "SYS-04",
    path: BACKOFFICE_PATH.CATALOG_QUALITY,
    status: BACKOFFICE_STATUS.AWAITING_VERIFICATION,
    sourceId: "DEMO-SOURCE-PIM",
    ownerId: "DEMO-OP-04",
    sequence: "04",
  },
];

export const backofficeAreas: readonly Readonly<BackofficeAreaDemo>[] =
  Object.freeze(areaData.map((area) => Object.freeze(area)));

export const backofficeOperator: Readonly<BackofficeOperatorDemo> = Object.freeze({
  id: "DEMO-OP-01",
  roleId: "DEMO-COORDINATOR",
  status: BACKOFFICE_STATUS.DEMO_ONLY,
});

export const backofficeSnapshot: Readonly<BackofficeSnapshotDemo> = Object.freeze({
  id: "DEMO-SNAPSHOT-A",
  mode: "LOCAL-PREVIEW",
  persistence: BACKOFFICE_STATUS.NOT_CONNECTED,
  synchronization: BACKOFFICE_STATUS.NOT_CONNECTED,
});
