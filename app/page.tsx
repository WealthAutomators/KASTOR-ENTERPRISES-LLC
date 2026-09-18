import { HeroBanner } from "@/components/homepage/hero-banner";
import { CategoryCarousel } from "@/components/homepage/category-carousel";
import { FeaturedCollection } from "@/components/homepage/featured-collection";
import { KastorEdit } from "@/components/homepage/kastor-edit";
import { NewArrivals } from "@/components/homepage/new-arrivals";
import { EverydayUtility } from "@/components/homepage/everyday-utility";
import { BestSellers } from "@/components/homepage/best-sellers";
import { PromotionalBanner } from "@/components/homepage/promotional-banner";
import { CuratedCollection } from "@/components/homepage/curated-collection";
import { PromoStrip } from "@/components/homepage/promo-strip";
import { AboutSection } from "@/components/homepage/about-section";
import { Newsletter } from "@/components/homepage/newsletter";
import { FeaturesRow } from "@/components/homepage/features-row";

export default function HomePage() {
  return (
    <>
      <HeroBanner />
      <CategoryCarousel />
      <FeaturedCollection />
      <KastorEdit />
      <NewArrivals />
      <EverydayUtility />
      <BestSellers />
      <PromotionalBanner />
      <CuratedCollection />
      <PromoStrip />
      <AboutSection />
      <Newsletter />
      <FeaturesRow />
    </>
  );
}
