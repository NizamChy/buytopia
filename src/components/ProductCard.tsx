import Image from "next/image";
import Link from "next/link";
import { priceText, type Product } from "@/lib/products";
import { QuantityButton } from "./QuantityButton";

export const ProductCard = ({ product }: { product: Product }) => (
  <li className="flex flex-col">
    <Link href={`/product/${product.slug}`} className="group mb-3 flex-1">
      <Image
        src={product.image}
        width={400}
        height={400}
        alt=""
        sizes="(min-width: 768px) 280px, 45vw"
        className="aspect-square w-full rounded-lg border border-rule object-contain p-2 group-hover:border-orange"
      />
      <h3 className="mt-3 text-lg leading-snug group-hover:underline">{product.name}</h3>
      <p className="text-orange-dark">{priceText(product)}</p>
    </Link>
    <QuantityButton product={product} />
  </li>
);
