import Link from "next/link";
import { Phone } from "lucide-react";
import { categories } from "@/lib/data/categories";
import { site } from "@/lib/site";
import CartButton from "@/components/cart/CartButton";
import Logo from "./Logo";
import MenuButton from "./MenuButton";
import SearchForm from "./SearchForm";

const featured = categories.filter((c) => c.slug !== "gifts");

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-ink/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-2 px-2 sm:px-6 lg:h-20 lg:gap-8 lg:px-8">
        <MenuButton />
        <div className="flex-1 lg:flex-none">
          <Logo />
        </div>
        <SearchForm className="hidden max-w-xl flex-1 md:block" />
        <a href={site.phoneHref} className="hidden items-center gap-2 text-sm xl:flex">
          <span className="grid size-10 place-items-center rounded-full border border-line">
            <Phone className="size-4 text-gold" />
          </span>
          <span className="leading-tight">
            <span className="block text-xs text-muted">Call to order</span>
            <span className="font-semibold">{site.phone}</span>
          </span>
        </a>
        <CartButton />
      </div>

      {/* Mobile search */}
      <div className="px-4 pb-3 md:hidden">
        <SearchForm />
      </div>

      {/* Desktop category nav */}
      <nav aria-label="Categories" className="hidden border-t border-line lg:block">
        <ul className="mx-auto flex max-w-7xl items-center justify-between px-8 text-sm">
          {featured.map((c) => (
            <li key={c.slug}>
              <Link href={`/category/${c.slug}`} className="block py-3 text-cream/85 transition-colors hover:text-gold">
                {c.name}
              </Link>
            </li>
          ))}
          <li>
            <Link href="/offers" className="block py-3 font-semibold text-sale hover:text-gold">
              Offers
            </Link>
          </li>
          <li>
            <Link href="/category/gifts" className="block py-3 font-semibold text-gold hover:text-gold-light">
              Gifts
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
