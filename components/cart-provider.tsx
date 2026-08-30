"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import {
  sanitizeSelectionStoragePayload,
  SELECTION_STORAGE_RULES,
  type SelectionLine,
} from "@/lib/storefront/selection-storage";

const cartStorage = {
  key: "zeta.selection.v2",
} as const;

interface CartStoragePayload {
  version: number;
  items: SelectionLine[];
}

interface CartContextValue {
  items: SelectionLine[];
  itemCount: number;
  isReady: boolean;
  addItem: (id: string) => void;
  setQuantity: (id: string, quantity: number) => void;
  removeItem: (id: string) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);
const emptyCart: SelectionLine[] = [];
const cartListeners = new Set<() => void>();
let cartSnapshot: SelectionLine[] | null = null;

function readStoredCart(): SelectionLine[] {
  try {
    const rawValue = window.localStorage.getItem(cartStorage.key);
    if (!rawValue) {
      return [];
    }

    const parsedValue: unknown = JSON.parse(rawValue);
    return sanitizeSelectionStoragePayload(parsedValue);
  } catch {
    return [];
  }
}

function writeStoredCart(items: SelectionLine[]): void {
  const payload: CartStoragePayload = {
    version: SELECTION_STORAGE_RULES.VERSION,
    items,
  };
  try {
    window.localStorage.setItem(cartStorage.key, JSON.stringify(payload));
  } catch {
    // The in-memory cart still works when storage is unavailable.
  }
}

function getCartSnapshot(): SelectionLine[] {
  if (cartSnapshot) {
    return cartSnapshot;
  }

  cartSnapshot = readStoredCart();
  return cartSnapshot;
}

function getServerCartSnapshot(): SelectionLine[] {
  return emptyCart;
}

function subscribeToCart(listener: () => void): () => void {
  cartListeners.add(listener);

  function handleStorage(event: StorageEvent) {
    if (event.key === cartStorage.key) {
      cartSnapshot = readStoredCart();
      listener();
    }
  }

  window.addEventListener("storage", handleStorage);
  return () => {
    cartListeners.delete(listener);
    window.removeEventListener("storage", handleStorage);
  };
}

function updateStoredCart(
  updater: (items: SelectionLine[]) => SelectionLine[],
): void {
  const nextItems = updater(getCartSnapshot());
  cartSnapshot = nextItems;
  writeStoredCart(nextItems);
  cartListeners.forEach((listener) => listener());
}

function subscribeToHydration(): () => void {
  return () => undefined;
}

export function CartProvider({ children }: { children: ReactNode }) {
  const items = useSyncExternalStore(subscribeToCart, getCartSnapshot, getServerCartSnapshot);
  const isReady = useSyncExternalStore(subscribeToHydration, () => true, () => false);

  const addItem = useCallback((id: string) => {
    updateStoredCart((currentItems) => {
      const existingItem = currentItems.find((item) => item.id === id);
      if (!existingItem) {
        return [...currentItems, { id, quantity: 1 }];
      }

      return currentItems.map((item) =>
        item.id === id
          ? { ...item, quantity: Math.min(item.quantity + 1, SELECTION_STORAGE_RULES.MAXIMUM_QUANTITY) }
          : item,
      );
    });
  }, []);

  const setQuantity = useCallback((id: string, quantity: number) => {
    if (quantity <= 0) {
      updateStoredCart((currentItems) => currentItems.filter((item) => item.id !== id));
      return;
    }

    const safeQuantity = Math.min(
      Math.max(Math.round(quantity), 1),
      SELECTION_STORAGE_RULES.MAXIMUM_QUANTITY,
    );
    updateStoredCart((currentItems) =>
      currentItems.map((item) =>
        item.id === id ? { ...item, quantity: safeQuantity } : item,
      ),
    );
  }, []);

  const removeItem = useCallback((id: string) => {
    updateStoredCart((currentItems) => currentItems.filter((item) => item.id !== id));
  }, []);

  const clearCart = useCallback(() => {
    updateStoredCart(() => []);
  }, []);

  const itemCount = items.reduce((total, item) => total + item.quantity, 0);
  const contextValue = useMemo<CartContextValue>(
    () => ({ items, itemCount, isReady, addItem, setQuantity, removeItem, clearCart }),
    [items, itemCount, isReady, addItem, setQuantity, removeItem, clearCart],
  );

  return <CartContext.Provider value={contextValue}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used inside CartProvider");
  }

  return context;
}
