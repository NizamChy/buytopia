"use client";

import { X } from "lucide-react";
import { useState, type FormEvent } from "react";
import { orderMessage, total } from "@/lib/order";
import { taka } from "@/lib/products";
import { whatsappLink } from "@/lib/shop";
import { useOrder } from "@/lib/useOrder";

const field =
  "mt-1 w-full border-0 border-b-2 border-ink/40 bg-transparent px-0 py-1.5 text-base focus:border-ink focus:outline-none";

/** The order, written like the paper slip a shop hands over. */
export const OrderSlip = () => {
  const { lines, setQuantity, clear } = useOrder();
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [opened, setOpened] = useState(false);
  const sum = total(lines);

  const send = (event: FormEvent) => {
    event.preventDefault();
    window.open(whatsappLink(orderMessage(lines, { name, address })), "_blank", "noopener");
    setOpened(true);
  };

  return (
    <section aria-labelledby="slip-title" className="torn bg-orange-tint p-5">
      <h2 id="slip-title" className="text-2xl">
        Your order
      </h2>

      {lines.length === 0 ? (
        <p className="mt-2 text-ink-soft">
          Nothing here yet. Add the products you need and they are listed here.
        </p>
      ) : (
        <form onSubmit={send}>
          <ul className="mt-3 border-t-2 border-dashed border-ink/25">
            {lines.map(({ product, quantity }) => (
              <li
                key={product.slug}
                className="flex items-center gap-3 border-b-2 border-dashed border-ink/25 py-1.5"
              >
                <span className="w-6 shrink-0 text-right font-bold tabular-nums">{quantity}</span>
                <span className="min-w-0 flex-1 leading-snug">{product.name}</span>
                <button
                  type="button"
                  onClick={() => setQuantity(product.slug, 0)}
                  aria-label={`Remove ${product.name}`}
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md hover:bg-orange"
                >
                  <X size={18} />
                </button>
              </li>
            ))}
          </ul>
          <div className="mt-2 flex items-center justify-between gap-4">
            <p className="font-semibold">
              {sum === null ? "We tell you the price on WhatsApp" : `Total ${taka(sum)}`}
            </p>
            <button
              type="button"
              onClick={clear}
              className="shrink-0 py-2 text-sm underline underline-offset-4"
            >
              Clear all
            </button>
          </div>

          <label className="mt-3 block text-sm font-semibold">
            Name
            <input
              className={field}
              value={name}
              onChange={(event) => setName(event.target.value)}
              autoComplete="name"
              maxLength={80}
              onBlur={() => setName(name.trim())}
              required
            />
          </label>
          <label className="mt-3 block text-sm font-semibold">
            Delivery address
            <textarea
              className={`${field} resize-none`}
              value={address}
              onChange={(event) => setAddress(event.target.value)}
              onBlur={() => setAddress(address.trim())}
              autoComplete="street-address"
              rows={2}
              maxLength={300}
              required
            />
          </label>

          <button
            type="submit"
            className="mt-5 h-12 w-full rounded-md bg-ink font-semibold text-white hover:bg-black"
          >
            Order on WhatsApp
          </button>
          <p className="mt-2 text-sm text-ink-soft" role="status">
            {opened
              ? "WhatsApp should now be open with your order. Press send there."
              : "WhatsApp opens with this order written out. Press send there."}
          </p>
        </form>
      )}
    </section>
  );
};
