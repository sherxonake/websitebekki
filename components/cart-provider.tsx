"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { getProductById } from "@/lib/products";

const cartStorage = {
  key: "zeta.cart.v1",
  version: 1,
  maximumQuantity: 20,
} as const;

export interface CartLine {
  productId: string;
  quantity: number;
}

interface CartStoragePayload {
  version: number;
  items: CartLine[];
}

interface CartContextValue {
  items: CartLine[];
  itemCount: number;
  isReady: boolean;
  addItem: (productId: string) => void;
  setQuantity: (productId: string, quantity: number) => void;
  removeItem: (productId: string) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);
const emptyCart: CartLine[] = [];
const cartListeners = new Set<() => void>();
let cartSnapshot: CartLine[] | null = null;

function isCartLine(value: unknown): value is CartLine {
  if (!value || typeof value !== "object") {
    return false;
  }

  const candidate = value as Record<string, unknown>;
  return (
    typeof candidate.productId === "string" &&
    getProductById(candidate.productId) !== undefined &&
    typeof candidate.quantity === "number" &&
    Number.isInteger(candidate.quantity) &&
    candidate.quantity > 0 &&
    candidate.quantity <= cartStorage.maximumQuantity
  );
}

function readStoredCart(): CartLine[] {
  try {
    const rawValue = window.localStorage.getItem(cartStorage.key);
    if (!rawValue) {
      return [];
    }

    const parsedValue: unknown = JSON.parse(rawValue);
    if (!parsedValue || typeof parsedValue !== "object") {
      return [];
    }

    const payload = parsedValue as Partial<CartStoragePayload>;
    if (payload.version !== cartStorage.version || !Array.isArray(payload.items)) {
      return [];
    }

    return payload.items.filter(isCartLine);
  } catch {
    return [];
  }
}

function writeStoredCart(items: CartLine[]): void {
  const payload: CartStoragePayload = {
    version: cartStorage.version,
    items,
  };
  try {
    window.localStorage.setItem(cartStorage.key, JSON.stringify(payload));
  } catch {
    // The in-memory cart still works when storage is unavailable.
  }
}

function getCartSnapshot(): CartLine[] {
  if (cartSnapshot) {
    return cartSnapshot;
  }

  cartSnapshot = readStoredCart();
  return cartSnapshot;
}

function getServerCartSnapshot(): CartLine[] {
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

function updateStoredCart(updater: (items: CartLine[]) => CartLine[]): void {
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

  const addItem = useCallback((productId: string) => {
    if (!getProductById(productId)) {
      return;
    }

    updateStoredCart((currentItems) => {
      const existingItem = currentItems.find((item) => item.productId === productId);
      if (!existingItem) {
        return [...currentItems, { productId, quantity: 1 }];
      }

      return currentItems.map((item) =>
        item.productId === productId
          ? { ...item, quantity: Math.min(item.quantity + 1, cartStorage.maximumQuantity) }
          : item,
      );
    });
  }, []);

  const setQuantity = useCallback((productId: string, quantity: number) => {
    if (quantity <= 0) {
      updateStoredCart((currentItems) => currentItems.filter((item) => item.productId !== productId));
      return;
    }

    const safeQuantity = Math.min(Math.max(Math.round(quantity), 1), cartStorage.maximumQuantity);
    updateStoredCart((currentItems) =>
      currentItems.map((item) =>
        item.productId === productId ? { ...item, quantity: safeQuantity } : item,
      ),
    );
  }, []);

  const removeItem = useCallback((productId: string) => {
    updateStoredCart((currentItems) => currentItems.filter((item) => item.productId !== productId));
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
