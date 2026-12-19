// Multi-bag packs on /shop, US shoppers only.
//
// The prices are NOT set here. Each pack is a Shopify automatic discount on
// the 500g bag (US market, one-time purchases, no end date):
//   "3-bag pack: 3 bags for $165"     $10 off each bag at 3+ bags
//   "Ceremony pack: 5 bags for $250"  $15 off each bag at 5+ bags
// plus the Christmas Gift Deal ($7 off each at 2+, ends Dec 31).
// They don't combine; Shopify applies whichever saves the shopper most.
// This file only mirrors those numbers so the page can show the pack price
// before checkout. Change both together.

import { christmasDealActive, isNewYearOffer } from "./announcement";

export type Pack = {
  quantity: number;
  name: string;
  /** Dollars off each bag at this quantity (mirrors the Shopify discount). */
  offEachBag: number;
  image?: { src: string; alt: string };
};

export function packsFor(now: number = Date.now()): Pack[] {
  return [
    { quantity: 1, name: "1 bag", offEachBag: 0 },
    ...(christmasDealActive(now)
      ? [
          {
            quantity: 2,
            name: isNewYearOffer(now)
              ? "2 bags · New Year deal"
              : "2 bags · Gift deal",
            offEachBag: 7,
          },
        ]
      : []),
    {
      quantity: 3,
      name: "3-bag pack",
      offEachBag: 10,
      image: {
        src: "/assets/photos/packs/3-bag-pack.jpg",
        alt: "Three Surya Ceremonial Cacao pouches with cacao chunks in warm sunlight",
      },
    },
    {
      quantity: 5,
      name: "Ceremony pack · 5 bags",
      offEachBag: 15,
      image: {
        src: "/assets/photos/packs/5-bag-ceremony-pack.jpg",
        alt: "Five Surya Ceremonial Cacao pouches with cacao chunks in warm sunlight",
      },
    },
  ];
}

/** Dollars off each bag Shopify will apply for this many bags (US only). */
export function offEachBag(quantity: number, now: number = Date.now()): number {
  if (quantity >= 5) return 15;
  if (quantity >= 3) return 10;
  if (quantity >= 2 && christmasDealActive(now)) return 7;
  return 0;
}
