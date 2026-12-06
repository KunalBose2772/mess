import { CtaBanner } from '@/components/ui/CtaBanner';
import { PageHero } from '@/components/ui/PageHero';
import { GoogleReviewsSection } from '@/components/sections/home/GoogleReviewsSection';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: "Customer Reviews | Student's Mess Ranchi",
  description:
    "Read and write Google reviews for Student's Mess, a home-style mess and tiffin service in Hindpiri, Ranchi.",
  path: '/reviews',
});

export default function ReviewsPage() {
  return (
    <>
      <PageHero
        eyebrow="Reviews"
        title="Student's Mess Customer Reviews"
        breadcrumbs={[{ label: 'Reviews' }]}
        subtitle="Your feedback helps other students, professionals and teams in Ranchi choose their daily meals."
      />

      <GoogleReviewsSection />

      <CtaBanner
        title={
          <>
            Try Our <span className="text-accent">Home-Style Meals</span>
          </>
        }
        subtitle="Subscribe to a monthly plan or ask about event and bulk catering."
        primaryCta={{ href: '/monthly-meal-plans', label: 'See Monthly Plans' }}
        secondaryCta={{ href: '/contact', label: 'Contact Us' }}
      />
    </>
  );
}
