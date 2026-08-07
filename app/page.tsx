import { Hero } from "@/components/hero";
import { BrandMarquee } from "@/components/brand-marquee";
import { ShopByVehicleSection } from "@/components/shop-by-vehicle";
import { FeaturedWheels } from "@/components/featured-wheels";
import { FeaturedTires } from "@/components/featured-tires";
import { LifestyleBanner } from "@/components/lifestyle-banner";
import { CustomerBuildsSection } from "@/components/customer-builds";
import { LatestProducts } from "@/components/latest-products";
import { WhyChooseUs } from "@/components/why-choose-us";
import { InstagramFeed } from "@/components/instagram-feed";

export default function HomePage() {
  return (
    <>
      <Hero />
      <BrandMarquee />
      <ShopByVehicleSection />
      <FeaturedWheels />
      <FeaturedTires />
      <LifestyleBanner />
      <CustomerBuildsSection />
      <LatestProducts />
      <WhyChooseUs />
      <InstagramFeed />
    </>
  );
}
