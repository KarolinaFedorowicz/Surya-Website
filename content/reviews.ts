// Customer reviews (Judge.me) and the trust line under "Add to cart".
//
// The reviews themselves are NOT stored here. They come live from the
// Judge.me app through the product's `judgeme.review_widget_data` metafield
// (see getReviews in src/lib/shopify.ts). That metafield is only readable by
// this site once it has Storefront access in Shopify admin: Settings →
// Custom data → Products → add a definition for namespace "judgeme", key
// "review_widget_data", type JSON, with "Storefront access" ticked. Until then
// the stars and the reviews section simply don't render.

export const reviews: {
  eyebrow: string;
  headline: string;
  /**
   * Judge.me's shareable "write a review" link for the cacao, from Judge.me →
   * Settings → Request reviews → Links, QR codes… → Product review collection
   * link. Leave empty to hide the button. Anyone with the link can post a
   * review, so it's only shown under the reviews, not promoted.
   */
  writeReviewUrl: string;
  /** How many reviews to list before "Show all". */
  initiallyShown: number;
} = {
  eyebrow: "Reviews",
  headline: "What customers say.",
  writeReviewUrl: "",
  initiallyShown: 6,
};

/**
 * Free US shipping ends with the Christmas deal: midnight ET after Dec 27,
 * 2026. From then on US orders pay the carrier rate at 30% off, so the trust
 * line drops "Free US shipping" by itself at that moment.
 */
export const FREE_US_SHIPPING_ENDS = new Date("2026-12-28T05:00:00Z");

/**
 * Short reassurance right under the buy button. US shoppers see the shipping
 * line; everyone else sees only the facts that hold in every market. No
 * guarantee is promised here: add one only once a returns policy exists.
 */
export function trustLine(usShopper: boolean, now: Date = new Date()): string[] {
  const us = usShopper
    ? [
        ...(now < FREE_US_SHIPPING_ENDS ? ["Free US shipping"] : []),
        "Ships in 5–7 days from Florida",
      ]
    : [];
  return [...us, "100% pure cacao, nothing added", "Secure Shopify checkout"];
}
