"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { categories } from "@/lib/data/categories";
import { minPrice, sortProducts, type Product } from "@/lib/data/products";
import ProductGrid from "./ProductGrid";

export const sortOptions = [
  { value: "featured", label: "Featured" },
  { value: "new", label: "Newest" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
  { value: "name", label: "Name: A–Z" },
] as const;

const priceRanges = [
  { value: "", label: "Any price" },
  { value: "0-2000", label: "Under KSh 2,000" },
  { value: "2000-5000", label: "KSh 2,000 – 5,000" },
  { value: "5000-10000", label: "KSh 5,000 – 10,000" },
  { value: "10000-", label: "Over KSh 10,000" },
];

function inRange(p: Product, range: string) {
  if (!range) return true;
  const [lo, hi] = range.split("-").map((n) => (n ? Number(n) : undefined));
  const price = minPrice(p);
  return (lo === undefined || price >= lo) && (hi === undefined || price < hi);
}

const selectClass =
  "h-11 rounded-full border border-line bg-surface px-4 text-sm text-cream focus:border-gold focus:outline-none";

type Props = { products: Product[]; showCategoryFilter?: boolean };

export default function ShopBrowser({ products, showCategoryFilter = true }: Props) {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const category = params.get("category") ?? "";
  const sort = params.get("sort") ?? "featured";
  const price = params.get("price") ?? "";

  const update = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    const qs = next.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const filtered = sortProducts(
    products.filter((p) => (!category || p.category === category) && inRange(p, price)),
    sort,
  );

  const chip = (active: boolean) =>
    `inline-flex min-h-10 shrink-0 items-center rounded-full border px-4 text-sm transition-colors ${
      active ? "border-gold bg-gold text-ink font-semibold" : "border-line text-cream/85 hover:border-gold"
    }`;

  return (
    <div>
      {showCategoryFilter && (
        <div className="no-scrollbar -mx-4 mb-4 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:flex-wrap sm:px-0">
          <button type="button" onClick={() => update("category", "")} className={chip(!category)}>
            All
          </button>
          {categories.map((c) => (
            <button key={c.slug} type="button" onClick={() => update("category", c.slug)} className={chip(category === c.slug)}>
              {c.name}
            </button>
          ))}
        </div>
      )}

      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted">
          {filtered.length} {filtered.length === 1 ? "product" : "products"}
        </p>
        <div className="flex flex-1 justify-end gap-2 sm:flex-none">
          <label className="sr-only" htmlFor="price-filter">Price</label>
          <select id="price-filter" value={price} onChange={(e) => update("price", e.target.value)} className={`${selectClass} min-w-0 flex-1 sm:flex-none`}>
            {priceRanges.map((r) => <option key={r.value} value={r.value}>{r.label}</option>)}
          </select>
          <label className="sr-only" htmlFor="sort">Sort by</label>
          <select id="sort" value={sort} onChange={(e) => update("sort", e.target.value)} className={`${selectClass} min-w-0 flex-1 sm:flex-none`}>
            {sortOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
        </div>
      </div>

      {filtered.length ? (
        <ProductGrid products={filtered} />
      ) : (
        <div className="rounded-2xl border border-line p-10 text-center text-muted">
          No products match these filters.{" "}
          <Link href={pathname} className="text-gold underline underline-offset-4">Clear filters</Link>
        </div>
      )}
    </div>
  );
}
