import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import PageHeader from "@/components/ui/PageHeader";
import Prose from "@/components/ui/Prose";
import WhyUs from "@/components/home/WhyUs";

export const metadata: Metadata = { title: "About us" };

export default function AboutPage() {
  return (
    <>
      <PageHeader title="About Caleot Trading" crumbs={[{ label: "About us" }]} />
      <Container className="py-8 md:py-12">
        <Prose>
          <p>
            <strong>Caleot Trading</strong> is a Nairobi-based premium liquor retailer. We started with a simple goal:
            make it easy to get genuine, fairly priced drinks delivered fast — whether you&apos;re stocking up for the weekend,
            hosting a party or sending a gift.
          </p>
          <p>
            Every bottle we sell is sourced from authorised distributors, so you can be sure what you&apos;re pouring is
            the real thing. Our range covers everything from everyday favourites to rare single malts, fine wines and
            champagne, plus the mixers and snacks to go with them.
          </p>
          <h2>Our promise</h2>
          <ul>
            <li>Genuine products only — no counterfeits, ever.</li>
            <li>Fast delivery across Nairobi, typically within 30–45 minutes.</li>
            <li>Competitive prices and weekly offers.</li>
            <li>Friendly service on phone, WhatsApp and email.</li>
          </ul>
          <h2>Drink responsibly</h2>
          <p>
            We only sell to customers aged 18 and above, and our riders may ask for ID on delivery. Please enjoy
            responsibly and never drink and drive.
          </p>
        </Prose>
      </Container>
      <WhyUs />
    </>
  );
}
