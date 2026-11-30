import { BadgeCheck, CreditCard, Moon, Truck } from "lucide-react";
import Container from "@/components/ui/Container";

const reasons = [
  { Icon: Truck, title: "Fast, free delivery", text: "30–45 minute delivery across Nairobi with no minimum order." },
  { Icon: BadgeCheck, title: "100% genuine", text: "Sourced directly from authorised distributors. No fakes, ever." },
  { Icon: CreditCard, title: "Pay your way", text: "M-Pesa, card, Airtel Money or cash on delivery." },
  { Icon: Moon, title: "Open late", text: "Till midnight on weekdays and 3 AM on weekends." },
];

export default function WhyUs() {
  return (
    <section className="py-10 md:py-14">
      <Container>
        <ul className="grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-4">
          {reasons.map(({ Icon, title, text }) => (
            <li key={title} className="rounded-2xl border border-line bg-surface p-4 md:p-6">
              <span className="mb-3 grid size-11 place-items-center rounded-full bg-gold/15">
                <Icon className="size-5 text-gold" />
              </span>
              <h3 className="text-sm font-semibold md:text-base">{title}</h3>
              <p className="mt-1 text-xs text-muted md:text-sm">{text}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
