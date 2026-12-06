import { Check } from 'lucide-react';
import { ButtonLink } from '@/components/ui/Button';
import { WhatsAppIcon } from '@/components/ui/Icons';
import { Section } from '@/components/ui/Section';
import { SITE_CONFIG, whatsappUrl } from '@/data/site';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: "Thank You | Student's Mess Ranchi",
  description: 'Thank you for contacting us. We have received your inquiry and will get back to you shortly.',
  path: '/thank-you',
  noIndex: true,
});

export default function ThankYouPage() {
  return (
    <Section tone="paper">
      <div className="mx-auto max-w-lg rounded-[1.5rem] border border-line bg-white p-5 text-center shadow-card sm:p-10">
        <span className="mx-auto inline-flex size-14 items-center justify-center rounded-full bg-brand-900 text-gold-300">
          <Check className="size-7" />
        </span>
        <h1 className="text-h2 mt-5">
          Thank you, we&apos;ve <em>got it</em>.
        </h1>
        <p className="mx-auto mt-3 max-w-sm text-[0.9375rem] text-soft">
          We&apos;ll call you back shortly. Kitchen hours are 7:30 AM to 10:30 PM; requests after hours are answered
          the next morning.
        </p>

        <div className="mt-7 grid gap-2.5">
          <ButtonLink
            href={whatsappUrl("Hi, I just sent an enquiry on your website and wanted a quick reply.")}
            variant="whatsapp"
            size="md"
            block
          >
            <WhatsAppIcon className="size-4" /> Faster reply on WhatsApp
          </ButtonLink>
          <ButtonLink href="/todays-menu" variant="secondary" size="md" block>
            This week&apos;s menu
          </ButtonLink>
        </div>

        <p className="mt-6 text-sm text-soft">
          Or call{' '}
          <a href={SITE_CONFIG.phoneHref} className="font-semibold text-brand-900 underline decoration-gold-300 underline-offset-4">
            {SITE_CONFIG.phoneDisplay}
          </a>
        </p>

        <p className="mt-5 border-t border-line pt-5 text-sm text-soft">
          Already eating with us?{' '}
          <a
            href={SITE_CONFIG.googleWriteReviewUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-10 items-center font-semibold text-brand-900 underline decoration-gold-300 underline-offset-4"
          >
            Leave us a Google review
          </a>
        </p>
      </div>
    </Section>
  );
}
