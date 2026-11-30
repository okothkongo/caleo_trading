"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { categories } from "@/lib/data/categories";
import { searchProducts } from "@/lib/data/products";
import ProductGrid from "./ProductGrid";

export default function SearchResults() {
  const q = useSearchParams().get("q") ?? "";
  const results = searchProducts(q);

  if (!q.trim()) {
    return <p className="text-muted">Type something in the search bar to find drinks.</p>;
  }

  return (
    <div>
      <p className="mb-5 text-sm text-muted">
        {results.length} {results.length === 1 ? "result" : "results"} for <span className="text-cream">&ldquo;{q}&rdquo;</span>
      </p>
      {results.length ? (
        <ProductGrid products={results} />
      ) : (
        <div className="rounded-2xl border border-line p-8 text-center">
          <p className="text-muted">No drinks found. Try browsing a category instead:</p>
          <ul className="mt-4 flex flex-wrap justify-center gap-2">
            {categories.map((c) => (
              <li key={c.slug}>
                <Link href={`/category/${c.slug}`} className="inline-flex min-h-10 items-center rounded-full border border-line px-4 text-sm hover:border-gold hover:text-gold">
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
