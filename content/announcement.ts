// Site-wide announcement bar, fixed below the header on every page.

/**
 * The Christmas Gift Deal (2 bags for $116) and free US shipping end with the
 * Shopify discount: Dec 27, 11:59pm New York time. After this moment the site
 * stops showing the US-only deal copy on its own, with no deploy needed.
 */
export const CHRISTMAS_DEAL_ENDS = Date.parse("2026-12-28T05:00:00Z");

/** True while the Christmas deal and free US shipping are on for US shoppers. */
export function christmasDealActive(now: number = Date.now()): boolean {
  return now < CHRISTMAS_DEAL_ENDS;
}

export const announcement: {
  /** Shown to US shoppers (the Christmas deal and free shipping are US-only). */
  message: string;
  /** Shown everywhere else, so no one outside the US sees the US-only deal. */
  otherCountriesMessage: string;
  /** Shown to US shoppers after the Christmas deal ends (Dec 28 onward). */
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
