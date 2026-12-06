import { ButtonLink } from '@/components/ui/Button';
import { GoogleGIcon } from '@/components/ui/GoogleGIcon';
import { Section } from '@/components/ui/Section';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { SITE_CONFIG } from '@/data/site';

/** Sends visitors to the real Google profile instead of restating ratings here. */
export function GoogleReviewsSection() {
  return (
    <Section tone="cream" className="border-b border-[#E8E2D8]">
      <SectionHeader
        eyebrow="Customer Reviews"
        title="See What Diners Say on Google"
        subtitle="Read reviews on our Google Business Profile, or share your own experience of our food and service."
      />
      <div className="flex justify-center">
        <ButtonLink href={SITE_CONFIG.googleReviewsUrl} variant="primary">
          <span className="inline-flex size-6 items-center justify-center rounded-full bg-white">
            <GoogleGIcon size={14} />
          </span>
          <span>Read &amp; Write Google Reviews</span>
        </ButtonLink>
      </div>
    </Section>
  );
}
