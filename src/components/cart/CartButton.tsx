"use client";

import { useCart } from "./CartProvider";

/**
 * Opens the drawer rather than navigating — there is no /cart route, the
 * drawer is the cart page.
 *
 * Two looks:
 * - "text" (default): the word "Cart", plus "(n)" once something's in it,
 *   matching Nav's other plain-text links.
 * - "icon": a bag icon with a live count badge, for the mobile header bar,
 *   where the text links live inside the Menu drawer and the cart would
 *   otherwise be invisible. The count comes from CartProvider, which replaces
 *   the cart after every add / change / remove, so the badge stays in step.
 */
export default function CartButton({
  variant = "text",
  className = "",
}: {
  variant?: "text" | "icon";
  className?: string;
}) {
  const { itemCount, open } = useCart();

  if (variant === "icon") {
    const label =
      itemCount > 0
        ? `Open cart, ${itemCount} item${itemCount === 1 ? "" : "s"}`
        : "Open cart";

    return (
      <button
        type="button"
        onClick={open}
        aria-label={label}
        className={`relative inline-flex h-10 w-10 items-center justify-center ${className}`}
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-6 w-6"
        >
          <path d="M5 8h14l-1.2 12.2a1 1 0 0 1-1 .8H7.2a1 1 0 0 1-1-.8L5 8Z" />
          <path d="M9 10V6.5a3 3 0 0 1 6 0V10" />
        </svg>
        {itemCount > 0 && (
          <span
            aria-hidden="true"
            className="bg-aubergine-ink text-sand-paper absolute top-0.5 right-0 flex h-[1.15rem] min-w-[1.15rem] items-center justify-center rounded-full px-1 text-[0.68rem] leading-none font-medium"
          >
            {itemCount > 99 ? "99+" : itemCount}
          </span>
        )}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={open}
      className={`link-draw text-caption tracking-caption uppercase whitespace-nowrap ${className}`}
    >
      Cart{itemCount > 0 ? ` (${itemCount})` : ""}
    </button>
  );
}
