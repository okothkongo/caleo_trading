"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { cartCount, cartSubtotal, useCart } from "@/lib/store/cart";
import { useUI } from "@/lib/store/ui";
import { formatKES } from "@/lib/format";
import Drawer from "@/components/ui/Drawer";
import { Button, buttonClass } from "@/components/ui/Button";

export default function CartDrawer() {
  const open = useUI((s) => s.cartOpen);
  const close = useUI((s) => s.closeCart);
  const items = useCart((s) => s.items);
  const setQty = useCart((s) => s.setQty);
  const remove = useCart((s) => s.remove);

  const count = cartCount(items);
  const subtotal = cartSubtotal(items);

  return (
    <Drawer
      open={open}
      onClose={close}
      title={`Your cart${count ? ` (${count})` : ""}`}
      footer={
        items.length > 0 && (
          <div className="space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted">Subtotal</span>
              <span className="text-lg font-semibold">{formatKES(subtotal)}</span>
            </div>
            <p className="text-xs text-muted">Free delivery within Nairobi. Pay with M-Pesa, card or cash on delivery.</p>
            <Button className="w-full" disabled title="Checkout is coming soon">
              Checkout — coming soon
            </Button>
          </div>
        )
      }
    >
      {items.length === 0 ? (
        <div className="flex h-full flex-col items-center justify-center gap-4 p-8 text-center">
          <ShoppingBag className="size-12 text-gold/60" />
          <p className="text-muted">Your cart is empty.</p>
          <Link href="/shop" onClick={close} className={buttonClass("outline")}>
            Start shopping
          </Link>
        </div>
      ) : (
        <ul className="divide-y divide-line">
          {items.map((item) => (
            <li key={item.key} className="flex gap-3 p-4">
              <Link href={`/product/${item.slug}`} onClick={close} className="shrink-0">
                <Image
                  src={`/images/products/${item.category}.svg`}
                  alt={item.name}
                  width={64}
                  height={84}
                  unoptimized
                  className="rounded-lg"
                />
              </Link>
              <div className="min-w-0 flex-1">
                <Link href={`/product/${item.slug}`} onClick={close} className="line-clamp-2 text-sm font-medium hover:text-gold">
                  {item.name}
                </Link>
                <p className="text-xs text-muted">{item.size}</p>
                <div className="mt-2 flex items-center justify-between">
                  <div className="flex items-center rounded-full border border-line">
                    <button
                      type="button"
                      aria-label="Decrease quantity"
                      onClick={() => setQty(item.key, item.qty - 1)}
                      className="grid size-9 place-items-center"
                    >
                      <Minus className="size-3.5" />
                    </button>
                    <span className="w-6 text-center text-sm">{item.qty}</span>
                    <button
                      type="button"
                      aria-label="Increase quantity"
                      onClick={() => setQty(item.key, item.qty + 1)}
                      className="grid size-9 place-items-center"
                    >
                      <Plus className="size-3.5" />
                    </button>
                  </div>
                  <span className="text-sm font-semibold">{formatKES(item.price * item.qty)}</span>
                </div>
              </div>
              <button
                type="button"
                aria-label={`Remove ${item.name}`}
                onClick={() => remove(item.key)}
                className="grid size-9 shrink-0 place-items-center rounded-full text-muted hover:bg-white/5 hover:text-sale"
              >
                <Trash2 className="size-4" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </Drawer>
  );
}
