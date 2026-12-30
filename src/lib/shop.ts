export const SHOP = {
  name: "BuyTopia",
  url: "https://buytopia.netlify.app",
  /** Country code first, no plus sign: the form WhatsApp links need. */
  whatsapp: "8801865231563",
  phone: "+880 1865-231563",
  facebook: "https://www.facebook.com/share/1BNQnzEYVv/",
};

export const whatsappLink = (text?: string) =>
  `https://wa.me/${SHOP.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
