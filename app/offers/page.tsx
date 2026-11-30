import type { Metadata } from "next";
import { productsByTag } from "@/lib/data/products";
import Container from "@/components/ui/Container";
import PageHeader from "@/components/ui/PageHeader";
import ProductGrid from "@/components/product/ProductGrid";

export const metadata: Metadata = {
  title: "Offers & deals",
  description: "This week's best deals on whisky, wine, gin, vodka and more at Caleot Trading.",
};

export default function OffersPage() {
  return (
    <>
      <PageHeader title="Offers & deals" intro="Weekly price drops on your favourite drinks. While stocks last." crumbs={[{ label: "Offers" }]} />
      <Container className="py-6 md:py-10">
        <ProductGrid products={productsByTag("offer")} />
      </Container>
    </>
  );
}
