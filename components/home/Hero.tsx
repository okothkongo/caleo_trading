import Image from "next/image";
import Link from "next/link";
import { BadgeCheck, Clock, Truck } from "lucide-react";
import Container from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";

const chips = [
  { Icon: BadgeCheck, label: "100% genuine" },
  { Icon: Truck, label: "Free delivery" },
  { Icon: Clock, label: "Open late" },
];

const tiles = [
  { href: "/product/jack-daniels-old-no-7", src: "/images/photos/jack-daniels.jpg", label: "Jack Daniel's Old No. 7", position: "30% 50%" },
  { href: "/product/4th-street-sweet-rose", src: "/images/photos/4th-street-wines.jpg", label: "4th Street Sweet Wines", position: "50% 50%" },
  { href: "/product/jagermeister", src: "/images/photos/jagermeister.jpg", label: "Jägermeister", position: "70% 50%" },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-line">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_20%,rgba(201,162,74,0.22),transparent_55%),radial-gradient(ellipse_at_10%_90%,rgba(122,31,61,0.25),transparent_50%)]"
      />
      <Container className="relative grid grid-cols-[minmax(0,1fr)] items-center gap-8 py-10 md:py-16 lg:grid-cols-2 lg:py-24">
        <div>
          <p className="mb-3 text-xs font-semibold tracking-[0.3em] text-gold uppercase">Nairobi&apos;s premium liquor store</p>
          <h1 className="font-display text-4xl leading-[1.1] font-bold sm:text-5xl lg:text-6xl">
            Fine drinks,
            <br />
            <span className="text-gold-gradient">delivered in 30 minutes.</span>
          </h1>
          <p className="mt-4 max-w-md text-base text-muted md:text-lg">
            Whisky, wine, champagne, gin and more. Genuine bottles at great prices, brought to your door across Nairobi.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <ButtonLink href="/shop" className="px-7">Shop now</ButtonLink>
            <ButtonLink href="/offers" variant="outline" className="px-7">Weekly offers</ButtonLink>
          </div>
          <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-sm text-cream/80">
            {chips.map(({ Icon, label }) => (
              <li key={label} className="flex items-center gap-2">
                <Icon className="size-4 text-gold" /> {label}
              </li>
            ))}
          </ul>
        </div>

        <div className="grid h-80 grid-cols-2 grid-rows-2 gap-3 sm:h-[26rem] lg:h-[32rem]">
          {tiles.map((t, i) => (
            <Link
              key={t.href}
              href={t.href}
              className={`group relative overflow-hidden rounded-2xl border border-gold/20 ${i === 0 ? "row-span-2" : ""}`}
            >
              <Image
                src={t.src}
                alt={t.label}
                fill
                sizes="(min-width: 1024px) 25vw, 50vw"
                loading={i === 0 ? "eager" : "lazy"}
                fetchPriority={i === 0 ? "high" : undefined}
                style={{ objectPosition: t.position }}
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/90 to-transparent p-3 pt-10 text-xs font-semibold sm:text-sm">
                {t.label}
              </span>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
