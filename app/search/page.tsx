import { Suspense } from "react";
import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import PageHeader from "@/components/ui/PageHeader";
import SearchResults from "@/components/product/SearchResults";

export const metadata: Metadata = {
  title: "Search",
  robots: { index: false },
};

export default function SearchPage() {
  return (
    <>
      <PageHeader title="Search" crumbs={[{ label: "Search" }]} />
      <Container className="py-6 md:py-10">
        <Suspense fallback={<p className="text-muted">Searching…</p>}>
          <SearchResults />
        </Suspense>
      </Container>
    </>
  );
}
