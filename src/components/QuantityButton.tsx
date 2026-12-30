"use client";

import { Minus, Plus } from "lucide-react";
import { MAX_QUANTITY } from "@/lib/order";
import type { Product } from "@/lib/products";
import { useOrder } from "@/lib/useOrder";

const step = "flex h-11 w-11 items-center justify-center rounded-md hover:bg-orange disabled:opacity-40";

export const QuantityButton = ({ product: { slug, name } }: { product: Product }) => {
  const { quantityOf, setQuantity } = useOrder();
  const quantity = quantityOf(slug);

  if (quantity === 0)
    return (
      <button
        type="button"
        onClick={() => setQuantity(slug, 1)}
        aria-label={`Add ${name} to the order`}
        className="h-11 w-full max-w-60 rounded-md border-2 border-ink font-semibold hover:border-orange hover:bg-orange"
      >
        Add to order
      </button>
    );

  return (
    <div className="flex h-11 w-full max-w-60 items-center justify-between rounded-md bg-orange-tint">
      <button
        type="button"
        onClick={() => setQuantity(slug, quantity - 1)}
        aria-label={`One less ${name}`}
        className={step}
      >
        <Minus size={18} />
      </button>
      <span className="font-bold tabular-nums" aria-live="polite">
        {quantity}
      </span>
      <button
        type="button"
        onClick={() => setQuantity(slug, quantity + 1)}
        disabled={quantity >= MAX_QUANTITY}
        aria-label={`One more ${name}`}
        className={step}
      >
        <Plus size={18} />
      </button>
    </div>
  );
};
