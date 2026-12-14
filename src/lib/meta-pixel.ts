/**
 * Meta (Facebook / Instagram) pixel for the "Surya Cacao" dataset in the
 * Surya Cacao LLC business portfolio.
 *
 * This site is headless, so Shopify's Facebook & Instagram app only sees the
 * checkout (it sends Purchase). Everything before checkout — PageView,
 * ViewContent, AddToCart, InitiateCheckout — is sent from here, to the SAME
 * pixel ID, so Meta can follow one shopper from ad to order.
 *
 * The ID is public by design (it ships in every page's HTML). It can be
 * overridden per environment with NEXT_PUBLIC_META_PIXEL_ID; set that to an
 * empty string to turn the pixel off.
 */
export const META_PIXEL_ID =
  process.env.NEXT_PUBLIC_META_PIXEL_ID ?? "2683260048770493";

export const metaPixelEnabled = /^\d+$/.test(META_PIXEL_ID);

type Fbq = (...args: unknown[]) => void;

declare global {
  interface Window {
    fbq?: Fbq;
    /** Events tracked before Meta's snippet ran; MetaPixel flushes them. */
    __suryaPixelQueue?: unknown[][];
  }
}

export type PixelEvent =
  | "PageView"
  | "ViewContent"
  | "AddToCart"
  | "InitiateCheckout";

/** Shopify GID ("gid://shopify/ProductVariant/123") → "123". Meta matches
 * content_ids against the catalog the Shopify app syncs, which uses the
 * numeric variant ID. */
export function variantNumericId(gid: string): string {
  return gid.split("/").pop() ?? gid;
}

/** Fires a standard event. A no-op on the server, when the pixel is off, or
 * when an ad blocker kept fbq from loading. Never throws. */
export function trackPixel(event: PixelEvent, params?: Record<string, unknown>) {
  if (typeof window === "undefined" || !metaPixelEnabled) return;
  const args = ["track", event, params ?? {}];
  // Effects on the first page (e.g. ViewContent on /shop) run before the
  // afterInteractive snippet defines fbq. Hold them until it does.
  if (!window.fbq) {
    (window.__suryaPixelQueue ??= []).push(args);
    return;
  }
  try {
    window.fbq(...args);
  } catch {
    // Tracking must never break the shop.
  }
}
