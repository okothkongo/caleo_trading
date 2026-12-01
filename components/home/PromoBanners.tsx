import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Container from "@/components/ui/Container";

const promos = [
  {
    href: "/offers",
    eyebrow: "This week only",
    title: "Up to 20% off selected spirits",
    image: "/images/photos/monkey-shoulder.jpg",
    position: "80% 45%",
    bg: "from-[#3a2a12] to-surface",
  },
  {
    href: "/category/gifts",
    eyebrow: "Gifting made easy",
    title: "Hampers & gift boxes for every occasion",
    image: "/images/photos/rosso-nobile-marzipan.jpg",
    position: "50% 50%",
    bg: "from-[#3a1220] to-surface",
  },
];

export default function PromoBanners() {
  return (
    <section className="py-6 md:py-10">
      <Container className="grid gap-4 md:grid-cols-2">
        {promos.map((p) => (
          <Link
            key={p.href}
            href={p.href}
            className={`group relative flex min-h-44 items-center overflow-hidden rounded-2xl border border-line bg-gradient-to-br ${p.bg} p-6 md:min-h-56 md:p-8`}
          >
            <div className="relative z-10 max-w-[58%]">
              <p className="text-xs font-semibold tracking-[0.2em] text-gold uppercase">{p.eyebrow}</p>
              <h3 className="mt-2 font-display text-xl font-semibold md:text-2xl">{p.title}</h3>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-gold group-hover:gap-2 transition-all">
                Shop now <ArrowRight className="size-4" />
              </span>
            </div>
            <div className="absolute top-0 right-0 h-full w-1/2">
              <Image
                src={p.image}
                alt=""
                fill
                sizes="(min-width: 768px) 25vw, 50vw"
                style={{ objectPosition: p.position }}
                className="object-cover transition-transform duration-700 group-hover:scale-105 [mask-image:linear-gradient(to_right,transparent,black_45%)]"
              />
            </div>
          </Link>
        ))}
      </Container>
    </section>
  );
}
