"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import type { Product } from "@/lib/data/products";
import { discountPercent, formatKES } from "@/lib/format";
import Price from "./Price";
import AddToCartButton from "./AddToCartButton";

export default function ProductPurchase({ product }: { product: Product }) {
  const [index, setIndex] = useState(0);
  const [qty, setQty] = useState(1);
  const variant = product.variants[index];
  const off = discountPercent(variant.price, variant.compareAt);

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Price price={variant.price} compareAt={variant.compareAt} size="lg" />
        {off > 0 && (
          <span className="rounded-full bg-sale px-2.5 py-1 text-xs font-bold text-white">
            Save {formatKES(variant.compareAt! - variant.price)}
          </span>
        )}
      </div>

      <fieldset>
        <legend className="mb-2 text-sm font-medium text-muted">Size</legend>
        <div className="flex flex-wrap gap-2">
          {product.variants.map((v, i) => (
            <button
              key={v.size}
              type="button"
              onClick={() => setIndex(i)}
              aria-pressed={i === index}
              className={`min-h-11 rounded-xl border px-4 text-sm transition-colors ${
                i === index ? "border-gold bg-gold/15 font-semibold text-gold-light" : "border-line hover:border-gold/60"
              }`}
            >
              <span className="block">{v.size}</span>
              <span className="block text-xs text-muted">{formatKES(v.price)}</span>
            </button>
          ))}
        </div>
      </fieldset>

      <div className="flex gap-3">
        <div className="flex items-center rounded-full border border-line">
          <button type="button" aria-label="Decrease quantity" onClick={() => setQty((q) => Math.max(1, q - 1))} className="grid size-12 place-items-center">
            <Minus className="size-4" />
          </button>
          <span className="w-8 text-center font-semibold" aria-live="polite">{qty}</span>
          <button type="button" aria-label="Increase quantity" onClick={() => setQty((q) => Math.min(99, q + 1))} className="grid size-12 place-items-center">
            <Plus className="size-4" />
          </button>
        </div>
        <AddToCartButton product={product} variant={variant} qty={qty} openCartOnAdd />
      </div>
    </div>
  );
}
