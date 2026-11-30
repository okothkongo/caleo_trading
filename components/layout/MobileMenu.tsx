"use client";

import Link from "next/link";
import Image from "next/image";
import { ChevronRight, Phone, Tag, Gift } from "lucide-react";
import { categories } from "@/lib/data/categories";
import { site, whatsappLink } from "@/lib/site";
import { useUI } from "@/lib/store/ui";
import Drawer from "@/components/ui/Drawer";
import { WhatsAppIcon } from "@/components/ui/SocialIcons";

const pages = [
  { href: "/shop", label: "Shop all" },
  { href: "/delivery", label: "Delivery info" },
  { href: "/about", label: "About us" },
  { href: "/contact", label: "Contact" },
];

export default function MobileMenu() {
  const open = useUI((s) => s.menuOpen);
  const close = useUI((s) => s.closeMenu);

  return (
    <Drawer
      open={open}
      onClose={close}
      side="left"
      title="Menu"
      footer={
        <div className="grid grid-cols-2 gap-2 text-sm">
          <a href={site.phoneHref} className="flex min-h-11 items-center justify-center gap-2 rounded-full border border-line">
            <Phone className="size-4 text-gold" /> Call
          </a>
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-11 items-center justify-center gap-2 rounded-full bg-whatsapp font-semibold text-ink"
          >
            <WhatsAppIcon className="size-4" /> WhatsApp
          </a>
        </div>
      }
    >
      <div className="grid grid-cols-2 gap-2 p-4">
        <Link href="/offers" onClick={close} className="flex min-h-12 items-center gap-2 rounded-xl bg-sale/15 px-3 font-semibold text-sale">
          <Tag className="size-4" /> Offers
        </Link>
        <Link href="/category/gifts" onClick={close} className="flex min-h-12 items-center gap-2 rounded-xl bg-gold/15 px-3 font-semibold text-gold">
          <Gift className="size-4" /> Gifts
        </Link>
      </div>
      <p className="px-4 pt-2 pb-1 text-xs font-semibold tracking-[0.2em] text-muted uppercase">Categories</p>
      <ul>
        {categories.filter((c) => c.slug !== "gifts").map((c) => (
          <li key={c.slug}>
            <Link
              href={`/category/${c.slug}`}
              onClick={close}
              className="flex min-h-12 items-center gap-3 px-4 hover:bg-white/5"
            >
              <Image src={`/images/products/${c.slug}.svg`} alt="" width={28} height={36} unoptimized className="rounded" />
              <span className="flex-1">{c.name}</span>
              <ChevronRight className="size-4 text-muted" />
            </Link>
          </li>
        ))}
      </ul>
      <ul className="mt-2 border-t border-line py-2">
        {pages.map((p) => (
          <li key={p.href}>
            <Link href={p.href} onClick={close} className="flex min-h-11 items-center px-4 text-sm text-cream/80 hover:text-gold">
              {p.label}
            </Link>
          </li>
        ))}
      </ul>
    </Drawer>
  );
}
