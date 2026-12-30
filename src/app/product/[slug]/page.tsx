import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { QuantityButton } from "@/components/QuantityButton";
import { findProduct, priceText, PRODUCTS } from "@/lib/products";

export const dynamicParams = false;
export const generateStaticParams = () => PRODUCTS.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: PageProps<"/product/[slug]">): Promise<Metadata> {
  const product = findProduct((await params).slug);
  return product
    ? { title: product.name, description: product.description, openGraph: { images: [product.image] } }
    : {};
}

export default async function ProductPage({ params }: PageProps<"/product/[slug]">) {
  const product = findProduct((await params).slug);
  if (!product) notFound();

  return (
    <div className="mx-auto max-w-5xl px-5 py-8 md:py-12">
      <Link href="/#products" className="font-semibold underline underline-offset-4">
        All products
      </Link>
      <div className="mt-6 grid items-center gap-8 md:grid-cols-2 md:gap-14">
        <Image
          src={product.image}
          width={800}
          height={800}
          alt={product.name}
          preload
          sizes="(min-width: 768px) 470px, 90vw"
          className="aspect-square w-full rounded-lg border border-rule object-contain p-4"
        />
        <div>
          <h1 className="text-3xl leading-tight md:text-4xl">{product.name}</h1>
          <p className="mt-2 text-xl font-semibold text-orange-dark">{priceText(product)}</p>
          <p className="mb-7 mt-4 text-lg">{product.description}</p>
          <QuantityButton product={product} />
          <Link href="/order" className="mt-4 block w-fit py-2 font-semibold underline underline-offset-4">
            Go to your order
          </Link>
        </div>
      </div>
    </div>
  );
}
