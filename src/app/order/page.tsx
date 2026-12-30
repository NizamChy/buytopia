import type { Metadata } from "next";
import Link from "next/link";
import { OrderSlip } from "@/components/OrderSlip";

export const metadata: Metadata = { title: "Your order", robots: { index: false } };

export default function OrderPage() {
  return (
    <div className="mx-auto max-w-lg px-5 py-8 md:py-12">
      <OrderSlip />
      <Link href="/#products" className="mt-6 inline-block py-2 font-semibold underline underline-offset-4">
        Add more products
      </Link>
    </div>
  );
}
