export interface Product {
  slug: string;
  name: string;
  group: Group;
  image: string;
  description: string;
  /** In taka. Leave it out while the price is given on WhatsApp. */
  price?: number;
}

export const GROUPS = ["Check your health at home", "Care and comfort", "Protection and first aid"] as const;
export type Group = (typeof GROUPS)[number];

export const PRODUCTS: Product[] = [
  {
    slug: "blood-pressure-machine",
    name: "Digital Blood Pressure Machine RAK-289",
    group: "Check your health at home",
    image: "/images/products/prod-3.jpeg",
    description: "An upper-arm monitor that shows blood pressure and pulse on a digital screen.",
  },
  {
    slug: "blood-sugar-glucometer",
    name: "Blood Sugar Glucometer",
    group: "Check your health at home",
    image: "/images/products/prod-4.jpeg",
    description: "A meter for checking blood sugar at home. It shows the reading in mg/dL.",
  },
  {
    slug: "digital-thermometer",
    name: "Digital Thermometer",
    group: "Check your health at home",
    image: "/images/products/prod-7.jpeg",
    description: "Takes body temperature and shows it on a small screen.",
  },
  {
    slug: "digital-weight-machine",
    name: "Digital Weight Machine",
    group: "Check your health at home",
    image: "/images/products/prod-9.jpeg",
    description: "A glass bathroom scale with a digital display.",
  },
  {
    slug: "pregnancy-test-kit",
    name: "Pregnancy Test Kit",
    group: "Check your health at home",
    image: "/images/products/prod-6.jpeg",
    description: "An hCG test cassette with a dropper, for use at home.",
  },
  {
    slug: "electric-hot-water-bag",
    name: "Electric Hot Water Bag",
    group: "Care and comfort",
    image: "/images/products/prod-1.jpeg",
    description:
      "A soft-covered hot water bag that heats up from a wall socket. Ask us which colours are available.",
  },
  {
    slug: "mesh-portable-nebulizer",
    name: "Mesh Portable Nebulizer",
    group: "Care and comfort",
    image: "/images/products/prod-2.jpeg",
    description: "A small handheld nebulizer with a face mask, easy to carry.",
  },
  {
    slug: "soft-cervical-collar",
    name: "Tynor Soft Cervical Collar",
    group: "Care and comfort",
    image: "/images/products/prod-5.jpeg",
    description: "A soft neck support by Tynor. Ask us which size to choose.",
  },
  {
    slug: "surgical-face-mask",
    name: "3-Layer Surgical Face Mask, Box of 50",
    group: "Protection and first aid",
    image: "/images/products/prod-8.jpeg",
    description: "Disposable three-layer face masks with ear loops, 50 in a box.",
  },
  {
    slug: "microporous-paper-tape",
    name: "Microporous Paper Surgical Tape",
    group: "Protection and first aid",
    image: "/images/products/prod-10.jpeg",
    description: "Paper tape for holding a dressing in place. Ask us which widths are available.",
  },
];

export const findProduct = (slug: string) => PRODUCTS.find((product) => product.slug === slug);

export const taka = (amount: number) => `৳${amount.toLocaleString("en-IN")}`;

export const priceText = ({ price }: Pick<Product, "price">) => (price ? taka(price) : "Price on WhatsApp");
