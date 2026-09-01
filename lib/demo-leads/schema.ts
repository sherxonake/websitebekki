import { z } from "zod";
import {
  DEMO_LEAD_ACTOR_TOKEN,
  DEMO_LEAD_AUDIENCE,
  DEMO_LEAD_CHANNEL,
  DEMO_LEAD_LOCALE,
  DEMO_LEAD_OWNER_TOKEN,
  DEMO_LEAD_REGION_CODE,
  DEMO_LEAD_STATUS,
  DEMO_LEAD_STATUS_FLOW,
  DEMO_LEAD_STORAGE,
  DEMO_LEAD_USE_CASE,
  type DemoLead,
  type DemoLeadCreateInput,
  type DemoLeadRegistry,
  type DemoLeadTransitionInput,
} from "./types";

const idempotencyKeySchema = z
  .string()
  .trim()
  .min(1)
  .max(DEMO_LEAD_STORAGE.MAX_IDEMPOTENCY_KEY_LENGTH)
  .regex(/^[A-Za-z0-9._:-]+$/);

const productIdSchema = z
  .string()
  .trim()
  .min(1)
  .max(DEMO_LEAD_STORAGE.MAX_PRODUCT_ID_LENGTH);

const leadIdSchema = z
  .string()
  .regex(/^DEMO-LOCAL-LEAD-[A-Z0-9-]+$/)
  .max(160);

const eventIdSchema = z
  .string()
  .regex(/^DEMO-LOCAL-EVENT-[A-Z0-9-]+$/)
  .max(160);

const timestampSchema = z.string().datetime({ offset: true });

export const demoLeadChannelSchema = z.enum([
  DEMO_LEAD_CHANNEL.SITE,
  DEMO_LEAD_CHANNEL.IOS,
  DEMO_LEAD_CHANNEL.ANDROID,
]);

export const demoLeadLocaleSchema = z.enum([
  DEMO_LEAD_LOCALE.RU,
  DEMO_LEAD_LOCALE.UZ,
]);

export const demoLeadAudienceSchema = z.enum([
  DEMO_LEAD_AUDIENCE.PRIVATE,
  DEMO_LEAD_AUDIENCE.BUSINESS,
]);

export const demoLeadUseCaseSchema = z.enum([
  DEMO_LEAD_USE_CASE.HOME,
  DEMO_LEAD_USE_CASE.OFFICE,
  DEMO_LEAD_USE_CASE.HOTEL,
  DEMO_LEAD_USE_CASE.RETAIL,
  DEMO_LEAD_USE_CASE.CLEANING,
  DEMO_LEAD_USE_CASE.SPORT,
  DEMO_LEAD_USE_CASE.OTHER,
]);

export const demoLeadRegionCodeSchema = z.enum([
  DEMO_LEAD_REGION_CODE.ANDIJAN,
  DEMO_LEAD_REGION_CODE.BUKHARA,
  DEMO_LEAD_REGION_CODE.FERGANA,
  DEMO_LEAD_REGION_CODE.JIZZAKH,
  DEMO_LEAD_REGION_CODE.NAMANGAN,
  DEMO_LEAD_REGION_CODE.NAVOIY,
  DEMO_LEAD_REGION_CODE.QASHQADARYO,
  DEMO_LEAD_REGION_CODE.QORAQALPOGISTON,
  DEMO_LEAD_REGION_CODE.SAMARKAND,
  DEMO_LEAD_REGION_CODE.SIRDARYO,
  DEMO_LEAD_REGION_CODE.SURXONDARYO,
  DEMO_LEAD_REGION_CODE.TASHKENT_CITY,
  DEMO_LEAD_REGION_CODE.TASHKENT_REGION,
  DEMO_LEAD_REGION_CODE.XORAZM,
]);

export const demoLeadStatusSchema = z.enum([
  DEMO_LEAD_STATUS.NEW,
  DEMO_LEAD_STATUS.CONTACT,
  DEMO_LEAD_STATUS.REQUEST_CONFIRMATION,
  DEMO_LEAD_STATUS.AVAILABILITY_CHECK,
  DEMO_LEAD_STATUS.DELIVERY_ALIGNMENT,
  DEMO_LEAD_STATUS.COMPLETE,
]);

export const demoLeadActorTokenSchema = z.enum([
  DEMO_LEAD_ACTOR_TOKEN.CUSTOMER,
  DEMO_LEAD_ACTOR_TOKEN.OPERATOR,
]);

export const demoLeadProductLineSchema = z
  .object({
    productId: productIdSchema,
    quantity: z
      .number()
      .int()
      .min(DEMO_LEAD_STORAGE.MIN_QUANTITY)
      .max(DEMO_LEAD_STORAGE.MAX_QUANTITY),
  })
  .strict();

const productLinesSchema = z
  .array(demoLeadProductLineSchema)
  .min(1)
  .max(DEMO_LEAD_STORAGE.MAX_PRODUCT_LINES)
  .superRefine((lines, context) => {
    const productIds = new Set<string>();

    lines.forEach((line, index) => {
      if (productIds.has(line.productId)) {
        context.addIssue({
          code: "custom",
          path: [index, "productId"],
          message: "Duplicate demo product line.",
        });
      }
      productIds.add(line.productId);
    });
  });

export const demoLeadHistoryEventSchema = z
  .object({
    id: eventIdSchema,
    status: demoLeadStatusSchema,
    createdAt: timestampSchema,
    actorToken: demoLeadActorTokenSchema,
  })
  .strict();

export const demoLeadSchema = z
  .object({
    id: leadIdSchema,
    idempotencyKey: idempotencyKeySchema,
    channel: demoLeadChannelSchema,
    locale: demoLeadLocaleSchema,
    audience: demoLeadAudienceSchema,
    useCase: demoLeadUseCaseSchema,
    regionCode: demoLeadRegionCodeSchema.optional(),
    ownerToken: z.literal(DEMO_LEAD_OWNER_TOKEN.OPERATOR),
    createdAt: timestampSchema,
    updatedAt: timestampSchema,
    currentStatus: demoLeadStatusSchema,
    productLines: productLinesSchema,
    history: z
      .array(demoLeadHistoryEventSchema)
      .min(1)
      .max(DEMO_LEAD_STORAGE.MAX_HISTORY_EVENTS),
  })
  .strict()
  .superRefine((lead, context) => {
    const historyEventIds = new Set<string>();

    if (lead.history[0]?.status !== DEMO_LEAD_STATUS.NEW) {
      context.addIssue({
        code: "custom",
        path: ["history", 0, "status"],
        message: "Demo lead history must begin in the new status.",
      });
    }

    if (lead.history.at(-1)?.status !== lead.currentStatus) {
      context.addIssue({
        code: "custom",
        path: ["currentStatus"],
        message: "Current status must match the latest history event.",
      });
    }

    if (Date.parse(lead.updatedAt) < Date.parse(lead.createdAt)) {
      context.addIssue({
        code: "custom",
        path: ["updatedAt"],
        message: "Updated time cannot precede created time.",
      });
    }

    for (let index = 0; index < lead.history.length; index += 1) {
      const event = lead.history[index];
      if (!event) continue;
      const eventTime = Date.parse(event.createdAt);

      if (historyEventIds.has(event.id)) {
        context.addIssue({
          code: "custom",
          path: ["history", index, "id"],
          message: "Demo history event IDs must be unique.",
        });
      }
      historyEventIds.add(event.id);

      if (
        eventTime < Date.parse(lead.createdAt) ||
        eventTime > Date.parse(lead.updatedAt)
      ) {
        context.addIssue({
          code: "custom",
          path: ["history", index, "createdAt"],
          message: "History event time is outside the demo lead lifetime.",
        });
      }

      const previousEvent = lead.history[index - 1];
      if (
        previousEvent &&
        eventTime < Date.parse(previousEvent.createdAt)
      ) {
        context.addIssue({
          code: "custom",
          path: ["history", index, "createdAt"],
          message: "History events must be chronological.",
        });
      }

      if (previousEvent) {
        const previousStatusIndex = DEMO_LEAD_STATUS_FLOW.indexOf(
          previousEvent.status,
        );
        const statusIndex = DEMO_LEAD_STATUS_FLOW.indexOf(event.status);
        if (statusIndex !== previousStatusIndex + 1) {
          context.addIssue({
            code: "custom",
            path: ["history", index, "status"],
            message: "Demo lead status history must follow the sequential flow.",
          });
        }
      }
    }
  });

export const demoLeadCreateInputSchema = z
  .object({
    idempotencyKey: idempotencyKeySchema,
    channel: demoLeadChannelSchema,
    locale: demoLeadLocaleSchema,
    audience: demoLeadAudienceSchema,
    useCase: demoLeadUseCaseSchema,
    regionCode: demoLeadRegionCodeSchema.optional(),
    ownerToken: z.literal(DEMO_LEAD_OWNER_TOKEN.OPERATOR),
    productLines: productLinesSchema,
  })
  .strict();

export const demoLeadTransitionInputSchema = z
  .object({
    leadId: leadIdSchema,
    status: demoLeadStatusSchema,
    actorToken: demoLeadActorTokenSchema,
  })
  .strict();

export const demoLeadRegistrySchema = z
  .object({
    version: z.literal(DEMO_LEAD_STORAGE.VERSION),
    leads: z.array(demoLeadSchema).max(DEMO_LEAD_STORAGE.MAX_LEADS),
  })
  .strict();

export function parseDemoLeadCreateInput(value: unknown): DemoLeadCreateInput {
  return demoLeadCreateInputSchema.parse(value);
}

export function parseDemoLeadTransitionInput(
  value: unknown,
): DemoLeadTransitionInput {
  return demoLeadTransitionInputSchema.parse(value);
}

export function parseDemoLead(value: unknown): DemoLead {
  return demoLeadSchema.parse(value);
}

export function sanitizeDemoLeadRegistryPayload(
  value: unknown,
): DemoLeadRegistry {
  const root = z
    .object({
      version: z.literal(DEMO_LEAD_STORAGE.VERSION),
      leads: z.array(z.unknown()),
    })
    .strict()
    .safeParse(value);

  if (!root.success) return emptyDemoLeadRegistry();

  const parsedLeads: DemoLead[] = [];

  for (const candidate of root.data.leads) {
    const parsed = demoLeadSchema.safeParse(candidate);
    if (!parsed.success) continue;
    parsedLeads.push(parsed.data);
  }

  const uniqueIds = new Set<string>();
  const uniqueIdempotencyKeys = new Set<string>();
  const validLeads: DemoLead[] = [];

  for (const lead of parsedLeads.sort(compareDemoLeadsNewestFirst)) {
    if (
      uniqueIds.has(lead.id) ||
      uniqueIdempotencyKeys.has(lead.idempotencyKey)
    ) {
      continue;
    }

    uniqueIds.add(lead.id);
    uniqueIdempotencyKeys.add(lead.idempotencyKey);
    validLeads.push(lead);
  }

  const leads = validLeads
    .slice(0, DEMO_LEAD_STORAGE.MAX_LEADS)
    .map(freezeDemoLead);

  return Object.freeze({
    version: DEMO_LEAD_STORAGE.VERSION,
    leads: Object.freeze(leads),
  });
}

export function emptyDemoLeadRegistry(): DemoLeadRegistry {
  return Object.freeze({
    version: DEMO_LEAD_STORAGE.VERSION,
    leads: Object.freeze([]),
  });
}

export function compareDemoLeadsNewestFirst(
  left: DemoLead,
  right: DemoLead,
): number {
  return (
    right.createdAt.localeCompare(left.createdAt) ||
    right.id.localeCompare(left.id)
  );
}

export function freezeDemoLead(lead: DemoLead): DemoLead {
  return Object.freeze({
    ...lead,
    productLines: Object.freeze(
      lead.productLines.map((line) => Object.freeze({ ...line })),
    ),
    history: Object.freeze(
      lead.history.map((event) => Object.freeze({ ...event })),
    ),
  });
}
