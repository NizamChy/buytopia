import { existsSync } from "node:fs";
import { expect, test } from "vitest";
import { orderLines, orderMessage, parseOrder, setQuantity, total } from "./order";
import { PRODUCTS, priceText } from "./products";
import { whatsappLink } from "./shop";

test("setting a quantity adds, changes and removes a product", () => {
  const one = setQuantity({}, "digital-thermometer", 1);
  expect(one).toEqual({ "digital-thermometer": 1 });
  expect(setQuantity(one, "digital-thermometer", 3)).toEqual({ "digital-thermometer": 3 });
  expect(setQuantity(one, "digital-thermometer", 0)).toEqual({});
});

test("a quantity stops at 99", () => {
  expect(setQuantity({}, "digital-thermometer", 500)).toEqual({ "digital-thermometer": 99 });
});

test.each([null, "", "not json", "[]", "5", "null"])("a saved order of %s opens as empty", (saved) => {
  expect(parseOrder(saved)).toEqual({});
});

test("a saved order drops unknown products and broken quantities", () => {
  const saved = {
    "digital-thermometer": 2,
    "sold-out-item": 1,
    "surgical-face-mask": -4,
    "pregnancy-test-kit": "2",
  };
  expect(parseOrder(JSON.stringify(saved))).toEqual({ "digital-thermometer": 2 });
});

test("the message lists every product with its quantity, then who and where", () => {
  const lines = orderLines({ "surgical-face-mask": 1, "digital-thermometer": 2 });
  expect(orderMessage(lines, { name: " Rahim ", address: "House 5, Road 2\nMirpur" })).toBe(
    [
      "Hello BuyTopia, I would like to order:",
      "",
      "2 x Digital Thermometer",
      "1 x 3-Layer Surgical Face Mask, Box of 50",
      "",
      "Name: Rahim",
      "Address: House 5, Road 2\nMirpur",
    ].join("\n"),
  );
});

test("the total is known only when every product has a price", () => {
  const [a, b] = PRODUCTS;
  const priced = { ...a!, price: 1200 };
  expect(total([{ product: priced, quantity: 2 }])).toBe(2400);
  expect(
    total([
      { product: priced, quantity: 2 },
      { product: { ...b!, price: undefined }, quantity: 1 },
    ]),
  ).toBeNull();
  expect(total([])).toBeNull();
});

test("a product without a price never shows zero taka", () => {
  expect(priceText({})).toBe("Price on WhatsApp");
  expect(priceText({ price: 0 })).toBe("Price on WhatsApp");
  expect(priceText({ price: 125000 })).toBe("৳1,25,000");
});

test("the WhatsApp link keeps the message intact", () => {
  const link = new URL(whatsappLink("2 x A & B\nঢাকা"));
  expect(link.pathname).toBe("/8801865231563");
  expect(link.searchParams.get("text")).toBe("2 x A & B\nঢাকা");
});

test("every product has its own address and an existing photo", () => {
  expect(new Set(PRODUCTS.map((product) => product.slug)).size).toBe(PRODUCTS.length);
  for (const { image } of PRODUCTS) expect(existsSync(`public${image}`)).toBe(true);
});
