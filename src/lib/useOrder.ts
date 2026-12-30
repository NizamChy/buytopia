"use client";

import { useSyncExternalStore } from "react";
import { orderLines, parseOrder, setQuantity, type Order } from "./order";

// The order lives in the visitor's browser, so it survives a reload and is shared between tabs.
const KEY = "buytopia-order";
const EMPTY: Order = {};
const listeners = new Set<() => void>();
let order: Order | undefined;

const read = () => {
  try {
    return parseOrder(localStorage.getItem(KEY));
  } catch {
    return EMPTY; // Storage is blocked: the order lasts until the page is closed.
  }
};

const getOrder = () => (order ??= read());

const save = (next: Order) => {
  order = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // See read().
  }
  listeners.forEach((listener) => listener());
};

const onStorage = (event: StorageEvent) => {
  if (event.key !== KEY && event.key !== null) return;
  order = read();
  listeners.forEach((listener) => listener());
};

const subscribe = (listener: () => void) => {
  if (listeners.size === 0) window.addEventListener("storage", onStorage);
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) window.removeEventListener("storage", onStorage);
  };
};

export const useOrder = () => {
  const current = useSyncExternalStore(subscribe, getOrder, () => EMPTY);
  const lines = orderLines(current);
  return {
    lines,
    count: lines.reduce((sum, { quantity }) => sum + quantity, 0),
    quantityOf: (slug: string) => current[slug] ?? 0,
    setQuantity: (slug: string, quantity: number) => save(setQuantity(getOrder(), slug, quantity)),
    clear: () => save(EMPTY),
  };
};
