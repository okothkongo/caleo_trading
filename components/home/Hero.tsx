import Image from "next/image";
import { BadgeCheck, Clock, Truck } from "lucide-react";
import Container from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";

const chips = [
  { Icon: BadgeCheck, label: "100% genuine" },
  { Icon: Truck, label: "Free delivery" },
  { Icon: Clock, label: "Open late" },
];

const bottles = ["champagne", "whisky", "cognac-brandy", "wine", "gin"] as const;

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

        <div aria-hidden="true" className="relative mx-auto flex w-full max-w-md items-end justify-center lg:max-w-lg">
          {bottles.map((b, i) => {
            const center = i === 2;
            const offset = Math.abs(i - 2);
            return (
              <div
                key={b}
                className="relative -mx-[3%] shrink-0 overflow-hidden rounded-2xl"
                style={{
                  width: `${28 - offset * 4}%`,
                  aspectRatio: "3 / 4",
                  zIndex: 10 - offset,
                  opacity: center ? 1 : 0.85 - offset * 0.1,
                }}
              >
                <Image src={`/images/products/${b}.svg`} alt="" fill unoptimized priority={center} className="object-cover" />
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
