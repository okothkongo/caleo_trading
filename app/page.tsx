import { productsByTag } from "@/lib/data/products";
import Hero from "@/components/home/Hero";
import CategoryGrid from "@/components/home/CategoryGrid";
import ProductSection from "@/components/home/ProductSection";
import PromoBanners from "@/components/home/PromoBanners";
import WhyUs from "@/components/home/WhyUs";
import BrandStrip from "@/components/home/BrandStrip";
import DeliveryAreas from "@/components/home/DeliveryAreas";

export default function Home() {
  return (
    <>
      <Hero />
      <WhyUs />
      <CategoryGrid />
      <ProductSection eyebrow="Customer favourites" title="Top picks" href="/shop" products={productsByTag("top-pick").slice(0, 10)} />
      <PromoBanners />
      <ProductSection eyebrow="Just landed" title="New arrivals" href="/shop?sort=new" products={productsByTag("new").slice(0, 10)} />
      <ProductSection eyebrow="Save more" title="Drinks on offer" href="/offers" products={productsByTag("offer").slice(0, 10)} />
      <BrandStrip />
      <DeliveryAreas />
    </>
  );
}
