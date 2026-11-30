import type { MetadataRoute } from "next";
import { categories } from "@/lib/data/categories";
import { products } from "@/lib/data/products";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/shop", "/offers", "/about", "/contact", "/delivery", "/terms", "/privacy"];
  return [
    ...pages.map((p) => ({ url: `${site.url}${p}` })),
    ...categories.map((c) => ({ url: `${site.url}/category/${c.slug}` })),
    ...products.map((p) => ({ url: `${site.url}/product/${p.slug}` })),
  ];
}
