import {
  compareDemoLeadsNewestFirst,
  demoLeadSchema,
  emptyDemoLeadRegistry,
  freezeDemoLead,
  parseDemoLeadCreateInput,
  parseDemoLeadTransitionInput,
  sanitizeDemoLeadRegistryPayload,
} from "./schema";
import {
  DEMO_LEAD_ACTOR_TOKEN,
  DEMO_LEAD_STATUS,
  DEMO_LEAD_STATUS_FLOW,
  DEMO_LEAD_STORAGE,
  DEMO_LOCAL_ID_KIND,
  type DemoLead,
  type DemoLeadCreateInput,
  type DemoLeadCreateResult,
  type DemoLeadHistoryEvent,
  type DemoLeadProductLine,
  type DemoLeadRegistry,
  type DemoLeadRuntime,
  type DemoLeadStatus,
  type DemoLeadTransitionResult,
  type DemoLocalIdKind,
} from "./types";

export class DemoLeadIdempotencyConflictError extends Error {
  readonly code = "demo_lead_idempotency_conflict";
  readonly idempotencyKey: string;

  constructor(idempotencyKey: string) {
    super(`Demo lead idempotency conflict: ${idempotencyKey}`);
    this.name = "DemoLeadIdempotencyConflictError";
    this.idempotencyKey = idempotencyKey;
  }
}

export class DemoLeadNotFoundError extends Error {
  readonly code = "demo_lead_not_found";
  readonly leadId: string;

  constructor(leadId: string) {
    super(`Demo lead not found: ${leadId}`);
    this.name = "DemoLeadNotFoundError";
    this.leadId = leadId;
  }
}

export class DemoLeadRuntimeConflictError extends Error {
  readonly code = "demo_lead_runtime_conflict";

  constructor(message: string) {
    super(message);
    this.name = "DemoLeadRuntimeConflictError";
  }
}

export class DemoLeadStatusTransitionError extends Error {
  readonly code = "demo_lead_status_transition_invalid";
  readonly currentStatus: DemoLeadStatus;
  readonly nextStatus: DemoLeadStatus;

  constructor(currentStatus: DemoLeadStatus, nextStatus: DemoLeadStatus) {
    super(`Invalid demo lead status transition: ${currentStatus} -> ${nextStatus}`);
    this.name = "DemoLeadStatusTransitionError";
    this.currentStatus = currentStatus;
    this.nextStatus = nextStatus;
  }
}

export const systemDemoLeadRuntime: DemoLeadRuntime = Object.freeze({
  now: () => new Date().toISOString(),
  createId: createDemoLocalId,
});

export function createDemoLeadInRegistry(
  registryValue: unknown,
  inputValue: unknown,
  runtime: DemoLeadRuntime = systemDemoLeadRuntime,
): DemoLeadCreateResult {
  const registry = sanitizeDemoLeadRegistryPayload(registryValue);
  const input = normalizeCreateInput(parseDemoLeadCreateInput(inputValue));
  const existingLead = registry.leads.find(
    (lead) => lead.idempotencyKey === input.idempotencyKey,
  );

  if (existingLead) {
    if (!doesCreateInputMatchLead(input, existingLead)) {
      throw new DemoLeadIdempotencyConflictError(input.idempotencyKey);
    }

    return Object.freeze({
      registry,
      lead: existingLead,
      replayed: true,
    });
  }

  const timestamp = runtime.now();
  const leadId = runtime.createId(DEMO_LOCAL_ID_KIND.LEAD);
  const eventId = runtime.createId(DEMO_LOCAL_ID_KIND.EVENT);
  assertRuntimeIdentity(registry, leadId, eventId);

  const event: DemoLeadHistoryEvent = {
    id: eventId,
    status: DEMO_LEAD_STATUS.NEW,
    createdAt: timestamp,
    actorToken: DEMO_LEAD_ACTOR_TOKEN.CUSTOMER,
  };
  const lead = freezeDemoLead(
    demoLeadSchema.parse({
      ...input,
      id: leadId,
      createdAt: timestamp,
      updatedAt: timestamp,
      currentStatus: DEMO_LEAD_STATUS.NEW,
      history: [event],
    }),
  );
  const leads = [lead, ...registry.leads]
    .sort(compareDemoLeadsNewestFirst)
    .slice(0, DEMO_LEAD_STORAGE.MAX_LEADS);
  const nextRegistry = freezeRegistry(leads);

  return Object.freeze({
    registry: nextRegistry,
    lead,
    replayed: false,
  });
}

export function transitionDemoLeadInRegistry(
  registryValue: unknown,
  inputValue: unknown,
  runtime: DemoLeadRuntime = systemDemoLeadRuntime,
): DemoLeadTransitionResult {
  const registry = sanitizeDemoLeadRegistryPayload(registryValue);
  const input = parseDemoLeadTransitionInput(inputValue);
  const leadIndex = registry.leads.findIndex(
    (lead) => lead.id === input.leadId,
  );

  if (leadIndex === -1) {
    throw new DemoLeadNotFoundError(input.leadId);
  }

  const currentLead = registry.leads[leadIndex];
  if (!currentLead) throw new DemoLeadNotFoundError(input.leadId);

  if (currentLead.currentStatus === input.status) {
    return Object.freeze({
      registry,
      lead: currentLead,
      changed: false,
    });
  }


  if (!canTransitionDemoLeadStatus(currentLead.currentStatus, input.status)) {
    throw new DemoLeadStatusTransitionError(
      currentLead.currentStatus,
      input.status,
    );
  }

  const timestamp = runtime.now();
  if (Date.parse(timestamp) < Date.parse(currentLead.updatedAt)) {
    throw new DemoLeadRuntimeConflictError(
      "Demo lead transition time cannot move backwards.",
    );
  }

  const eventId = runtime.createId(DEMO_LOCAL_ID_KIND.EVENT);
  assertUniqueEventId(registry, eventId);
  const nextEvent: DemoLeadHistoryEvent = {
    id: eventId,
    status: input.status,
    createdAt: timestamp,
    actorToken: input.actorToken,
  };
  const nextLead = freezeDemoLead(
    demoLeadSchema.parse({
      ...currentLead,
      updatedAt: timestamp,
      currentStatus: input.status,
      history: appendHistoryEvent(currentLead.history, nextEvent),
    }),
  );
  const leads = [...registry.leads];
  leads[leadIndex] = nextLead;
  const nextRegistry = freezeRegistry(leads.sort(compareDemoLeadsNewestFirst));

  return Object.freeze({
    registry: nextRegistry,
    lead: nextLead,
    changed: true,
  });
}

export function listDemoLeadsFromRegistry(
  registryValue: unknown,
): readonly DemoLead[] {
  return sanitizeDemoLeadRegistryPayload(registryValue).leads;
}

export function getDemoLeadFromRegistry(
  registryValue: unknown,
  leadId: string,
): DemoLead | null {
  const registry = sanitizeDemoLeadRegistryPayload(registryValue);
  return registry.leads.find((lead) => lead.id === leadId) ?? null;
}

export function createDemoLocalId(kind: DemoLocalIdKind): string {
  const cryptoId = globalThis.crypto?.randomUUID?.();
  const entropy = cryptoId
    ? cryptoId.replaceAll("-", "").toUpperCase()
    : `${Date.now().toString(36)}${Math.random().toString(36).slice(2)}`.toUpperCase();
  return `DEMO-LOCAL-${kind}-${entropy}`;
}

export function createEmptyDemoLeadRegistry(): DemoLeadRegistry {
  return emptyDemoLeadRegistry();
}

export function canTransitionDemoLeadStatus(
  current: DemoLeadStatus,
  next: DemoLeadStatus,
): boolean {
  const currentIndex = DEMO_LEAD_STATUS_FLOW.indexOf(current);
  return DEMO_LEAD_STATUS_FLOW[currentIndex + 1] === next;
}

function normalizeCreateInput(input: DemoLeadCreateInput): DemoLeadCreateInput {
  const productLines = [...input.productLines]
    .sort((left, right) => left.productId.localeCompare(right.productId))
    .map((line) => Object.freeze({ ...line }));

  return Object.freeze({
    ...input,
    productLines: Object.freeze(productLines),
  });
}

function doesCreateInputMatchLead(
  input: DemoLeadCreateInput,
  lead: DemoLead,
): boolean {
  return (
    input.channel === lead.channel &&
    input.locale === lead.locale &&
    input.audience === lead.audience &&
    input.useCase === lead.useCase &&
    input.regionCode === lead.regionCode &&
    input.ownerToken === lead.ownerToken &&
    areProductLinesEqual(input.productLines, lead.productLines)
  );
}

function areProductLinesEqual(
  left: readonly DemoLeadProductLine[],
  right: readonly DemoLeadProductLine[],
): boolean {
  if (left.length !== right.length) return false;
  return left.every(
    (line, index) =>
      line.productId === right[index]?.productId &&
      line.quantity === right[index]?.quantity,
  );
}

function appendHistoryEvent(
  history: readonly DemoLeadHistoryEvent[],
  event: DemoLeadHistoryEvent,
): readonly DemoLeadHistoryEvent[] {
  if (history.length < DEMO_LEAD_STORAGE.MAX_HISTORY_EVENTS) {
    return [...history, event];
  }

  const firstEvent = history[0];
  if (!firstEvent) return [event];
  const recentEvents = history.slice(
    -(DEMO_LEAD_STORAGE.MAX_HISTORY_EVENTS - 2),
  );
  return [firstEvent, ...recentEvents, event];
}

function assertRuntimeIdentity(
  registry: DemoLeadRegistry,
  leadId: string,
  eventId: string,
): void {
  if (registry.leads.some((lead) => lead.id === leadId)) {
    throw new DemoLeadRuntimeConflictError("Generated demo lead ID already exists.");
  }
  assertUniqueEventId(registry, eventId);
}

function assertUniqueEventId(
  registry: DemoLeadRegistry,
  eventId: string,
): void {
  if (
    registry.leads.some((lead) =>
      lead.history.some((event) => event.id === eventId),
    )
  ) {
    throw new DemoLeadRuntimeConflictError("Generated demo event ID already exists.");
  }
}

function freezeRegistry(leads: readonly DemoLead[]): DemoLeadRegistry {
  return Object.freeze({
    version: DEMO_LEAD_STORAGE.VERSION,
    leads: Object.freeze([...leads]),
  });
}
