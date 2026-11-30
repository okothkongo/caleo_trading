"use client";

import { Menu } from "lucide-react";
import { useUI } from "@/lib/store/ui";

export default function MenuButton() {
  const openMenu = useUI((s) => s.openMenu);
  return (
    <button
      type="button"
      onClick={openMenu}
      aria-label="Open menu"
      className="grid size-11 place-items-center rounded-full text-cream hover:bg-white/5 lg:hidden"
    >
      <Menu className="size-6" />
    </button>
  );
}
