"use client";

import { useEffect } from "react";
import { useCart } from "@/lib/store/cart";
import { useAge } from "@/lib/store/age";

/** Rehydrates persisted stores after mount so server and first client render match. */
export default function StoreHydrator() {
  useEffect(() => {
    useCart.persist.rehydrate();
    useAge.persist.rehydrate();
  }, []);
  return null;
}
