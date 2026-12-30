import type { MetadataRoute } from "next";
import { PRODUCTS } from "@/lib/products";
import { SHOP } from "@/lib/shop";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", ...PRODUCTS.map(({ slug }) => `/product/${slug}`)].map((path) => ({ url: SHOP.url + path }));
}
