import { Hero } from "@/components/hero";
import { TrustStrip } from "@/components/trust-strip";
import { ShopByCategory } from "@/components/shop-by-category";
import { Bestsellers } from "@/components/bestsellers";
import { ShopByVehicleSection } from "@/components/shop-by-vehicle";
import { AccessoriesShowcase } from "@/components/accessories-showcase";
import { HeavyDutyTires } from "@/components/heavy-duty-tires";
import { LifestyleBanner } from "@/components/lifestyle-banner";
import { CustomerRigs } from "@/components/customer-rigs";
import { Testimonials } from "@/components/testimonials";
import { WhyTexas } from "@/components/why-texas";
import { FinancingStrip } from "@/components/financing-strip";
import { BrandMarquee } from "@/components/brand-marquee";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <ShopByCategory />
      <Bestsellers />
      <ShopByVehicleSection />
      <AccessoriesShowcase />
      <HeavyDutyTires />
      <LifestyleBanner />
      <CustomerRigs />
      <Testimonials />
      <WhyTexas />
      <FinancingStrip />
      <BrandMarquee />
    </>
  );
}
