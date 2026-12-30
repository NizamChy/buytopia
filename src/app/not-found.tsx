import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="mx-auto max-w-lg px-5 py-24 text-center">
      <h1 className="text-3xl">This page does not exist</h1>
      <p className="mt-3 text-ink-soft">The address may be old or mistyped.</p>
      <Link
        href="/"
        className="mt-6 inline-flex h-12 items-center rounded-md bg-orange px-6 font-semibold hover:bg-ink hover:text-white"
      >
        See the products
      </Link>
    </div>
  );
}
