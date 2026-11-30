"use client";

import { ShoppingBag } from "lucide-react";
import { cartCount, useCart } from "@/lib/store/cart";
import { useUI } from "@/lib/store/ui";

export default function CartButton() {
  const count = useCart((s) => (s.hydrated ? cartCount(s.items) : 0));
  const openCart = useUI((s) => s.openCart);
  return (
    <button
      type="button"
      onClick={openCart}
      aria-label={`Open cart, ${count} items`}
      className="relative grid size-11 place-items-center rounded-full text-cream hover:bg-white/5"
    >
      <ShoppingBag className="size-6" />
      {count > 0 && (
        <span className="absolute top-0.5 right-0.5 grid min-w-5 place-items-center rounded-full bg-gold px-1 text-[0.65rem] font-bold text-ink">
          {count > 99 ? "99+" : count}
        </span>
      )}
    </button>
  );
}
