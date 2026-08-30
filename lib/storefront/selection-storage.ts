export const SELECTION_STORAGE_RULES = {
  VERSION: 2,
  MAXIMUM_QUANTITY: 20,
  MAXIMUM_ID_LENGTH: 80,
  MAXIMUM_DISTINCT_ITEMS: 75,
} as const;

export interface SelectionLine {
  id: string;
  quantity: number;
}

export function sanitizeSelectionStoragePayload(value: unknown): SelectionLine[] {
  if (!value || typeof value !== "object") return [];
  const payload = value as Record<string, unknown>;
  if (
    payload.version !== SELECTION_STORAGE_RULES.VERSION ||
    !Array.isArray(payload.items)
  ) {
    return [];
  }

  const quantitiesById = new Map<string, number>();

  for (const item of payload.items) {
    const line = normalizeSelectionLine(item);
    if (!line) continue;

    const existingQuantity = quantitiesById.get(line.id);
    if (existingQuantity !== undefined) {
      quantitiesById.set(
        line.id,
        Math.min(
          existingQuantity + line.quantity,
          SELECTION_STORAGE_RULES.MAXIMUM_QUANTITY,
        ),
      );
      continue;
    }

    if (
      quantitiesById.size >=
      SELECTION_STORAGE_RULES.MAXIMUM_DISTINCT_ITEMS
    ) {
      continue;
    }

    quantitiesById.set(line.id, line.quantity);
  }

  return [...quantitiesById].map(([id, quantity]) => ({ id, quantity }));
}

function normalizeSelectionLine(value: unknown): SelectionLine | null {
  if (!value || typeof value !== "object") return null;
  const candidate = value as Record<string, unknown>;
  if (typeof candidate.id !== "string") return null;

  const id = candidate.id.trim();
  if (
    id.length === 0 ||
    id.length > SELECTION_STORAGE_RULES.MAXIMUM_ID_LENGTH ||
    typeof candidate.quantity !== "number" ||
    !Number.isInteger(candidate.quantity) ||
    candidate.quantity <= 0 ||
    candidate.quantity > SELECTION_STORAGE_RULES.MAXIMUM_QUANTITY
  ) {
    return null;
  }

  return { id, quantity: candidate.quantity };
}
