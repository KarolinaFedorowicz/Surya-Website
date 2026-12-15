// ROUTE — shop page ("/shop").
// Its own route per the nav: the "Shop" link and the nav CTA both point here,
// and here is where the Shopify checkout lives. Everything upstream of this
// page sells; this page is the only one that transacts.
//
// The ShopIntro block ("Shop / Choose your size.") was removed — it said in a
// headline what the size field below now says as a control, and it pushed the
// product itself below the fold. ShopIntro.tsx and content/shop.ts are left in
// place, unreferenced, so the copy is recoverable if you want it back.
//
// RitualSteps is reused from the home page rather than rewritten. A reader who
// arrives here from an ad has not seen it, and "what do I actually do with a
// bag of this" is a purchase question as much as a ritual one.
//
// CommunityProof sits directly under the product: someone arriving from an ad
// sees what real customers said before they scroll past the buy button.

import ShopProduct from "@/components/sections/ShopProduct";
import CommunityProof from "@/components/sections/CommunityProof";
import RitualSteps from "@/components/sections/RitualSteps";
import { product } from "@content/product";
import Reviews from "@/components/sections/Reviews";
import Faq from "@/components/sections/Faq";
import { getProduct, getReviews, shopifyConfigured } from "@/lib/shopify";
import { SITE_NAME, SITE_URL, jsonLd } from "@/lib/site";

export const metadata = {
  title: "Buy Ceremonial Cacao 500g, Dominican Republic",
  description:
    "Surya Ceremonial Cacao, 500g of pure cacao paste from one partner family farm in Pimentel, Dominican Republic. Whisk into hot water or milk for your morning cup.",
  alternates: { canonical: "/shop" },
};

/**
 * Product structured data, so Google can show the price and stock beside the
 * listing and match this page to a Merchant Center product.
 *
 * Always read in the US market, whatever the visitor's country: Google
 * crawls from the US, and Merchant Center compares this price with the US
 * feed. The 500g variant only, the one size the page sells.
 *
 * aggregateRating comes only from Judge.me, the real review system shown on
 * the page (never from the hand-picked screenshots), and only when there is
 * at least one review.
 */
async function productJsonLd(
  rating: { average: number; count: number } | null,
) {
  const live = shopifyConfigured ? await getProduct("US") : null;
  const variant = live?.variants.find(
    (v) => v.title.replace(/\s+/g, "").toLowerCase() === "500g",
  );
  const fallbackPrice = product.variants[0]?.price.replace(/[^0-9.]/g, "");

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: "Surya Ceremonial Cacao 500g",
    description:
      "Pure ceremonial cacao paste from one partner family farm in Pimentel, Dominican Republic.",
    image: [
      `${SITE_URL}/assets/photos/shop/01-pouch-front.jpg`,
      `${SITE_URL}/assets/photos/shop/02-pouch-back.jpg`,
      `${SITE_URL}/assets/photos/shop/05-cacao-and-cup.jpg`,
    ],
    sku: "SURYA-CAC-500",
    brand: { "@type": "Brand", name: SITE_NAME },
    countryOfOrigin: "DO",
    weight: { "@type": "QuantitativeValue", value: 500, unitCode: "GRM" },
    offers: {
      "@type": "Offer",
      url: `${SITE_URL}/shop`,
      price: variant ? Number(variant.price).toFixed(2) : fallbackPrice,
      priceCurrency: variant?.currencyCode ?? "USD",
      availability:
        variant && !variant.availableForSale
          ? "https://schema.org/OutOfStock"
          : "https://schema.org/InStock",
      itemCondition: "https://schema.org/NewCondition",
      seller: { "@type": "Organization", name: SITE_NAME },
    },
    ...(rating && rating.count > 0
      ? {
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: rating.average.toFixed(1),
            reviewCount: rating.count,
          },
        }
      : {}),
  };
}

// Reviews (Judge.me star ratings) sit right under the product, ahead of the
// customer screenshots, and the FAQ closes the page: the last thing a buyer
// reads before scrolling back up to the button.
export default async function ShopPage() {
  const reviewSummary = shopifyConfigured ? await getReviews() : null;
  const rating = reviewSummary
    ? { average: reviewSummary.average, count: reviewSummary.count }
    : null;
  const data = await productJsonLd(rating);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(data) }}
      />
      <ShopProduct rating={rating} />
      <Reviews summary={reviewSummary} />
      <CommunityProof />
      <RitualSteps />
      <Faq />
    </>
  );
}
