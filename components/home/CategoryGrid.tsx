import Image from "next/image";
import Link from "next/link";
import { categories } from "@/lib/data/categories";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

export default function CategoryGrid() {
  return (
    <section className="py-10 md:py-14">
      <Container>
        <SectionHeading eyebrow="Browse" title="Shop by category" href="/shop" linkLabel="Shop all" />
        <ul className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-6 md:gap-4">
          {categories.map((c) => (
            <li key={c.slug}>
              <Link
                href={`/category/${c.slug}`}
                className="group flex flex-col items-center gap-2 rounded-2xl border border-line bg-surface p-3 text-center transition-colors hover:border-gold/60"
              >
                <span className="relative block aspect-square w-full overflow-hidden rounded-xl">
                  <Image
                    src={`/images/products/${c.slug}.svg`}
                    alt=""
                    fill
                    unoptimized
                    className="object-cover object-[50%_60%] transition-transform duration-500 group-hover:scale-110"
                  />
                </span>
                <span className="text-xs font-medium sm:text-sm">{c.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
