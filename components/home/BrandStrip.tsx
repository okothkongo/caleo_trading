import Link from "next/link";
import { brands } from "@/lib/data/products";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

export default function BrandStrip() {
  const list = brands.filter((b) => b !== "Caleot");
  return (
    <section className="py-8 md:py-12">
      <Container>
        <SectionHeading eyebrow="Top brands" title="Shop by brand" />
        <ul className="flex flex-wrap gap-2">
          {list.map((b) => (
            <li key={b}>
              <Link
                href={`/search?q=${encodeURIComponent(b)}`}
                className="inline-flex min-h-10 items-center rounded-full border border-line px-4 text-sm text-cream/85 hover:border-gold hover:text-gold"
              >
                {b}
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
