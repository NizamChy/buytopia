import type { Metadata } from "next";
import { Baloo_Da_2, Hind_Siliguri } from "next/font/google";
import type { ReactNode } from "react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { SHOP } from "@/lib/shop";
import "./globals.css";

const display = Baloo_Da_2({ subsets: ["latin", "bengali"], variable: "--font-display" });
const body = Hind_Siliguri({
  subsets: ["latin", "bengali"],
  weight: ["400", "600", "700"],
  variable: "--font-body",
});

export const metadata: Metadata = {
  metadataBase: new URL(SHOP.url),
  title: { default: "BuyTopia | Health essentials, delivered", template: "%s | BuyTopia" },
  description:
    "Blood pressure machines, glucometers, thermometers, masks and more, delivered to your door. Order on WhatsApp.",
  openGraph: { siteName: SHOP.name, type: "website", images: ["/images/home-banner.png"] },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${display.variable} ${body.variable}`}>
      <body className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
