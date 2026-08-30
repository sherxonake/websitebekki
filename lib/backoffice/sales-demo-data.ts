import {
  SALES_CHANNEL_ID,
  SALES_TIMELINE_STEP_ID,
  type SalesDemoCaseDto,
  type SalesDemoLineReference,
} from "@/lib/backoffice/sales-types";

export const SALES_DEMO_PRODUCT_IDS = [
  "cand-79b9e0762f46c5da59c3",
  "cand-655ab1fa7bb26d967686",
] as const;

const productInputs: readonly SalesDemoLineReference[] = [
  { productId: SALES_DEMO_PRODUCT_IDS[0], quantity: 1 },
  { productId: SALES_DEMO_PRODUCT_IDS[1], quantity: 1 },
];

export const SALES_DEMO_PRODUCT_INPUTS: readonly Readonly<SalesDemoLineReference>[] =
  Object.freeze(productInputs.map((line) => Object.freeze({ ...line })));

const demoCases: readonly SalesDemoCaseDto[] = [
  {
    id: "DEMO-ZT-001",
    customerToken: "A",
    maskedPhone: "+998 •• ••• •• 67",
    channel: SALES_CHANNEL_ID.SITE,
    scenarioTime: "12:05",
    initialStep: SALES_TIMELINE_STEP_ID.NEW,
    operatorToken: "D-01",
    productLines: SALES_DEMO_PRODUCT_INPUTS,
  },
  {
    id: "DEMO-ZT-002",
    customerToken: "B",
    maskedPhone: "+998 •• ••• •• 42",
    channel: SALES_CHANNEL_ID.IOS,
    scenarioTime: "12:03",
    initialStep: SALES_TIMELINE_STEP_ID.CONTACT,
    operatorToken: "D-01",
    productLines: [SALES_DEMO_PRODUCT_INPUTS[0]],
  },
  {
    id: "DEMO-ZT-003",
    customerToken: "C",
    maskedPhone: "+998 •• ••• •• 19",
    channel: SALES_CHANNEL_ID.ANDROID,
    scenarioTime: "12:00",
    initialStep: SALES_TIMELINE_STEP_ID.REQUEST_CONFIRMATION,
    operatorToken: "D-01",
    productLines: [SALES_DEMO_PRODUCT_INPUTS[1]],
  },
  {
    id: "DEMO-ZT-004",
    customerToken: "D",
    maskedPhone: "+998 •• ••• •• 81",
    channel: SALES_CHANNEL_ID.SITE,
    scenarioTime: "11:58",
    initialStep: SALES_TIMELINE_STEP_ID.NEW,
    operatorToken: "D-01",
    productLines: [SALES_DEMO_PRODUCT_INPUTS[0]],
  },
  {
    id: "DEMO-ZT-005",
    customerToken: "E",
    maskedPhone: "+998 •• ••• •• 05",
    channel: SALES_CHANNEL_ID.SITE,
    scenarioTime: "11:55",
    initialStep: SALES_TIMELINE_STEP_ID.CONTACT,
    operatorToken: "D-01",
    productLines: [SALES_DEMO_PRODUCT_INPUTS[1]],
  },
];

export const salesDemoCases: readonly Readonly<SalesDemoCaseDto>[] =
  Object.freeze(demoCases.map(freezeDemoCase));

function freezeDemoCase(demoCase: SalesDemoCaseDto): Readonly<SalesDemoCaseDto> {
  const productLines = Object.freeze(
    demoCase.productLines.map((line) => Object.freeze({ ...line })),
  );

  return Object.freeze({
    ...demoCase,
    productLines,
  });
}
