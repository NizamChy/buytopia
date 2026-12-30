import { findProduct, PRODUCTS, type Product } from "./products";

/** How many of each product, by slug. */
export type Order = Record<string, number>;
export interface OrderLine {
  product: Product;
  quantity: number;
}

export const MAX_QUANTITY = 99;

export const setQuantity = (order: Order, slug: string, quantity: number): Order => {
  const next = { ...order, [slug]: Math.min(quantity, MAX_QUANTITY) };
  if (quantity <= 0) delete next[slug];
  return next;
};

/** Reads an order saved in the browser, which may be old or damaged. */
export const parseOrder = (saved: string | null): Order => {
  try {
    const entries = Object.entries(JSON.parse(saved ?? "{}") ?? {});
    return Object.fromEntries(
      entries.filter(
        (entry): entry is [string, number] =>
          !!findProduct(entry[0]) && Number.isInteger(entry[1]) && Number(entry[1]) > 0,
      ),
    );
  } catch {
    return {};
  }
};

export const orderLines = (order: Order): OrderLine[] =>
  PRODUCTS.flatMap((product) => {
    const quantity = order[product.slug];
    return quantity ? [{ product, quantity }] : [];
  });

export const total = (lines: OrderLine[]) =>
  lines.length > 0 && lines.every(({ product }) => product.price)
    ? lines.reduce((sum, { product, quantity }) => sum + (product.price ?? 0) * quantity, 0)
    : null;

export const orderMessage = (lines: OrderLine[], { name, address }: { name: string; address: string }) =>
  [
    "Hello BuyTopia, I would like to order:",
    "",
    ...lines.map(({ product, quantity }) => `${quantity} x ${product.name}`),
    "",
    `Name: ${name.trim()}`,
    `Address: ${address.trim()}`,
  ].join("\n");
