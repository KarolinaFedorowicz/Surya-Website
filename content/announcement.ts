// Site-wide announcement bar, fixed below the header on every page.

/**
 * The 2-for-$116 deal and free US shipping end with the Shopify discount:
 * Dec 31, 11:59pm New York time (extended from Dec 27, Karolina, Dec 18).
 * After this moment the site stops showing the US-only deal copy on its own,
 * with no deploy needed.
 */
export const CHRISTMAS_DEAL_ENDS = Date.parse("2027-01-01T05:00:00Z");

/** From Dec 26 (New York) the same deal is called the New Year Offer. */
export const NEW_YEAR_OFFER_STARTS = Date.parse("2026-12-26T05:00:00Z");

export function isNewYearOffer(now: number = Date.now()): boolean {
  return now >= NEW_YEAR_OFFER_STARTS;
}

/** The US banner line while the deal is on. */
export function dealMessage(now: number = Date.now()): string {
  return isNewYearOffer(now)
    ? "New Year Offer: 2 bags for $116 with free shipping in US"
    : announcement.message;
}

/** True while the Christmas deal and free US shipping are on for US shoppers. */
export function christmasDealActive(now: number = Date.now()): boolean {
  return now < CHRISTMAS_DEAL_ENDS;
}

export const announcement: {
  /** Shown to US shoppers (the Christmas deal and free shipping are US-only). */
  message: string;
  /** Shown everywhere else, so no one outside the US sees the US-only deal. */
  otherCountriesMessage: string;
  /** Shown to US shoppers after the deal ends (Jan 1 onward). */
  usAfterChristmasMessage: string;
  /** Shown to Canadian shoppers. Mirrors the Shopify rate "Canada shipping,
   * 2+ bags" ($5, carts of $100 USD or more). */
  canadaMessage: string;
  /** Optional — makes the whole bar a link. */
  href?: string;
} = {
  message: "Christmas Gift Deal: 2 bags for $116 with free shipping in US",
  otherCountriesMessage:
    "100% pure ceremonial cacao, family-made with Dominican farmers",
  usAfterChristmasMessage: "US shipping: carrier rate, 30% off at checkout",
  canadaMessage: "Shipping to Canada: $5 when you buy 2 bags or more",
  href: "/shop",
};
