# BuyTopia

[![CI](https://github.com/NizamChy/buytopia/actions/workflows/ci.yml/badge.svg)](https://github.com/NizamChy/buytopia/actions/workflows/ci.yml)

A small shop for home health products in Bangladesh. Customers fill an order slip on the site and send it on WhatsApp.

**[Live site](https://buytopia.netlify.app)**

## Features

- Ten products in three groups, each with its own page.
- An order slip that is kept in the browser and shared between tabs.
- One button writes the whole order, with name and delivery address, into WhatsApp.
- Works on phones and with a keyboard.

## Tech stack

Next.js (App Router), React, TypeScript, Tailwind CSS, Vitest, ESLint and Prettier. Hosted on Netlify. There is no server or database.

## Getting started

You need Node.js 22.

```bash
git clone https://github.com/NizamChy/buytopia.git
cd buytopia
npm install
npm run dev
```

Open `http://localhost:3000`. No configuration is needed.

## Changing the shop

- **Products and prices:** `src/lib/products.ts`. Add `price: 1200` to a product to show its price in taka. Without a price, the site says "Price on WhatsApp".
- **WhatsApp number and Facebook page:** `src/lib/shop.ts`.

## Checks

```bash
npm run lint
npm run format:check
npm run typecheck
npm test
npm run build
```
