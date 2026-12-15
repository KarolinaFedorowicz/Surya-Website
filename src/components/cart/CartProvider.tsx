"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import {
  addToCart,
  changeCartLineQuantity,
  getAvailableSellingPlans,
  getCurrentCart,
  removeFromCart,
  subscribeCartLine,
  type CartView,
} from "@/app/cart/actions";
import type { Cart, SellingPlan } from "@/lib/shopify";
import CartDrawer from "./CartDrawer";

/**
 * Cart state, shared by the header's item-count badge, the drawer, and
 * ProductPurchase's "Add to cart" button. One fetch on mount reads whatever
 * cart the surya_cart_id cookie points at (see app/cart/actions.ts); every
 * mutation after that goes through a server action and replaces `cart`
 * wholesale with whatever Shopify returns, so the UI is never out of sync
 * with the store's own idea of price, stock or line count.
 */

type AddItemResult = { error: string } | { error?: undefined };

type CartContextValue = {
  cart: Cart | null;
  /** Lines the last cart action removed because they couldn't be bought —
   * "Not available in your region" / "Out of stock". Shown in the drawer;
   * replaced on the next action. */
  notices: string[];
  itemCount: number;
  isOpen: boolean;
  isLoading: boolean;
  /** Empty until Shopify Subscriptions is configured in admin — see
   * SellingPlan in lib/shopify.ts. */
  sellingPlans: SellingPlan[];
  open: () => void;
  close: () => void;
  addItem: (
    variantId: string,
    quantity: number,
    sellingPlanId?: string,
  ) => Promise<AddItemResult>;
  updateQuantity: (lineId: string, quantity: number) => Promise<void>;
  removeItem: (lineId: string) => Promise<void>;
  subscribeLine: (
    lineId: string,
    quantity: number,
    sellingPlanId: string,
  ) => Promise<void>;
};

const CartContext = createContext<CartContextValue | null>(null);

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}

export default function CartProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [cart, setCart] = useState<Cart | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [sellingPlans, setSellingPlans] = useState<SellingPlan[]>([]);
  const [notices, setNotices] = useState<string[]>([]);

  const apply = useCallback((result: CartView | { error: string } | null) => {
    if (result && "error" in result) return;
    setCart(result);
    setNotices(result?.notices ?? []);
  }, []);

  useEffect(() => {
    getCurrentCart().then(apply);
    getAvailableSellingPlans().then(setSellingPlans);
  }, [apply]);

  const addItem = useCallback(
    async (variantId: string, quantity: number, sellingPlanId?: string) => {
      setIsLoading(true);
      const result = await addToCart(variantId, quantity, sellingPlanId);
      setIsLoading(false);
      if ("error" in result) return { error: result.error };
      apply(result);

      // Open the drawer so there's always a visible next step after adding.
      // Subscriptions are offered only as the drawer's per-line
      // "Subscribe & save" option, never as a popup over the add.
      setIsOpen(true);

      return {};
    },
    [apply],
  );

  const updateQuantity = useCallback(
    async (lineId: string, quantity: number) => {
      setIsLoading(true);
      const result = await changeCartLineQuantity(lineId, quantity);
      setIsLoading(false);
      apply(result);
    },
    [apply],
  );

  const removeItem = useCallback(
    async (lineId: string) => {
      setIsLoading(true);
      const result = await removeFromCart(lineId);
      setIsLoading(false);
      apply(result);
    },
    [apply],
  );

  const subscribeLine = useCallback(
    async (lineId: string, quantity: number, sellingPlanId: string) => {
      setIsLoading(true);
      const result = await subscribeCartLine(lineId, quantity, sellingPlanId);
      setIsLoading(false);
      apply(result);
    },
    [apply],
  );

  return (
    <CartContext.Provider
      value={{
        cart,
        notices,
        itemCount: cart?.totalQuantity ?? 0,
        isOpen,
        isLoading,
        sellingPlans,
        open: () => setIsOpen(true),
        close: () => setIsOpen(false),
        addItem,
        updateQuantity,
        removeItem,
        subscribeLine,
      }}
    >
      {children}
      <CartDrawer />
    </CartContext.Provider>
  );
}
