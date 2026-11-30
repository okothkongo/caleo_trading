import Container from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <Container className="flex flex-col items-center py-24 text-center">
      <p className="font-display text-6xl font-bold text-gold-gradient">404</p>
      <h1 className="mt-4 font-display text-2xl font-semibold">This bottle&apos;s empty</h1>
      <p className="mt-2 text-muted">We couldn&apos;t find the page you were looking for.</p>
      <div className="mt-6 flex gap-3">
        <ButtonLink href="/">Go home</ButtonLink>
        <ButtonLink href="/shop" variant="outline">Shop drinks</ButtonLink>
      </div>
    </Container>
  );
}
