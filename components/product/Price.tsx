import { discountPercent, formatKES } from "@/lib/format";

export default function Price({ price, compareAt, size = "md" }: { price: number; compareAt?: number; size?: "md" | "lg" }) {
  const off = discountPercent(price, compareAt);
  return (
    <div className="flex flex-wrap items-baseline gap-x-2">
      <span className={`font-semibold text-gold-light ${size === "lg" ? "text-2xl md:text-3xl" : "text-base"}`}>
        {formatKES(price)}
      </span>
      {off > 0 && <span className={`text-muted line-through ${size === "lg" ? "text-base" : "text-xs"}`}>{formatKES(compareAt!)}</span>}
    </div>
  );
}
