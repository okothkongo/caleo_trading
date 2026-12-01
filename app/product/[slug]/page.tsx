import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BadgeCheck, Clock, CreditCard, Truck } from "lucide-react";
import { getCategory } from "@/lib/data/categories";
import { getProduct, products, productsByCategory } from "@/lib/data/products";
import { formatKES } from "@/lib/format";
import Container from "@/components/ui/Container";
import PageHeader from "@/components/ui/PageHeader";
import SectionHeading from "@/components/ui/SectionHeading";
import ProductRow from "@/components/product/ProductRow";
import ProductPurchase from "@/components/product/ProductPurchase";
import ProductImage from "@/components/product/ProductImage";
import { ProductDetailSkeleton } from "@/components/ui/Skeletons";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/product/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};
  const v = product.variants[0];
  return {
    title: `${product.name} ${v.size}`,
    description: `Buy ${product.name} (${v.size}) for ${formatKES(v.price)} at Caleot Trading. Fast, free delivery in Nairobi.`,
  };
}

const perks = [
  { Icon: Truck, label: "Free delivery in Nairobi" },
  { Icon: Clock, label: "Delivered in 30–45 minutes" },
  { Icon: BadgeCheck, label: "100% genuine product" },
  { Icon: CreditCard, label: "M-Pesa, card or cash" },
];

export default function ProductPage({ params }: PageProps<"/product/[slug]">) {
  // Static shell renders instantly; the slug-dependent content streams in.
  return (
    <Suspense fallback={<ProductDetailSkeleton />}>
      <ProductContent params={params} />
    </Suspense>
  );
}

async function ProductContent({ params }: { params: PageProps<"/product/[slug]">["params"] }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();
  const category = getCategory(product.category);
  const related = productsByCategory(product.category).filter((p) => p.id !== product.id).slice(0, 5);

  const details = [
    { label: "Category", value: category?.name },
    { label: "Brand", value: product.brand },
    { label: "Country", value: product.origin },
    { label: "ABV", value: product.abv ? `${product.abv}%` : undefined },
  ].filter((d) => d.value);

  return (
    <>
      <div className="hidden md:block">
        <PageHeader
          crumbs={[
            { href: "/shop", label: "Shop" },
            { href: `/category/${product.category}`, label: category?.name ?? "" },
            { label: product.name },
          ]}
        />
      </div>
      <Container className="py-4 md:py-10">
        <div className="grid gap-6 md:grid-cols-2 md:gap-10 lg:gap-16">
          <div className="md:sticky md:top-32 md:self-start">
            <div className="relative aspect-[3/4] overflow-hidden rounded-3xl border border-line">
              <ProductImage product={product} eager sizes="(min-width: 768px) 50vw, 100vw" />
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-gold uppercase">{product.brand}</p>
            <h1 className="mt-1 font-display text-3xl leading-tight font-bold md:text-4xl">{product.name}</h1>
            <p className="mt-2 text-sm text-muted">
              {category?.name}
              {product.abv ? ` · ${product.abv}% ABV` : ""} · {product.origin}
            </p>

            <div className="mt-6">
              <ProductPurchase product={product} />
            </div>

            <ul className="mt-8 grid grid-cols-2 gap-3">
              {perks.map(({ Icon, label }) => (
                <li key={label} className="flex items-center gap-2 rounded-xl border border-line bg-surface p-3 text-xs sm:text-sm">
                  <Icon className="size-4 shrink-0 text-gold" /> {label}
                </li>
              ))}
            </ul>

            <section className="mt-8">
              <h2 className="mb-2 font-display text-xl font-semibold">Description</h2>
              <p className="text-sm leading-relaxed text-muted md:text-base">{product.description}</p>
            </section>

            <dl className="mt-6 divide-y divide-line rounded-2xl border border-line text-sm">
              {details.map((d) => (
                <div key={d.label} className="flex justify-between px-4 py-3">
                  <dt className="text-muted">{d.label}</dt>
                  <dd className="font-medium">{d.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Container>

      {related.length > 0 && (
        <section className="py-8 md:py-12">
          <Container>
            <SectionHeading eyebrow="You may also like" title={`More ${category?.name ?? ""}`} href={`/category/${product.category}`} />
            <ProductRow products={related} />
          </Container>
        </section>
      )}
    </>
  );
}
