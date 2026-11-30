import Link from "next/link";
import { ChevronRight } from "lucide-react";

type Props = { eyebrow?: string; title: string; href?: string; linkLabel?: string };

export default function SectionHeading({ eyebrow, title, href, linkLabel = "View all" }: Props) {
  return (
    <div className="mb-5 flex items-end justify-between gap-4 md:mb-8">
      <div>
        {eyebrow && <p className="mb-1 text-xs font-semibold tracking-[0.2em] text-gold uppercase">{eyebrow}</p>}
        <h2 className="font-display text-2xl font-semibold md:text-3xl lg:text-4xl">{title}</h2>
      </div>
      {href && (
        <Link href={href} className="flex shrink-0 items-center gap-1 py-2 text-sm text-gold hover:text-gold-light">
          {linkLabel} <ChevronRight className="size-4" />
        </Link>
      )}
    </div>
  );
}
