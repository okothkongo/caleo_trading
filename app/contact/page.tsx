import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { site, whatsappLink } from "@/lib/site";
import Container from "@/components/ui/Container";
import PageHeader from "@/components/ui/PageHeader";
import { WhatsAppIcon } from "@/components/ui/SocialIcons";

export const metadata: Metadata = { title: "Contact us" };

const cards = [
  { Icon: Phone, title: "Call us", body: site.phone, href: site.phoneHref },
  { Icon: WhatsAppIcon, title: "WhatsApp", body: "Chat with our team", href: whatsappLink(), external: true },
  { Icon: Mail, title: "Email", body: site.email, href: `mailto:${site.email}` },
  { Icon: MapPin, title: "Visit", body: site.address },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader title="Contact us" intro="Questions about an order, a product or a corporate event? We're here to help." crumbs={[{ label: "Contact" }]} />
      <Container className="grid gap-6 py-8 md:py-12 lg:grid-cols-[2fr_1fr]">
        <ul className="grid gap-3 sm:grid-cols-2">
          {cards.map(({ Icon, title, body, href, external }) => {
            const inner = (
              <>
                <span className="mb-3 grid size-11 place-items-center rounded-full bg-gold/15">
                  <Icon className="size-5 text-gold" />
                </span>
                <h2 className="font-semibold">{title}</h2>
                <p className="mt-1 text-sm break-all text-muted">{body}</p>
              </>
            );
            return (
              <li key={title}>
                {href ? (
                  <a
                    href={href}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="block h-full rounded-2xl border border-line bg-surface p-5 transition-colors hover:border-gold/60"
                  >
                    {inner}
                  </a>
                ) : (
                  <div className="h-full rounded-2xl border border-line bg-surface p-5">{inner}</div>
                )}
              </li>
            );
          })}
        </ul>
        <div className="rounded-2xl border border-gold/25 bg-surface p-5">
          <h2 className="flex items-center gap-2 font-display text-xl font-semibold">
            <Clock className="size-5 text-gold" /> Opening hours
          </h2>
          <dl className="mt-4 space-y-3 text-sm">
            {site.hours.map((h) => (
              <div key={h.days} className="flex justify-between gap-4 border-b border-line pb-3 last:border-0">
                <dt className="text-muted">{h.days}</dt>
                <dd className="font-medium">{h.time}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Container>
    </>
  );
}
