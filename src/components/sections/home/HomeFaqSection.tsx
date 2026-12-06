import type { ReactNode } from 'react';
import { FaqAccordion } from '@/components/ui/FaqAccordion';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Section, type SectionTone } from '@/components/ui/Section';
import { HOME_FAQS } from '@/data/faqs';
import { SITE_CONFIG } from '@/data/site';
import type { FaqItem } from '@/types';

interface FaqSplitProps {
  items?: FaqItem[];
  eyebrow?: string;
  title?: ReactNode;
  subtitle?: ReactNode;
  tone?: SectionTone;
}

/** Sticky heading on the left, accordion on the right. Used on the homepage and inner pages. */
export function HomeFaqSection({
  items = HOME_FAQS,
  eyebrow = 'Questions',
  title = (
    <>
      Tiffin service <em>FAQs</em>.
    </>
  ),
  subtitle = 'Delivery times, payments, pausing your plan and special requests — answered.',
  tone = 'paper',
}: FaqSplitProps = {}) {
  return (
    <Section tone={tone}>
      <div className="grid gap-8 lg:grid-cols-12 lg:gap-14">
        <div data-reveal className="lg:col-span-4">
          <div className="lg:sticky lg:top-[calc(var(--header-h)+2rem)]">
            <Eyebrow>{eyebrow}</Eyebrow>
            <h2 className="text-h2">{title}</h2>
            <p className="text-lead text-soft mt-3">{subtitle}</p>
            <p className="mt-5 text-[0.9375rem] text-soft">
              Still unsure? Call{' '}
              <a href={SITE_CONFIG.phoneHref} className="font-semibold text-brand-900 underline decoration-gold-300 underline-offset-4">
                {SITE_CONFIG.phoneDisplay}
              </a>
            </p>
          </div>
        </div>
        <div data-reveal className="lg:col-span-8">
          <FaqAccordion items={items} className="max-w-none" />
        </div>
      </div>
    </Section>
  );
}
