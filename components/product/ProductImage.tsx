import Image from "next/image";
import { isPlaceholderImage, productImage } from "@/lib/data/products";

type Props = {
  product: { name: string; category: string; image?: string; imagePosition?: string; imageFocus?: { x: number; y: number; zoom: number } };
  sizes: string;
  eager?: boolean;
  className?: string;
};

/** Fills its (relative) parent. Real photos are optimised; SVG placeholders are served as-is. */
const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

/** Translate so the focus point sits at the frame centre, without exposing empty edges. */
function focusTransform({ x, y, zoom }: { x: number; y: number; zoom: number }) {
  const tx = clamp(0.5 - x * zoom, 1 - zoom, 0) * 100;
  const ty = clamp(0.5 - y * zoom, 1 - zoom, 0) * 100;
  return `translate(${tx}%, ${ty}%) scale(${zoom})`;
}

export default function ProductImage({ product, sizes, eager = false, className = "" }: Props) {
  const src = productImage(product);
  const image = (
    <Image
      src={src}
      alt={product.name}
      fill
      sizes={sizes}
      unoptimized={isPlaceholderImage(src)}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : undefined}
      style={{ objectPosition: product.imagePosition ?? "50% 50%" }}
      className={`object-cover ${className}`}
    />
  );
  if (!product.imageFocus) return image;
  return (
    <div className="absolute inset-0 origin-top-left" style={{ transform: focusTransform(product.imageFocus) }}>
      {image}
    </div>
  );
}
