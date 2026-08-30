import assert from "node:assert/strict";
import test from "node:test";

import {
  canTransitionDemoLeadStatus,
  createDemoLeadInRegistry,
  createEmptyDemoLeadRegistry,
  DemoLeadIdempotencyConflictError,
  DemoLeadStatusTransitionError,
  transitionDemoLeadInRegistry,
} from "../../lib/demo-leads/core";
import {
  demoLeadCreateInputSchema,
  demoLeadSchema,
  sanitizeDemoLeadRegistryPayload,
} from "../../lib/demo-leads/schema";
import {
  DEMO_LEAD_ACTOR_TOKEN,
  DEMO_LEAD_AUDIENCE,
  DEMO_LEAD_CHANNEL,
  DEMO_LEAD_LOCALE,
  DEMO_LEAD_OWNER_TOKEN,
  DEMO_LEAD_REGION_CODE,
  DEMO_LEAD_STATUS,
  DEMO_LEAD_STORAGE,
  DEMO_LEAD_USE_CASE,
  type DemoLead,
  type DemoLeadCreateInput,
  type DemoLeadRuntime,
  type DemoLocalIdKind,
} from "../../lib/demo-leads/types";

function createInput(
  idempotencyKey = "demo-checkout-001",
): DemoLeadCreateInput {
  return {
    idempotencyKey,
    channel: DEMO_LEAD_CHANNEL.SITE,
    locale: DEMO_LEAD_LOCALE.RU,
    audience: DEMO_LEAD_AUDIENCE.PRIVATE,
    useCase: DEMO_LEAD_USE_CASE.HOME,
    regionCode: DEMO_LEAD_REGION_CODE.TASHKENT_CITY,
    ownerToken: DEMO_LEAD_OWNER_TOKEN.OPERATOR,
    productLines: [
      { productId: "cand-a", quantity: 1 },
      { productId: "cand-b", quantity: 2 },
    ],
  };
}

function createRuntime(startMilliseconds = Date.UTC(2026, 7, 30, 8)): DemoLeadRuntime {
  let clock = startMilliseconds;
  let idCounter = 0;

  return {
    now: () => {
      const value = new Date(clock).toISOString();
      clock += 1_000;
      return value;
    },
    createId: (kind: DemoLocalIdKind) => {
      idCounter += 1;
      return `DEMO-LOCAL-${kind}-${String(idCounter).padStart(6, "0")}`;
    },
  };
}

function createLeadFixture(): DemoLead {
  return createDemoLeadInRegistry(
    createEmptyDemoLeadRegistry(),
    createInput(),
    createRuntime(),
  ).lead;
}

test("create schema strictly rejects PII, commercial data, and unknown fields", () => {
  const forbiddenFields = [
    "name",
    "phone",
    "email",
    "price",
    "stock",
    "payment",
    "address",
    "comment",
    "unknown",
  ] as const;

  for (const field of forbiddenFields) {
    const candidate: Record<string, unknown> = {
      ...createInput(),
      [field]: "forbidden-demo-value",
    };
    assert.equal(
      demoLeadCreateInputSchema.safeParse(candidate).success,
      false,
      `${field} must be rejected`,
    );
  }

  const nestedCommercialField = {
    ...createInput(),
    productLines: [{ productId: "cand-a", quantity: 1, price: 1 }],
  };
  assert.equal(
    demoLeadCreateInputSchema.safeParse(nestedCommercialField).success,
    false,
  );
});

test("strict stored schema drops records containing forbidden or unknown fields", () => {
  const lead = createLeadFixture();
  const forbiddenFields = [
    "phone",
    "price",
    "stock",
    "payment",
    "address",
    "comment",
    "unknown",
  ] as const;

  for (const field of forbiddenFields) {
    const corruptedLead = { ...lead, [field]: "must-not-survive" };
    const sanitized = sanitizeDemoLeadRegistryPayload({
      version: DEMO_LEAD_STORAGE.VERSION,
      leads: [corruptedLead],
    });
    assert.equal(sanitized.leads.length, 0, `${field} record must be dropped`);
  }

  assert.equal(
    demoLeadSchema.safeParse({
      ...lead,
      productLines: [{ ...lead.productLines[0], availability: "in-stock" }],
    }).success,
    false,
  );
});

test("product line limits and quantity range are enforced", () => {
  const maximumLines = Array.from(
    { length: DEMO_LEAD_STORAGE.MAX_PRODUCT_LINES },
    (_, index) => ({ productId: `cand-${index}`, quantity: 1 }),
  );
  assert.equal(
    demoLeadCreateInputSchema.safeParse({
      ...createInput(),
      productLines: maximumLines,
    }).success,
    true,
  );
  assert.equal(
    demoLeadCreateInputSchema.safeParse({
      ...createInput(),
      productLines: [...maximumLines, { productId: "cand-over", quantity: 1 }],
    }).success,
    false,
  );

  for (const quantity of [0, -1, 1.5, DEMO_LEAD_STORAGE.MAX_QUANTITY + 1]) {
    assert.equal(
      demoLeadCreateInputSchema.safeParse({
        ...createInput(),
        productLines: [{ productId: "cand-a", quantity }],
      }).success,
      false,
      `quantity ${quantity} must be rejected`,
    );
  }
});

test("duplicate product lines are rejected instead of merged silently", () => {
  const duplicateLines = {
    ...createInput(),
    productLines: [
      { productId: "cand-a", quantity: 1 },
      { productId: "cand-a", quantity: 2 },
    ],
  };
  assert.equal(
    demoLeadCreateInputSchema.safeParse(duplicateLines).success,
    false,
  );
});

test("create supports exact idempotent replay and rejects key conflicts", () => {
  const runtime = createRuntime();
  const first = createDemoLeadInRegistry(
    createEmptyDemoLeadRegistry(),
    createInput(),
    runtime,
  );
  assert.equal(first.replayed, false);
  assert.match(first.lead.id, /^DEMO-LOCAL-LEAD-/);
  assert.match(first.lead.history[0]?.id ?? "", /^DEMO-LOCAL-EVENT-/);
  assert.equal(first.lead.history[0]?.actorToken, DEMO_LEAD_ACTOR_TOKEN.CUSTOMER);

  const replay = createDemoLeadInRegistry(
    first.registry,
    {
      ...createInput(),
      productLines: [...createInput().productLines].reverse(),
    },
    runtime,
  );
  assert.equal(replay.replayed, true);
  assert.equal(replay.lead.id, first.lead.id);
  assert.equal(replay.registry.leads.length, 1);

  assert.throws(
    () =>
      createDemoLeadInRegistry(
        first.registry,
        {
          ...createInput(),
          productLines: [{ productId: "cand-a", quantity: 3 }],
        },
        runtime,
      ),
    DemoLeadIdempotencyConflictError,
  );
});

test("status transition appends chronological history and same-status replay is a no-op", () => {
  const runtime = createRuntime();
  const created = createDemoLeadInRegistry(
    createEmptyDemoLeadRegistry(),
    createInput(),
    runtime,
  );
  const transitioned = transitionDemoLeadInRegistry(
    created.registry,
    {
      leadId: created.lead.id,
      status: DEMO_LEAD_STATUS.CONTACT,
      actorToken: DEMO_LEAD_ACTOR_TOKEN.OPERATOR,
    },
    runtime,
  );

  assert.equal(transitioned.changed, true);
  assert.equal(transitioned.lead.currentStatus, DEMO_LEAD_STATUS.CONTACT);
  assert.equal(transitioned.lead.history.length, 2);
  assert.equal(
    transitioned.lead.history[1]?.actorToken,
    DEMO_LEAD_ACTOR_TOKEN.OPERATOR,
  );
  assert.ok(transitioned.lead.updatedAt > transitioned.lead.createdAt);

  const replay = transitionDemoLeadInRegistry(
    transitioned.registry,
    {
      leadId: created.lead.id,
      status: DEMO_LEAD_STATUS.CONTACT,
      actorToken: DEMO_LEAD_ACTOR_TOKEN.OPERATOR,
    },
    runtime,
  );
  assert.equal(replay.changed, false);
  assert.equal(replay.lead.history.length, 2);

  assert.equal(
    canTransitionDemoLeadStatus(
      DEMO_LEAD_STATUS.CONTACT,
      DEMO_LEAD_STATUS.REQUEST_CONFIRMATION,
    ),
    true,
  );
  assert.equal(
    canTransitionDemoLeadStatus(
      DEMO_LEAD_STATUS.CONTACT,
      DEMO_LEAD_STATUS.COMPLETE,
    ),
    false,
  );

  for (const invalidStatus of [
    DEMO_LEAD_STATUS.NEW,
    DEMO_LEAD_STATUS.AVAILABILITY_CHECK,
    DEMO_LEAD_STATUS.COMPLETE,
  ]) {
    assert.throws(
      () =>
        transitionDemoLeadInRegistry(
          transitioned.registry,
          {
            leadId: created.lead.id,
            status: invalidStatus,
            actorToken: DEMO_LEAD_ACTOR_TOKEN.OPERATOR,
          },
          runtime,
        ),
      DemoLeadStatusTransitionError,
    );
  }
});

test("registry keeps the 50 newest demo leads", () => {
  const runtime = createRuntime();
  let registry = createEmptyDemoLeadRegistry();

  for (let index = 0; index < DEMO_LEAD_STORAGE.MAX_LEADS + 5; index += 1) {
    registry = createDemoLeadInRegistry(
      registry,
      createInput(`demo-cap-${String(index).padStart(3, "0")}`),
      runtime,
    ).registry;
  }

  assert.equal(registry.leads.length, DEMO_LEAD_STORAGE.MAX_LEADS);
  assert.equal(registry.leads[0]?.idempotencyKey, "demo-cap-054");
  assert.equal(registry.leads.at(-1)?.idempotencyKey, "demo-cap-005");
  for (let index = 1; index < registry.leads.length; index += 1) {
    assert.ok(
      (registry.leads[index - 1]?.createdAt ?? "") >=
        (registry.leads[index]?.createdAt ?? ""),
    );
  }
});

test("sanitizer recovers from malformed roots and drops only corrupted records", () => {
  const validLead = createLeadFixture();
  const invalidLead = { ...validLead, phone: "+998000000000" };

  for (const corruptedRoot of [
    null,
    "not-json-object",
    { version: 2, leads: [validLead] },
    { version: 1, leads: "not-an-array" },
    { version: 1, leads: [validLead], unknown: true },
  ]) {
    assert.deepEqual(
      sanitizeDemoLeadRegistryPayload(corruptedRoot),
      createEmptyDemoLeadRegistry(),
    );
  }

  const recovered = sanitizeDemoLeadRegistryPayload({
    version: DEMO_LEAD_STORAGE.VERSION,
    leads: [invalidLead, validLead],
  });
  assert.equal(recovered.leads.length, 1);
  assert.equal(recovered.leads[0]?.id, validLead.id);
});

test("client store treats corrupt localStorage JSON as an empty registry", async () => {
  const previousWindow = Object.getOwnPropertyDescriptor(globalThis, "window");
  const storage = new Map<string, string>();
  const storageListeners = new Set<
    (event: { readonly key: string | null }) => void
  >();
  let failGet = false;
  let failSet = false;
  let failRemove = false;
  const fakeWindow = {
    localStorage: {
      getItem: (key: string) => {
        if (failGet && key === DEMO_LEAD_STORAGE.KEY) {
          throw new Error("blocked read");
        }
        return storage.get(key) ?? null;
      },
      setItem: (key: string, value: string) => {
        if (failSet && key === DEMO_LEAD_STORAGE.KEY) {
          throw new Error("blocked write");
        }
        storage.set(key, value);
      },
      removeItem: (key: string) => {
        if (failRemove && key === DEMO_LEAD_STORAGE.KEY) {
          throw new Error("blocked remove");
        }
        storage.delete(key);
      },
    },
    addEventListener: (
      type: string,
      listener: (event: { readonly key: string | null }) => void,
    ) => {
      if (type === "storage") storageListeners.add(listener);
    },
    removeEventListener: (
      type: string,
      listener: (event: { readonly key: string | null }) => void,
    ) => {
      if (type === "storage") storageListeners.delete(listener);
    },
  };

  Object.defineProperty(globalThis, "window", {
    configurable: true,
    value: fakeWindow,
  });

  try {
    storage.set(DEMO_LEAD_STORAGE.KEY, "{ definitely not json");
    const store = await import("../../lib/demo-leads/client-store");
    assert.deepEqual(store.listDemoLeads(), []);
    store.resetDemoLeads();
    assert.equal(storage.has(DEMO_LEAD_STORAGE.KEY), false);

    let notifications = 0;
    const unsubscribe = store.subscribeDemoLeads(() => {
      notifications += 1;
    });
    const localCreate = store.createDemoLead(createInput("same-tab-create"));
    assert.equal(notifications, 1);
    assert.equal(store.getDemoLead(localCreate.lead.id)?.id, localCreate.lead.id);

    const persistedBeforeExternal = sanitizeDemoLeadRegistryPayload(
      JSON.parse(storage.get(DEMO_LEAD_STORAGE.KEY) ?? "null") as unknown,
    );
    const staleExternalRegistry = createDemoLeadInRegistry(
      persistedBeforeExternal,
      createInput("stale-cache-external"),
      createRuntime(Date.UTC(2026, 7, 30, 9)),
    ).registry;
    storage.set(
      DEMO_LEAD_STORAGE.KEY,
      JSON.stringify(staleExternalRegistry),
    );

    store.createDemoLead(createInput("after-stale-cache"));
    const afterStaleMutation = sanitizeDemoLeadRegistryPayload(
      JSON.parse(storage.get(DEMO_LEAD_STORAGE.KEY) ?? "null") as unknown,
    );
    assert.deepEqual(
      new Set(afterStaleMutation.leads.map((lead) => lead.idempotencyKey)),
      new Set([
        "same-tab-create",
        "stale-cache-external",
        "after-stale-cache",
      ]),
    );

    storage.set(
      store.DEMO_LEAD_STORAGE_LOCK_KEY,
      JSON.stringify({
        token: "DEMO-LOCAL-LOCK-OTHER-TAB",
        expiresAt: Date.now() + 5_000,
      }),
    );
    assert.throws(
      () => store.createDemoLead(createInput("blocked-by-other-tab")),
      (error: unknown) =>
        error instanceof store.DemoLeadPersistenceError &&
        error.operation === store.DEMO_LEAD_PERSISTENCE_OPERATION.LOCK,
    );
    assert.equal(
      sanitizeDemoLeadRegistryPayload(
        JSON.parse(storage.get(DEMO_LEAD_STORAGE.KEY) ?? "null") as unknown,
      ).leads.some(
        (lead) => lead.idempotencyKey === "blocked-by-other-tab",
      ),
      false,
    );
    storage.delete(store.DEMO_LEAD_STORAGE_LOCK_KEY);

    failSet = true;
    assert.throws(
      () => store.createDemoLead(createInput("blocked-create")),
      (error: unknown) =>
        error instanceof store.DemoLeadPersistenceError &&
        error.operation === store.DEMO_LEAD_PERSISTENCE_OPERATION.WRITE,
    );
    assert.equal(
      store.listDemoLeads().some(
        (lead) => lead.idempotencyKey === "blocked-create",
      ),
      false,
    );
    assert.throws(
      () =>
        store.transitionDemoLead({
          leadId: localCreate.lead.id,
          status: DEMO_LEAD_STATUS.CONTACT,
          actorToken: DEMO_LEAD_ACTOR_TOKEN.OPERATOR,
        }),
      (error: unknown) =>
        error instanceof store.DemoLeadPersistenceError &&
        error.operation === store.DEMO_LEAD_PERSISTENCE_OPERATION.WRITE,
    );
    failSet = false;

    failRemove = true;
    assert.throws(
      () => store.resetDemoLeads(),
      (error: unknown) =>
        error instanceof store.DemoLeadPersistenceError &&
        error.operation === store.DEMO_LEAD_PERSISTENCE_OPERATION.REMOVE,
    );
    assert.equal(storage.has(DEMO_LEAD_STORAGE.KEY), true);
    failRemove = false;

    const externalRegistry = createDemoLeadInRegistry(
      createEmptyDemoLeadRegistry(),
      createInput("external-tab-create"),
      createRuntime(),
    ).registry;
    storage.set(DEMO_LEAD_STORAGE.KEY, JSON.stringify(externalRegistry));
    const notificationsBeforeExternalEvent = notifications;
    const lastKnownLeadIds = store.listDemoLeads().map((lead) => lead.id);

    failGet = true;
    storageListeners.forEach((listener) =>
      listener({ key: DEMO_LEAD_STORAGE.KEY }),
    );
    assert.equal(notifications, notificationsBeforeExternalEvent);
    assert.deepEqual(
      store.listDemoLeads().map((lead) => lead.id),
      lastKnownLeadIds,
    );
    failGet = false;

    storageListeners.forEach((listener) =>
      listener({ key: DEMO_LEAD_STORAGE.KEY }),
    );
    assert.equal(notifications, notificationsBeforeExternalEvent + 1);
    assert.equal(
      store.listDemoLeads()[0]?.idempotencyKey,
      "external-tab-create",
    );
    unsubscribe();
    store.resetDemoLeads();
  } finally {
    if (previousWindow) {
      Object.defineProperty(globalThis, "window", previousWindow);
    } else {
      Reflect.deleteProperty(globalThis, "window");
    }
  }
});
