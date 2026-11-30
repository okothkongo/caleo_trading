import Image from "next/image";
import Link from "next/link";
import { getCategory } from "@/lib/data/categories";
import { productImage, type Product } from "@/lib/data/products";
import { discountPercent } from "@/lib/format";
import Price from "./Price";
import AddToCartButton from "./AddToCartButton";

export default function ProductCard({ product }: { product: Product }) {
  const v = product.variants[0];
  const off = discountPercent(v.price, v.compareAt);
  const isNew = product.tags.includes("new");
  const category = getCategory(product.category);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface transition-colors hover:border-gold/50">
      <Link href={`/product/${product.slug}`} className="relative block aspect-[3/4] overflow-hidden">
        <Image
          src={productImage(product)}
          alt={product.name}
          fill
          unoptimized
          sizes="(min-width: 1280px) 20vw, (min-width: 768px) 33vw, 50vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute top-2 left-2 flex flex-col gap-1">
          {off > 0 && <span className="rounded-full bg-sale px-2 py-0.5 text-[0.65rem] font-bold text-white">-{off}%</span>}
          {isNew && <span className="rounded-full bg-gold px-2 py-0.5 text-[0.65rem] font-bold text-ink">NEW</span>}
        </div>
      </Link>
      <div className="flex flex-1 flex-col gap-1.5 p-3">
        <p className="truncate text-[0.7rem] tracking-wide text-muted uppercase">
          {category?.name}
          {product.abv ? ` · ${product.abv}%` : ""}
        </p>
        <h3 className="line-clamp-2 min-h-10 text-sm leading-5 font-medium">
          <Link href={`/product/${product.slug}`} className="hover:text-gold">
            {product.name}
          </Link>
        </h3>
        <p className="text-xs text-muted">
          {v.size}
          {product.variants.length > 1 && <span className="text-gold"> · +{product.variants.length - 1} sizes</span>}
        </p>
        <div className="mt-auto space-y-2 pt-1">
          <Price price={v.price} compareAt={v.compareAt} />
          <AddToCartButton product={product} variant={v} compact />
        </div>
      </div>
    </article>
  );
}
