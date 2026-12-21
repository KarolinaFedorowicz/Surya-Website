/**
 * The shopper's country, as told to the Storefront API.
 *
 * Shopify decides price, availableForSale and which location's stock a cart
 * line draws from per MARKET, and a request that names no country is treated
 * as the primary market (US). The 500g is stocked only at the Warsaw location,
 * which only serves EU shipping zones — so without a country, every cart was
 * a US cart and Shopify clamped that line to quantity 0.
 *
 * Plain module, no server-only and no next/headers: proxy.ts imports it, and
 * so does lib/shopper-country.ts, which is the server-component side.
 *
 * Resolution order, in proxy.ts:
 *   1. ?country=PL   manual override — the private EU drop link. Kept for 30
 *                    days so the shopper stays in that market while browsing.
 *   2. surya_country the cookie from an earlier request.
 *   3. x-vercel-ip-country, Vercel's geo header. Stored as a session cookie,
 *                    so it is re-detected next browser session.
 *   4. "US"          no header locally, or outside Vercel.
 * A country with no Shopify market (see SELLABLE_COUNTRIES) becomes "US".
 */

export const COUNTRY_COOKIE = "surya_country";
export const COUNTRY_OVERRIDE_MAX_AGE = 60 * 60 * 24 * 30;
export const DEFAULT_COUNTRY = "US";

/** The Middle East market: the GCC plus Lebanon. Import duties not included. */
const MIDDLE_EAST = ["AE", "BH", "KW", "LB", "OM", "QA", "SA"];

export function isMiddleEast(code: string | null | undefined): boolean {
  return Boolean(code && MIDDLE_EAST.includes(code));
}

/**
 * Countries with an active Shopify market (Settings > Markets, Dec 2026).
 * Any other country has no price or stock in Shopify, so its carts said
 * "Not available in your region" (e.g. visitors from the Dominican Republic,
 * Mexico or the UK). Those shoppers now browse and buy as US shoppers: USD
 * prices, and checkout asks for a delivery address in a country we ship to.
 * Keep in step with Shopify Markets.
 */
const SELLABLE_COUNTRIES = new Set([
  "US",
  "CA",
  // Middle East market (ships from Florida, carrier rate paid by the shopper)
  ...MIDDLE_EAST,
  // Europe market
  "AT",
  "BE",
  "BG",
  "HR",
  "CY",
  "CZ",
  "DK",
  "EE",
  "FI",
  "FR",
  "DE",
  "GR",
  "HU",
  "IT",
  "LV",
  "LT",
  "LU",
  "MD",
  "NL",
  "NO",
  "PL",
  "PT",
  "RO",
  "SK",
  "SI",
  "ES",
  "SE",
  "IE",
]);

/** The country Shopify should price and stock the cart for. */
export function marketCountry(code: string | null): string | null {
  if (!code) return null;
  return SELLABLE_COUNTRIES.has(code) ? code : DEFAULT_COUNTRY;
}

const regionNames = new Intl.DisplayNames(["en"], { type: "region" });

/**
 * Uppercased ISO 3166-1 alpha-2 code, or null. Anything Intl doesn't know as
 * a region is rejected: an unknown CountryCode is a GraphQL error, and that
 * would take the shop page down to its offline fallback.
 */
export function normalizeCountry(
  value: string | null | undefined,
): string | null {
  const code = value?.trim().toUpperCase();
  if (!code || !/^[A-Z]{2}$/.test(code)) return null;

  try {
    const name = regionNames.of(code);
    return name && name !== code && name !== "Unknown Region" ? code : null;
  } catch {
    return null;
  }
}
