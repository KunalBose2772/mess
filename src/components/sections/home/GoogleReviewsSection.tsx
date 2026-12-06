import { Star } from 'lucide-react';
import { ButtonLink } from '@/components/ui/Button';
import { GoogleGIcon } from '@/components/ui/GoogleGIcon';
import { Section } from '@/components/ui/Section';
import { SITE_CONFIG } from '@/data/site';

/** Sends visitors to the real Google profile to read reviews, or to leave one. */
export function GoogleReviewsSection() {
  return (
    <Section tone="paper" compact>
      <div data-reveal className="mx-auto max-w-3xl text-center">
        <div className="flex justify-center gap-1 text-gold-500" aria-hidden="true">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} className="size-5 fill-current" />
          ))}
        </div>
        <h2 className="text-h2 mt-4">
          Don&apos;t take our word for it, <em>ask Ranchi</em>.
        </h2>
        <p className="text-lead text-soft mx-auto mt-4 max-w-xl">
          Read honest reviews from students, families and offices on Google. Eaten with us? A short review helps other
          people find home food.
        </p>
        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink href={SITE_CONFIG.googleWriteReviewUrl} variant="primary" size="lg">
            <Star className="size-4" /> Write a review
          </ButtonLink>
          <ButtonLink href={SITE_CONFIG.googleReviewsUrl} variant="secondary" size="lg">
            <GoogleGIcon size={18} /> Read reviews on Google
          </ButtonLink>
        </div>
      </div>
    </Section>
  );
}
