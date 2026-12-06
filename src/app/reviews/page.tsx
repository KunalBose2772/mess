import { MessageSquareHeart, Send, Star } from 'lucide-react';
import { ButtonLink } from '@/components/ui/Button';
import { StepCard } from '@/components/ui/Card';
import { CtaBanner } from '@/components/ui/CtaBanner';
import { GoogleGIcon } from '@/components/ui/GoogleGIcon';
import { WhatsAppIcon } from '@/components/ui/Icons';
import { PageHero } from '@/components/ui/PageHero';
import { Section } from '@/components/ui/Section';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { SITE_CONFIG, whatsappUrl } from '@/data/site';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: "Customer Reviews | Student's Mess Ranchi",
  description:
    "Read and write Google reviews for Student's Mess, a family-run mess and tiffin service in Hindpiri, Ranchi, since 1999.",
  path: '/reviews',
});

const SHARE_MSG = `I eat at Student's Mess in Hindpiri, Ranchi. Home-style food, monthly plans and takeaway. See their reviews: ${SITE_CONFIG.googleReviewsUrl}`;

export default function ReviewsPage() {
  return (
    <>
      <PageHero
        eyebrow="Reviews"
        title={
          <>
            What Ranchi says about <em>our food</em>.
          </>
        }
        breadcrumbs={[{ label: 'Reviews' }]}
        subtitle="Every review is on our Google Business Profile, unedited. Read them, or add yours in under a minute."
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink href={SITE_CONFIG.googleWriteReviewUrl} variant="accent" size="lg">
            <Star className="size-4" /> Write a Google review
          </ButtonLink>
          <ButtonLink href={SITE_CONFIG.googleReviewsUrl} variant="outline-light" size="lg">
            <GoogleGIcon size={18} /> Read all reviews
          </ButtonLink>
        </div>
      </PageHero>

      <Section tone="ivory">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <SectionHeader
              align="left"
              eyebrow="Leave a review"
              title={
                <>
                  Three taps, <em>one minute</em>.
                </>
              }
              className="!mb-6"
            />
            <div className="grid gap-6 sm:grid-cols-3">
              <StepCard step="01" title="Open Google">
                Tap “Write a Google review”. It opens our profile.
              </StepCard>
              <StepCard step="02" title="Pick your stars">
                Choose a rating and tap Review if the box isn’t open.
              </StepCard>
              <StepCard step="03" title="Say a line or two">
                Which dish, which plan, how long you’ve eaten with us.
              </StepCard>
            </div>

            {/* On a computer? Scan with your phone instead of typing. Hidden on phones (they tap the button). */}
            <div className="mt-8 hidden items-center gap-6 rounded-[1.25rem] border border-line bg-white p-5 md:flex">
              {/* eslint-disable-next-line @next/next/no-img-element -- tiny static SVG, no optimisation needed */}
              <img
                src="/images/review-qr.svg"
                alt="QR code that opens the Google review form for Student's Mess"
                width={132}
                height={132}
                className="size-[8.25rem] shrink-0 rounded-lg"
              />
              <div>
                <p className="eyebrow">On a computer?</p>
                <h3 className="mt-1 font-display text-xl text-brand-900">Scan to review on your phone</h3>
                <p className="mt-1.5 text-[0.9375rem] text-soft">
                  Point your phone camera at the code. It opens our Google review box straight away.
                </p>
              </div>
            </div>
          </div>

          <aside data-reveal className="flex flex-col gap-3 lg:col-span-5">
            <div className="rounded-[1.25rem] border border-line bg-white p-5 sm:p-6">
              <MessageSquareHeart className="size-6 text-gold-600" />
              <h2 className="mt-3 font-display text-xl text-brand-900">Something not right?</h2>
              <p className="mt-1.5 text-[0.9375rem] text-soft">
                Tell us first on WhatsApp. The family reads every message and we’ll fix it.
              </p>
              <ButtonLink
                href={whatsappUrl("Hi Student's Mess, I'd like to share some feedback.")}
                variant="whatsapp"
                size="md"
                className="mt-4"
              >
                <WhatsAppIcon className="size-4" /> Send feedback
              </ButtonLink>
            </div>
            <div className="rounded-[1.25rem] border border-line bg-white p-5 sm:p-6">
              <Send className="size-6 text-gold-600" />
              <h2 className="mt-3 font-display text-xl text-brand-900">Know someone who needs this?</h2>
              <p className="mt-1.5 text-[0.9375rem] text-soft">Share us with a friend who just moved to Ranchi.</p>
              <ButtonLink href={`https://wa.me/?text=${encodeURIComponent(SHARE_MSG)}`} variant="secondary" size="md" className="mt-4">
                <WhatsAppIcon className="size-4" /> Share on WhatsApp
              </ButtonLink>
            </div>
          </aside>
        </div>
      </Section>

      <CtaBanner
        title={
          <>
            Haven’t tried us yet? <span>Start with one plate</span>.
          </>
        }
        subtitle="Order a takeaway thali today, or pick a monthly plan."
        primaryCta={{ href: '/monthly-meal-plans', label: 'See monthly plans' }}
        secondaryCta={{ href: '/takeaway', label: 'Order takeaway' }}
      />
    </>
  );
}
