import { SHOP, whatsappLink } from "@/lib/shop";

const link = "underline underline-offset-4 hover:text-orange";

export const Footer = () => (
  <footer className="bg-ink text-white">
    <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-10 gap-y-4 px-5 py-8">
      <p>Questions? Write to us.</p>
      <p className="flex flex-wrap gap-x-8 gap-y-3">
        <a href={whatsappLink()} target="_blank" rel="noopener" className={link}>
          WhatsApp {SHOP.phone}
        </a>
        <a href={SHOP.facebook} target="_blank" rel="noopener" className={link}>
          Facebook
        </a>
      </p>
      <p className="text-sm text-white/70">&copy; {new Date().getFullYear()} BuyTopia</p>
    </div>
  </footer>
);
