import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import PageHeader from "@/components/ui/PageHeader";
import Prose from "@/components/ui/Prose";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Privacy policy" };

export default function PrivacyPage() {
  return (
    <>
      <PageHeader title="Privacy policy" crumbs={[{ label: "Privacy" }]} />
      <Container className="py-8 md:py-12">
        <Prose>
          <p>Caleot Trading respects your privacy and handles personal data in line with the Kenya Data Protection Act, 2019.</p>
          <h2>What we collect</h2>
          <p>When you order we collect your name, phone number and delivery location so we can fulfil your order.</p>
          <h2>Data stored on your device</h2>
          <p>This site stores your cart and age confirmation in your browser&apos;s local storage. It is not sent to us until you place an order.</p>
          <h2>Contact</h2>
          <p>For privacy questions email <a href={`mailto:${site.email}`}>{site.email}</a>.</p>
        </Prose>
      </Container>
    </>
  );
}
