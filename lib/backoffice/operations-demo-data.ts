import {
  OPERATIONS_STATUS,
  PROCUREMENT_ORDER_ID,
  PROCUREMENT_SUPPLIER_ID,
  PROCUREMENT_TIMELINE_ID,
  PROCUREMENT_VERIFICATION_ID,
  WAREHOUSE_STEP_ID,
  WAREHOUSE_VERIFICATION_ID,
  WAREHOUSE_ZONE_ID,
  type ProcurementOrderDemo,
  type ProcurementSupplierDemo,
  type ProcurementTimelineDemo,
  type ProcurementVerificationDemo,
  type WarehouseVerificationDemo,
  type WarehouseWorkflowStepDemo,
  type WarehouseZoneDemo,
} from "@/lib/backoffice/operations-types";

const workflowData = [
  {
    id: WAREHOUSE_STEP_ID.RECEIVING,
    reference: "DEMO-WF-RECEIVING",
    zoneId: WAREHOUSE_ZONE_ID.RECEIVING,
    status: OPERATIONS_STATUS.AWAITING_SOURCE,
  },
  {
    id: WAREHOUSE_STEP_ID.QUALITY_CONTROL,
    reference: "DEMO-WF-QC",
    zoneId: WAREHOUSE_ZONE_ID.QUALITY_CONTROL,
    status: OPERATIONS_STATUS.AWAITING_VERIFICATION,
  },
  {
    id: WAREHOUSE_STEP_ID.PUTAWAY,
    reference: "DEMO-WF-PUTAWAY",
    zoneId: WAREHOUSE_ZONE_ID.BULK,
    status: OPERATIONS_STATUS.AWAITING_SOURCE,
  },
  {
    id: WAREHOUSE_STEP_ID.RESERVE,
    reference: "DEMO-WF-RESERVE",
    zoneId: WAREHOUSE_ZONE_ID.RESERVE,
    status: OPERATIONS_STATUS.NOT_CONNECTED,
  },
  {
    id: WAREHOUSE_STEP_ID.PICKING,
    reference: "DEMO-WF-PICKING",
    zoneId: WAREHOUSE_ZONE_ID.PICKING,
    status: OPERATIONS_STATUS.AWAITING_ASSIGNMENT,
  },
  {
    id: WAREHOUSE_STEP_ID.PACKING,
    reference: "DEMO-WF-PACKING",
    zoneId: WAREHOUSE_ZONE_ID.PACKING,
    status: OPERATIONS_STATUS.AWAITING_VERIFICATION,
  },
  {
    id: WAREHOUSE_STEP_ID.SHIPPING,
    reference: "DEMO-WF-SHIPPING",
    zoneId: WAREHOUSE_ZONE_ID.SHIPPING,
    status: OPERATIONS_STATUS.NOT_CONNECTED,
  },
] as const satisfies readonly WarehouseWorkflowStepDemo[];

const zoneData = [
  {
    id: WAREHOUSE_ZONE_ID.RECEIVING,
    reference: "DEMO-ZONE-RCV",
    status: OPERATIONS_STATUS.AWAITING_SOURCE,
  },
  {
    id: WAREHOUSE_ZONE_ID.QUALITY_CONTROL,
    reference: "DEMO-ZONE-QC",
    status: OPERATIONS_STATUS.AWAITING_VERIFICATION,
  },
  {
    id: WAREHOUSE_ZONE_ID.BULK,
    reference: "DEMO-ZONE-BULK",
    status: OPERATIONS_STATUS.AWAITING_SOURCE,
  },
  {
    id: WAREHOUSE_ZONE_ID.RESERVE,
    reference: "DEMO-ZONE-RSV",
    status: OPERATIONS_STATUS.NOT_CONNECTED,
  },
  {
    id: WAREHOUSE_ZONE_ID.PICKING,
    reference: "DEMO-ZONE-PICK",
    status: OPERATIONS_STATUS.AWAITING_ASSIGNMENT,
  },
  {
    id: WAREHOUSE_ZONE_ID.PACKING,
    reference: "DEMO-ZONE-PACK",
    status: OPERATIONS_STATUS.AWAITING_VERIFICATION,
  },
  {
    id: WAREHOUSE_ZONE_ID.SHIPPING,
    reference: "DEMO-ZONE-SHIP",
    status: OPERATIONS_STATUS.NOT_CONNECTED,
  },
] as const satisfies readonly WarehouseZoneDemo[];

const warehouseVerificationData = [
  {
    id: WAREHOUSE_VERIFICATION_ID.BIN_ASSIGNMENT,
    reference: "DEMO-DQ-ZONE",
    stepId: WAREHOUSE_STEP_ID.PUTAWAY,
    status: OPERATIONS_STATUS.AWAITING_SOURCE,
  },
  {
    id: WAREHOUSE_VERIFICATION_ID.SERIAL_CHECK,
    reference: "DEMO-DQ-SERIAL",
    stepId: WAREHOUSE_STEP_ID.QUALITY_CONTROL,
    status: OPERATIONS_STATUS.AWAITING_VERIFICATION,
  },
  {
    id: WAREHOUSE_VERIFICATION_ID.HANDOFF_CHECK,
    reference: "DEMO-DQ-HANDOFF",
    stepId: WAREHOUSE_STEP_ID.RESERVE,
    status: OPERATIONS_STATUS.NOT_CONNECTED,
  },
  {
    id: WAREHOUSE_VERIFICATION_ID.SOURCE_CHECK,
    reference: "DEMO-DQ-SOURCE",
    stepId: WAREHOUSE_STEP_ID.RECEIVING,
    status: OPERATIONS_STATUS.AWAITING_ASSIGNMENT,
  },
] as const satisfies readonly WarehouseVerificationDemo[];

const supplierData = [
  {
    id: PROCUREMENT_SUPPLIER_ID.ALPHA,
    reference: "DEMO-SUP-A",
    documentStatus: OPERATIONS_STATUS.AWAITING_SOURCE,
    connectionStatus: OPERATIONS_STATUS.NOT_CONNECTED,
  },
  {
    id: PROCUREMENT_SUPPLIER_ID.BETA,
    reference: "DEMO-SUP-B",
    documentStatus: OPERATIONS_STATUS.AWAITING_VERIFICATION,
    connectionStatus: OPERATIONS_STATUS.NOT_CONNECTED,
  },
  {
    id: PROCUREMENT_SUPPLIER_ID.GAMMA,
    reference: "DEMO-SUP-C",
    documentStatus: OPERATIONS_STATUS.AWAITING_ASSIGNMENT,
    connectionStatus: OPERATIONS_STATUS.NOT_CONNECTED,
  },
] as const satisfies readonly ProcurementSupplierDemo[];

const procurementOrderData = [
  {
    id: PROCUREMENT_ORDER_ID.ALPHA_PRIMARY,
    reference: "DEMO-PO-A1",
    supplierId: PROCUREMENT_SUPPLIER_ID.ALPHA,
    documentStatus: OPERATIONS_STATUS.AWAITING_SOURCE,
    termsStatus: OPERATIONS_STATUS.AWAITING_VERIFICATION,
    inboundStatus: OPERATIONS_STATUS.NOT_CONNECTED,
  },
  {
    id: PROCUREMENT_ORDER_ID.ALPHA_SECONDARY,
    reference: "DEMO-PO-A2",
    supplierId: PROCUREMENT_SUPPLIER_ID.ALPHA,
    documentStatus: OPERATIONS_STATUS.AWAITING_VERIFICATION,
    termsStatus: OPERATIONS_STATUS.AWAITING_SOURCE,
    inboundStatus: OPERATIONS_STATUS.NOT_CONNECTED,
  },
  {
    id: PROCUREMENT_ORDER_ID.BETA_PRIMARY,
    reference: "DEMO-PO-B1",
    supplierId: PROCUREMENT_SUPPLIER_ID.BETA,
    documentStatus: OPERATIONS_STATUS.AWAITING_SOURCE,
    termsStatus: OPERATIONS_STATUS.AWAITING_ASSIGNMENT,
    inboundStatus: OPERATIONS_STATUS.NOT_CONNECTED,
  },
  {
    id: PROCUREMENT_ORDER_ID.GAMMA_PRIMARY,
    reference: "DEMO-PO-C1",
    supplierId: PROCUREMENT_SUPPLIER_ID.GAMMA,
    documentStatus: OPERATIONS_STATUS.AWAITING_VERIFICATION,
    termsStatus: OPERATIONS_STATUS.AWAITING_SOURCE,
    inboundStatus: OPERATIONS_STATUS.AWAITING_VERIFICATION,
  },
] as const satisfies readonly ProcurementOrderDemo[];

const procurementTimelineData = [
  {
    id: PROCUREMENT_TIMELINE_ID.DRAFT,
    reference: "DEMO-INBOUND-DRAFT",
    status: OPERATIONS_STATUS.AWAITING_ASSIGNMENT,
  },
  {
    id: PROCUREMENT_TIMELINE_ID.SOURCE,
    reference: "DEMO-INBOUND-SOURCE",
    status: OPERATIONS_STATUS.AWAITING_SOURCE,
  },
  {
    id: PROCUREMENT_TIMELINE_ID.SUPPLIER_CONFIRMATION,
    reference: "DEMO-INBOUND-SUPPLIER",
    status: OPERATIONS_STATUS.AWAITING_VERIFICATION,
  },
  {
    id: PROCUREMENT_TIMELINE_ID.RECEIVING_WINDOW,
    reference: "DEMO-INBOUND-WINDOW",
    status: OPERATIONS_STATUS.AWAITING_SOURCE,
  },
  {
    id: PROCUREMENT_TIMELINE_ID.WAREHOUSE_HANDOFF,
    reference: "DEMO-INBOUND-WMS",
    status: OPERATIONS_STATUS.NOT_CONNECTED,
  },
] as const satisfies readonly ProcurementTimelineDemo[];

const procurementVerificationData = [
  {
    id: PROCUREMENT_VERIFICATION_ID.SOURCE_DOCUMENTS,
    reference: "DEMO-PQ-SOURCE",
    status: OPERATIONS_STATUS.AWAITING_SOURCE,
  },
  {
    id: PROCUREMENT_VERIFICATION_ID.SUPPLIER_PROFILE,
    reference: "DEMO-PQ-SUPPLIER",
    status: OPERATIONS_STATUS.AWAITING_VERIFICATION,
  },
  {
    id: PROCUREMENT_VERIFICATION_ID.COMMERCIAL_TERMS,
    reference: "DEMO-PQ-TERMS",
    status: OPERATIONS_STATUS.AWAITING_ASSIGNMENT,
  },
  {
    id: PROCUREMENT_VERIFICATION_ID.WAREHOUSE_HANDOFF,
    reference: "DEMO-PQ-WMS",
    status: OPERATIONS_STATUS.NOT_CONNECTED,
  },
] as const satisfies readonly ProcurementVerificationDemo[];

export const warehouseWorkflow: readonly Readonly<WarehouseWorkflowStepDemo>[] =
  Object.freeze(workflowData.map((entry) => Object.freeze(entry)));

export const warehouseZones: readonly Readonly<WarehouseZoneDemo>[] =
  Object.freeze(zoneData.map((entry) => Object.freeze(entry)));

export const warehouseVerifications: readonly Readonly<WarehouseVerificationDemo>[] =
  Object.freeze(warehouseVerificationData.map((entry) => Object.freeze(entry)));

export const procurementSuppliers: readonly Readonly<ProcurementSupplierDemo>[] =
  Object.freeze(supplierData.map((entry) => Object.freeze(entry)));

export const procurementOrders: readonly Readonly<ProcurementOrderDemo>[] =
  Object.freeze(procurementOrderData.map((entry) => Object.freeze(entry)));

export const procurementTimeline: readonly Readonly<ProcurementTimelineDemo>[] =
  Object.freeze(procurementTimelineData.map((entry) => Object.freeze(entry)));

export const procurementVerifications: readonly Readonly<ProcurementVerificationDemo>[] =
  Object.freeze(procurementVerificationData.map((entry) => Object.freeze(entry)));
