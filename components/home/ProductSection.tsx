import type { Product } from "@/lib/data/products";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import ProductRow from "@/components/product/ProductRow";

type Props = { eyebrow: string; title: string; href: string; products: Product[] };

export default function ProductSection({ eyebrow, title, href, products }: Props) {
  return (
    <section className="py-8 md:py-12">
      <Container>
        <SectionHeading eyebrow={eyebrow} title={title} href={href} />
        <ProductRow products={products} />
      </Container>
    </section>
  );
}
