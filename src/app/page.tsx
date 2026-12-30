import Image from "next/image";
import { OrderSlip } from "@/components/OrderSlip";
import { ProductCard } from "@/components/ProductCard";
import { GROUPS, PRODUCTS } from "@/lib/products";

export default function HomePage() {
  return (
    <>
      <section className="border-b border-rule">
        <div className="mx-auto grid max-w-7xl items-center gap-x-10 px-5 md:grid-cols-[1.2fr_1fr]">
          <div className="py-10 md:py-14">
            <h1 className="max-w-xl text-balance text-4xl leading-[1.1] sm:text-5xl lg:text-6xl">
              Health essentials, delivered to your door
            </h1>
            <p className="mt-4 max-w-md text-lg text-ink-soft">
              Add what you need, then send the list to us on WhatsApp. We reply with the price and the
              delivery time.
            </p>
            <a
              href="#products"
              className="mt-6 inline-flex h-12 items-center rounded-md bg-orange px-6 font-semibold hover:bg-ink hover:text-white"
            >
              See the products
            </a>
          </div>
          <Image
            src="/images/home-banner.png"
            width={1042}
            height={1042}
            alt=""
            preload
            sizes="(min-width: 768px) 420px, 300px"
            className="mx-auto w-full max-w-[300px] self-end md:max-w-[420px]"
          />
        </div>
      </section>

      <div
        id="products"
        className="mx-auto grid max-w-7xl scroll-mt-20 gap-12 px-5 py-12 lg:grid-cols-[1fr_340px]"
      >
        <div className="space-y-14">
          {GROUPS.map((group) => (
            <section key={group}>
              <h2 className="mb-5 text-2xl sm:text-3xl">{group}</h2>
              <ul className="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 md:grid-cols-3">
                {PRODUCTS.filter((product) => product.group === group).map((product) => (
                  <ProductCard key={product.slug} product={product} />
                ))}
              </ul>
            </section>
          ))}
        </div>
        <aside className="hidden lg:block">
          <div className="sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto">
            <OrderSlip />
          </div>
        </aside>
      </div>
    </>
  );
}
