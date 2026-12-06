import { GalleryFilterGrid } from '@/components/sections/shared/GalleryFilterGrid';
import { CtaBanner } from '@/components/ui/CtaBanner';
import { PageHero } from '@/components/ui/PageHero';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: "Gallery | Food & Kitchen Photos | Student's Mess Ranchi",
  description:
    "Photos of Student's Mess, Ranchi: veg and non-veg thalis, takeaway lunch boxes, packed bulk orders and our kitchen in Hindpiri.",
  keywords:
    'lunch box ranchi, lunchbox ranchi, mess in ranchi, tiffin service in ranchi, lunch box service, mess menu, tiffin services near me, best tiffin service ranchi',
  path: '/gallery',
});

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title={
          <>
            A look inside <em>our kitchen</em>.
          </>
        }
        breadcrumbs={[{ label: 'Gallery' }]}
        subtitle={
          <>
            The thalis, the <strong>lunch boxes</strong> and the kitchen behind them. Tap any photo to see it full size.
          </>
        }
      />

      <GalleryFilterGrid />

      <CtaBanner
        title={
          <>
            Looks good? <span>Taste it today</span>.
          </>
        }
        subtitle="See what's cooking today, or start a monthly plan."
        primaryCta={{ href: '/todays-menu', label: 'Today’s menu' }}
        secondaryCta={{ href: '/monthly-meal-plans', label: 'See monthly plans' }}
      />
    </>
  );
}
