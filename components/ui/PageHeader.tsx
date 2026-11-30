import Link from "next/link";
import { ChevronRight } from "lucide-react";
import Container from "./Container";

type Crumb = { href?: string; label: string };

export default function PageHeader({ title, intro, crumbs = [] }: { title?: string; intro?: string; crumbs?: Crumb[] }) {
  return (
    <div className="border-b border-line bg-gradient-to-b from-surface to-ink">
      <Container className="py-6 md:py-10">
        <nav aria-label="Breadcrumb" className="mb-3 text-xs text-muted">
          <ol className="flex flex-wrap items-center gap-1">
            <li><Link href="/" className="hover:text-gold">Home</Link></li>
            {crumbs.map((c) => (
              <li key={c.label} className="flex items-center gap-1">
                <ChevronRight className="size-3" />
                {c.href ? <Link href={c.href} className="hover:text-gold">{c.label}</Link> : <span className="text-cream">{c.label}</span>}
              </li>
            ))}
          </ol>
        </nav>
        {title && <h1 className="font-display text-3xl font-bold md:text-4xl lg:text-5xl">{title}</h1>}
        {intro && <p className="mt-2 max-w-2xl text-sm text-muted md:text-base">{intro}</p>}
      </Container>
    </div>
  );
}
