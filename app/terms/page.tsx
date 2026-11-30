import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import PageHeader from "@/components/ui/PageHeader";
import Prose from "@/components/ui/Prose";

export const metadata: Metadata = { title: "Terms & conditions" };

export default function TermsPage() {
  return (
    <>
      <PageHeader title="Terms & conditions" crumbs={[{ label: "Terms" }]} />
      <Container className="py-8 md:py-12">
        <Prose>
          <p>These terms govern your use of the Caleot Trading website and purchases made through it. By using the site you agree to them.</p>
          <h2>Age restriction</h2>
          <p>You must be 18 years or older to purchase alcohol. We reserve the right to refuse delivery if valid ID cannot be shown.</p>
          <h2>Pricing & availability</h2>
          <p>Prices are in Kenya Shillings (KSh) and include VAT. Prices and stock may change without notice. Offers are valid while stocks last.</p>
          <h2>Returns</h2>
          <p>Damaged or incorrect items must be reported at the time of delivery. Opened products cannot be returned.</p>
          <h2>Responsible drinking</h2>
          <p>Excessive alcohol consumption is harmful to health. Please drink responsibly and never drink and drive.</p>
        </Prose>
      </Container>
    </>
  );
}
