"use client";

import {
  createDemoLeadInRegistry,
  createEmptyDemoLeadRegistry,
  getDemoLeadFromRegistry,
  transitionDemoLeadInRegistry,
} from "./core";
import { sanitizeDemoLeadRegistryPayload } from "./schema";
import {
  DEMO_LEAD_STORAGE,
  type DemoLead,
  type DemoLeadCreateInput,
  type DemoLeadCreateResult,
  type DemoLeadRegistry,
  type DemoLeadTransitionInput,
  type DemoLeadTransitionResult,
} from "./types";

const listeners = new Set<() => void>();
const serverSnapshot: readonly DemoLead[] = Object.freeze([]);
const mutationAttemptLimit = 3;
const lockAcquireTimeoutMilliseconds = 24;
const lockOwnershipSettleMilliseconds = 3;
const lockTimeToLiveMilliseconds = 1_500;
let registrySnapshot: DemoLeadRegistry | null = null;
let storageListenerAttached = false;

export const DEMO_LEAD_STORAGE_LOCK_KEY =
  `${DEMO_LEAD_STORAGE.KEY}.lock` as const;

export const DEMO_LEAD_PERSISTENCE_OPERATION = {
  READ: "read",
  WRITE: "write",
  REMOVE: "remove",
  VERIFY: "verify",
  LOCK: "lock",
} as const;

export type DemoLeadPersistenceOperation =
  (typeof DEMO_LEAD_PERSISTENCE_OPERATION)[keyof typeof DEMO_LEAD_PERSISTENCE_OPERATION];

export class DemoLeadPersistenceError extends Error {
  readonly code = "demo_lead_persistence_failed";
  readonly operation: DemoLeadPersistenceOperation;
  readonly originalCause: unknown;

  constructor(
    operation: DemoLeadPersistenceOperation,
    originalCause?: unknown,
  ) {
    super(`Browser demo registry persistence failed during ${operation}.`);
    this.name = "DemoLeadPersistenceError";
    this.operation = operation;
    this.originalCause = originalCause;
  }
}

export function createDemoLead(
  input: DemoLeadCreateInput,
): DemoLeadCreateResult {
  return withDemoLeadStorageLock(() => {
    for (let attempt = 0; attempt < mutationAttemptLimit; attempt += 1) {
      const latestRegistry = readRegistryFromStorageStrict();
      const result = createDemoLeadInRegistry(latestRegistry, input);

      if (result.replayed) {
        adoptRegistrySnapshot(result.registry, false);
        return result;
      }

      persistRegistry(result.registry);
      const verifiedRegistry = readRegistryFromStorageStrict();
      const verifiedLead = getDemoLeadFromRegistry(
        verifiedRegistry,
        result.lead.id,
      );

      if (verifiedLead) {
        adoptRegistrySnapshot(verifiedRegistry, true);
        return Object.freeze({
          registry: verifiedRegistry,
          lead: verifiedLead,
          replayed: false,
        });
      }
    }

    throw new DemoLeadPersistenceError(DEMO_LEAD_PERSISTENCE_OPERATION.VERIFY);
  });
}

export function getDemoLead(leadId: string): DemoLead | null {
  return getDemoLeadFromRegistry(readRegistry(), leadId);
}

export function listDemoLeads(): readonly DemoLead[] {
  return readRegistry().leads;
}

export function transitionDemoLead(
  input: DemoLeadTransitionInput,
): DemoLeadTransitionResult {
  return withDemoLeadStorageLock(() => {
    for (let attempt = 0; attempt < mutationAttemptLimit; attempt += 1) {
      const latestRegistry = readRegistryFromStorageStrict();
      const result = transitionDemoLeadInRegistry(latestRegistry, input);

      if (!result.changed) {
        adoptRegistrySnapshot(result.registry, false);
        return result;
      }

      persistRegistry(result.registry);
      const verifiedRegistry = readRegistryFromStorageStrict();
      const verifiedLead = getDemoLeadFromRegistry(
        verifiedRegistry,
        result.lead.id,
      );

      if (verifiedLead?.currentStatus === input.status) {
        adoptRegistrySnapshot(verifiedRegistry, true);
        return Object.freeze({
          registry: verifiedRegistry,
          lead: verifiedLead,
          changed: true,
        });
      }
    }

    throw new DemoLeadPersistenceError(DEMO_LEAD_PERSISTENCE_OPERATION.VERIFY);
  });
}

export function resetDemoLeads(): void {
  withDemoLeadStorageLock(() => {
    try {
      window.localStorage.removeItem(DEMO_LEAD_STORAGE.KEY);
    } catch (error: unknown) {
      throw new DemoLeadPersistenceError(
        DEMO_LEAD_PERSISTENCE_OPERATION.REMOVE,
        error,
      );
    }
    adoptRegistrySnapshot(createEmptyDemoLeadRegistry(), true);
  });
}

export function subscribeDemoLeads(listener: () => void): () => void {
  listeners.add(listener);
  attachStorageListener();

  return () => {
    listeners.delete(listener);
    detachStorageListenerWhenIdle();
  };
}

export function getDemoLeadsSnapshot(): readonly DemoLead[] {
  return readRegistry().leads;
}

export function getDemoLeadsServerSnapshot(): readonly DemoLead[] {
  return serverSnapshot;
}

function readRegistry(): DemoLeadRegistry {
  if (registrySnapshot) return registrySnapshot;

  try {
    registrySnapshot = readRegistryFromStorageStrict();
    return registrySnapshot;
  } catch {
    registrySnapshot = createEmptyDemoLeadRegistry();
    return registrySnapshot;
  }
}

function readRegistryFromStorageStrict(): DemoLeadRegistry {
  let rawValue: string | null;

  try {
    rawValue = window.localStorage.getItem(DEMO_LEAD_STORAGE.KEY);
  } catch (error: unknown) {
    throw new DemoLeadPersistenceError(
      DEMO_LEAD_PERSISTENCE_OPERATION.READ,
      error,
    );
  }

  if (!rawValue) return createEmptyDemoLeadRegistry();

  try {
    const parsedValue: unknown = JSON.parse(rawValue);
    return sanitizeDemoLeadRegistryPayload(parsedValue);
  } catch {
    return createEmptyDemoLeadRegistry();
  }
}

function persistRegistry(registry: DemoLeadRegistry): void {
  const sanitizedRegistry = sanitizeDemoLeadRegistryPayload(registry);

  try {
    window.localStorage.setItem(
      DEMO_LEAD_STORAGE.KEY,
      JSON.stringify(sanitizedRegistry),
    );
  } catch (error: unknown) {
    throw new DemoLeadPersistenceError(
      DEMO_LEAD_PERSISTENCE_OPERATION.WRITE,
      error,
    );
  }
}

function adoptRegistrySnapshot(
  registry: DemoLeadRegistry,
  shouldNotify: boolean,
): void {
  registrySnapshot = sanitizeDemoLeadRegistryPayload(registry);
  if (shouldNotify) notifyListeners();
}

interface DemoLeadStorageLock {
  readonly token: string;
  readonly expiresAt: number;
}

function withDemoLeadStorageLock<Result>(action: () => Result): Result {
  const token = acquireDemoLeadStorageLock();
  try {
    return action();
  } finally {
    releaseDemoLeadStorageLock(token);
  }
}

function acquireDemoLeadStorageLock(): string {
  const token = createDemoLeadStorageLockToken();
  const acquisitionDeadline = Date.now() + lockAcquireTimeoutMilliseconds;

  do {
    const now = Date.now();
    const currentLock = readDemoLeadStorageLock();
    if (currentLock && currentLock.token !== token && currentLock.expiresAt > now) {
      continue;
    }

    const candidate: DemoLeadStorageLock = {
      token,
      expiresAt: now + lockTimeToLiveMilliseconds,
    };

    try {
      window.localStorage.setItem(
        DEMO_LEAD_STORAGE_LOCK_KEY,
        JSON.stringify(candidate),
      );
    } catch (error: unknown) {
      throw new DemoLeadPersistenceError(
        DEMO_LEAD_PERSISTENCE_OPERATION.LOCK,
        error,
      );
    }

    const settleDeadline = Date.now() + lockOwnershipSettleMilliseconds;
    while (Date.now() < settleDeadline) {
      const observedLock = readDemoLeadStorageLock();
      if (observedLock?.token !== token) break;
    }

    if (readDemoLeadStorageLock()?.token === token) return token;
  } while (Date.now() < acquisitionDeadline);

  throw new DemoLeadPersistenceError(DEMO_LEAD_PERSISTENCE_OPERATION.LOCK);
}

function releaseDemoLeadStorageLock(token: string): void {
  try {
    if (readDemoLeadStorageLock()?.token === token) {
      window.localStorage.removeItem(DEMO_LEAD_STORAGE_LOCK_KEY);
    }
  } catch {
    // The short TTL releases an otherwise persisted lock without claiming failure
    // after the registry mutation itself has already been verified.
  }
}

function readDemoLeadStorageLock(): DemoLeadStorageLock | null {
  let rawValue: string | null;

  try {
    rawValue = window.localStorage.getItem(DEMO_LEAD_STORAGE_LOCK_KEY);
  } catch (error: unknown) {
    throw new DemoLeadPersistenceError(
      DEMO_LEAD_PERSISTENCE_OPERATION.LOCK,
      error,
    );
  }

  if (!rawValue) return null;

  try {
    const value: unknown = JSON.parse(rawValue);
    if (
      typeof value === "object" &&
      value !== null &&
      "token" in value &&
      typeof value.token === "string" &&
      "expiresAt" in value &&
      typeof value.expiresAt === "number" &&
      Number.isFinite(value.expiresAt)
    ) {
      return { token: value.token, expiresAt: value.expiresAt };
    }
  } catch {
    return null;
  }

  return null;
}

function createDemoLeadStorageLockToken(): string {
  const randomId = globalThis.crypto?.randomUUID?.() ??
    `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
  return `DEMO-LOCAL-LOCK-${randomId}`;
}

function attachStorageListener(): void {
  if (storageListenerAttached) return;
  window.addEventListener("storage", handleStorage);
  storageListenerAttached = true;
}

function detachStorageListenerWhenIdle(): void {
  if (!storageListenerAttached || listeners.size > 0) return;
  window.removeEventListener("storage", handleStorage);
  storageListenerAttached = false;
}

function handleStorage(event: StorageEvent): void {
  if (event.key !== DEMO_LEAD_STORAGE.KEY && event.key !== null) return;

  try {
    registrySnapshot = readRegistryFromStorageStrict();
    notifyListeners();
  } catch {
    // Preserve the last known-good snapshot. A transient storage read failure
    // must not be presented to subscribers as an empty registry.
  }
}

function notifyListeners(): void {
  listeners.forEach((listener) => listener());
}
