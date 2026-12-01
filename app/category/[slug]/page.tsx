import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { categories, getCategory } from "@/lib/data/categories";
import Container from "@/components/ui/Container";
import PageHeader from "@/components/ui/PageHeader";
import ShopBrowser from "@/components/product/ShopBrowser";
import { productsByCategory, sortProducts } from "@/lib/data/products";
import ProductGrid from "@/components/product/ProductGrid";
import { PageHeaderSkeleton, ProductGridSkeleton } from "@/components/ui/Skeletons";

export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/category/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) return {};
  return {
    title: `Buy ${category.name} online in Nairobi`,
    description: `${category.blurb} Shop ${category.name.toLowerCase()} at Caleot Trading with fast, free delivery in Nairobi.`,
  };
}

export default function CategoryPage({ params }: PageProps<"/category/[slug]">) {
  // Static shell renders instantly; the slug-dependent content streams in.
  return (
    <Suspense
      fallback={
        <>
          <PageHeaderSkeleton />
          <Container className="py-6 md:py-10">
            <ProductGridSkeleton />
          </Container>
        </>
      }
    >
      <CategoryContent params={params} />
    </Suspense>
  );
}

async function CategoryContent({ params }: { params: PageProps<"/category/[slug]">["params"] }) {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) notFound();
  const list = productsByCategory(slug);

  return (
    <>
      <PageHeader title={category.name} intro={category.blurb} crumbs={[{ href: "/shop", label: "Shop" }, { label: category.name }]} />
      <Container className="py-6 md:py-10">
        <Suspense fallback={<ProductGrid products={sortProducts(list, "featured")} />}>
          <ShopBrowser products={list} showCategoryFilter={false} />
        </Suspense>
      </Container>
    </>
  );
}
