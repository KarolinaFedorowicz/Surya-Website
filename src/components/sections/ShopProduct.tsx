import { product } from "@content/product";
import { christmasDealActive } from "@content/announcement";
import Section from "@/components/layout/Section";
import Reveal from "@/components/ui/Reveal";
import ProductPurchase, {
  type PurchaseVariant,
} from "@/components/shop/ProductPurchase";
import { getProduct, shopifyConfigured } from "@/lib/shopify";
import { getShopperCountry } from "@/lib/shopper-country";

/**
 * The purchase block on /shop. Server component: the Storefront read happens
 * here, on the server, once per revalidation window rather than once per
 * visitor, and the token never crosses into the bundle.
 *
 * SHOPIFY IS THE SOURCE OF TRUTH for everything transactional — variant IDs,
 * the option's name and values, prices, currency and stock. Change a price in
 * the admin and it appears here without a deploy. The table in
 * content/product.ts is the fallback only, used when the keys are absent or
 * the store is unreachable, and in that state purchase is disabled rather than
 * pointed at a checkout that cannot exist.
 *
 * THE PHOTOGRAPHS ARE THE EXCEPTION, and deliberately so. The live product
 * carries three images on Shopify's CDN, but the gallery below uses the two
 * local files you named instead. That means an image uploaded to Shopify will
 * NOT appear here — edit PHOTOGRAPHS to change what the gallery shows.
 *
 * DISCREPANCY REPORTING: live data wins and the difference is logged
 * server-side rather than shown to a shopper. Grep deploy logs for
 * "Shopify/content mismatch". As of wiring up the live store there is none:
 * 150g/300g/500g at $25/$35/$60 USD match content/product.ts exactly.
 */

/**
 * The gallery, in scroll order: the pouch front first (it is the product),
 * then its back, then three ritual shots. All are near-3:4, the plate's own
 * aspect, so none is cropped hard.
 *
 * Only the 500g (17.6 oz) pouch is sold, so every pouch shown here must be
 * the 500g one. The old 300g pouch photos were removed from the repo.
 */
const PHOTOGRAPHS = [
  {
    src: "/assets/photos/shop/01-pouch-front.jpg",
    alt: "The aubergine Surya Ceremonial Cacao pouch standing in a wildflower meadow at golden hour",
  },
  {
    src: "/assets/photos/shop/02-pouch-back.jpg",
    alt: "The back of the Surya pouch: four preparation steps and the nutrition facts",
  },
  {
    src: "/assets/photos/shop/03-pour.jpg",
    alt: "Thick cacao being poured into a cup among wildflowers",
  },
  {
    src: "/assets/photos/shop/04-drinking.jpg",
    alt: "A woman in a white dress sipping cacao from a small dark cup",
  },
  {
    src: "/assets/photos/shop/05-cacao-and-cup.jpg",
    alt: "Broken pieces of cacao paste beside a cup of cacao on a table by the sea",
  },
];

/**
 * The only sizes shown on the site. Other variants stay in Shopify but are
 * left off the page entirely — not shown as sold out, not selectable. Add a
 * Shopify variant title here to bring it back.
 */
const SHOWN_SIZES = ["500g"];

const isShown = (title: string) =>
  SHOWN_SIZES.includes(title.replace(/\s+/g, "").toLowerCase());

/** Writes a server-side warning when live data disagrees with the repo copy. */
function flagDiscrepancies(live: PurchaseVariant[]) {
  for (const fallback of product.variants) {
    const match = live.find((v) => v.label === fallback.size);

    if (!match) {
      console.warn(
        `Shopify/content mismatch: content/product.ts lists size "${fallback.size}", which the live product has no variant for.`,
      );
      continue;
    }

    const listed = Number(fallback.price.replace(/[^0-9.]/g, ""));
    if (Number.isFinite(listed) && listed !== match.amount) {
      console.warn(
        `Shopify/content mismatch: "${fallback.size}" is ${match.amount} ${match.currencyCode} in Shopify but ${fallback.price} in content/product.ts. Shopify wins; update the file.`,
      );
    }
  }
}

export default async function ShopProduct({
  rating = null,
}: {
  /** Judge.me average and count, shown under the name. Null hides it. */
  rating?: { average: number; count: number } | null;
} = {}) {
  // In the shopper's market, so each size's price and its "Sold out" state
  // match what a cart in that market can actually hold.
  const country = await getShopperCountry();
  const live = shopifyConfigured ? await getProduct(country) : null;
  const countryName =
    new Intl.DisplayNames(["en"], { type: "region" }).of(country) ?? country;

  const variants: PurchaseVariant[] = live
    ? live.variants.filter((v) => isShown(v.title)).map((v) => ({
        id: v.id,
        label: v.title,
        amount: Number(v.price),
        // Only a real reduction counts — a compare-at equal to or below the
        // price (a leftover from an old sale) shows nothing.
        compareAtAmount:
          v.compareAtPrice && Number(v.compareAtPrice) > Number(v.price)
            ? Number(v.compareAtPrice)
            : null,
        currencyCode: v.currencyCode,
        available: v.availableForSale,
      }))
    : product.variants.map((v) => ({
        id: null,
        label: v.size,
        amount: Number(v.price.replace(/[^0-9.]/g, "")) || 0,
        compareAtAmount: null,
        currencyCode: "USD",
        available: false,
      }));

  if (live) flagDiscrepancies(variants);

  // Shopify's own option name ("size"), so renaming it in the admin renames
  // the field label here. Falls back to a sensible default when offline.
  const optionName = live?.optionName ?? "Size";

  // The live description is long-form marketing copy — several paragraphs of
  // it. The short line from content/product.ts is what belongs beside a price
  // field, so that stays the on-page description and the full Shopify copy is
  // left for the checkout and the product page on the store itself.
  const description = product.description;

  const specs = [
    { label: "Origin", value: "Pimentel, Dominican Republic" },
    { label: "Sourcing", value: "Single partner family" },
    { label: "Shipping", value: product.shippingTimeline },
  ];

  return (
    /* Only --space-block of air above the title, not --space-section. This is
       a landing page for a single product: the job of the first screen is to
       show the thing, its name and its price, and a full section's worth of
       padding at the top was spending 70px of that screen on nothing. */
    <Section className="pt-[calc(var(--header-h)+var(--banner-h)+var(--space-block))]">
      {/* The eyebrow and title block that used to sit here is gone. It printed
          "Ceremonial Cacao" directly above a product detail that then printed
          the size in the same display face at the same size, so the page led
          with the name twice and the product itself started below the fold.
          The name is now the detail's own h1. */}
      <ProductPurchase
        productName={live?.title ?? product.name}
        variants={variants}
        optionName={optionName}
        description={description}
        specs={specs}
        images={PHOTOGRAPHS}
        purchasable={Boolean(live)}
        shopperCountryName={countryName}
        usOffer={country === "US" && christmasDealActive()}
        usShippingDiscount={country === "US" && !christmasDealActive()}
        rating={rating}
        canadaShipping={country === "CA"}
      />

      {!live && (
        <Reveal index={2}>
          <p className="text-caption text-aubergine-ink/70 mt-[var(--space-block)] max-w-[var(--measure)]">
            {shopifyConfigured
              ? "The store didn't respond, so these are the last known sizes and prices. Checkout is disabled until it's reachable."
              : "Checkout isn't connected yet — SHOPIFY_STORE_DOMAIN and SHOPIFY_STOREFRONT_TOKEN are missing from this deployment."}
          </p>
        </Reveal>
      )}
    </Section>
  );
}
