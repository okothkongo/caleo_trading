import Link from "next/link";

export default function Logo({ onClick }: { onClick?: () => void }) {
  return (
    <Link href="/" onClick={onClick} className="flex items-center gap-2" aria-label="Caleot Trading home">
      <span className="grid size-9 place-items-center rounded-full border-2 border-gold font-display text-lg font-bold text-gold-light">
        C
      </span>
      <span className="leading-none">
        <span className="block font-display text-lg font-bold tracking-wide sm:text-xl">CALEOT</span>
        <span className="block text-[0.6rem] font-semibold tracking-[0.35em] text-gold">TRADING</span>
      </span>
    </Link>
  );
}
