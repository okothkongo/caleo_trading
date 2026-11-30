import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import PageHeader from "@/components/ui/PageHeader";
import Prose from "@/components/ui/Prose";
import DeliveryAreas from "@/components/home/DeliveryAreas";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Delivery information" };

export default function DeliveryPage() {
  return (
    <>
      <PageHeader title="Delivery information" intro="Fast, free delivery across Nairobi." crumbs={[{ label: "Delivery" }]} />
      <Container className="py-8 md:py-12">
        <Prose>
          <h2>How fast?</h2>
          <p>Most orders within Nairobi arrive in <strong>30–45 minutes</strong>. Orders to outer areas may take up to 90 minutes.</p>
          <h2>How much?</h2>
          <p>Delivery is <strong>free within Nairobi</strong> with no minimum order. Deliveries outside Nairobi are quoted on request.</p>
          <h2>When?</h2>
          <ul>
            {site.hours.map((h) => (
              <li key={h.days}>{h.days}: {h.time}</li>
            ))}
          </ul>
          <h2>Payment</h2>
          <p>Pay with M-Pesa, Airtel Money, Visa, Mastercard or cash on delivery.</p>
          <h2>ID checks</h2>
          <p>We only deliver to adults aged 18+. Our riders may ask for a valid ID and will not hand over alcohol to minors.</p>
        </Prose>
      </Container>
      <DeliveryAreas />
    </>
  );
}
