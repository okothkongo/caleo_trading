import { Suspense } from "react";
import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import PageHeader from "@/components/ui/PageHeader";
import ShopBrowser from "@/components/product/ShopBrowser";
import { products, sortProducts } from "@/lib/data/products";
import ProductGrid from "@/components/product/ProductGrid";

export const metadata: Metadata = {
  title: "Shop all drinks",
  description: "Browse whisky, wine, gin, vodka, cognac, champagne, beer and mixers with fast delivery in Nairobi.",
};

export default function ShopPage() {
  return (
    <>
      <PageHeader title="Shop all drinks" intro="Genuine spirits, wines, beers and mixers — delivered fast across Nairobi." crumbs={[{ label: "Shop" }]} />
      <Container className="py-6 md:py-10">
        <Suspense fallback={<ProductGrid products={sortProducts(products, "featured")} />}>
          <ShopBrowser products={products} />
        </Suspense>
      </Container>
    </>
  );
}
