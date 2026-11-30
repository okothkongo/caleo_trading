import { MapPin } from "lucide-react";
import { site } from "@/lib/site";
import Container from "@/components/ui/Container";

export default function DeliveryAreas() {
  return (
    <section className="py-10 md:py-14">
      <Container>
        <div className="rounded-3xl border border-gold/25 bg-gradient-to-br from-surface-2 to-surface p-6 md:p-10">
          <div className="grid gap-8 lg:grid-cols-[1fr_1.4fr]">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-gold uppercase">Alcohol delivery Nairobi</p>
              <h2 className="mt-2 font-display text-2xl font-semibold md:text-3xl">We deliver across Nairobi</h2>
              <p className="mt-3 text-sm text-muted md:text-base">
                Order online and our riders will bring your drinks to your home, office or party — fast. Delivery is free
                within Nairobi and there&apos;s no minimum order: a single bottle or a six-pack is fine.
              </p>
            </div>
            <ul className="flex flex-wrap content-start gap-2">
              {site.deliveryAreas.map((a) => (
                <li key={a} className="flex items-center gap-1.5 rounded-full bg-ink/60 px-3 py-1.5 text-xs text-cream/85 md:text-sm">
                  <MapPin className="size-3.5 text-gold" /> {a}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
