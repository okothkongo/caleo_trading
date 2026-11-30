import type { Product } from "@/lib/data/products";
import ProductCard from "./ProductCard";

/** Horizontal snap carousel on mobile, grid from lg up. */
export default function ProductRow({ products }: { products: Product[] }) {
  return (
    <ul className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 sm:-mx-6 sm:px-6 lg:mx-0 lg:grid lg:grid-cols-4 lg:gap-4 lg:overflow-visible lg:px-0 xl:grid-cols-5">
      {products.map((p) => (
        <li key={p.id} className="w-[44%] shrink-0 snap-start sm:w-[30%] lg:w-auto">
          <ProductCard product={p} />
        </li>
      ))}
    </ul>
  );
}
