"use client";

import { useState } from "react";
import { Check, Plus } from "lucide-react";
import type { Product, Variant } from "@/lib/data/products";
import { useCart } from "@/lib/store/cart";
import { useUI } from "@/lib/store/ui";

type Props = {
  product: Pick<Product, "id" | "slug" | "name" | "category">;
  variant: Variant;
  qty?: number;
  compact?: boolean;
  openCartOnAdd?: boolean;
};

export default function AddToCartButton({ product, variant, qty = 1, compact, openCartOnAdd }: Props) {
  const add = useCart((s) => s.add);
  const openCart = useUI((s) => s.openCart);
  const [added, setAdded] = useState(false);

  const onClick = () => {
    add(
      { productId: product.id, slug: product.slug, name: product.name, category: product.category, size: variant.size, price: variant.price },
      qty,
    );
    setAdded(true);
    setTimeout(() => setAdded(false), 1400);
    if (openCartOnAdd) openCart();
  };

  if (compact) {
    return (
      <button
        type="button"
        onClick={onClick}
        aria-label={`Add ${product.name} (${variant.size}) to cart`}
        className="flex min-h-10 w-full items-center justify-center gap-1.5 rounded-full border border-gold/50 text-xs font-semibold text-gold transition-colors hover:bg-gold hover:text-ink sm:text-sm"
      >
        {added ? <Check className="size-4" /> : <Plus className="size-4" />}
        {added ? "Added" : "Add to cart"}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      className="flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full bg-gold px-6 font-semibold text-ink transition-colors hover:bg-gold-light"
    >
      {added ? <Check className="size-5" /> : <Plus className="size-5" />}
      {added ? "Added to cart" : "Add to cart"}
    </button>
  );
}
