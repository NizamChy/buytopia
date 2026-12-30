"use client";

import { ShoppingCart } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useOrder } from "@/lib/useOrder";

export const Header = () => {
  const { count } = useOrder();

  return (
    <header className="sticky top-0 z-10 border-b border-rule bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3">
        <Link href="/">
          <Image
            src="/images/logo.png"
            width={167}
            height={30}
            alt="BuyTopia, home"
            loading="eager"
            className="w-32 sm:w-[167px]"
          />
        </Link>
        <Link
          href="/order"
          className="-mr-3 flex h-11 shrink-0 items-center gap-2 rounded-md px-3 font-semibold hover:bg-orange-tint"
        >
          <ShoppingCart size={20} aria-hidden />
          <span className="whitespace-nowrap">Your order</span>
          {count > 0 && (
            <span className="min-w-6 rounded-full bg-orange px-1.5 text-center tabular-nums">
              {count}
              <span className="sr-only"> products</span>
            </span>
          )}
        </Link>
      </div>
    </header>
  );
};
