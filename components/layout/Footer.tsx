import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { categories } from "@/lib/data/categories";
import { site } from "@/lib/site";
import Container from "@/components/ui/Container";
import Logo from "./Logo";
import { FacebookIcon, InstagramIcon, TikTokIcon, XIcon } from "@/components/ui/SocialIcons";

const info = [
  { href: "/about", label: "About us" },
  { href: "/delivery", label: "Delivery information" },
  { href: "/contact", label: "Contact us" },
  { href: "/terms", label: "Terms & conditions" },
  { href: "/privacy", label: "Privacy policy" },
];

const socials = [
  { href: site.socials.instagram, label: "Instagram", Icon: InstagramIcon },
  { href: site.socials.facebook, label: "Facebook", Icon: FacebookIcon },
  { href: site.socials.x, label: "X", Icon: XIcon },
  { href: site.socials.tiktok, label: "TikTok", Icon: TikTokIcon },
];

const payments = ["M-Pesa", "Visa", "Mastercard", "Airtel Money", "Cash on delivery"];

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-line bg-surface pb-24 sm:pb-8">
      <Container className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm text-muted">{site.description}</p>
          <ul className="mt-5 flex gap-2">
            {socials.map(({ href, label, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="grid size-11 place-items-center rounded-full border border-line text-cream/80 hover:border-gold hover:text-gold"
                >
                  <Icon className="size-4" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 font-display text-lg font-semibold">Shop</h3>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-muted">
            {categories.map((c) => (
              <li key={c.slug}>
                <Link href={`/category/${c.slug}`} className="hover:text-gold">{c.name}</Link>
              </li>
            ))}
            <li><Link href="/offers" className="hover:text-gold">Offers</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 font-display text-lg font-semibold">Information</h3>
          <ul className="space-y-2 text-sm text-muted">
            {info.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-gold">{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 font-display text-lg font-semibold">Get in touch</h3>
          <ul className="space-y-3 text-sm text-muted">
            <li className="flex gap-3"><Phone className="size-4 shrink-0 text-gold" /><a href={site.phoneHref} className="hover:text-gold">{site.phone}</a></li>
            <li className="flex gap-3"><Mail className="size-4 shrink-0 text-gold" /><a href={`mailto:${site.email}`} className="break-all hover:text-gold">{site.email}</a></li>
            <li className="flex gap-3"><MapPin className="size-4 shrink-0 text-gold" />{site.address}</li>
            <li className="flex gap-3">
              <Clock className="size-4 shrink-0 text-gold" />
              <span>{site.hours.map((h) => <span key={h.days} className="block">{h.days}: {h.time}</span>)}</span>
            </li>
          </ul>
        </div>
      </Container>

      <Container className="flex flex-col gap-4 border-t border-line pt-6 text-xs text-muted md:flex-row md:items-center md:justify-between">
        <ul className="flex flex-wrap gap-2">
          {payments.map((p) => (
            <li key={p} className="rounded-md border border-line px-2.5 py-1">{p}</li>
          ))}
        </ul>
        <p>
          &copy; {site.name}. Not for sale to persons under 18. Drink responsibly.
        </p>
      </Container>
    </footer>
  );
}
