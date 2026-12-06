import { HeroSection } from '@/components/sections/home/HeroSection';
import { DishMarquee } from '@/components/sections/home/DishMarquee';
import { StorySection } from '@/components/sections/home/StorySection';
import { SubscriptionPlansGrid } from '@/components/sections/home/SubscriptionPlansGrid';
import { HomeTodayMenuSection } from '@/components/sections/home/HomeTodayMenuSection';
import { HowItWorksSection } from '@/components/sections/home/HowItWorksSection';
import { WhoWeServeSection } from '@/components/sections/home/WhoWeServeSection';
import { BulkSpotlightSection } from '@/components/sections/home/BulkSpotlightSection';
import { GalleryBentoSection } from '@/components/sections/home/GalleryBentoSection';
import { GoogleReviewsSection } from '@/components/sections/home/GoogleReviewsSection';
import { AreasCoverageSection } from '@/components/sections/home/AreasCoverageSection';
import { HomeFaqSection } from '@/components/sections/home/HomeFaqSection';
import { HomeLeadSection } from '@/components/sections/home/HomeLeadSection';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: "Best Tiffin Service in Ranchi & Mess in Ranchi | Student's Mess",
  description:
    "Searching for top tiffin services near me or best mess in Ranchi? Student's Mess provides daily rotating mess menu, hygienic lunch box service, and nutritious lunch box meals near me across Ranchi.",
  path: '/',
});

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <DishMarquee />
      <StorySection />
      <SubscriptionPlansGrid />
      <HomeTodayMenuSection />
      <HowItWorksSection />
      <WhoWeServeSection />
      <BulkSpotlightSection />
      <GalleryBentoSection />
      <GoogleReviewsSection />
      <AreasCoverageSection />
      <HomeFaqSection />
      <HomeLeadSection />
    </>
  );
}
